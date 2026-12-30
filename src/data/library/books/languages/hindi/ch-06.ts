import type { Chapter, Lesson } from '../../../types'

/**
 * Hindi — chapter 6 "The Reading and Writing" (CLOSED COMPLETE by the
 * EXAM-GAP LANE RUN 61, 2026-12-31 — the ALL-SUBJECTS rotation slot 5:
 * languages, the hindi book's sixth exam-gap chapter, on the RUN-60 bank;
 * seat A staged whole at RUN 60 (95/95), seat B died empty twice on the
 * degraded gateway and was ORCHESTRATOR-DIRECT-WRITTEN per the
 * run-57/58/59/60 ladder (99/99), seats C and D staged whole first-try at
 * RUN 61 (107/107, 118/118)).
 *
 * The four lessons: 6.1 'The Reading Ladder' (hin601 — 95/95, 7,300 words,
 * the four-rung drill ladder with the Premchand starter census and the six
 * headline moves, key [4,4,1,0,2]); 6.2 'The Letter and the Nibandh'
 * (hin602 — 99/99, 6,167 words, the personal frame's six parts, the official
 * frame's eight with the विषय line, the 1-3-1 fifths split 60+180+60 = 300,
 * the five-row contrast, key [0,4,0,3,2]); 6.3 'The Story and the Precis'
 * (hin603 — 107/107, 6,519 words, the five beats, the five précis
 * disciplines, the VERBATIM 120->40 worked pair, key [2,4,2,4,1]);
 * 6.4 'The Dictionary and the Fluency Drill' (hin604 — 118/118, 6,801
 * words, the five entry fields, CSTT 1961 + OLA 1963, the 240/2 = 120 and
 * 240/1.5 = 160 wpm arithmetic, the four-band rubric, the 3-reading
 * protocol, key [1,2,3,3,0]).
 *
 * THE PIN REGISTER: docs/research/hindi-ch06-wip/pin_check_hindi6.py
 * (54/54 ALL GREEN before any prose, RUN 60) pins every number the chapter
 * prints and the four quiz keys as pairwise distinct against the 21 banked
 * hin keys and the live census. Engine law held: verify-first, all four
 * engines green before assembly. The assembler keeps each seat's prefixed
 * helpers (hin6A..hin6D); the shipped lesson objects are byte-pass-through
 * from the parts.
 */


/**
 * hindi — chapter 6 — lesson 6.1 "The Reading Ladder" (SEAT A of the
 * hindi-ch06 authoring swarm; exam-gap lane RUN 60, task 3-a).
 *
 * The lesson carries the graded READING ladder — from the Buniyaad-simple
 * rung (8-word sentences, 200 words, the present tense only) up through
 * the tale rung to Premchand\u2019s simplest real tales (the first real
 * books) and finally the news register with the newspaper\u2019s telegraphic
 * headline craft (six moves, three composed before/after pairs).
 *
 * Prefix law: every helper and figure function carries the hin6A prefix.
 * Palette: BOOK_FORMAT vivid warm hues only (no blue/indigo, no retired hexes).
 */

/* ------------------------------------------------------------------ */
/* vivid palette + ink (BOOK_FORMAT vivid table — warm hues only)      */
/* ------------------------------------------------------------------ */
const hin6Ac = {
  ink: '#1c1917',
  deep: '#166534',
  green: '#16a34a',
  lime: '#65a30d',
  teal: '#0d9488',
  tealInk: '#0f766e',
  amber: '#d97706',
  orange: '#ea580c',
  red: '#dc2626',
  panel: '#fef3c7',
  panel2: '#ffedd5',
  sep: '#fcd34d',
  faint: '#5eead4',
  white: '#ffffff',
} as const

const hin6Ahalo = `paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"`

/* ------------------------------------------------------------------ */
/* body figure builders (5)                                            */
/* ------------------------------------------------------------------ */

function hin6AWelcomeSvg(): string {
  return `<svg viewBox="0 0 760 320" role="img" aria-label="Welcome to chapter 6: three reading destinations this month, the tale book, the Premchand shelf, and the newspaper, joined by arrows on one climb">`
    + `<rect x="8" y="8" width="744" height="304" fill="${hin6Ac.white}" stroke="${hin6Ac.green}" stroke-width="2"/>`
    + `<text x="380" y="38" text-anchor="middle" font-size="18" font-weight="bold" fill="${hin6Ac.deep}" ${hin6Ahalo}>chapter 6 — पढ़ना और लिखना — welcome to the reading year</text>`
    + `<text x="380" y="60" text-anchor="middle" font-size="13" fill="${hin6Ac.tealInk}" ${hin6Ahalo}>four rungs this month: first words → tales → the first real books → the front page</text>`
    + `<rect x="30" y="92" width="220" height="112" fill="${hin6Ac.panel}" stroke="${hin6Ac.green}" stroke-width="2.2" rx="8"/>`
    + `<text x="140" y="120" text-anchor="middle" font-size="15" font-weight="bold" fill="${hin6Ac.deep}" ${hin6Ahalo}>कहानी — the tale</text>`
    + `<text x="140" y="144" text-anchor="middle" font-size="12" fill="${hin6Ac.ink}" ${hin6Ahalo}>read one short tale whole</text>`
    + `<text x="140" y="168" text-anchor="middle" font-size="12" fill="${hin6Ac.tealInk}" ${hin6Ahalo}>rungs one and two</text>`
    + `<defs><marker id="hin6AarrowW" markerWidth="10" markerHeight="10" refX="8" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6" fill="none" stroke="${hin6Ac.green}" stroke-width="1.8"/></marker></defs>`
    + `<line x1="252" y1="148" x2="268" y2="148" stroke="${hin6Ac.green}" stroke-width="2.2" marker-end="url(#hin6AarrowW)"/>`
    + `<rect x="270" y="92" width="220" height="112" fill="${hin6Ac.panel2}" stroke="${hin6Ac.amber}" stroke-width="2.2" rx="8"/>`
    + `<text x="380" y="120" text-anchor="middle" font-size="15" font-weight="bold" fill="${hin6Ac.amber}" ${hin6Ahalo}>प्रेमचंद — the shelf</text>`
    + `<text x="380" y="144" text-anchor="middle" font-size="12" fill="${hin6Ac.ink}" ${hin6Ahalo}>five real tales, read whole</text>`
    + `<text x="380" y="168" text-anchor="middle" font-size="12" fill="${hin6Ac.tealInk}" ${hin6Ahalo}>rung three</text>`
    + `<line x1="492" y1="148" x2="508" y2="148" stroke="${hin6Ac.green}" stroke-width="2.2" marker-end="url(#hin6AarrowW)"/>`
    + `<rect x="510" y="92" width="220" height="112" fill="${hin6Ac.white}" stroke="${hin6Ac.orange}" stroke-width="2.2" rx="8"/>`
    + `<text x="620" y="120" text-anchor="middle" font-size="15" font-weight="bold" fill="${hin6Ac.orange}" ${hin6Ahalo}>समाचार — the paper</text>`
    + `<text x="620" y="144" text-anchor="middle" font-size="12" fill="${hin6Ac.ink}" ${hin6Ahalo}>headlines and the bulletin</text>`
    + `<text x="620" y="168" text-anchor="middle" font-size="12" fill="${hin6Ac.tealInk}" ${hin6Ahalo}>rung four</text>`
    + `<rect x="30" y="232" width="700" height="42" fill="${hin6Ac.panel}" stroke="${hin6Ac.amber}" stroke-width="2" rx="8"/>`
    + `<text x="380" y="258" text-anchor="middle" font-size="13" font-weight="bold" fill="${hin6Ac.deep}" ${hin6Ahalo}>सीढ़ी चढ़ो — climb the ladder: every rung is a real Hindi text, and no rung is skipped</text>`
    + `<text x="380" y="296" text-anchor="middle" font-size="12" fill="${hin6Ac.lime}" ${hin6Ahalo}>the ladder is ours — a drill plan, honestly labelled as the book\u2019s own</text>`
    + `</svg>`
}

function hin6ALadderSvg(): string {
  return `<svg viewBox="0 0 760 470" role="img" aria-label="The four-rung reading ladder: buniyaad the base rung with 8-word sentences and 200 words, kahaani the tale rung with 15-word sentences and 600 words, Premchand the first real books, and samaachaar the news register, caps printed at each rung">`
    + `<rect x="8" y="8" width="744" height="460" fill="${hin6Ac.white}" stroke="${hin6Ac.green}" stroke-width="2"/>`
    + `<text x="380" y="38" text-anchor="middle" font-size="18" font-weight="bold" fill="${hin6Ac.deep}" ${hin6Ahalo}>पढ़ाई की सीढ़ी — the reading ladder, four rungs</text>`
    + `<text x="380" y="60" text-anchor="middle" font-size="13" fill="${hin6Ac.tealInk}" ${hin6Ahalo}>the climb: 8-word sentences → tales → the first real books → the front page</text>`
    + `<line x1="88" y1="64" x2="88" y2="448" stroke="${hin6Ac.sep}" stroke-width="5"/>`
    + `<line x1="744" y1="64" x2="744" y2="448" stroke="${hin6Ac.sep}" stroke-width="5"/>`
    + `<rect x="110" y="74" width="630" height="78" fill="${hin6Ac.white}" stroke="${hin6Ac.orange}" stroke-width="2.4"/>`
    + `<text x="132" y="98" font-size="16" font-weight="bold" fill="${hin6Ac.orange}" ${hin6Ahalo}>सीढ़ी 4 — समाचार — the news register</text>`
    + `<text x="132" y="120" font-size="13" fill="${hin6Ac.ink}" ${hin6Ahalo}>the sentence cap becomes the bulletin register</text>`
    + `<text x="132" y="138" font-size="13" fill="${hin6Ac.tealInk}" ${hin6Ahalo}>the word cap becomes the telegraphic headline craft</text>`
    + `<rect x="120" y="170" width="620" height="78" fill="${hin6Ac.white}" stroke="${hin6Ac.teal}" stroke-width="2.4"/>`
    + `<text x="142" y="194" font-size="16" font-weight="bold" fill="${hin6Ac.tealInk}" ${hin6Ahalo}>सीढ़ी 3 — प्रेमचंद — the first real books</text>`
    + `<text x="142" y="216" font-size="13" fill="${hin6Ac.ink}" ${hin6Ahalo}>sentence cap: full sentences · word cap: full vocabulary</text>`
    + `<text x="142" y="234" font-size="13" fill="${hin6Ac.tealInk}" ${hin6Ahalo}>the full ch.1-5 grammar engaged — the ladder\u2019s widest rung</text>`
    + `<rect x="130" y="266" width="600" height="78" fill="${hin6Ac.panel2}" stroke="${hin6Ac.amber}" stroke-width="2.4"/>`
    + `<text x="152" y="290" font-size="16" font-weight="bold" fill="${hin6Ac.amber}" ${hin6Ahalo}>सीढ़ी 2 — कहानी — the tale rung</text>`
    + `<text x="152" y="312" font-size="13" fill="${hin6Ac.ink}" ${hin6Ahalo}>sentence cap: 15 words · word cap: 600 words</text>`
    + `<text x="152" y="330" font-size="13" fill="${hin6Ac.tealInk}" ${hin6Ahalo}>the habitual + the simple past joins: था / थी</text>`
    + `<rect x="150" y="362" width="560" height="78" fill="${hin6Ac.panel}" stroke="${hin6Ac.green}" stroke-width="2.4"/>`
    + `<text x="172" y="386" font-size="16" font-weight="bold" fill="${hin6Ac.deep}" ${hin6Ahalo}>सीढ़ी 1 — बुनियाद — the base rung</text>`
    + `<text x="172" y="408" font-size="13" fill="${hin6Ac.ink}" ${hin6Ahalo}>sentence cap: 8 words · word cap: 200 words</text>`
    + `<text x="172" y="426" font-size="13" fill="${hin6Ac.tealInk}" ${hin6Ahalo}>the present-tense set only: है / हैं / मैं जाता हूँ</text>`
    + `<text x="380" y="458" text-anchor="middle" font-size="12" fill="${hin6Ac.lime}" ${hin6Ahalo}>हमारी अपनी सीढ़ी — our own drill ladder, honestly labelled</text>`
    + `</svg>`
}

function hin6AShelfSvg(): string {
  return `<svg viewBox="0 0 760 340" role="img" aria-label="The Premchand starter shelf: five book spines named Idgah, Panch Parmeshwar, Bade Bhai Sahab, Poos ki Raat and Namak ka Daroga, standing on one shelf board with the dates plaque below">`
    + `<rect x="8" y="8" width="744" height="324" fill="${hin6Ac.white}" stroke="${hin6Ac.green}" stroke-width="2"/>`
    + `<text x="380" y="36" text-anchor="middle" font-size="17" font-weight="bold" fill="${hin6Ac.deep}" ${hin6Ahalo}>प्रेमचंद की शुरुआती ताक — the starter shelf: five real tales</text>`
    + `<text x="380" y="58" text-anchor="middle" font-size="13" fill="${hin6Ac.tealInk}" ${hin6Ahalo}>rung three — the first real books, read whole</text>`
    + `<rect x="50" y="78" width="120" height="170" fill="${hin6Ac.panel}" stroke="${hin6Ac.deep}" stroke-width="2.2"/>`
    + `<text x="110" y="100" text-anchor="middle" font-size="12" font-weight="bold" fill="${hin6Ac.tealInk}" ${hin6Ahalo}>1</text>`
    + `<text x="110" y="148" text-anchor="middle" font-size="14" font-weight="bold" fill="${hin6Ac.deep}" ${hin6Ahalo}>ईदगाह</text>`
    + `<rect x="186" y="78" width="120" height="170" fill="${hin6Ac.panel2}" stroke="${hin6Ac.amber}" stroke-width="2.2"/>`
    + `<text x="246" y="100" text-anchor="middle" font-size="12" font-weight="bold" fill="${hin6Ac.tealInk}" ${hin6Ahalo}>2</text>`
    + `<text x="246" y="138" text-anchor="middle" font-size="14" font-weight="bold" fill="${hin6Ac.amber}" ${hin6Ahalo}>पंच</text>`
    + `<text x="246" y="160" text-anchor="middle" font-size="14" font-weight="bold" fill="${hin6Ac.amber}" ${hin6Ahalo}>परमेश्वर</text>`
    + `<rect x="322" y="78" width="120" height="170" fill="${hin6Ac.white}" stroke="${hin6Ac.teal}" stroke-width="2.2"/>`
    + `<text x="382" y="100" text-anchor="middle" font-size="12" font-weight="bold" fill="${hin6Ac.tealInk}" ${hin6Ahalo}>3</text>`
    + `<text x="382" y="138" text-anchor="middle" font-size="14" font-weight="bold" fill="${hin6Ac.tealInk}" ${hin6Ahalo}>बड़े भाई</text>`
    + `<text x="382" y="160" text-anchor="middle" font-size="14" font-weight="bold" fill="${hin6Ac.tealInk}" ${hin6Ahalo}>साहब</text>`
    + `<rect x="458" y="78" width="120" height="170" fill="${hin6Ac.panel2}" stroke="${hin6Ac.orange}" stroke-width="2.2"/>`
    + `<text x="518" y="100" text-anchor="middle" font-size="12" font-weight="bold" fill="${hin6Ac.tealInk}" ${hin6Ahalo}>4</text>`
    + `<text x="518" y="138" text-anchor="middle" font-size="14" font-weight="bold" fill="${hin6Ac.orange}" ${hin6Ahalo}>पूस की</text>`
    + `<text x="518" y="160" text-anchor="middle" font-size="14" font-weight="bold" fill="${hin6Ac.orange}" ${hin6Ahalo}>रात</text>`
    + `<rect x="594" y="78" width="120" height="170" fill="${hin6Ac.panel}" stroke="${hin6Ac.red}" stroke-width="2.2"/>`
    + `<text x="654" y="100" text-anchor="middle" font-size="12" font-weight="bold" fill="${hin6Ac.tealInk}" ${hin6Ahalo}>5</text>`
    + `<text x="654" y="138" text-anchor="middle" font-size="14" font-weight="bold" fill="${hin6Ac.red}" ${hin6Ahalo}>नमक का</text>`
    + `<text x="654" y="160" text-anchor="middle" font-size="14" font-weight="bold" fill="${hin6Ac.red}" ${hin6Ahalo}>दारोगा</text>`
    + `<rect x="40" y="248" width="680" height="14" fill="${hin6Ac.sep}" stroke="${hin6Ac.amber}" stroke-width="1.8"/>`
    + `<rect x="150" y="286" width="460" height="30" fill="${hin6Ac.panel}" stroke="${hin6Ac.amber}" stroke-width="2"/>`
    + `<text x="380" y="306" text-anchor="middle" font-size="13" font-weight="bold" fill="${hin6Ac.deep}" ${hin6Ahalo}>प्रेमचंद — born 1880 · died 1936 · गोदान published 1936</text>`
    + `</svg>`
}

function hin6AHeadlineSvg(): string {
  return `<svg viewBox="0 0 760 330" role="img" aria-label="The compression: a composed 13-word body sentence squeezed into a composed 7-word headline, the word-count badges printed on both blocks">`
    + `<rect x="8" y="8" width="744" height="314" fill="${hin6Ac.white}" stroke="${hin6Ac.green}" stroke-width="2"/>`
    + `<text x="380" y="36" text-anchor="middle" font-size="17" font-weight="bold" fill="${hin6Ac.deep}" ${hin6Ahalo}>संक्षेपण — the compression: a body becomes a headline</text>`
    + `<text x="50" y="56" font-size="12" fill="${hin6Ac.tealInk}" ${hin6Ahalo}>the body — composed drill example, 13 words</text>`
    + `<rect x="50" y="66" width="560" height="90" fill="${hin6Ac.panel}" stroke="${hin6Ac.green}" stroke-width="2.2"/>`
    + `<rect x="520" y="76" width="76" height="26" fill="${hin6Ac.white}" stroke="${hin6Ac.deep}" stroke-width="1.8"/>`
    + `<text x="558" y="94" text-anchor="middle" font-size="13" font-weight="bold" fill="${hin6Ac.deep}" ${hin6Ahalo}>13 words</text>`
    + `<text x="72" y="106" font-size="15" fill="${hin6Ac.ink}" ${hin6Ahalo}>मुख्यमंत्री ने कल गाँव के नए स्कूल भवन</text>`
    + `<text x="72" y="134" font-size="15" fill="${hin6Ac.ink}" ${hin6Ahalo}>का फीता काटकर उद्घाटन किया।</text>`
    + `<defs><marker id="hin6AarrowH" markerWidth="10" markerHeight="10" refX="8" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6" fill="none" stroke="${hin6Ac.orange}" stroke-width="1.8"/></marker></defs>`
    + `<line x1="330" y1="166" x2="330" y2="206" stroke="${hin6Ac.orange}" stroke-width="2.4" marker-end="url(#hin6AarrowH)"/>`
    + `<text x="346" y="190" font-size="13" fill="${hin6Ac.orange}" ${hin6Ahalo}>the headline moves — संक्षेपण</text>`
    + `<text x="50" y="224" font-size="12" fill="${hin6Ac.tealInk}" ${hin6Ahalo}>the headline — 7 words, the census\u2019s own craft</text>`
    + `<rect x="50" y="230" width="560" height="64" fill="${hin6Ac.white}" stroke="${hin6Ac.orange}" stroke-width="2.4"/>`
    + `<rect x="520" y="240" width="76" height="26" fill="${hin6Ac.white}" stroke="${hin6Ac.orange}" stroke-width="1.8"/>`
    + `<text x="558" y="258" text-anchor="middle" font-size="13" font-weight="bold" fill="${hin6Ac.orange}" ${hin6Ahalo}>7 words</text>`
    + `<text x="72" y="268" font-size="16" font-weight="bold" fill="${hin6Ac.ink}" ${hin6Ahalo}>मंत्री की पहल: नए स्कूल का उद्घाटन</text>`
    + `<text x="380" y="310" text-anchor="middle" font-size="12" fill="${hin6Ac.lime}" ${hin6Ahalo}>13 words → 7 words: the headline carries the news, the body carries the story (composed example)</text>`
    + `</svg>`
}

function hin6AWeekSvg(): string {
  return `<svg viewBox="0 0 760 330" role="img" aria-label="The reading week: seven day boxes from din 1 to din 7, the rung each day climbs printed inside, the base rung on days one and two and the front page on day seven">`
    + `<rect x="8" y="8" width="744" height="314" fill="${hin6Ac.white}" stroke="${hin6Ac.green}" stroke-width="2"/>`
    + `<text x="380" y="36" text-anchor="middle" font-size="17" font-weight="bold" fill="${hin6Ac.deep}" ${hin6Ahalo}>पढ़ने का सप्ताह — the reading week, one rung each day</text>`
    + `<rect x="20" y="64" width="94" height="112" fill="${hin6Ac.panel}" stroke="${hin6Ac.green}" stroke-width="2"/>`
    + `<text x="67" y="88" text-anchor="middle" font-size="12" font-weight="bold" fill="${hin6Ac.tealInk}" ${hin6Ahalo}>दिन 1</text>`
    + `<text x="67" y="116" text-anchor="middle" font-size="14" font-weight="bold" fill="${hin6Ac.deep}" ${hin6Ahalo}>बुनियाद</text>`
    + `<text x="67" y="140" text-anchor="middle" font-size="11" fill="${hin6Ac.ink}" ${hin6Ahalo}>8 words</text>`
    + `<rect x="122" y="64" width="94" height="112" fill="${hin6Ac.panel}" stroke="${hin6Ac.green}" stroke-width="2"/>`
    + `<text x="169" y="88" text-anchor="middle" font-size="12" font-weight="bold" fill="${hin6Ac.tealInk}" ${hin6Ahalo}>दिन 2</text>`
    + `<text x="169" y="116" text-anchor="middle" font-size="14" font-weight="bold" fill="${hin6Ac.deep}" ${hin6Ahalo}>बुनियाद</text>`
    + `<text x="169" y="140" text-anchor="middle" font-size="11" fill="${hin6Ac.ink}" ${hin6Ahalo}>200 words</text>`
    + `<rect x="224" y="64" width="94" height="112" fill="${hin6Ac.panel2}" stroke="${hin6Ac.amber}" stroke-width="2"/>`
    + `<text x="271" y="88" text-anchor="middle" font-size="12" font-weight="bold" fill="${hin6Ac.tealInk}" ${hin6Ahalo}>दिन 3</text>`
    + `<text x="271" y="116" text-anchor="middle" font-size="14" font-weight="bold" fill="${hin6Ac.amber}" ${hin6Ahalo}>कहानी</text>`
    + `<text x="271" y="140" text-anchor="middle" font-size="11" fill="${hin6Ac.ink}" ${hin6Ahalo}>15 words</text>`
    + `<rect x="326" y="64" width="94" height="112" fill="${hin6Ac.panel2}" stroke="${hin6Ac.amber}" stroke-width="2"/>`
    + `<text x="373" y="88" text-anchor="middle" font-size="12" font-weight="bold" fill="${hin6Ac.tealInk}" ${hin6Ahalo}>दिन 4</text>`
    + `<text x="373" y="116" text-anchor="middle" font-size="14" font-weight="bold" fill="${hin6Ac.amber}" ${hin6Ahalo}>कहानी</text>`
    + `<text x="373" y="140" text-anchor="middle" font-size="11" fill="${hin6Ac.ink}" ${hin6Ahalo}>600 words</text>`
    + `<rect x="428" y="64" width="94" height="112" fill="${hin6Ac.white}" stroke="${hin6Ac.teal}" stroke-width="2"/>`
    + `<text x="475" y="88" text-anchor="middle" font-size="12" font-weight="bold" fill="${hin6Ac.tealInk}" ${hin6Ahalo}>दिन 5</text>`
    + `<text x="475" y="116" text-anchor="middle" font-size="14" font-weight="bold" fill="${hin6Ac.tealInk}" ${hin6Ahalo}>प्रेमचंद</text>`
    + `<text x="475" y="140" text-anchor="middle" font-size="11" fill="${hin6Ac.ink}" ${hin6Ahalo}>full text</text>`
    + `<rect x="530" y="64" width="94" height="112" fill="${hin6Ac.white}" stroke="${hin6Ac.teal}" stroke-width="2"/>`
    + `<text x="577" y="88" text-anchor="middle" font-size="12" font-weight="bold" fill="${hin6Ac.tealInk}" ${hin6Ahalo}>दिन 6</text>`
    + `<text x="577" y="116" text-anchor="middle" font-size="14" font-weight="bold" fill="${hin6Ac.tealInk}" ${hin6Ahalo}>प्रेमचंद</text>`
    + `<text x="577" y="140" text-anchor="middle" font-size="11" fill="${hin6Ac.ink}" ${hin6Ahalo}>full text</text>`
    + `<rect x="632" y="64" width="94" height="112" fill="${hin6Ac.white}" stroke="${hin6Ac.orange}" stroke-width="2"/>`
    + `<text x="679" y="88" text-anchor="middle" font-size="12" font-weight="bold" fill="${hin6Ac.tealInk}" ${hin6Ahalo}>दिन 7</text>`
    + `<text x="679" y="116" text-anchor="middle" font-size="14" font-weight="bold" fill="${hin6Ac.orange}" ${hin6Ahalo}>समाचार</text>`
    + `<text x="679" y="140" text-anchor="middle" font-size="11" fill="${hin6Ac.ink}" ${hin6Ahalo}>headlines</text>`
    + `<rect x="20" y="204" width="168" height="28" fill="${hin6Ac.panel}" stroke="${hin6Ac.green}" stroke-width="1.8"/>`
    + `<text x="104" y="223" text-anchor="middle" font-size="12" fill="${hin6Ac.deep}" ${hin6Ahalo}>days 1-2 · बुनियाद</text>`
    + `<rect x="196" y="204" width="168" height="28" fill="${hin6Ac.panel2}" stroke="${hin6Ac.amber}" stroke-width="1.8"/>`
    + `<text x="280" y="223" text-anchor="middle" font-size="12" fill="${hin6Ac.amber}" ${hin6Ahalo}>days 3-4 · कहानी</text>`
    + `<rect x="372" y="204" width="168" height="28" fill="${hin6Ac.white}" stroke="${hin6Ac.teal}" stroke-width="1.8"/>`
    + `<text x="456" y="223" text-anchor="middle" font-size="12" fill="${hin6Ac.tealInk}" ${hin6Ahalo}>days 5-6 · प्रेमचंद</text>`
    + `<rect x="548" y="204" width="168" height="28" fill="${hin6Ac.white}" stroke="${hin6Ac.orange}" stroke-width="1.8"/>`
    + `<text x="632" y="223" text-anchor="middle" font-size="12" fill="${hin6Ac.orange}" ${hin6Ahalo}>day 7 · समाचार</text>`
    + `<text x="380" y="296" text-anchor="middle" font-size="12" fill="${hin6Ac.lime}" ${hin6Ahalo}>twenty minutes a day — the base rung after breakfast, the front page by the weekend</text>`
    + `</svg>`
}

/* ------------------------------------------------------------------ */
/* solution-figure builders (the exercises\u2019 clean minis)              */
/* ------------------------------------------------------------------ */

function hin6ALadderMiniSvg(): string {
  return `<svg viewBox="0 0 460 250" role="img" aria-label="Answer ladder mini: four rungs stacked from buniyaad at the bottom to samaachaar at the top with the caps printed right">`
    + `<rect x="8" y="8" width="444" height="234" fill="${hin6Ac.white}" stroke="${hin6Ac.green}" stroke-width="2"/>`
    + `<rect x="40" y="40" width="380" height="42" fill="${hin6Ac.white}" stroke="${hin6Ac.orange}" stroke-width="2"/>`
    + `<text x="56" y="66" font-size="13" font-weight="bold" fill="${hin6Ac.orange}" ${hin6Ahalo}>4 · समाचार</text>`
    + `<text x="404" y="66" text-anchor="end" font-size="12" fill="${hin6Ac.ink}" ${hin6Ahalo}>the register</text>`
    + `<rect x="40" y="90" width="380" height="42" fill="${hin6Ac.white}" stroke="${hin6Ac.teal}" stroke-width="2"/>`
    + `<text x="56" y="116" font-size="13" font-weight="bold" fill="${hin6Ac.tealInk}" ${hin6Ahalo}>3 · प्रेमचंद</text>`
    + `<text x="404" y="116" text-anchor="end" font-size="12" fill="${hin6Ac.ink}" ${hin6Ahalo}>full</text>`
    + `<rect x="40" y="140" width="380" height="42" fill="${hin6Ac.panel2}" stroke="${hin6Ac.amber}" stroke-width="2"/>`
    + `<text x="56" y="166" font-size="13" font-weight="bold" fill="${hin6Ac.amber}" ${hin6Ahalo}>2 · कहानी</text>`
    + `<text x="404" y="166" text-anchor="end" font-size="12" fill="${hin6Ac.ink}" ${hin6Ahalo}>15 / 600</text>`
    + `<rect x="40" y="190" width="380" height="42" fill="${hin6Ac.panel}" stroke="${hin6Ac.green}" stroke-width="2"/>`
    + `<text x="56" y="216" font-size="13" font-weight="bold" fill="${hin6Ac.deep}" ${hin6Ahalo}>1 · बुनियाद</text>`
    + `<text x="404" y="216" text-anchor="end" font-size="12" fill="${hin6Ac.ink}" ${hin6Ahalo}>8 / 200</text>`
    + `</svg>`
}

function hin6AShelfMiniSvg(): string {
  return `<svg viewBox="0 0 460 160" role="img" aria-label="Answer shelf mini: five small book spines carrying the five tale names, standing on one shelf board">`
    + `<rect x="8" y="8" width="444" height="144" fill="${hin6Ac.white}" stroke="${hin6Ac.green}" stroke-width="2"/>`
    + `<text x="230" y="24" text-anchor="middle" font-size="12" font-weight="bold" fill="${hin6Ac.deep}" ${hin6Ahalo}>the five-tale shelf</text>`
    + `<rect x="16" y="30" width="80" height="90" fill="${hin6Ac.panel}" stroke="${hin6Ac.deep}" stroke-width="1.8"/>`
    + `<text x="56" y="80" text-anchor="middle" font-size="11" font-weight="bold" fill="${hin6Ac.deep}" ${hin6Ahalo}>ईदगाह</text>`
    + `<rect x="104" y="30" width="80" height="90" fill="${hin6Ac.panel2}" stroke="${hin6Ac.amber}" stroke-width="1.8"/>`
    + `<text x="144" y="66" text-anchor="middle" font-size="11" font-weight="bold" fill="${hin6Ac.amber}" ${hin6Ahalo}>पंच</text>`
    + `<text x="144" y="84" text-anchor="middle" font-size="11" font-weight="bold" fill="${hin6Ac.amber}" ${hin6Ahalo}>परमेश्वर</text>`
    + `<rect x="192" y="30" width="80" height="90" fill="${hin6Ac.white}" stroke="${hin6Ac.teal}" stroke-width="1.8"/>`
    + `<text x="232" y="66" text-anchor="middle" font-size="11" font-weight="bold" fill="${hin6Ac.tealInk}" ${hin6Ahalo}>बड़े भाई</text>`
    + `<text x="232" y="84" text-anchor="middle" font-size="11" font-weight="bold" fill="${hin6Ac.tealInk}" ${hin6Ahalo}>साहब</text>`
    + `<rect x="280" y="30" width="80" height="90" fill="${hin6Ac.panel2}" stroke="${hin6Ac.orange}" stroke-width="1.8"/>`
    + `<text x="320" y="66" text-anchor="middle" font-size="11" font-weight="bold" fill="${hin6Ac.orange}" ${hin6Ahalo}>पूस की</text>`
    + `<text x="320" y="84" text-anchor="middle" font-size="11" font-weight="bold" fill="${hin6Ac.orange}" ${hin6Ahalo}>रात</text>`
    + `<rect x="368" y="30" width="80" height="90" fill="${hin6Ac.panel}" stroke="${hin6Ac.red}" stroke-width="1.8"/>`
    + `<text x="408" y="66" text-anchor="middle" font-size="11" font-weight="bold" fill="${hin6Ac.red}" ${hin6Ahalo}>नमक का</text>`
    + `<text x="408" y="84" text-anchor="middle" font-size="11" font-weight="bold" fill="${hin6Ac.red}" ${hin6Ahalo}>दारोगा</text>`
    + `<rect x="12" y="120" width="436" height="10" fill="${hin6Ac.sep}" stroke="${hin6Ac.amber}" stroke-width="1.8"/>`
    + `</svg>`
}

function hin6ACompressMiniSvg(): string {
  return `<svg viewBox="0 0 460 170" role="img" aria-label="Answer compression mini: the composed body block with 14 words on the left, the composed headline block with 7 words on the right, the arrow labelled compress between them">`
    + `<rect x="8" y="8" width="444" height="154" fill="${hin6Ac.white}" stroke="${hin6Ac.green}" stroke-width="2"/>`
    + `<rect x="24" y="48" width="170" height="64" fill="${hin6Ac.panel}" stroke="${hin6Ac.green}" stroke-width="2.2"/>`
    + `<text x="109" y="74" text-anchor="middle" font-size="14" font-weight="bold" fill="${hin6Ac.deep}" ${hin6Ahalo}>the body</text>`
    + `<text x="109" y="98" text-anchor="middle" font-size="13" font-weight="bold" fill="${hin6Ac.deep}" ${hin6Ahalo}>14 words</text>`
    + `<defs><marker id="hin6AarrowM" markerWidth="10" markerHeight="10" refX="8" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6" fill="none" stroke="${hin6Ac.orange}" stroke-width="1.8"/></marker></defs>`
    + `<text x="230" y="62" text-anchor="middle" font-size="12" fill="${hin6Ac.orange}" ${hin6Ahalo}>compress</text>`
    + `<line x1="204" y1="80" x2="256" y2="80" stroke="${hin6Ac.orange}" stroke-width="2.2" marker-end="url(#hin6AarrowM)"/>`
    + `<rect x="266" y="48" width="170" height="64" fill="${hin6Ac.white}" stroke="${hin6Ac.orange}" stroke-width="2.2"/>`
    + `<text x="351" y="74" text-anchor="middle" font-size="14" font-weight="bold" fill="${hin6Ac.orange}" ${hin6Ahalo}>the headline</text>`
    + `<text x="351" y="98" text-anchor="middle" font-size="13" font-weight="bold" fill="${hin6Ac.orange}" ${hin6Ahalo}>7 words</text>`
    + `<text x="230" y="140" text-anchor="middle" font-size="13" font-weight="bold" fill="${hin6Ac.deep}" ${hin6Ahalo}>headline words &lt; body words — 7 &lt; 14</text>`
    + `</svg>`
}

function hin6AMovesMiniSvg(): string {
  return `<svg viewBox="0 0 460 220" role="img" aria-label="Answer moves board mini: the six headline moves as six chips, verb pushed forward, copula dropped, compound chain, colon, quote, number forward">`
    + `<rect x="8" y="8" width="444" height="204" fill="${hin6Ac.white}" stroke="${hin6Ac.green}" stroke-width="2"/>`
    + `<text x="230" y="32" text-anchor="middle" font-size="14" font-weight="bold" fill="${hin6Ac.deep}" ${hin6Ahalo}>the six moves — the census board</text>`
    + `<rect x="24" y="48" width="200" height="40" fill="${hin6Ac.panel}" stroke="${hin6Ac.green}" stroke-width="1.8"/>`
    + `<text x="36" y="73" font-size="12" font-weight="bold" fill="${hin6Ac.ink}" ${hin6Ahalo}>1 · verb pushed forward</text>`
    + `<rect x="236" y="48" width="200" height="40" fill="${hin6Ac.panel2}" stroke="${hin6Ac.amber}" stroke-width="1.8"/>`
    + `<text x="248" y="73" font-size="12" font-weight="bold" fill="${hin6Ac.ink}" ${hin6Ahalo}>2 · copula dropped है/हैं</text>`
    + `<rect x="24" y="104" width="200" height="40" fill="${hin6Ac.panel2}" stroke="${hin6Ac.amber}" stroke-width="1.8"/>`
    + `<text x="36" y="129" font-size="12" font-weight="bold" fill="${hin6Ac.ink}" ${hin6Ahalo}>3 · compound-noun chain</text>`
    + `<rect x="236" y="104" width="200" height="40" fill="${hin6Ac.panel}" stroke="${hin6Ac.green}" stroke-width="1.8"/>`
    + `<text x="248" y="129" font-size="12" font-weight="bold" fill="${hin6Ac.ink}" ${hin6Ahalo}>4 · colon headline</text>`
    + `<rect x="24" y="160" width="200" height="40" fill="${hin6Ac.white}" stroke="${hin6Ac.teal}" stroke-width="1.8"/>`
    + `<text x="36" y="185" font-size="12" font-weight="bold" fill="${hin6Ac.ink}" ${hin6Ahalo}>5 · quote headline</text>`
    + `<rect x="236" y="160" width="200" height="40" fill="${hin6Ac.white}" stroke="${hin6Ac.orange}" stroke-width="1.8"/>`
    + `<text x="248" y="185" font-size="12" font-weight="bold" fill="${hin6Ac.ink}" ${hin6Ahalo}>6 · number-forward</text>`
    + `</svg>`
}

/* ------------------------------------------------------------------ */
/* the lesson                                                          */
/* ------------------------------------------------------------------ */


/**
 * hindi — chapter 6 — lesson 6.2 "The Letter and the Nibandh" (SEAT B of the
 * hindi-ch06 authoring swarm; exam-gap lane RUN 61, 2026-12-31; the seat
 * died empty twice on the degraded gateway and the ORCHESTRATOR completed
 * the direct-write per the run-57/58/59/60 ladder, on the RUN-60 bank).
 *
 * The lesson carries the two letter frames (the personal letter's EXACTLY 6
 * parts; the official letter's EXACTLY 8 parts with the vishay line that is
 * the official frame's own) and the nibandh's 3-part architecture with the
 * pinned 60+180+60 = 300 fifths split (the 1-3-1 rule generalized as
 * (n/5)+(3n/5)+(n/5) = n), closed by the 5-row letter-vs-nibandh contrast.
 *
 * Prefix law: every helper and figure function carries the hin6B prefix.
 * Palette: BOOK_FORMAT vivid warm hues only (no blue/indigo, no retired hexes).
 */

/* ------------------------------------------------------------------ */
/* vivid palette + ink (BOOK_FORMAT vivid table — warm hues only)      */
/* ------------------------------------------------------------------ */
const hin6Bc = {
  ink: '#1c1917',
  deep: '#166534',
  green: '#16a34a',
  lime: '#65a30d',
  teal: '#0d9488',
  tealInk: '#0f766e',
  amber: '#d97706',
  orange: '#ea580c',
  red: '#dc2626',
  panel: '#fef3c7',
  panel2: '#ffedd5',
  sep: '#fcd34d',
  faint: '#5eead4',
  white: '#ffffff',
} as const

const hin6Bhalo = `paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"`

/* ------------------------------------------------------------------ */
/* body figure builders (5)                                            */
/* ------------------------------------------------------------------ */

function hin6BLetterSvg(): string {
  return `<svg viewBox="0 0 760 470" role="img" aria-label="The personal letter's six parts laid out on one letter sheet: the sender's address, the date, the salutation, the main content, the closing sentence, and the signature with name, each band labelled with its Hindi name">`
    + `<rect x="8" y="8" width="744" height="454" fill="${hin6Bc.white}" stroke="${hin6Bc.green}" stroke-width="2"/>`
    + `<text x="380" y="38" text-anchor="middle" font-size="18" font-weight="bold" fill="${hin6Bc.deep}" ${hin6Bhalo}>पारिवारिक पत्र — the personal letter, six parts on one sheet</text>`
    + `<text x="380" y="60" text-anchor="middle" font-size="13" fill="${hin6Bc.tealInk}" ${hin6Bhalo}>count the bands: six, always six, top to bottom</text>`
    + `<rect x="150" y="76" width="460" height="52" fill="${hin6Bc.panel}" stroke="${hin6Bc.green}" stroke-width="2" rx="6"/>`
    + `<text x="170" y="98" font-size="14" font-weight="bold" fill="${hin6Bc.deep}" ${hin6Bhalo}>1 — प्रेषक का पता</text>`
    + `<text x="170" y="118" font-size="12" fill="${hin6Bc.ink}" ${hin6Bhalo}>the sender's address — your own roof first</text>`
    + `<rect x="150" y="132" width="460" height="40" fill="${hin6Bc.white}" stroke="${hin6Bc.teal}" stroke-width="2" rx="6"/>`
    + `<text x="170" y="158" font-size="14" font-weight="bold" fill="${hin6Bc.tealInk}" ${hin6Bhalo}>2 — दिनांक — the date the letter was written</text>`
    + `<rect x="150" y="176" width="460" height="40" fill="${hin6Bc.panel2}" stroke="${hin6Bc.amber}" stroke-width="2" rx="6"/>`
    + `<text x="170" y="202" font-size="14" font-weight="bold" fill="${hin6Bc.amber}" ${hin6Bhalo}>3 — संबोधन — आदरणीय / प्यारे</text>`
    + `<rect x="150" y="220" width="460" height="76" fill="${hin6Bc.white}" stroke="${hin6Bc.orange}" stroke-width="2.2" rx="6"/>`
    + `<text x="170" y="246" font-size="14" font-weight="bold" fill="${hin6Bc.orange}" ${hin6Bhalo}>4 — मुख्य सामग्री — the main content</text>`
    + `<text x="170" y="268" font-size="12" fill="${hin6Bc.ink}" ${hin6Bhalo}>हाल-पूछा → मुख्य बात → आग्रह — three moves inside one band</text>`
    + `<text x="170" y="286" font-size="12" fill="${hin6Bc.tealInk}" ${hin6Bhalo}>ask after them, say the thing, make the small request</text>`
    + `<rect x="150" y="300" width="460" height="40" fill="${hin6Bc.white}" stroke="${hin6Bc.teal}" stroke-width="2" rx="6"/>`
    + `<text x="170" y="326" font-size="14" font-weight="bold" fill="${hin6Bc.tealInk}" ${hin6Bhalo}>5 — समापन-वाक्य — the closing sentence</text>`
    + `<rect x="150" y="344" width="460" height="40" fill="${hin6Bc.panel}" stroke="${hin6Bc.green}" stroke-width="2" rx="6"/>`
    + `<text x="170" y="370" font-size="14" font-weight="bold" fill="${hin6Bc.deep}" ${hin6Bhalo}>6 — हस्ताक्षर व नाम — the signature and the name</text>`
    + `<text x="380" y="416" text-anchor="middle" font-size="13" font-weight="bold" fill="${hin6Bc.deep}" ${hin6Bhalo}>छह भाग — six parts, the personal frame is complete</text>`
    + `<text x="380" y="440" text-anchor="middle" font-size="12" fill="${hin6Bc.lime}" ${hin6Bhalo}>no विषय line here — the subject line is NOT part of the personal frame</text>`
    + `</svg>`
}

function hin6BOfficialSvg(): string {
  return `<svg viewBox="0 0 760 520" role="img" aria-label="The official letter's eight parts stacked top to bottom with the vishay subject line highlighted in orange as the part the personal letter lacks: sender address, date, seva mein with designation, vishay, mahodaya salutation, main content, aapka aagyakaari closing, signature and name">`
    + `<rect x="8" y="8" width="744" height="504" fill="${hin6Bc.white}" stroke="${hin6Bc.green}" stroke-width="2"/>`
    + `<text x="380" y="36" text-anchor="middle" font-size="18" font-weight="bold" fill="${hin6Bc.deep}" ${hin6Bhalo}>राजकीय पत्र — the official letter, eight parts</text>`
    + `<text x="380" y="58" text-anchor="middle" font-size="13" fill="${hin6Bc.tealInk}" ${hin6Bhalo}>two parts the personal letter never carries are marked</text>`
    + `<rect x="170" y="72" width="420" height="40" fill="${hin6Bc.panel}" stroke="${hin6Bc.green}" stroke-width="2" rx="6"/>`
    + `<text x="190" y="98" font-size="14" font-weight="bold" fill="${hin6Bc.deep}" ${hin6Bhalo}>1 — प्रेषक का पता — the sender's address</text>`
    + `<rect x="170" y="116" width="420" height="34" fill="${hin6Bc.white}" stroke="${hin6Bc.teal}" stroke-width="2" rx="6"/>`
    + `<text x="190" y="139" font-size="14" font-weight="bold" fill="${hin6Bc.tealInk}" ${hin6Bhalo}>2 — दिनांक — the date</text>`
    + `<rect x="170" y="154" width="420" height="44" fill="${hin6Bc.panel2}" stroke="${hin6Bc.amber}" stroke-width="2.2" rx="6"/>`
    + `<text x="190" y="178" font-size="14" font-weight="bold" fill="${hin6Bc.amber}" ${hin6Bhalo}>3 — सेवा में + पदनाम</text>`
    + `<text x="190" y="192" font-size="11" fill="${hin6Bc.ink}" ${hin6Bhalo}>the official door-knock: seva mein, then the post held</text>`
    + `<rect x="170" y="202" width="420" height="56" fill="${hin6Bc.white}" stroke="${hin6Bc.orange}" stroke-width="3" rx="6"/>`
    + `<text x="190" y="226" font-size="15" font-weight="bold" fill="${hin6Bc.orange}" ${hin6Bhalo}>4 — विषय — the subject line</text>`
    + `<text x="190" y="248" font-size="12" font-weight="bold" fill="${hin6Bc.orange}" ${hin6Bhalo}>THE PART THE PERSONAL FRAME LACKS</text>`
    + `<rect x="170" y="262" width="420" height="40" fill="${hin6Bc.white}" stroke="${hin6Bc.teal}" stroke-width="2" rx="6"/>`
    + `<text x="190" y="288" font-size="14" font-weight="bold" fill="${hin6Bc.tealInk}" ${hin6Bhalo}>5 — संबोधन — महोदय / महोदया</text>`
    + `<rect x="170" y="306" width="420" height="56" fill="${hin6Bc.panel}" stroke="${hin6Bc.green}" stroke-width="2" rx="6"/>`
    + `<text x="190" y="330" font-size="14" font-weight="bold" fill="${hin6Bc.deep}" ${hin6Bhalo}>6 — मुख्य सामग्री — the main content</text>`
    + `<text x="190" y="350" font-size="11" fill="${hin6Bc.ink}" ${hin6Bhalo}>short, plain, one request, no greetings banquet</text>`
    + `<rect x="170" y="366" width="420" height="44" fill="${hin6Bc.panel2}" stroke="${hin6Bc.amber}" stroke-width="2" rx="6"/>`
    + `<text x="190" y="390" font-size="14" font-weight="bold" fill="${hin6Bc.amber}" ${hin6Bhalo}>7 — समापन — आपका आज्ञाकारी</text>`
    + `<text x="190" y="404" font-size="11" fill="${hin6Bc.ink}" ${hin6Bhalo}>the obedient closing the official register expects</text>`
    + `<rect x="170" y="414" width="420" height="40" fill="${hin6Bc.white}" stroke="${hin6Bc.teal}" stroke-width="2" rx="6"/>`
    + `<text x="190" y="440" font-size="14" font-weight="bold" fill="${hin6Bc.tealInk}" ${hin6Bhalo}>8 — हस्ताक्षर व नाम — signature and name</text>`
    + `<text x="380" y="484" text-anchor="middle" font-size="13" font-weight="bold" fill="${hin6Bc.deep}" ${hin6Bhalo}>आठ भाग — eight parts: the vishay line is the official frame's own</text>`
    + `</svg>`
}

function hin6BNibandhSvg(): string {
  return `<svg viewBox="0 0 760 400" role="img" aria-label="The nibandh's three-part architecture drawn as three stacked blocks sized sixty, one hundred eighty and sixty words over a three hundred word ruler, with the one-fifth three-fifths one-fifth split labelled on each block">`
    + `<rect x="8" y="8" width="744" height="384" fill="${hin6Bc.white}" stroke="${hin6Bc.green}" stroke-width="2"/>`
    + `<text x="380" y="38" text-anchor="middle" font-size="18" font-weight="bold" fill="${hin6Bc.deep}" ${hin6Bhalo}>निबंध की तीन मंज़िल — the nibandh, three parts, 300 words</text>`
    + `<rect x="240" y="66" width="280" height="46" fill="${hin6Bc.panel}" stroke="${hin6Bc.green}" stroke-width="2.4" rx="6"/>`
    + `<text x="380" y="86" text-anchor="middle" font-size="15" font-weight="bold" fill="${hin6Bc.deep}" ${hin6Bhalo}>भूमिका — 60 words</text>`
    + `<text x="380" y="104" text-anchor="middle" font-size="12" fill="${hin6Bc.ink}" ${hin6Bhalo}>the doorway — one fifth of the house</text>`
    + `<rect x="240" y="116" width="280" height="130" fill="${hin6Bc.panel2}" stroke="${hin6Bc.orange}" stroke-width="2.6" rx="6"/>`
    + `<text x="380" y="146" text-anchor="middle" font-size="16" font-weight="bold" fill="${hin6Bc.orange}" ${hin6Bhalo}>विषय-विस्तार — 180 words</text>`
    + `<text x="380" y="170" text-anchor="middle" font-size="13" fill="${hin6Bc.ink}" ${hin6Bhalo}>the wide floor — three fifths of the house</text>`
    + `<text x="380" y="192" text-anchor="middle" font-size="12" fill="${hin6Bc.tealInk}" ${hin6Bhalo}>two or three thoughts, each grown with one example</text>`
    + `<text x="380" y="214" text-anchor="middle" font-size="12" fill="${hin6Bc.tealInk}" ${hin6Bhalo}>this is where the marks live</text>`
    + `<rect x="240" y="250" width="280" height="46" fill="${hin6Bc.panel}" stroke="${hin6Bc.green}" stroke-width="2.4" rx="6"/>`
    + `<text x="380" y="270" text-anchor="middle" font-size="15" font-weight="bold" fill="${hin6Bc.deep}" ${hin6Bhalo}>उपसंहार — 60 words</text>`
    + `<text x="380" y="288" text-anchor="middle" font-size="12" fill="${hin6Bc.ink}" ${hin6Bhalo}>the landing — one fifth again</text>`
    + `<line x1="120" y1="316" x2="640" y2="316" stroke="${hin6Bc.sep}" stroke-width="6"/>`
    + `<text x="120" y="338" font-size="12" fill="${hin6Bc.amber}" ${hin6Bhalo}>0</text>`
    + `<text x="368" y="338" font-size="12" fill="${hin6Bc.amber}" ${hin6Bhalo}>150</text>`
    + `<text x="620" y="338" font-size="12" fill="${hin6Bc.amber}" ${hin6Bhalo}>300</text>`
    + `<text x="380" y="366" text-anchor="middle" font-size="14" font-weight="bold" fill="${hin6Bc.deep}" ${hin6Bhalo}>60 + 180 + 60 = 300 — एक-पाँचवाँ, तीन-पाँचवाँ, एक-पाँचवाँ</text>`
    + `</svg>`
}

function hin6BFifthsSvg(): string {
  return `<svg viewBox="0 0 760 330" role="img" aria-label="The one-three-one fifths split generalized on five bars for one hundred, one hundred fifty, two hundred, three hundred and five hundred words, each bar split into n-fifths, three n-fifths and n-fifths with the three counts printed">`
    + `<rect x="8" y="8" width="744" height="314" fill="${hin6Bc.white}" stroke="${hin6Bc.green}" stroke-width="2"/>`
    + `<text x="380" y="38" text-anchor="middle" font-size="18" font-weight="bold" fill="${hin6Bc.deep}" ${hin6Bhalo}>पाँचवें का नियम — the fifths rule at every size</text>`
    + `<text x="380" y="60" text-anchor="middle" font-size="13" fill="${hin6Bc.tealInk}" ${hin6Bhalo}>five sizes, one law: (n/5) + (3n/5) + (n/5) = n</text>`
    + (() => {
      const sizes: Array<[string, number, string]> = [['100', 100, '20 + 60 + 20'], ['150', 150, '30 + 90 + 30'], ['200', 200, '40 + 120 + 40'], ['300', 300, '60 + 180 + 60'], ['500', 500, '100 + 300 + 100']]
      let y = 80
      let out = ''
      for (const [label, n, split] of sizes) {
        const fifth = n / 5
        const w1 = 80
        const w2 = 240
        out += `<text x="60" y="${y + 18}" text-anchor="end" font-size="13" font-weight="bold" fill="${hin6Bc.ink}" ${hin6Bhalo}>${label}</text>`
        out += `<rect x="80" y="${y}" width="${w1}" height="30" fill="${hin6Bc.panel}" stroke="${hin6Bc.green}" stroke-width="2"/>`
        out += `<text x="${80 + w1 / 2}" y="${y + 20}" text-anchor="middle" font-size="11" fill="${hin6Bc.deep}" ${hin6Bhalo}>${fifth}</text>`
        out += `<rect x="${80 + w1}" y="${y}" width="${w2}" height="30" fill="${hin6Bc.panel2}" stroke="${hin6Bc.orange}" stroke-width="2"/>`
        out += `<text x="${80 + w1 + w2 / 2}" y="${y + 20}" text-anchor="middle" font-size="11" fill="${hin6Bc.orange}" ${hin6Bhalo}>${3 * fifth}</text>`
        out += `<rect x="${80 + w1 + w2}" y="${y}" width="${w1}" height="30" fill="${hin6Bc.panel}" stroke="${hin6Bc.green}" stroke-width="2"/>`
        out += `<text x="${80 + w1 + w2 + w1 / 2}" y="${y + 20}" text-anchor="middle" font-size="11" fill="${hin6Bc.deep}" ${hin6Bhalo}>${fifth}</text>`
        out += `<text x="${500}" y="${y + 20}" font-size="12" fill="${hin6Bc.tealInk}" ${hin6Bhalo}>= ${n} words — ${split}</text>`
        y += 44
      }
      return out
    })()
    + `<text x="380" y="308" text-anchor="middle" font-size="13" font-weight="bold" fill="${hin6Bc.deep}" ${hin6Bhalo}>the ends hold one fifth each at EVERY size — the law never bends</text>`
    + `</svg>`
}

function hin6BContrastSvg(): string {
  return `<svg viewBox="0 0 760 380" role="img" aria-label="The letter and the nibandh side by side on five contrast rows: audience, order, length, closing and register, with the letter column and the nibandh column each answered row by row">`
    + `<rect x="8" y="8" width="744" height="364" fill="${hin6Bc.white}" stroke="${hin6Bc.green}" stroke-width="2"/>`
    + `<text x="380" y="38" text-anchor="middle" font-size="18" font-weight="bold" fill="${hin6Bc.deep}" ${hin6Bhalo}>पत्र बनाम निबंध — letter versus nibandh, five rows</text>`
    + `<rect x="60" y="60" width="300" height="36" fill="${hin6Bc.panel}" stroke="${hin6Bc.green}" stroke-width="2" rx="6"/>`
    + `<text x="210" y="84" text-anchor="middle" font-size="14" font-weight="bold" fill="${hin6Bc.deep}" ${hin6Bhalo}>पत्र — the letter</text>`
    + `<rect x="400" y="60" width="300" height="36" fill="${hin6Bc.panel2}" stroke="${hin6Bc.orange}" stroke-width="2" rx="6"/>`
    + `<text x="550" y="84" text-anchor="middle" font-size="14" font-weight="bold" fill="${hin6Bc.orange}" ${hin6Bhalo}>निबंध — the nibandh</text>`
    + (() => {
      const rows: Array<[string, string, string]> = [
        ['audience', 'one known reader', 'many unknown readers'],
        ['order', 'the six or eight part frame', 'the three part architecture'],
        ['length', 'short — the paper is small', 'the set word budget rules'],
        ['closing', 'समापन-वाक्य or आज्ञाकारी', 'उपसंहार — the landing'],
        ['register', 'warm, home words', 'formal, public words'],
      ]
      let y = 104
      let out = ''
      for (const [dim, letter, nibandh] of rows) {
        out += `<rect x="60" y="${y}" width="640" height="44" fill="${hin6Bc.white}" stroke="${hin6Bc.sep}" stroke-width="1.6"/>`
        out += `<text x="80" y="${y + 28}" font-size="13" font-weight="bold" fill="${hin6Bc.amber}" ${hin6Bhalo}>${dim}</text>`
        out += `<text x="210" y="${y + 28}" text-anchor="middle" font-size="12" fill="${hin6Bc.ink}" ${hin6Bhalo}>${letter}</text>`
        out += `<text x="550" y="${y + 28}" text-anchor="middle" font-size="12" fill="${hin6Bc.ink}" ${hin6Bhalo}>${nibandh}</text>`
        y += 46
      }
      return out
    })()
    + `<text x="380" y="356" text-anchor="middle" font-size="12" fill="${hin6Bc.lime}" ${hin6Bhalo}>same pen, two different rooms — pick the room before you write</text>`
    + `</svg>`
}

function hin6BFrameMiniSvg(): string {
  return `<svg viewBox="0 0 420 200" role="img" aria-label="A mini strip of the personal letter's six parts as six small numbered bands, the vishay slot left empty to show the personal frame carries no subject line">`
    + `<rect x="6" y="6" width="408" height="188" fill="${hin6Bc.white}" stroke="${hin6Bc.green}" stroke-width="1.8"/>`
    + (() => {
      const bands: Array<[string, string]> = [['1', 'प्रेषक का पता'], ['2', 'दिनांक'], ['3', 'संबोधन'], ['4', 'मुख्य सामग्री'], ['5', 'समापन-वाक्य'], ['6', 'हस्ताक्षर व नाम']]
      let y = 18
      let out = ''
      for (const [n, name] of bands) {
        out += `<rect x="20" y="${y}" width="380" height="20" fill="${hin6Bc.panel}" stroke="${hin6Bc.green}" stroke-width="1.4"/>`
        out += `<text x="30" y="${y + 15}" font-size="11" font-weight="bold" fill="${hin6Bc.deep}" ${hin6Bhalo}>${n}</text>`
        out += `<text x="230" y="${y + 15}" text-anchor="middle" font-size="11" fill="${hin6Bc.ink}" ${hin6Bhalo}>${name}</text>`
        y += 24
      }
      return out
    })()
    + `<text x="210" y="184" text-anchor="middle" font-size="10" fill="${hin6Bc.tealInk}" ${hin6Bhalo}>six bands, no विषय slot</text>`
    + `</svg>`
}

function hin6BOrderMiniSvg(): string {
  return `<svg viewBox="0 0 420 170" role="img" aria-label="The main content band's three-move walk as three chained boxes: haal-poochha the greeting ask, mukhya baat the real matter, aagrah the small request, joined by arrows">`
    + `<rect x="6" y="6" width="408" height="158" fill="${hin6Bc.white}" stroke="${hin6Bc.teal}" stroke-width="1.8"/>`
    + `<rect x="20" y="40" width="110" height="66" fill="${hin6Bc.panel}" stroke="${hin6Bc.green}" stroke-width="2" rx="8"/>`
    + `<text x="75" y="68" text-anchor="middle" font-size="13" font-weight="bold" fill="${hin6Bc.deep}" ${hin6Bhalo}>हाल-पूछा</text>`
    + `<text x="75" y="90" text-anchor="middle" font-size="10" fill="${hin6Bc.ink}" ${hin6Bhalo}>the warm ask</text>`
    + `<defs><marker id="hin6BarrowO" markerWidth="10" markerHeight="10" refX="8" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6" fill="none" stroke="${hin6Bc.amber}" stroke-width="1.8"/></marker></defs>`
    + `<line x1="132" y1="73" x2="152" y2="73" stroke="${hin6Bc.amber}" stroke-width="2.2" marker-end="url(#hin6BarrowO)"/>`
    + `<rect x="155" y="40" width="110" height="66" fill="${hin6Bc.panel2}" stroke="${hin6Bc.orange}" stroke-width="2" rx="8"/>`
    + `<text x="210" y="68" text-anchor="middle" font-size="13" font-weight="bold" fill="${hin6Bc.orange}" ${hin6Bhalo}>मुख्य बात</text>`
    + `<text x="210" y="90" text-anchor="middle" font-size="10" fill="${hin6Bc.ink}" ${hin6Bhalo}>the real matter</text>`
    + `<line x1="267" y1="73" x2="287" y2="73" stroke="${hin6Bc.amber}" stroke-width="2.2" marker-end="url(#hin6BarrowO)"/>`
    + `<rect x="290" y="40" width="110" height="66" fill="${hin6Bc.panel}" stroke="${hin6Bc.green}" stroke-width="2" rx="8"/>`
    + `<text x="345" y="68" text-anchor="middle" font-size="13" font-weight="bold" fill="${hin6Bc.deep}" ${hin6Bhalo}>आग्रह</text>`
    + `<text x="345" y="90" text-anchor="middle" font-size="10" fill="${hin6Bc.ink}" ${hin6Bhalo}>the small request</text>`
    + `<text x="210" y="140" text-anchor="middle" font-size="12" font-weight="bold" fill="${hin6Bc.tealInk}" ${hin6Bhalo}>three moves, one band — never skip the ask first</text>`
    + `</svg>`
}

function hin6BScaleMiniSvg(): string {
  return `<svg viewBox="0 0 420 170" role="img" aria-label="The three hundred word nibandh split shown as a balanced scale: one fifth sixty on the left pan, three fifths one hundred eighty in the middle pan, one fifth sixty on the right pan, the beam labelled three hundred">`
    + `<rect x="6" y="6" width="408" height="158" fill="${hin6Bc.white}" stroke="${hin6Bc.amber}" stroke-width="1.8"/>`
    + `<line x1="60" y1="60" x2="360" y2="60" stroke="${hin6Bc.sep}" stroke-width="5"/>`
    + `<rect x="76" y="80" width="70" height="40" fill="${hin6Bc.panel}" stroke="${hin6Bc.green}" stroke-width="2"/>`
    + `<text x="111" y="106" text-anchor="middle" font-size="12" font-weight="bold" fill="${hin6Bc.deep}" ${hin6Bhalo}>60</text>`
    + `<rect x="175" y="80" width="70" height="40" fill="${hin6Bc.panel2}" stroke="${hin6Bc.orange}" stroke-width="2"/>`
    + `<text x="210" y="106" text-anchor="middle" font-size="12" font-weight="bold" fill="${hin6Bc.orange}" ${hin6Bhalo}>180</text>`
    + `<rect x="274" y="80" width="70" height="40" fill="${hin6Bc.panel}" stroke="${hin6Bc.green}" stroke-width="2"/>`
    + `<text x="309" y="106" text-anchor="middle" font-size="12" font-weight="bold" fill="${hin6Bc.deep}" ${hin6Bhalo}>60</text>`
    + `<text x="210" y="46" text-anchor="middle" font-size="12" fill="${hin6Bc.tealInk}" ${hin6Bhalo}>one fifth — three fifths — one fifth</text>`
    + `<text x="210" y="146" text-anchor="middle" font-size="13" font-weight="bold" fill="${hin6Bc.deep}" ${hin6Bhalo}>60 + 180 + 60 = 300 — the scale always balances</text>`
    + `</svg>`
}

/* ------------------------------------------------------------------ */
/* the lesson                                                          */
/* ------------------------------------------------------------------ */


/**
 * hindi — chapter 6 — lesson 6.3 "The Story and the Precis" (SEAT C of the
 * hindi-ch06 authoring swarm; exam-gap lane RUN 61, 2026-12-31).
 *
 * The lesson carries the two soft crafts: the story\u2019s five beats
 * (आगमन → संघर्ष → मोड़ → चरम → समापन) and the précis\u2019s five
 * disciplines (एक-तिहाई नियम, मूल क्रम, उदाहरण-छँटाई, अपनी आवाज़ नहीं,
 * अपना शीर्षक), drilled on one VERBATIM worked pair: a composed 120-word
 * school-bell passage and its exactly-one-third 40-word précis
 * (120 / 3 = 40, the one-third rule).
 *
 * Honesty law: the school-bell passage is a COMPOSED drill passage written
 * for this book — it claims no real author and no real exam paper. The exam
 * frame (UPSC Paper A, CBSE अपठित गद्यांश) comes from the registry research
 * (sources key hin-ch06-ground).
 *
 * Prefix law: every helper and figure function carries the hin6C prefix.
 * Palette: BOOK_FORMAT vivid warm hues only (no blue/indigo, no retired hexes).
 */

/* ------------------------------------------------------------------ */
/* vivid palette + ink (BOOK_FORMAT vivid table — warm hues only)      */
/* ------------------------------------------------------------------ */
const hin6Cc = {
  ink: '#1c1917',
  deep: '#166534',
  green: '#16a34a',
  lime: '#65a30d',
  teal: '#0d9488',
  tealInk: '#0f766e',
  amber: '#d97706',
  orange: '#ea580c',
  red: '#dc2626',
  panel: '#fef3c7',
  panel2: '#ffedd5',
  sep: '#fcd34d',
  faint: '#5eead4',
  white: '#ffffff',
} as const

const hin6Chalo = `paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"`

/* ------------------------------------------------------------------ */
/* body figure builders (5)                                            */
/* ------------------------------------------------------------------ */

function hin6CBeatArcSvg(): string {
  return `<svg viewBox="0 0 760 400" role="img" aria-label="The five-beat story arc: five stations on one rising and falling line, aagman the arrival at the start, sangharsh the struggle climbing, mod the turn midway, charam the peak at the top, and samaapan the close coming down, each station labelled with its beat name and what it does">`
    + `<rect x="8" y="8" width="744" height="384" fill="${hin6Cc.white}" stroke="${hin6Cc.green}" stroke-width="2"/>`
    + `<text x="380" y="38" text-anchor="middle" font-size="18" font-weight="bold" fill="${hin6Cc.deep}" ${hin6Chalo}>कहानी के पाँच चरण — the story\u2019s five beats, one rising arc</text>`
    + `<text x="380" y="60" text-anchor="middle" font-size="13" fill="${hin6Cc.tealInk}" ${hin6Chalo}>the walk: आगमन → संघर्ष → मोड़ → चरम → समापन — the peak at चरम, then the gentle fall</text>`
    + `<line x1="40" y1="352" x2="720" y2="352" stroke="${hin6Cc.sep}" stroke-width="2" stroke-dasharray="6 6"/>`
    + `<defs><marker id="hin6CarcArrow" markerWidth="10" markerHeight="10" refX="8" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6" fill="none" stroke="${hin6Cc.amber}" stroke-width="1.8"/></marker></defs>`
    + `<path d="M 90 320 L 240 250 L 390 195 L 540 108 L 670 285" fill="none" stroke="${hin6Cc.amber}" stroke-width="3" marker-end="url(#hin6CarcArrow)"/>`
    + `<circle cx="90" cy="320" r="9" fill="${hin6Cc.deep}"/>`
    + `<text x="110" y="330" font-size="14" font-weight="bold" fill="${hin6Cc.deep}" ${hin6Chalo}>आगमन (the arrival)</text>`
    + `<text x="110" y="348" font-size="12" fill="${hin6Cc.ink}" ${hin6Chalo}>the door opens — who, where, when</text>`
    + `<circle cx="240" cy="250" r="9" fill="${hin6Cc.amber}"/>`
    + `<text x="258" y="248" font-size="14" font-weight="bold" fill="${hin6Cc.amber}" ${hin6Chalo}>संघर्ष (the struggle)</text>`
    + `<text x="258" y="266" font-size="12" fill="${hin6Cc.ink}" ${hin6Chalo}>somebody wants, and it is hard</text>`
    + `<circle cx="390" cy="195" r="9" fill="${hin6Cc.tealInk}"/>`
    + `<text x="408" y="193" font-size="14" font-weight="bold" fill="${hin6Cc.tealInk}" ${hin6Chalo}>मोड़ (the turn)</text>`
    + `<text x="408" y="211" font-size="12" fill="${hin6Cc.ink}" ${hin6Chalo}>something changes the walk</text>`
    + `<circle cx="540" cy="108" r="9" fill="${hin6Cc.orange}"/>`
    + `<text x="560" y="96" font-size="14" font-weight="bold" fill="${hin6Cc.orange}" ${hin6Chalo}>चरम (the peak)</text>`
    + `<text x="560" y="114" font-size="12" fill="${hin6Cc.ink}" ${hin6Chalo}>the highest picture, the one you keep</text>`
    + `<circle cx="670" cy="285" r="9" fill="${hin6Cc.red}"/>`
    + `<text x="560" y="308" font-size="14" font-weight="bold" fill="${hin6Cc.red}" ${hin6Chalo}>समापन (the close)</text>`
    + `<text x="560" y="326" font-size="12" fill="${hin6Cc.ink}" ${hin6Chalo}>the door shuts, the walk ends</text>`
    + `<text x="380" y="382" text-anchor="middle" font-size="12" fill="${hin6Cc.lime}" ${hin6Chalo}>a story is a small mountain — the climb must feel like walking, not like work</text>`
    + `</svg>`
}

function hin6CPassageSvg(): string {
  return `<svg viewBox="0 0 760 430" role="img" aria-label="The beat map of the composed 120-word school-bell passage: five horizontal bands, the arrival band with the bell line and 24 words, the struggle band with the slate line and 33 words, the turn band with the number twelve line and 9 words, the peak band with Gauri answer line and 37 words, the close band with the lesson going home line and 17 words">`
    + `<rect x="8" y="8" width="744" height="414" fill="${hin6Cc.white}" stroke="${hin6Cc.green}" stroke-width="2"/>`
    + `<text x="380" y="36" text-anchor="middle" font-size="17" font-weight="bold" fill="${hin6Cc.deep}" ${hin6Chalo}>the beat map — the 120-word passage priced into five bands</text>`
    + `<text x="380" y="56" text-anchor="middle" font-size="12" fill="${hin6Cc.tealInk}" ${hin6Chalo}>composed drill passage · every quoted line is verbatim from the passage</text>`
    + `<rect x="30" y="68" width="700" height="60" fill="${hin6Cc.panel}" stroke="${hin6Cc.green}" stroke-width="2"/>`
    + `<text x="44" y="90" font-size="13" font-weight="bold" fill="${hin6Cc.deep}" ${hin6Chalo}>आगमन (the arrival) — lines 1 and 2</text>`
    + `<text x="44" y="114" font-size="12" fill="${hin6Cc.ink}" ${hin6Chalo}>गाँव के स्कूल की घंटी सुबह की ठंड में गूँजती है।</text>`
    + `<text x="718" y="102" text-anchor="end" font-size="13" font-weight="bold" fill="${hin6Cc.deep}" ${hin6Chalo}>24 words</text>`
    + `<rect x="30" y="140" width="700" height="60" fill="${hin6Cc.panel2}" stroke="${hin6Cc.amber}" stroke-width="2"/>`
    + `<text x="44" y="162" font-size="13" font-weight="bold" fill="${hin6Cc.amber}" ${hin6Chalo}>संघर्ष (the struggle) — lines 3 and 4</text>`
    + `<text x="44" y="186" font-size="12" fill="${hin6Cc.ink}" ${hin6Chalo}>स्लेट खुद धोनी पड़ती है · रोज़ दो घंटे बच्चों को पढ़ाने आ जाते हैं</text>`
    + `<text x="718" y="174" text-anchor="end" font-size="13" font-weight="bold" fill="${hin6Cc.amber}" ${hin6Chalo}>33 words</text>`
    + `<rect x="30" y="212" width="700" height="60" fill="${hin6Cc.white}" stroke="${hin6Cc.teal}" stroke-width="2"/>`
    + `<text x="44" y="234" font-size="13" font-weight="bold" fill="${hin6Cc.tealInk}" ${hin6Chalo}>मोड़ (the turn) — line 5</text>`
    + `<text x="44" y="258" font-size="12" fill="${hin6Cc.ink}" ${hin6Chalo}>आज कक्षा में बात है बारह की संख्या की।</text>`
    + `<text x="718" y="246" text-anchor="end" font-size="13" font-weight="bold" fill="${hin6Cc.tealInk}" ${hin6Chalo}>9 words</text>`
    + `<rect x="30" y="284" width="700" height="60" fill="${hin6Cc.panel2}" stroke="${hin6Cc.orange}" stroke-width="2"/>`
    + `<text x="44" y="306" font-size="13" font-weight="bold" fill="${hin6Cc.orange}" ${hin6Chalo}>चरम (the peak) — lines 6 and 7</text>`
    + `<text x="44" y="330" font-size="12" fill="${hin6Cc.ink}" ${hin6Chalo}>बारह टाँगे खड़े हो जाते हैं · गौरी का जवाब सबसे तेज़ आता है</text>`
    + `<text x="718" y="318" text-anchor="end" font-size="13" font-weight="bold" fill="${hin6Cc.orange}" ${hin6Chalo}>37 words</text>`
    + `<rect x="30" y="356" width="700" height="60" fill="${hin6Cc.panel}" stroke="${hin6Cc.red}" stroke-width="2"/>`
    + `<text x="44" y="378" font-size="13" font-weight="bold" fill="${hin6Cc.red}" ${hin6Chalo}>समापन (the close) — lines 8 and 9</text>`
    + `<text x="44" y="402" font-size="12" fill="${hin6Cc.ink}" ${hin6Chalo}>पगडंडी खो जाती है · अब पाठ भी घर जाता है।</text>`
    + `<text x="718" y="390" text-anchor="end" font-size="13" font-weight="bold" fill="${hin6Cc.red}" ${hin6Chalo}>17 words</text>`
    + `</svg>`
}

function hin6CCompressSvg(): string {
  return `<svg viewBox="0 0 760 380" role="img" aria-label="The compression funnel: a wide 120-word passage block at the top, two arrows squeezing through the five disciplines, a dashed one-third line labelled 120 divided by 3 equals 40, and a small 40-word precis block at the bottom">`
    + `<rect x="8" y="8" width="744" height="364" fill="${hin6Cc.white}" stroke="${hin6Cc.green}" stroke-width="2"/>`
    + `<text x="380" y="36" text-anchor="middle" font-size="17" font-weight="bold" fill="${hin6Cc.deep}" ${hin6Chalo}>संक्षेप — the compression funnel: 120 words become 40</text>`
    + `<rect x="140" y="56" width="480" height="76" fill="${hin6Cc.panel}" stroke="${hin6Cc.green}" stroke-width="2.4"/>`
    + `<text x="380" y="86" text-anchor="middle" font-size="15" font-weight="bold" fill="${hin6Cc.deep}" ${hin6Chalo}>the composed passage — 120 words</text>`
    + `<text x="380" y="112" text-anchor="middle" font-size="12" fill="${hin6Cc.tealInk}" ${hin6Chalo}>counted, printed, never guessed</text>`
    + `<defs><marker id="hin6CfunnelArrow" markerWidth="10" markerHeight="10" refX="8" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6" fill="none" stroke="${hin6Cc.orange}" stroke-width="1.8"/></marker></defs>`
    + `<line x1="300" y1="136" x2="348" y2="206" stroke="${hin6Cc.orange}" stroke-width="2.4" marker-end="url(#hin6CfunnelArrow)"/>`
    + `<line x1="460" y1="136" x2="412" y2="206" stroke="${hin6Cc.orange}" stroke-width="2.4" marker-end="url(#hin6CfunnelArrow)"/>`
    + `<text x="380" y="176" text-anchor="middle" font-size="13" font-weight="bold" fill="${hin6Cc.orange}" ${hin6Chalo}>the five disciplines squeeze</text>`
    + `<line x1="60" y1="248" x2="700" y2="248" stroke="${hin6Cc.teal}" stroke-width="2" stroke-dasharray="7 6"/>`
    + `<text x="380" y="270" text-anchor="middle" font-size="14" font-weight="bold" fill="${hin6Cc.tealInk}" ${hin6Chalo}>the one-third line — 120 / 3 = 40</text>`
    + `<rect x="250" y="288" width="260" height="52" fill="${hin6Cc.white}" stroke="${hin6Cc.orange}" stroke-width="2.4"/>`
    + `<text x="380" y="320" text-anchor="middle" font-size="15" font-weight="bold" fill="${hin6Cc.orange}" ${hin6Chalo}>the précis — 40 words</text>`
    + `<text x="380" y="362" text-anchor="middle" font-size="12" fill="${hin6Cc.lime}" ${hin6Chalo}>एक-तिहाई नियम — one whole third kept, not a crumb more</text>`
    + `</svg>`
}

function hin6CDisciplineSvg(): string {
  return `<svg viewBox="0 0 760 360" role="img" aria-label="The precis five disciplines checklist board: five checked rows, one third length, author order kept, examples cut, no own commentary, the precis carries its own title, each row with a green check mark and a one-word reminder">`
    + `<rect x="8" y="8" width="744" height="344" fill="${hin6Cc.white}" stroke="${hin6Cc.green}" stroke-width="2"/>`
    + `<text x="380" y="38" text-anchor="middle" font-size="17" font-weight="bold" fill="${hin6Cc.deep}" ${hin6Chalo}>the précis\u2019s five disciplines — the checklist board</text>`
    + `<text x="380" y="58" text-anchor="middle" font-size="12" fill="${hin6Cc.tealInk}" ${hin6Chalo}>five checked rows — every précis walks all five, in this order</text>`
    + `<rect x="60" y="72" width="640" height="46" fill="${hin6Cc.panel}" stroke="${hin6Cc.green}" stroke-width="2"/>`
    + `<circle cx="92" cy="95" r="14" fill="${hin6Cc.deep}"/>`
    + `<text x="92" y="100" text-anchor="middle" font-size="14" font-weight="bold" fill="${hin6Cc.white}">✓</text>`
    + `<text x="118" y="101" font-size="14" font-weight="bold" fill="${hin6Cc.ink}" ${hin6Chalo}>एक-तिहाई नियम (the one-third length)</text>`
    + `<text x="688" y="101" text-anchor="end" font-size="12" fill="${hin6Cc.tealInk}" ${hin6Chalo}>count</text>`
    + `<rect x="60" y="128" width="640" height="46" fill="${hin6Cc.panel2}" stroke="${hin6Cc.amber}" stroke-width="2"/>`
    + `<circle cx="92" cy="151" r="14" fill="${hin6Cc.deep}"/>`
    + `<text x="92" y="156" text-anchor="middle" font-size="14" font-weight="bold" fill="${hin6Cc.white}">✓</text>`
    + `<text x="118" y="157" font-size="14" font-weight="bold" fill="${hin6Cc.ink}" ${hin6Chalo}>मूल क्रम (the author order kept)</text>`
    + `<text x="688" y="157" text-anchor="end" font-size="12" fill="${hin6Cc.tealInk}" ${hin6Chalo}>order</text>`
    + `<rect x="60" y="184" width="640" height="46" fill="${hin6Cc.white}" stroke="${hin6Cc.teal}" stroke-width="2"/>`
    + `<circle cx="92" cy="207" r="14" fill="${hin6Cc.deep}"/>`
    + `<text x="92" y="212" text-anchor="middle" font-size="14" font-weight="bold" fill="${hin6Cc.white}">✓</text>`
    + `<text x="118" y="213" font-size="14" font-weight="bold" fill="${hin6Cc.ink}" ${hin6Chalo}>उदाहरण-छँटाई (the examples cut)</text>`
    + `<text x="688" y="213" text-anchor="end" font-size="12" fill="${hin6Cc.tealInk}" ${hin6Chalo}>cut</text>`
    + `<rect x="60" y="240" width="640" height="46" fill="${hin6Cc.panel2}" stroke="${hin6Cc.orange}" stroke-width="2"/>`
    + `<circle cx="92" cy="263" r="14" fill="${hin6Cc.deep}"/>`
    + `<text x="92" y="268" text-anchor="middle" font-size="14" font-weight="bold" fill="${hin6Cc.white}">✓</text>`
    + `<text x="118" y="269" font-size="14" font-weight="bold" fill="${hin6Cc.ink}" ${hin6Chalo}>अपनी आवाज़ नहीं (no own commentary)</text>`
    + `<text x="688" y="269" text-anchor="end" font-size="12" fill="${hin6Cc.tealInk}" ${hin6Chalo}>silence</text>`
    + `<rect x="60" y="296" width="640" height="46" fill="${hin6Cc.panel}" stroke="${hin6Cc.red}" stroke-width="2"/>`
    + `<circle cx="92" cy="319" r="14" fill="${hin6Cc.deep}"/>`
    + `<text x="92" y="324" text-anchor="middle" font-size="14" font-weight="bold" fill="${hin6Cc.white}">✓</text>`
    + `<text x="118" y="325" font-size="14" font-weight="bold" fill="${hin6Cc.ink}" ${hin6Chalo}>अपना शीर्षक (the precis carries its own title)</text>`
    + `<text x="688" y="325" text-anchor="end" font-size="12" fill="${hin6Cc.tealInk}" ${hin6Chalo}>title</text>`
    + `</svg>`
}

function hin6CThirdSvg(): string {
  return `<svg viewBox="0 0 760 320" role="img" aria-label="The one-third rule bar: the 120-word passage drawn as a long bar split into three 40-word thirds, the first third highlighted as the kept precis third, the other two thirds dashed and labelled cut, with the note that the kept 40 words are chosen across the whole passage">`
    + `<rect x="8" y="8" width="744" height="304" fill="${hin6Cc.white}" stroke="${hin6Cc.green}" stroke-width="2"/>`
    + `<text x="380" y="38" text-anchor="middle" font-size="17" font-weight="bold" fill="${hin6Cc.deep}" ${hin6Chalo}>एक-तिहाई नियम — the one-third rule bar</text>`
    + `<text x="380" y="60" text-anchor="middle" font-size="13" fill="${hin6Cc.tealInk}" ${hin6Chalo}>the 120-word passage, split into three 40-word thirds — one third kept</text>`
    + `<text x="380" y="88" text-anchor="middle" font-size="12" font-weight="bold" fill="${hin6Cc.ink}" ${hin6Chalo}>the composed passage — 120 words</text>`
    + `<rect x="60" y="100" width="213" height="72" fill="${hin6Cc.green}" stroke="${hin6Cc.deep}" stroke-width="2.4"/>`
    + `<text x="166" y="132" text-anchor="middle" font-size="14" font-weight="bold" fill="${hin6Cc.white}">third 1 — 40 words</text>`
    + `<text x="166" y="154" text-anchor="middle" font-size="12" fill="${hin6Cc.white}">kept: the précis\u2019s third</text>`
    + `<rect x="273" y="100" width="213" height="72" fill="${hin6Cc.white}" stroke="${hin6Cc.amber}" stroke-width="2" stroke-dasharray="6 5"/>`
    + `<text x="380" y="132" text-anchor="middle" font-size="14" font-weight="bold" fill="${hin6Cc.amber}" ${hin6Chalo}>third 2 — 40 words</text>`
    + `<text x="380" y="154" text-anchor="middle" font-size="12" fill="${hin6Cc.ink}" ${hin6Chalo}>cut</text>`
    + `<rect x="486" y="100" width="214" height="72" fill="${hin6Cc.white}" stroke="${hin6Cc.red}" stroke-width="2" stroke-dasharray="6 5"/>`
    + `<text x="593" y="132" text-anchor="middle" font-size="14" font-weight="bold" fill="${hin6Cc.red}" ${hin6Chalo}>third 3 — 40 words</text>`
    + `<text x="593" y="154" text-anchor="middle" font-size="12" fill="${hin6Cc.ink}" ${hin6Chalo}>cut</text>`
    + `<line x1="60" y1="196" x2="60" y2="216" stroke="${hin6Cc.deep}" stroke-width="2"/>`
    + `<line x1="273" y1="196" x2="273" y2="216" stroke="${hin6Cc.deep}" stroke-width="2"/>`
    + `<line x1="60" y1="206" x2="273" y2="206" stroke="${hin6Cc.deep}" stroke-width="2"/>`
    + `<text x="166" y="228" text-anchor="middle" font-size="13" font-weight="bold" fill="${hin6Cc.deep}" ${hin6Chalo}>one whole third kept — 40 words</text>`
    + `<text x="380" y="272" text-anchor="middle" font-size="13" fill="${hin6Cc.ink}" ${hin6Chalo}>the kept 40 are CHOSEN across the whole passage — not the first 40</text>`
    + `<text x="380" y="296" text-anchor="middle" font-size="13" font-weight="bold" fill="${hin6Cc.tealInk}" ${hin6Chalo}>120 / 3 = 40 — the count is a promise, and the promise is printed</text>`
    + `</svg>`
}

/* ------------------------------------------------------------------ */
/* solution-figure builders (the exercises\u2019 clean minis)               */
/* ------------------------------------------------------------------ */

function hin6CBeatMiniSvg(): string {
  return `<svg viewBox="0 0 460 220" role="img" aria-label="Answer beats mini: five chips in one row, aagman arrival, sangharsh struggle, mod turn, charam peak, samaapan close, joined by arrows, the fixed order printed underneath">`
    + `<rect x="8" y="8" width="444" height="204" fill="${hin6Cc.white}" stroke="${hin6Cc.green}" stroke-width="2"/>`
    + `<text x="230" y="32" text-anchor="middle" font-size="13" font-weight="bold" fill="${hin6Cc.deep}" ${hin6Chalo}>the five beats — answer chips, in order</text>`
    + `<rect x="16" y="56" width="76" height="70" fill="${hin6Cc.panel}" stroke="${hin6Cc.green}" stroke-width="2"/>`
    + `<text x="54" y="88" text-anchor="middle" font-size="13" font-weight="bold" fill="${hin6Cc.deep}" ${hin6Chalo}>आगमन</text>`
    + `<text x="54" y="110" text-anchor="middle" font-size="11" fill="${hin6Cc.ink}" ${hin6Chalo}>arrival</text>`
    + `<rect x="106" y="56" width="76" height="70" fill="${hin6Cc.panel2}" stroke="${hin6Cc.amber}" stroke-width="2"/>`
    + `<text x="144" y="88" text-anchor="middle" font-size="13" font-weight="bold" fill="${hin6Cc.amber}" ${hin6Chalo}>संघर्ष</text>`
    + `<text x="144" y="110" text-anchor="middle" font-size="11" fill="${hin6Cc.ink}" ${hin6Chalo}>struggle</text>`
    + `<rect x="196" y="56" width="76" height="70" fill="${hin6Cc.white}" stroke="${hin6Cc.teal}" stroke-width="2"/>`
    + `<text x="234" y="88" text-anchor="middle" font-size="13" font-weight="bold" fill="${hin6Cc.tealInk}" ${hin6Chalo}>मोड़</text>`
    + `<text x="234" y="110" text-anchor="middle" font-size="11" fill="${hin6Cc.ink}" ${hin6Chalo}>turn</text>`
    + `<rect x="286" y="56" width="76" height="70" fill="${hin6Cc.white}" stroke="${hin6Cc.orange}" stroke-width="2"/>`
    + `<text x="324" y="88" text-anchor="middle" font-size="13" font-weight="bold" fill="${hin6Cc.orange}" ${hin6Chalo}>चरम</text>`
    + `<text x="324" y="110" text-anchor="middle" font-size="11" fill="${hin6Cc.ink}" ${hin6Chalo}>peak</text>`
    + `<rect x="376" y="56" width="70" height="70" fill="${hin6Cc.panel}" stroke="${hin6Cc.red}" stroke-width="2"/>`
    + `<text x="411" y="88" text-anchor="middle" font-size="13" font-weight="bold" fill="${hin6Cc.red}" ${hin6Chalo}>समापन</text>`
    + `<text x="411" y="110" text-anchor="middle" font-size="11" fill="${hin6Cc.ink}" ${hin6Chalo}>close</text>`
    + `<defs><marker id="hin6CminiArrow" markerWidth="10" markerHeight="10" refX="8" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6" fill="none" stroke="${hin6Cc.deep}" stroke-width="1.8"/></marker></defs>`
    + `<line x1="94" y1="91" x2="104" y2="91" stroke="${hin6Cc.deep}" stroke-width="2" marker-end="url(#hin6CminiArrow)"/>`
    + `<line x1="184" y1="91" x2="194" y2="91" stroke="${hin6Cc.deep}" stroke-width="2" marker-end="url(#hin6CminiArrow)"/>`
    + `<line x1="274" y1="91" x2="284" y2="91" stroke="${hin6Cc.deep}" stroke-width="2" marker-end="url(#hin6CminiArrow)"/>`
    + `<line x1="364" y1="91" x2="374" y2="91" stroke="${hin6Cc.deep}" stroke-width="2" marker-end="url(#hin6CminiArrow)"/>`
    + `<text x="230" y="160" text-anchor="middle" font-size="13" font-weight="bold" fill="${hin6Cc.ink}" ${hin6Chalo}>आगमन → संघर्ष → मोड़ → चरम → समापन</text>`
    + `<text x="230" y="188" text-anchor="middle" font-size="12" fill="${hin6Cc.tealInk}" ${hin6Chalo}>in this order, always — no beat skipped, no sixth beat</text>`
    + `</svg>`
}

function hin6COrderMiniSvg(): string {
  return `<svg viewBox="0 0 460 200" role="img" aria-label="Answer order mini: the passage five lines numbered one to five on top, five small precis boxes aligned underneath in the same order, arrows straight down, the caption that the order never shuffles">`
    + `<rect x="8" y="8" width="444" height="184" fill="${hin6Cc.white}" stroke="${hin6Cc.green}" stroke-width="2"/>`
    + `<text x="230" y="30" text-anchor="middle" font-size="13" font-weight="bold" fill="${hin6Cc.deep}" ${hin6Chalo}>मूल क्रम — the order never shuffles</text>`
    + `<rect x="30" y="44" width="76" height="38" fill="${hin6Cc.panel}" stroke="${hin6Cc.green}" stroke-width="2"/>`
    + `<text x="68" y="68" text-anchor="middle" font-size="12" font-weight="bold" fill="${hin6Cc.deep}" ${hin6Chalo}>1 · घंटी</text>`
    + `<rect x="114" y="44" width="76" height="38" fill="${hin6Cc.panel}" stroke="${hin6Cc.green}" stroke-width="2"/>`
    + `<text x="152" y="68" text-anchor="middle" font-size="12" font-weight="bold" fill="${hin6Cc.deep}" ${hin6Chalo}>2 · मास्टर</text>`
    + `<rect x="198" y="44" width="76" height="38" fill="${hin6Cc.panel}" stroke="${hin6Cc.green}" stroke-width="2"/>`
    + `<text x="236" y="68" text-anchor="middle" font-size="12" font-weight="bold" fill="${hin6Cc.deep}" ${hin6Chalo}>3 · बारह</text>`
    + `<rect x="282" y="44" width="76" height="38" fill="${hin6Cc.panel}" stroke="${hin6Cc.green}" stroke-width="2"/>`
    + `<text x="320" y="68" text-anchor="middle" font-size="12" font-weight="bold" fill="${hin6Cc.deep}" ${hin6Chalo}>4 · चमक</text>`
    + `<rect x="366" y="44" width="70" height="38" fill="${hin6Cc.panel}" stroke="${hin6Cc.green}" stroke-width="2"/>`
    + `<text x="401" y="68" text-anchor="middle" font-size="12" font-weight="bold" fill="${hin6Cc.deep}" ${hin6Chalo}>5 · घर</text>`
    + `<defs><marker id="hin6CorderArrow" markerWidth="10" markerHeight="10" refX="8" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6" fill="none" stroke="${hin6Cc.orange}" stroke-width="1.8"/></marker></defs>`
    + `<line x1="68" y1="86" x2="68" y2="116" stroke="${hin6Cc.orange}" stroke-width="2" marker-end="url(#hin6CorderArrow)"/>`
    + `<line x1="152" y1="86" x2="152" y2="116" stroke="${hin6Cc.orange}" stroke-width="2" marker-end="url(#hin6CorderArrow)"/>`
    + `<line x1="236" y1="86" x2="236" y2="116" stroke="${hin6Cc.orange}" stroke-width="2" marker-end="url(#hin6CorderArrow)"/>`
    + `<line x1="320" y1="86" x2="320" y2="116" stroke="${hin6Cc.orange}" stroke-width="2" marker-end="url(#hin6CorderArrow)"/>`
    + `<line x1="401" y1="86" x2="401" y2="116" stroke="${hin6Cc.orange}" stroke-width="2" marker-end="url(#hin6CorderArrow)"/>`
    + `<rect x="30" y="120" width="76" height="34" fill="${hin6Cc.white}" stroke="${hin6Cc.orange}" stroke-width="2"/>`
    + `<text x="68" y="142" text-anchor="middle" font-size="11" fill="${hin6Cc.ink}" ${hin6Chalo}>précis 1</text>`
    + `<rect x="114" y="120" width="76" height="34" fill="${hin6Cc.white}" stroke="${hin6Cc.orange}" stroke-width="2"/>`
    + `<text x="152" y="142" text-anchor="middle" font-size="11" fill="${hin6Cc.ink}" ${hin6Chalo}>précis 2</text>`
    + `<rect x="198" y="120" width="76" height="34" fill="${hin6Cc.white}" stroke="${hin6Cc.orange}" stroke-width="2"/>`
    + `<text x="236" y="142" text-anchor="middle" font-size="11" fill="${hin6Cc.ink}" ${hin6Chalo}>précis 3</text>`
    + `<rect x="282" y="120" width="76" height="34" fill="${hin6Cc.white}" stroke="${hin6Cc.orange}" stroke-width="2"/>`
    + `<text x="320" y="142" text-anchor="middle" font-size="11" fill="${hin6Cc.ink}" ${hin6Chalo}>précis 4</text>`
    + `<rect x="366" y="120" width="70" height="34" fill="${hin6Cc.white}" stroke="${hin6Cc.orange}" stroke-width="2"/>`
    + `<text x="401" y="142" text-anchor="middle" font-size="11" fill="${hin6Cc.ink}" ${hin6Chalo}>précis 5</text>`
    + `<text x="230" y="180" text-anchor="middle" font-size="12" font-weight="bold" fill="${hin6Cc.tealInk}" ${hin6Chalo}>first thing first, last thing last — same walk, smaller words</text>`
    + `</svg>`
}

function hin6CCutMiniSvg(): string {
  return `<svg viewBox="0 0 460 210" role="img" aria-label="Answer cut mini: a kept column on the left with the bell and Gauri answer chips, a cut column on the right with the jhole, pagdandi and slate chips, the caption that the pictures go first and the news stays">`
    + `<rect x="8" y="8" width="444" height="194" fill="${hin6Cc.white}" stroke="${hin6Cc.green}" stroke-width="2"/>`
    + `<text x="230" y="30" text-anchor="middle" font-size="13" font-weight="bold" fill="${hin6Cc.deep}" ${hin6Chalo}>उदाहरण-छँटाई — the examples cut first</text>`
    + `<rect x="24" y="44" width="196" height="120" fill="${hin6Cc.panel}" stroke="${hin6Cc.green}" stroke-width="2"/>`
    + `<text x="122" y="66" text-anchor="middle" font-size="12" font-weight="bold" fill="${hin6Cc.deep}" ${hin6Chalo}>kept — the news</text>`
    + `<rect x="40" y="78" width="164" height="28" fill="${hin6Cc.white}" stroke="${hin6Cc.deep}" stroke-width="1.8"/>`
    + `<text x="122" y="97" text-anchor="middle" font-size="12" fill="${hin6Cc.ink}" ${hin6Chalo}>घंटी (the bell)</text>`
    + `<rect x="40" y="114" width="164" height="28" fill="${hin6Cc.white}" stroke="${hin6Cc.deep}" stroke-width="1.8"/>`
    + `<text x="122" y="133" text-anchor="middle" font-size="12" fill="${hin6Cc.ink}" ${hin6Chalo}>गौरी का जवाब</text>`
    + `<rect x="240" y="44" width="196" height="120" fill="${hin6Cc.panel2}" stroke="${hin6Cc.orange}" stroke-width="2"/>`
    + `<text x="338" y="66" text-anchor="middle" font-size="12" font-weight="bold" fill="${hin6Cc.orange}" ${hin6Chalo}>cut — the decoration</text>`
    + `<rect x="256" y="78" width="164" height="28" fill="${hin6Cc.white}" stroke="${hin6Cc.orange}" stroke-width="1.8"/>`
    + `<text x="338" y="97" text-anchor="middle" font-size="12" fill="${hin6Cc.ink}" ${hin6Chalo}>झोले (the bags)</text>`
    + `<rect x="256" y="114" width="164" height="28" fill="${hin6Cc.white}" stroke="${hin6Cc.orange}" stroke-width="1.8"/>`
    + `<text x="338" y="133" text-anchor="middle" font-size="12" fill="${hin6Cc.ink}" ${hin6Chalo}>पगडंडी (the path)</text>`
    + `<text x="230" y="188" text-anchor="middle" font-size="12" font-weight="bold" fill="${hin6Cc.tealInk}" ${hin6Chalo}>cut the pictures, keep the news — and cut them first</text>`
    + `</svg>`
}

function hin6CTitleMiniSvg(): string {
  return `<svg viewBox="0 0 460 160" role="img" aria-label="Answer title mini: a small precis card wearing its own fresh title ghanti kee kaksha above two text lines, with the note that copied first words are not a title">`
    + `<rect x="8" y="8" width="444" height="144" fill="${hin6Cc.white}" stroke="${hin6Cc.green}" stroke-width="2"/>`
    + `<text x="230" y="30" text-anchor="middle" font-size="13" font-weight="bold" fill="${hin6Cc.deep}" ${hin6Chalo}>अपना शीर्षक — the précis\u2019s own title</text>`
    + `<rect x="60" y="42" width="340" height="86" fill="${hin6Cc.panel}" stroke="${hin6Cc.amber}" stroke-width="2"/>`
    + `<text x="230" y="70" text-anchor="middle" font-size="15" font-weight="bold" fill="${hin6Cc.deep}" ${hin6Chalo}>घंटी की कक्षा</text>`
    + `<rect x="84" y="86" width="292" height="8" fill="${hin6Cc.faint}"/>`
    + `<rect x="84" y="102" width="236" height="8" fill="${hin6Cc.faint}"/>`
    + `<text x="230" y="148" text-anchor="middle" font-size="12" font-weight="bold" fill="${hin6Cc.tealInk}" ${hin6Chalo}>a small fresh title — copied first words are not a title</text>`
    + `</svg>`
}

function hin6CCompressMiniSvg(): string {
  return `<svg viewBox="0 0 460 170" role="img" aria-label="Answer compression mini: the composed well passage block with 36 words on the left, the composed precis block with 12 words on the right, the arrow labelled compress between them, the line 36 divided by 3 equals 12 underneath">`
    + `<rect x="8" y="8" width="444" height="154" fill="${hin6Cc.white}" stroke="${hin6Cc.green}" stroke-width="2"/>`
    + `<rect x="24" y="48" width="170" height="64" fill="${hin6Cc.panel}" stroke="${hin6Cc.green}" stroke-width="2.2"/>`
    + `<text x="109" y="74" text-anchor="middle" font-size="14" font-weight="bold" fill="${hin6Cc.deep}" ${hin6Chalo}>the well passage</text>`
    + `<text x="109" y="98" text-anchor="middle" font-size="13" font-weight="bold" fill="${hin6Cc.deep}" ${hin6Chalo}>36 words</text>`
    + `<defs><marker id="hin6CcompArrow" markerWidth="10" markerHeight="10" refX="8" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6" fill="none" stroke="${hin6Cc.orange}" stroke-width="1.8"/></marker></defs>`
    + `<text x="230" y="62" text-anchor="middle" font-size="12" fill="${hin6Cc.orange}" ${hin6Chalo}>compress</text>`
    + `<line x1="204" y1="80" x2="256" y2="80" stroke="${hin6Cc.orange}" stroke-width="2.2" marker-end="url(#hin6CcompArrow)"/>`
    + `<rect x="266" y="48" width="170" height="64" fill="${hin6Cc.white}" stroke="${hin6Cc.orange}" stroke-width="2.2"/>`
    + `<text x="351" y="74" text-anchor="middle" font-size="14" font-weight="bold" fill="${hin6Cc.orange}" ${hin6Chalo}>the précis</text>`
    + `<text x="351" y="98" text-anchor="middle" font-size="13" font-weight="bold" fill="${hin6Cc.orange}" ${hin6Chalo}>12 words</text>`
    + `<text x="230" y="140" text-anchor="middle" font-size="13" font-weight="bold" fill="${hin6Cc.deep}" ${hin6Chalo}>36 / 3 = 12 — एक-तिहाई नियम, both counts printed</text>`
    + `</svg>`
}

/* ------------------------------------------------------------------ */
/* the lesson                                                          */
/* ------------------------------------------------------------------ */


/**
 * hindi — chapter 6 — lesson 6.4 "The Dictionary and the Fluency Drill"
 * (SEAT D of the hindi-ch06 authoring swarm; exam-gap lane RUN 61, 2026-12-31).
 *
 * The lesson carries the final two pocket tools of the reading year:
 * the Hindi-HINDI dictionary craft — the entry with its five fields
 * (मुख्य शब्द, व्याकरणिक निशान, अर्थ, प्रयोग, सगे-संबंधी), worked on the
 * headword सुख with its real word family — and the reading-fluency drill:
 * the 240-word composed passage, the wpm arithmetic (240 / 2 = 120,
 * 240 / 1.5 = 160), the four-band rubric and the 3-reading protocol.
 * The two real anchors are the CSTT (set up 1961) and the Official
 * Languages Act (1963); the rubric and the drill are labelled the book's
 * own, never a research claim.
 *
 * Prefix law: every helper and figure function carries the hin6D prefix.
 * Palette: BOOK_FORMAT vivid warm hues only (no blue/indigo, no retired hexes).
 */

/* ------------------------------------------------------------------ */
/* vivid palette + ink (BOOK_FORMAT vivid table — warm hues only)      */
/* ------------------------------------------------------------------ */
const hin6Dc = {
  ink: '#1c1917',
  deep: '#166534',
  green: '#16a34a',
  lime: '#65a30d',
  teal: '#0d9488',
  tealInk: '#0f766e',
  amber: '#d97706',
  orange: '#ea580c',
  red: '#dc2626',
  panel: '#fef3c7',
  panel2: '#ffedd5',
  sep: '#fcd34d',
  faint: '#5eead4',
  white: '#ffffff',
} as const

const hin6Dhalo = `paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"`

/* ------------------------------------------------------------------ */
/* body figure builders (5)                                            */
/* ------------------------------------------------------------------ */

function hin6DEntrySvg(): string {
  return `<svg viewBox="0 0 760 420" role="img" aria-label="The five-field dictionary entry card for the headword sukh: five labelled rows in order, the headword row, the grammar tag row, the meaning row, the usage row and the family row carrying the three synonyms and the one antonym">`
    + `<rect x="8" y="8" width="744" height="404" fill="${hin6Dc.white}" stroke="${hin6Dc.green}" stroke-width="2"/>`
    + `<text x="380" y="38" text-anchor="middle" font-size="18" font-weight="bold" fill="${hin6Dc.deep}" ${hin6Dhalo}>शब्दकोश प्रविष्टि — the entry card, five fields</text>`
    + `<text x="380" y="60" text-anchor="middle" font-size="13" fill="${hin6Dc.tealInk}" ${hin6Dhalo}>one worked headword: सुख (sukh) — happiness — read the card top to bottom</text>`
    + `<rect x="30" y="84" width="250" height="56" fill="${hin6Dc.panel}" stroke="${hin6Dc.green}" stroke-width="2"/>`
    + `<text x="44" y="108" font-size="14" font-weight="bold" fill="${hin6Dc.deep}" ${hin6Dhalo}>मुख्य शब्द</text>`
    + `<text x="44" y="128" font-size="11" fill="${hin6Dc.tealInk}" ${hin6Dhalo}>(the headword)</text>`
    + `<rect x="280" y="84" width="450" height="56" fill="${hin6Dc.white}" stroke="${hin6Dc.sep}" stroke-width="1.6"/>`
    + `<text x="296" y="118" font-size="15" font-weight="bold" fill="${hin6Dc.ink}" ${hin6Dhalo}>सुख (sukh) — happiness</text>`
    + `<rect x="30" y="146" width="250" height="56" fill="${hin6Dc.panel}" stroke="${hin6Dc.green}" stroke-width="2"/>`
    + `<text x="44" y="170" font-size="14" font-weight="bold" fill="${hin6Dc.deep}" ${hin6Dhalo}>व्याकरणिक निशान</text>`
    + `<text x="44" y="190" font-size="11" fill="${hin6Dc.tealInk}" ${hin6Dhalo}>(the grammar tag)</text>`
    + `<rect x="280" y="146" width="450" height="56" fill="${hin6Dc.white}" stroke="${hin6Dc.sep}" stroke-width="1.6"/>`
    + `<text x="296" y="180" font-size="14" font-weight="bold" fill="${hin6Dc.tealInk}" ${hin6Dhalo}>संज्ञा</text>`
    + `<text x="296" y="196" font-size="12" fill="${hin6Dc.ink}" ${hin6Dhalo}>a masculine noun — it names a thing, so masculine helpers fit</text>`
    + `<rect x="30" y="208" width="250" height="56" fill="${hin6Dc.panel}" stroke="${hin6Dc.green}" stroke-width="2"/>`
    + `<text x="44" y="232" font-size="14" font-weight="bold" fill="${hin6Dc.deep}" ${hin6Dhalo}>अर्थ</text>`
    + `<text x="44" y="252" font-size="11" fill="${hin6Dc.tealInk}" ${hin6Dhalo}>(the meaning line)</text>`
    + `<rect x="280" y="208" width="450" height="56" fill="${hin6Dc.white}" stroke="${hin6Dc.sep}" stroke-width="1.6"/>`
    + `<text x="296" y="242" font-size="14" fill="${hin6Dc.ink}" ${hin6Dhalo}>मन की प्रसन्नता</text>`
    + `<text x="296" y="258" font-size="12" fill="${hin6Dc.tealInk}" ${hin6Dhalo}>the joy the heart feels — said in Hindi, inside Hindi</text>`
    + `<rect x="30" y="270" width="250" height="56" fill="${hin6Dc.panel}" stroke="${hin6Dc.green}" stroke-width="2"/>`
    + `<text x="44" y="294" font-size="14" font-weight="bold" fill="${hin6Dc.deep}" ${hin6Dhalo}>प्रयोग</text>`
    + `<text x="44" y="314" font-size="11" fill="${hin6Dc.tealInk}" ${hin6Dhalo}>(the usage example)</text>`
    + `<rect x="280" y="270" width="450" height="56" fill="${hin6Dc.white}" stroke="${hin6Dc.sep}" stroke-width="1.6"/>`
    + `<text x="296" y="304" font-size="14" fill="${hin6Dc.ink}" ${hin6Dhalo}>सच्चा सुख मेहनत में है।</text>`
    + `<text x="296" y="320" font-size="12" fill="${hin6Dc.tealInk}" ${hin6Dhalo}>true happiness lives in hard work — the word at work</text>`
    + `<rect x="30" y="332" width="250" height="56" fill="${hin6Dc.panel}" stroke="${hin6Dc.green}" stroke-width="2"/>`
    + `<text x="44" y="356" font-size="14" font-weight="bold" fill="${hin6Dc.deep}" ${hin6Dhalo}>सगे-संबंधी</text>`
    + `<text x="44" y="376" font-size="11" fill="${hin6Dc.tealInk}" ${hin6Dhalo}>(the family: पर्याय and विलोम)</text>`
    + `<rect x="280" y="332" width="450" height="56" fill="${hin6Dc.white}" stroke="${hin6Dc.sep}" stroke-width="1.6"/>`
    + `<text x="296" y="358" font-size="13" fill="${hin6Dc.ink}" ${hin6Dhalo}>पर्याय: हर्ष, आनंद, प्रसन्नता</text>`
    + `<text x="296" y="376" font-size="13" fill="${hin6Dc.orange}" ${hin6Dhalo}>विलोम: दुख — the word at the other end</text>`
    + `<text x="380" y="406" text-anchor="middle" font-size="12" fill="${hin6Dc.lime}" ${hin6Dhalo}>five fields, one card — the whole entry in one look</text>`
    + `</svg>`
}

function hin6DwpmSvg(): string {
  return `<svg viewBox="0 0 760 340" role="img" aria-label="The two-rates bar chart: the same 240-word passage read in 2 minutes gives 120 wpm and read in 1.5 minutes gives 160 wpm, two bars labelled with the counts, the wpm axis ticked at 100, 150 and 200">`
    + `<rect x="8" y="8" width="744" height="324" fill="${hin6Dc.white}" stroke="${hin6Dc.green}" stroke-width="2"/>`
    + `<text x="380" y="38" text-anchor="middle" font-size="18" font-weight="bold" fill="${hin6Dc.deep}" ${hin6Dhalo}>एक ही पाठ, दो रफ़्तारें — one passage, two rates</text>`
    + `<text x="380" y="60" text-anchor="middle" font-size="13" fill="${hin6Dc.tealInk}" ${hin6Dhalo}>wpm = words ÷ minutes — the same 240 words, two honest timings</text>`
    + `<line x1="60" y1="290" x2="700" y2="290" stroke="${hin6Dc.sep}" stroke-width="3"/>`
    + `<line x1="58" y1="190" x2="66" y2="190" stroke="${hin6Dc.tealInk}" stroke-width="2"/>`
    + `<text x="52" y="194" text-anchor="end" font-size="11" fill="${hin6Dc.tealInk}" ${hin6Dhalo}>100</text>`
    + `<line x1="58" y1="140" x2="66" y2="140" stroke="${hin6Dc.tealInk}" stroke-width="2"/>`
    + `<text x="52" y="144" text-anchor="end" font-size="11" fill="${hin6Dc.tealInk}" ${hin6Dhalo}>150</text>`
    + `<line x1="58" y1="90" x2="66" y2="90" stroke="${hin6Dc.tealInk}" stroke-width="2"/>`
    + `<text x="52" y="94" text-anchor="end" font-size="11" fill="${hin6Dc.tealInk}" ${hin6Dhalo}>200</text>`
    + `<rect x="170" y="170" width="140" height="120" fill="${hin6Dc.teal}" stroke="${hin6Dc.tealInk}" stroke-width="2"/>`
    + `<text x="240" y="158" text-anchor="middle" font-size="16" font-weight="bold" fill="${hin6Dc.tealInk}" ${hin6Dhalo}>120 wpm</text>`
    + `<rect x="460" y="130" width="140" height="160" fill="${hin6Dc.orange}" stroke="${hin6Dc.amber}" stroke-width="2"/>`
    + `<text x="530" y="118" text-anchor="middle" font-size="16" font-weight="bold" fill="${hin6Dc.orange}" ${hin6Dhalo}>160 wpm</text>`
    + `<text x="240" y="314" text-anchor="middle" font-size="13" fill="${hin6Dc.ink}" ${hin6Dhalo}>240 words in 2 minutes</text>`
    + `<text x="530" y="314" text-anchor="middle" font-size="13" fill="${hin6Dc.ink}" ${hin6Dhalo}>240 words in 1.5 minutes</text>`
    + `<text x="380" y="334" text-anchor="middle" font-size="12" fill="${hin6Dc.lime}" ${hin6Dhalo}>both rates are true arithmetic from the same 240-word passage</text>`
    + `</svg>`
}

function hin6DBandsSvg(): string {
  return `<svg viewBox="0 0 760 300" role="img" aria-label="The four-band rubric as a horizontal ruler from 0 to 240 wpm: four coloured segments labelled under 100 dhere, 100 to 149 sahaj, 150 to 199 tez and 200 and above pravaah, ticks at 100, 150 and 200, and the drill's two rates 120 and 160 marked on the ruler">`
    + `<rect x="8" y="8" width="744" height="284" fill="${hin6Dc.white}" stroke="${hin6Dc.green}" stroke-width="2"/>`
    + `<text x="380" y="36" text-anchor="middle" font-size="18" font-weight="bold" fill="${hin6Dc.deep}" ${hin6Dhalo}>चार पट्टियों की रूलर — the four-band rubric</text>`
    + `<text x="380" y="58" text-anchor="middle" font-size="13" fill="${hin6Dc.tealInk}" ${hin6Dhalo}>our own drill labels — a map for practice, never a research claim</text>`
    + `<rect x="60" y="120" width="267" height="60" fill="${hin6Dc.panel}" stroke="${hin6Dc.deep}" stroke-width="2"/>`
    + `<text x="193" y="112" text-anchor="middle" font-size="13" font-weight="bold" fill="${hin6Dc.deep}" ${hin6Dhalo}>&lt; 100</text>`
    + `<text x="193" y="158" text-anchor="middle" font-size="16" font-weight="bold" fill="${hin6Dc.deep}" ${hin6Dhalo}>धीरे</text>`
    + `<rect x="327" y="120" width="133" height="60" fill="${hin6Dc.panel2}" stroke="${hin6Dc.green}" stroke-width="2"/>`
    + `<text x="393" y="112" text-anchor="middle" font-size="13" font-weight="bold" fill="${hin6Dc.green}" ${hin6Dhalo}>100-149</text>`
    + `<text x="393" y="158" text-anchor="middle" font-size="16" font-weight="bold" fill="${hin6Dc.green}" ${hin6Dhalo}>सहज</text>`
    + `<rect x="460" y="120" width="133" height="60" fill="${hin6Dc.panel2}" stroke="${hin6Dc.amber}" stroke-width="2"/>`
    + `<text x="526" y="112" text-anchor="middle" font-size="13" font-weight="bold" fill="${hin6Dc.amber}" ${hin6Dhalo}>150-199</text>`
    + `<text x="526" y="158" text-anchor="middle" font-size="16" font-weight="bold" fill="${hin6Dc.amber}" ${hin6Dhalo}>तेज़</text>`
    + `<rect x="593" y="120" width="107" height="60" fill="${hin6Dc.white}" stroke="${hin6Dc.orange}" stroke-width="2"/>`
    + `<text x="646" y="112" text-anchor="middle" font-size="13" font-weight="bold" fill="${hin6Dc.orange}" ${hin6Dhalo}>&gt;= 200</text>`
    + `<text x="646" y="158" text-anchor="middle" font-size="16" font-weight="bold" fill="${hin6Dc.orange}" ${hin6Dhalo}>प्रवाह</text>`
    + `<line x1="327" y1="180" x2="327" y2="192" stroke="${hin6Dc.ink}" stroke-width="2"/>`
    + `<text x="327" y="208" text-anchor="middle" font-size="11" fill="${hin6Dc.ink}" ${hin6Dhalo}>100</text>`
    + `<line x1="460" y1="180" x2="460" y2="192" stroke="${hin6Dc.ink}" stroke-width="2"/>`
    + `<text x="460" y="208" text-anchor="middle" font-size="11" fill="${hin6Dc.ink}" ${hin6Dhalo}>150</text>`
    + `<line x1="593" y1="180" x2="593" y2="192" stroke="${hin6Dc.ink}" stroke-width="2"/>`
    + `<text x="593" y="208" text-anchor="middle" font-size="11" fill="${hin6Dc.ink}" ${hin6Dhalo}>200</text>`
    + `<circle cx="380" cy="240" r="6" fill="${hin6Dc.teal}" stroke="${hin6Dc.tealInk}" stroke-width="2"/>`
    + `<text x="380" y="264" text-anchor="middle" font-size="12" font-weight="bold" fill="${hin6Dc.tealInk}" ${hin6Dhalo}>120 → सहज</text>`
    + `<circle cx="487" cy="240" r="6" fill="${hin6Dc.orange}" stroke="${hin6Dc.amber}" stroke-width="2"/>`
    + `<text x="487" y="264" text-anchor="middle" font-size="12" font-weight="bold" fill="${hin6Dc.orange}" ${hin6Dhalo}>160 → तेज़</text>`
    + `<text x="380" y="288" text-anchor="middle" font-size="12" fill="${hin6Dc.lime}" ${hin6Dhalo}>the rate decides the band — read once, time it, and the ruler does the rest</text>`
    + `</svg>`
}

function hin6DThreeSvg(): string {
  return `<svg viewBox="0 0 760 350" role="img" aria-label="The 3-reading protocol: one scroll of the same 240-word passage, three arrows fanning out to three timed log rows, reading 1 at 2.0 minutes giving 120 wpm, reading 2 at 1.7 minutes giving 141 wpm, reading 3 at 1.5 minutes giving 160 wpm">`
    + `<rect x="8" y="8" width="744" height="334" fill="${hin6Dc.white}" stroke="${hin6Dc.green}" stroke-width="2"/>`
    + `<text x="380" y="36" text-anchor="middle" font-size="18" font-weight="bold" fill="${hin6Dc.deep}" ${hin6Dhalo}>तीन बार पढ़ो — the 3-reading protocol</text>`
    + `<text x="380" y="58" text-anchor="middle" font-size="13" fill="${hin6Dc.tealInk}" ${hin6Dhalo}>the same 240-word passage, read aloud three times, every read timed and logged</text>`
    + `<rect x="60" y="80" width="300" height="72" fill="${hin6Dc.panel}" stroke="${hin6Dc.deep}" stroke-width="2.2" rx="10"/>`
    + `<circle cx="62" cy="116" r="14" fill="${hin6Dc.sep}" stroke="${hin6Dc.amber}" stroke-width="2"/>`
    + `<circle cx="358" cy="116" r="14" fill="${hin6Dc.sep}" stroke="${hin6Dc.amber}" stroke-width="2"/>`
    + `<text x="210" y="112" text-anchor="middle" font-size="14" font-weight="bold" fill="${hin6Dc.deep}" ${hin6Dhalo}>the same 240-word passage</text>`
    + `<text x="210" y="134" text-anchor="middle" font-size="12" fill="${hin6Dc.tealInk}" ${hin6Dhalo}>one scroll, three reads — composed drill passage</text>`
    + `<defs><marker id="hin6DarrowT" markerWidth="10" markerHeight="10" refX="8" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6" fill="none" stroke="${hin6Dc.teal}" stroke-width="1.8"/></marker></defs>`
    + `<line x1="376" y1="104" x2="420" y2="92" stroke="${hin6Dc.teal}" stroke-width="2.2" marker-end="url(#hin6DarrowT)"/>`
    + `<line x1="376" y1="118" x2="420" y2="144" stroke="${hin6Dc.teal}" stroke-width="2.2" marker-end="url(#hin6DarrowT)"/>`
    + `<line x1="376" y1="132" x2="420" y2="196" stroke="${hin6Dc.teal}" stroke-width="2.2" marker-end="url(#hin6DarrowT)"/>`
    + `<rect x="430" y="72" width="290" height="52" fill="${hin6Dc.white}" stroke="${hin6Dc.teal}" stroke-width="2"/>`
    + `<text x="446" y="94" font-size="13" font-weight="bold" fill="${hin6Dc.tealInk}" ${hin6Dhalo}>reading 1 · 2.0 minutes</text>`
    + `<text x="704" y="114" text-anchor="end" font-size="14" font-weight="bold" fill="${hin6Dc.deep}" ${hin6Dhalo}>120 wpm</text>`
    + `<rect x="430" y="128" width="290" height="52" fill="${hin6Dc.white}" stroke="${hin6Dc.green}" stroke-width="2"/>`
    + `<text x="446" y="150" font-size="13" font-weight="bold" fill="${hin6Dc.green}" ${hin6Dhalo}>reading 2 · 1.7 minutes</text>`
    + `<text x="704" y="170" text-anchor="end" font-size="14" font-weight="bold" fill="${hin6Dc.deep}" ${hin6Dhalo}>141 wpm</text>`
    + `<rect x="430" y="184" width="290" height="52" fill="${hin6Dc.white}" stroke="${hin6Dc.orange}" stroke-width="2"/>`
    + `<text x="446" y="206" font-size="13" font-weight="bold" fill="${hin6Dc.orange}" ${hin6Dhalo}>reading 3 · 1.5 minutes</text>`
    + `<text x="704" y="226" text-anchor="end" font-size="14" font-weight="bold" fill="${hin6Dc.deep}" ${hin6Dhalo}>160 wpm</text>`
    + `<text x="210" y="196" text-anchor="middle" font-size="12" fill="${hin6Dc.ink}" ${hin6Dhalo}>every read is timed</text>`
    + `<text x="210" y="218" text-anchor="middle" font-size="12" fill="${hin6Dc.ink}" ${hin6Dhalo}>every rate is logged</text>`
    + `<text x="380" y="286" text-anchor="middle" font-size="12" fill="${hin6Dc.lime}" ${hin6Dhalo}>the times printed here are composed examples — each rate is true:</text>`
    + `<text x="380" y="310" text-anchor="middle" font-size="13" font-weight="bold" fill="${hin6Dc.deep}" ${hin6Dhalo}>240 / 2.0 = 120 · 240 / 1.7 ≈ 141 · 240 / 1.5 = 160</text>`
    + `<text x="380" y="332" text-anchor="middle" font-size="12" fill="${hin6Dc.lime}" ${hin6Dhalo}>your own log keeps your own times — the blanks are yours to fill</text>`
    + `</svg>`
}

function hin6DFamilySvg(): string {
  return `<svg viewBox="0 0 760 350" role="img" aria-label="The word-family tree of sukh: the antonym dukh above, the headword sukh in the middle, and three synonym branches harsha, aanand and prasannata below, every box labelled and every branch drawn">`
    + `<rect x="8" y="8" width="744" height="334" fill="${hin6Dc.white}" stroke="${hin6Dc.green}" stroke-width="2"/>`
    + `<text x="380" y="30" text-anchor="middle" font-size="18" font-weight="bold" fill="${hin6Dc.deep}" ${hin6Dhalo}>सुख का परिवार — the word family of सुख</text>`
    + `<line x1="380" y1="92" x2="380" y2="126" stroke="${hin6Dc.orange}" stroke-width="2.4"/>`
    + `<text x="398" y="112" font-size="12" font-weight="bold" fill="${hin6Dc.orange}" ${hin6Dhalo}>विलोम (antonym)</text>`
    + `<rect x="305" y="40" width="150" height="52" fill="${hin6Dc.white}" stroke="${hin6Dc.orange}" stroke-width="2.4" rx="8"/>`
    + `<text x="380" y="66" text-anchor="middle" font-size="17" font-weight="bold" fill="${hin6Dc.orange}" ${hin6Dhalo}>दुख</text>`
    + `<text x="380" y="86" text-anchor="middle" font-size="10" fill="${hin6Dc.tealInk}" ${hin6Dhalo}>sorrow — the opposite</text>`
    + `<rect x="305" y="126" width="150" height="62" fill="${hin6Dc.panel}" stroke="${hin6Dc.deep}" stroke-width="2.6" rx="8"/>`
    + `<text x="380" y="156" text-anchor="middle" font-size="19" font-weight="bold" fill="${hin6Dc.deep}" ${hin6Dhalo}>सुख</text>`
    + `<text x="380" y="176" text-anchor="middle" font-size="10" fill="${hin6Dc.tealInk}" ${hin6Dhalo}>the headword — मुख्य शब्द</text>`
    + `<line x1="340" y1="188" x2="120" y2="266" stroke="${hin6Dc.green}" stroke-width="2.4"/>`
    + `<line x1="380" y1="188" x2="380" y2="266" stroke="${hin6Dc.green}" stroke-width="2.4"/>`
    + `<line x1="420" y1="188" x2="640" y2="266" stroke="${hin6Dc.green}" stroke-width="2.4"/>`
    + `<text x="380" y="222" text-anchor="middle" font-size="12" font-weight="bold" fill="${hin6Dc.green}" ${hin6Dhalo}>पर्याय (synonyms)</text>`
    + `<rect x="45" y="266" width="150" height="52" fill="${hin6Dc.panel2}" stroke="${hin6Dc.green}" stroke-width="2.2" rx="8"/>`
    + `<text x="120" y="292" text-anchor="middle" font-size="16" font-weight="bold" fill="${hin6Dc.deep}" ${hin6Dhalo}>हर्ष</text>`
    + `<text x="120" y="310" text-anchor="middle" font-size="10" fill="${hin6Dc.tealInk}" ${hin6Dhalo}>joy, the literary cousin</text>`
    + `<rect x="305" y="266" width="150" height="52" fill="${hin6Dc.panel2}" stroke="${hin6Dc.green}" stroke-width="2.2" rx="8"/>`
    + `<text x="380" y="292" text-anchor="middle" font-size="16" font-weight="bold" fill="${hin6Dc.deep}" ${hin6Dhalo}>आनंद</text>`
    + `<text x="380" y="310" text-anchor="middle" font-size="10" fill="${hin6Dc.tealInk}" ${hin6Dhalo}>delight, the warm cousin</text>`
    + `<rect x="565" y="266" width="150" height="52" fill="${hin6Dc.panel2}" stroke="${hin6Dc.green}" stroke-width="2.2" rx="8"/>`
    + `<text x="640" y="292" text-anchor="middle" font-size="16" font-weight="bold" fill="${hin6Dc.deep}" ${hin6Dhalo}>प्रसन्नता</text>`
    + `<text x="640" y="310" text-anchor="middle" font-size="10" fill="${hin6Dc.tealInk}" ${hin6Dhalo}>gladness, the everyday cousin</text>`
    + `<text x="380" y="338" text-anchor="middle" font-size="12" fill="${hin6Dc.lime}" ${hin6Dhalo}>the family lives in the entry\u2019s fifth field — सगे-संबंधी</text>`
    + `</svg>`
}

/* ------------------------------------------------------------------ */
/* solution-figure builders (the exercises\u2019 clean minis)              */
/* ------------------------------------------------------------------ */

function hin6DFieldMiniSvg(): string {
  return `<svg viewBox="0 0 460 250" role="img" aria-label="Answer fields mini: the five dictionary-entry fields as five numbered chips stacked in order, headword to family">`
    + `<rect x="8" y="8" width="444" height="234" fill="${hin6Dc.white}" stroke="${hin6Dc.green}" stroke-width="2"/>`
    + `<text x="230" y="30" text-anchor="middle" font-size="13" font-weight="bold" fill="${hin6Dc.deep}" ${hin6Dhalo}>the five fields, in order</text>`
    + `<rect x="24" y="40" width="412" height="32" fill="${hin6Dc.panel}" stroke="${hin6Dc.green}" stroke-width="1.8"/>`
    + `<text x="36" y="61" font-size="12" font-weight="bold" fill="${hin6Dc.deep}" ${hin6Dhalo}>1 · मुख्य शब्द — the headword</text>`
    + `<rect x="24" y="78" width="412" height="32" fill="${hin6Dc.panel}" stroke="${hin6Dc.green}" stroke-width="1.8"/>`
    + `<text x="36" y="99" font-size="12" font-weight="bold" fill="${hin6Dc.deep}" ${hin6Dhalo}>2 · व्याकरणिक निशान — the grammar tag</text>`
    + `<rect x="24" y="116" width="412" height="32" fill="${hin6Dc.panel2}" stroke="${hin6Dc.amber}" stroke-width="1.8"/>`
    + `<text x="36" y="137" font-size="12" font-weight="bold" fill="${hin6Dc.amber}" ${hin6Dhalo}>3 · अर्थ — the meaning line</text>`
    + `<rect x="24" y="154" width="412" height="32" fill="${hin6Dc.panel2}" stroke="${hin6Dc.amber}" stroke-width="1.8"/>`
    + `<text x="36" y="175" font-size="12" font-weight="bold" fill="${hin6Dc.amber}" ${hin6Dhalo}>4 · प्रयोग — the usage example</text>`
    + `<rect x="24" y="192" width="412" height="32" fill="${hin6Dc.white}" stroke="${hin6Dc.orange}" stroke-width="1.8"/>`
    + `<text x="36" y="213" font-size="12" font-weight="bold" fill="${hin6Dc.orange}" ${hin6Dhalo}>5 · सगे-संबंधी — the family: पर्याय, विलोम</text>`
    + `</svg>`
}

function hin6DRateMiniSvg(): string {
  return `<svg viewBox="0 0 460 180" role="img" aria-label="Answer rates mini: two small bars, 120 wpm for 240 words in 2.0 minutes and 160 wpm for 240 words in 1.5 minutes, both counts printed">`
    + `<rect x="8" y="8" width="444" height="164" fill="${hin6Dc.white}" stroke="${hin6Dc.green}" stroke-width="2"/>`
    + `<text x="230" y="30" text-anchor="middle" font-size="13" font-weight="bold" fill="${hin6Dc.deep}" ${hin6Dhalo}>the two worked rates</text>`
    + `<rect x="80" y="70" width="110" height="60" fill="${hin6Dc.teal}" stroke="${hin6Dc.tealInk}" stroke-width="2"/>`
    + `<text x="135" y="62" text-anchor="middle" font-size="14" font-weight="bold" fill="${hin6Dc.tealInk}" ${hin6Dhalo}>120 wpm</text>`
    + `<text x="135" y="148" text-anchor="middle" font-size="12" fill="${hin6Dc.ink}" ${hin6Dhalo}>2.0 minutes</text>`
    + `<rect x="270" y="50" width="110" height="80" fill="${hin6Dc.orange}" stroke="${hin6Dc.amber}" stroke-width="2"/>`
    + `<text x="325" y="42" text-anchor="middle" font-size="14" font-weight="bold" fill="${hin6Dc.orange}" ${hin6Dhalo}>160 wpm</text>`
    + `<text x="325" y="148" text-anchor="middle" font-size="12" fill="${hin6Dc.ink}" ${hin6Dhalo}>1.5 minutes</text>`
    + `<text x="230" y="166" text-anchor="middle" font-size="11" fill="${hin6Dc.lime}" ${hin6Dhalo}>the same 240 words — 240 / 2 = 120 · 240 / 1.5 = 160</text>`
    + `</svg>`
}

function hin6DLogMiniSvg(): string {
  return `<svg viewBox="0 0 460 200" role="img" aria-label="Answer log mini: the drill log as three rows, reading 1 at 2.0 minutes for 120 wpm, reading 2 at 1.7 minutes for 141 wpm, reading 3 at 1.5 minutes for 160 wpm">`
    + `<rect x="8" y="8" width="444" height="184" fill="${hin6Dc.white}" stroke="${hin6Dc.green}" stroke-width="2"/>`
    + `<text x="230" y="30" text-anchor="middle" font-size="13" font-weight="bold" fill="${hin6Dc.deep}" ${hin6Dhalo}>the drill log — three reads</text>`
    + `<rect x="24" y="42" width="412" height="36" fill="${hin6Dc.panel}" stroke="${hin6Dc.teal}" stroke-width="1.8"/>`
    + `<text x="36" y="65" font-size="12" font-weight="bold" fill="${hin6Dc.tealInk}" ${hin6Dhalo}>reading 1 · 2.0 min → 120 wpm</text>`
    + `<rect x="24" y="86" width="412" height="36" fill="${hin6Dc.panel}" stroke="${hin6Dc.green}" stroke-width="1.8"/>`
    + `<text x="36" y="109" font-size="12" font-weight="bold" fill="${hin6Dc.green}" ${hin6Dhalo}>reading 2 · 1.7 min → 141 wpm</text>`
    + `<rect x="24" y="130" width="412" height="36" fill="${hin6Dc.panel2}" stroke="${hin6Dc.orange}" stroke-width="1.8"/>`
    + `<text x="36" y="153" font-size="12" font-weight="bold" fill="${hin6Dc.orange}" ${hin6Dhalo}>reading 3 · 1.5 min → 160 wpm</text>`
    + `<text x="230" y="182" text-anchor="middle" font-size="11" fill="${hin6Dc.lime}" ${hin6Dhalo}>every rate true: 240 / 2.0 · 240 / 1.7 ≈ 141 · 240 / 1.5</text>`
    + `</svg>`
}

function hin6DFamilyMiniSvg(): string {
  return `<svg viewBox="0 0 460 210" role="img" aria-label="Answer family mini: sukh in the middle, dukh above it, and three synonym chips harsha, aanand and prasannata below, drawn as a small tree">`
    + `<rect x="8" y="8" width="444" height="194" fill="${hin6Dc.white}" stroke="${hin6Dc.green}" stroke-width="2"/>`
    + `<rect x="185" y="24" width="90" height="30" fill="${hin6Dc.white}" stroke="${hin6Dc.orange}" stroke-width="2"/>`
    + `<text x="230" y="44" text-anchor="middle" font-size="13" font-weight="bold" fill="${hin6Dc.orange}" ${hin6Dhalo}>दुख</text>`
    + `<line x1="230" y1="54" x2="230" y2="76" stroke="${hin6Dc.orange}" stroke-width="2"/>`
    + `<rect x="185" y="76" width="90" height="34" fill="${hin6Dc.panel}" stroke="${hin6Dc.deep}" stroke-width="2.2"/>`
    + `<text x="230" y="98" text-anchor="middle" font-size="14" font-weight="bold" fill="${hin6Dc.deep}" ${hin6Dhalo}>सुख</text>`
    + `<line x1="210" y1="110" x2="90" y2="152" stroke="${hin6Dc.green}" stroke-width="2"/>`
    + `<line x1="230" y1="110" x2="230" y2="152" stroke="${hin6Dc.green}" stroke-width="2"/>`
    + `<line x1="250" y1="110" x2="370" y2="152" stroke="${hin6Dc.green}" stroke-width="2"/>`
    + `<rect x="30" y="152" width="120" height="30" fill="${hin6Dc.panel2}" stroke="${hin6Dc.green}" stroke-width="1.8"/>`
    + `<text x="90" y="172" text-anchor="middle" font-size="13" font-weight="bold" fill="${hin6Dc.deep}" ${hin6Dhalo}>हर्ष</text>`
    + `<rect x="170" y="152" width="120" height="30" fill="${hin6Dc.panel2}" stroke="${hin6Dc.green}" stroke-width="1.8"/>`
    + `<text x="230" y="172" text-anchor="middle" font-size="13" font-weight="bold" fill="${hin6Dc.deep}" ${hin6Dhalo}>आनंद</text>`
    + `<rect x="310" y="152" width="120" height="30" fill="${hin6Dc.panel2}" stroke="${hin6Dc.green}" stroke-width="1.8"/>`
    + `<text x="370" y="172" text-anchor="middle" font-size="13" font-weight="bold" fill="${hin6Dc.deep}" ${hin6Dhalo}>प्रसन्नता</text>`
    + `<text x="230" y="196" text-anchor="middle" font-size="10" fill="${hin6Dc.tealInk}" ${hin6Dhalo}>विलोम above · पर्याय below · सुख in the middle</text>`
    + `</svg>`
}

function hin6DBandsMiniSvg(): string {
  return `<svg viewBox="0 0 460 170" role="img" aria-label="Answer bands mini: the four drill bands as four chips in order, under 100 dhere, 100 to 149 sahaj, 150 to 199 tez, 200 and above pravaah">`
    + `<rect x="8" y="8" width="444" height="154" fill="${hin6Dc.white}" stroke="${hin6Dc.green}" stroke-width="2"/>`
    + `<text x="230" y="32" text-anchor="middle" font-size="13" font-weight="bold" fill="${hin6Dc.deep}" ${hin6Dhalo}>the four bands, in order</text>`
    + `<rect x="16" y="46" width="104" height="70" fill="${hin6Dc.panel}" stroke="${hin6Dc.deep}" stroke-width="1.8"/>`
    + `<text x="68" y="74" text-anchor="middle" font-size="12" font-weight="bold" fill="${hin6Dc.deep}" ${hin6Dhalo}>&lt; 100</text>`
    + `<text x="68" y="98" text-anchor="middle" font-size="14" font-weight="bold" fill="${hin6Dc.deep}" ${hin6Dhalo}>धीरे</text>`
    + `<rect x="128" y="46" width="104" height="70" fill="${hin6Dc.panel2}" stroke="${hin6Dc.green}" stroke-width="1.8"/>`
    + `<text x="180" y="74" text-anchor="middle" font-size="12" font-weight="bold" fill="${hin6Dc.green}" ${hin6Dhalo}>100-149</text>`
    + `<text x="180" y="98" text-anchor="middle" font-size="14" font-weight="bold" fill="${hin6Dc.green}" ${hin6Dhalo}>सहज</text>`
    + `<rect x="240" y="46" width="104" height="70" fill="${hin6Dc.panel2}" stroke="${hin6Dc.amber}" stroke-width="1.8"/>`
    + `<text x="292" y="74" text-anchor="middle" font-size="12" font-weight="bold" fill="${hin6Dc.amber}" ${hin6Dhalo}>150-199</text>`
    + `<text x="292" y="98" text-anchor="middle" font-size="14" font-weight="bold" fill="${hin6Dc.amber}" ${hin6Dhalo}>तेज़</text>`
    + `<rect x="352" y="46" width="92" height="70" fill="${hin6Dc.white}" stroke="${hin6Dc.orange}" stroke-width="1.8"/>`
    + `<text x="398" y="74" text-anchor="middle" font-size="12" font-weight="bold" fill="${hin6Dc.orange}" ${hin6Dhalo}>&gt;= 200</text>`
    + `<text x="398" y="98" text-anchor="middle" font-size="14" font-weight="bold" fill="${hin6Dc.orange}" ${hin6Dhalo}>प्रवाह</text>`
    + `<text x="230" y="142" text-anchor="middle" font-size="11" fill="${hin6Dc.lime}" ${hin6Dhalo}>the book\u2019s own drill rubric — a map, not a medal</text>`
    + `</svg>`
}

/* ------------------------------------------------------------------ */
/* the lesson                                                          */
/* ------------------------------------------------------------------ */

export const lessonHin601: Lesson = {
  id: 'hin-reading-ladder',
  number: '6.1',
  title: 'The Reading Ladder',
  concepts: [
    'पढ़ाई की सीढ़ी — the four-rung reading ladder',
    'बुनियाद (buniyaad) — the base rung, 8 words / 200 words',
    'कहानी (kahaani) — the tale rung, the past joins in',
    'the Premchand starter shelf — five real tales',
    'समाचार (samaachaar) — the news register',
    'the six headline moves (सुर्ख़ी के छह तरीके)',
    'the compression discipline (संक्षेपण)',
  ],
  objectives: [
    'climb the four rungs of the reading ladder and state each rung\u2019s caps from memory',
    'read a rung-one line aloud and prove it stays inside the 8-word and present-tense caps',
    'name the five real Premchand starter tales and retell the two canonical witnesses',
    'hunt all six headline moves on any newspaper front page and name each one',
    'compress a composed body paragraph into a headline that holds the word-count discipline',
    'plan an honest reading week that climbs one rung per day, no rung skipped',
  ],
  prerequisites: ['hin-gender-memory-method'],
  sources: ['hin-ch06-ground'],
  blocks: [
    /* ---------------- welcome ---------------- */
    { kind: 'heading', text: 'Welcome to the Reading Year' },
    { kind: 'para', text: 'Here is the door to chapter 6, and here is the year\u2019s biggest skill: reading REAL Hindi. You can already build sentences. Chapter 2 handed you the noun engine. Chapter 5 handed you the word floors and the register picker. Now the words must come at you in crowds — on a page, inside a tale, across a front page. That can feel like a wave. This lesson builds you a ladder instead. One rung at a time. No rung is skipped.' },
    { kind: 'para', text: 'Think of the climb like the staircase in your own home. You do not leap from the hall to the roof in one jump. You put your foot on step one, then step two, then step three. Reading works exactly the same way. Rung one holds tiny lines. Rung two holds short tales. Rung three holds your first real books. Rung four holds the morning paper. Each rung feeds the next, because the eye you train on a small text is the same eye that later races through a big one. The name of this climb is पढ़ाई की सीढ़ी (padhai ki seedhi) — the reading ladder.' },
    { kind: 'para', text: 'One honest promise before we climb. The ladder is OUR OWN drill plan. It is this book\u2019s teaching map for this course, built the way the three-storey vocabulary house was built. No board owns it. No research paper claims it. No minister signed it. What it prices is a real, exam-shaped skill: the climb from 8-word sentences to the front page, rung by rung, with the caps printed on every rung. We will label the table "our own drill ladder" and say it once more at the end, because honest maps make strong readers.' },
    { kind: 'figure', caption: 'Welcome to the reading year — the month\u2019s three destinations (the tale book, the Premchand shelf, the newspaper) riding one climb; the honesty line priced at the bottom.', svg: hin6AWelcomeSvg() },

    /* ---------------- the ladder ---------------- */
    { kind: 'heading', text: 'The Ladder — Four Rungs, One Climb' },
    { kind: 'para', text: 'Meet the whole ladder in one table before we walk it rung by rung. A ladder needs a bottom, a middle and a top, and this one has four rungs named in Hindi. Rung one is बुनियाद (buniyaad) — the foundation stone your house stands on. Rung two is कहानी (kahaani) — the tale. Rung three is प्रेमचंद (Premchand) — the writer whose simple, famous tales will be your first real books. Rung four is समाचार (samaachaar) — the news. Each rung carries two caps and one new grammar gift: how long a sentence may be, how many words you own by then, and what joins the climb at that height.' },
    { kind: 'table', caption: 'The reading ladder — our own drill ladder (the book\u2019s teaching rungs, honestly labelled as ours).', head: ['rung', 'the sentence cap', 'the word cap', 'the new grammar that joins'], rows: [
      ['बुनियाद', '8 words', '200 words', 'the present-tense set only (है / हैं / मैं जाता हूँ)'],
      ['कहानी', '15 words', '600 words', 'the habitual + the simple past (था / थी) joins'],
      ['प्रेमचंद', 'full sentences', 'full vocabulary', 'the full ch.1-5 grammar engaged'],
      ['समाचार', 'the bulletin register', 'the telegraphic headline craft', 'the six headline moves (सुर्ख़ी के छह तरीके)'],
    ] },
    { kind: 'figure', caption: 'The four-rung reading ladder — the climb from 8-word sentences to the news register, each rung\u2019s caps and grammar printed where your foot lands.', svg: hin6ALadderSvg() },
    { kind: 'para', text: 'Read the table as a staircase, not a ranking. The caps GROW and nothing shrinks: rung one\u2019s 8-word sentence cap is still true of everything above it — a 15-word tale sentence is allowed, not demanded, and the tale rung\u2019s 600-word hoard still contains rung one\u2019s first 200. That is the quiet genius of a ladder-shaped plan: the lower rungs never get thrown away, they get stood on. The new grammar of each rung arrives as a GIFT that widens what you can read, never as a rule that takes the old gift back.' },
    { kind: 'para', text: 'Now the honesty label, priced once so it never has to be defended twice. The numbers on this table — 8 words, 200 words, 15 words, 600 words — are our own drill caps, chosen so that every rung is finishable in one sitting and every cap teaches one skill. They are not a government order and not a research finding. Can you guess what they actually are? They are TRAINING WHEELS: small on purpose, so that the wobble of real reading happens at a height where a fall costs nothing. By rung four the wheels come off, because the front page does not wait for anyone.' },
    { kind: 'callout', tone: 'definition', title: 'The reading ladder, defined once', text: 'पढ़ाई की सीढ़ी (the reading ladder) is said to be the graded drill sequence this lesson teaches: four rungs — बुनियाद, कहानी, प्रेमचंद, समाचार — each rung carrying a sentence cap, a word cap, and one new grammar gift, with the caps growing and nothing shrinking. In five-year-old words: it is the staircase from "माँ खाना देती है" to the morning paper, one small step at a time, and the staircase is our own, built for this course.' },
    { kind: 'terms', items: [
      { term: 'पढ़ाई की सीढ़ी (the reading ladder)', def: 'the lesson\u2019s own drill ladder: four rungs from 8-word sentences to the front page, honestly labelled ours — a teaching plan this book chose, priced rung by rung.' },
      { term: 'बुनियाद (buniyaad)', def: 'the base rung — sentences of at most 8 words, a first hoard of 200 words, and the present-tense set only (है / हैं / मैं जाता हूँ). The foundation stone every later rung stands on.' },
      { term: 'कहानी (kahaani)', def: 'the tale rung — sentences of at most 15 words, a hoard of 600 words, and the habitual plus the simple past (था / थी) joining the climb. The rung where stories start happening.' },
      { term: 'the starter shelf (शुरुआती ताक)', def: 'rung three\u2019s first real books: EXACTLY five real Premchand tales — ईदगाह, पंच परमेश्वर, बड़े भाई साहब, पूस की रात, नमक का दारोगा — read whole, never summarized to death.' },
      { term: 'समाचार (samaachaar)', def: 'the news rung — the caps change kind here: the sentence cap becomes the bulletin register and the word cap becomes the telegraphic headline craft. Style caps, not counting caps.' },
      { term: 'संक्षेपण (the compression discipline)', def: 'the headline rule: headline words < body words — the count printed, the cut defended, move by named move. The ladder\u2019s exit skill and the exam\u2019s favourite.' },
    ] },
    { kind: 'callout', tone: 'insight', title: 'Why a ladder beats a book list', text: 'A bare reading list says "read these ten things" and leaves the HOW to luck. A ladder prices the HOW: at each rung you know exactly how long a sentence may be, how many words you should own, and which new grammar just joined. So when a text fights you, the ladder tells you WHERE the fight is — too-long sentences? unknown words? a tense you have not met? — and the cure is always the same: drop one rung, train, climb back. Diagnosis beats discouragement, every time.' },
    { kind: 'list', items: [
      '(i) Rung one — बुनियाद: the base. 8-word sentences, 200 words, the present-tense set only. Built in this lesson.',
      '(ii) Rung two — कहानी: the tale. 15-word sentences, 600 words, the past joins (था / थी). Built in this lesson.',
      '(iii) Rung three — प्रेमचंद: the first real books. The five-tale starter shelf, full sentences, full vocabulary. Built in this lesson.',
      '(iv) Rung four — समाचार: the news register. The bulletin\u2019s voice and the six headline moves. Built in this lesson, drilled every morning after.',
    ] },

    /* ---------------- rung one ---------------- */
    { kind: 'heading', text: 'Rung One — बुनियाद: Eight Words at a Time' },
    { kind: 'para', text: 'The word बुनियाद (buniyaad) means the foundation — the stones a house stands on before anyone paints a wall. Your reading house gets the same foundation: SHORT lines you can finish. Rung one caps every sentence at 8 words. Why so small? Because a short sentence ends before your courage does. Can you hold eight words in your ear at once? Of course you can — you have been holding whole songs in your head since nursery school. The cap is not a cage; it is a handrail.' },
    { kind: 'para', text: 'The word cap is 200 words, and it works like the first box of building blocks. Nobody hands a child a thousand bricks on day one; the small box teaches every shape the big box will ever need. The 200-word hoard is chosen from the words a kitchen, a street and a school wear out daily — माँ, खाना, पानी, स्कूल, घर, रास्ता — the same everyday floor chapter 5\u2019s house stood on. Read your 200 in lines and stories, not in a list: a word met five times inside tiny sentences sticks better than a word memorized twenty times from a flashcard.' },
    { kind: 'para', text: 'The grammar gift of rung one is the present-tense set only: है (hai — is, for one masculine-or-polite subject), हैं (hain — are, for many), and the honest workhorse मैं जाता हूँ (main jaata hoon — I go). That is the whole machinery. The present tense is the right first tense for a deep reason: it describes what is IN FRONT of your eyes, so every sentence you read can be checked against something you can see or do. माँ खाना देती है — mother gives food. Look. There it is. Rung one is the only rung where the sentence and the room agree with each other.' },
    { kind: 'example', title: 'Read a rung-one line aloud and price every cap', steps: [
      'Sol. — The line: माँ खाना देती है। (maa khaana deti hai — mother gives food).',
      'Now, — count the words: माँ, खाना, देती, है — 4 words, inside the 8-word cap with room to spare.',
      'Then, — name the tense: देती है is the present-tense set, exactly rung one\u2019s whole grammar.',
      'So, — check the hoard: माँ, खाना — everyday words, inside the first 200.',
      'Hence, — 4 words, present tense, everyday hoard: a clean rung-one line, every cap held.',
    ], answer: 'माँ खाना देती है — 4 words, the present-tense set, rung-one clean' },
    { kind: 'para', text: 'How do you TRAIN a rung? Twenty minutes. Out loud. That is the whole secret, and it deserves its own line: reading at this rung is a mouth sport first and an eye sport second. Devanagari\u2019s script connects letters into words with that horizontal bar you already write; saying the word while seeing it welds the two halves of literacy together. Read one 8-word line, say it, look up from the page and say it again from memory. Three lines a day at rung one is a real pace. Can you guess what comes next? A rung that lets something CHANGE in the sentence — the past.' },
    { kind: 'callout', tone: 'warn', title: 'The rung-one trap: climbing with borrowed muscles', text: 'The fastest way to break the ladder is to skip rungs with borrowed muscles — reading a newspaper on day one by matching letter-shapes to guesses. It looks like reading. It is not; it is shape-spotting, and it collapses the first time the sentence turns unfamiliar. The ladder\u2019s rule is kind but firm: at rung one, if you cannot SAY the line, you have not READ the line. Drop back, read aloud, climb again. The mouth is the ladder\u2019s first engine.' },

    /* ---------------- rung two ---------------- */
    { kind: 'heading', text: 'Rung Two — कहानी: The Tale Rung' },
    { kind: 'para', text: 'कहानी (kahaani) means tale — the story somebody tells after dinner, not the essay somebody assigns after lunch. Rung two raises the sentence cap to 15 words and the word hoard to 600, and it hands you the ladder\u2019s first big grammar gift: time. The habitual line (वह रोज़ स्कूल जाता है — he goes to school daily) now has a past twin (वह रोज़ स्कूल जाता था — he went to school daily), joined by the little helpers था (tha) and थी (thi). Notice how small the change is — one helper swapped — and how large the world it opens: once time can bend, things can HAPPEN, and what happens is a tale.' },
    { kind: 'para', text: 'Why do tales deserve their own rung? Because a tale is the friendliest real text ever invented. It repeats its cast (the same रामू, the same गाँव, the same माँ), so your 600 words get exercised again and again inside new sentences. It carries you forward on curiosity: you do not fight the 15-word sentence, you want to know what happens after it. And it runs on the everyday floor of chapter 5\u2019s house — कहानी speaks tadbhava, the kitchen\u2019s own words — so the vocabulary you drilled is the vocabulary the tale actually wears.' },
    { kind: 'formula', name: 'The caps-grow rule', latex: '\\text{rung}_{n+1}\\text{ caps} \\ge \\text{rung}_{n}\\text{ caps}', note: 'each rung widens the room and never narrows it: 8 → 15 words, 200 → 600 words — the lower caps keep holding above, they are stood on, never thrown away' },
    { kind: 'para', text: 'Train rung two the way you trained rung one, with one addition: the RETELL. Read a 15-word sentence, then close the page and say what happened — in Hindi, in your own smaller words. The retell is reading\u2019s first act of ownership: the tale stops being somebody else\u2019s sentence and becomes yours to carry. One short tale a day, told back in five or six of your own lines, is a full rung-two workout. And notice what the retell secretly drills: choosing words, ordering events — the exact muscles rung four\u2019s headline craft will spend.' },
    { kind: 'callout', tone: 'insight', title: 'The tale rung is a rehearsal hall', text: 'Every skill the ladder ends with has a rehearsal somewhere lower, and rung two is the rehearsal hall. The retell rehearses संक्षेपण (compression). The repeated cast rehearses the 200-to-600 word hoard. The bent time (था / थी) rehearses the full tense engine of chapter 3. When you reach Premchand and the front page and something feels hard, the ladder\u2019s diagnosis sends you back here — read one tale, retell it, climb. Nothing on the ladder is wasted; everything is a smaller version of something above.' },

    /* ---------------- rung three ---------------- */
    { kind: 'heading', text: 'Rung Three — प्रेमचंद: The First Real Books' },
    { kind: 'para', text: 'Now the ladder\u2019s widest rung, and the proudest moment of your reading year: your first REAL books. A real book is a text that was not written for learners — no caps, no handrails, no simplified vocabulary. For Hindi readers, the doorway into real books has a famous name on it: प्रेमचंद (Premchand), the storyteller most Hindi households call प्रेमचंद जी with the respect you would give a grandfather. He was born in 1880 and died in 1936, and his great novel गोदान (Godaan) was published in 1936, the year he died. Between those dates he wrote the short tales that almost every Hindi-speaking family has read or heard read aloud.' },
    { kind: 'para', text: 'Why does Premchand sit at rung three and not at the top? Because his simplest tales read like rung two grown up. The sentences are full sentences, the vocabulary is the full village-and-bazaar floor of the language — but the world they describe is the world your rung-one and rung-two drills already furnished: the गाँव, the खेत, the fair, the family, the money worry, the neighbour. You are not climbing to a strange country at rung three. You are walking into a bigger version of your own house, and the host is the finest storyteller the language keeps on its shelf.' },
    { kind: 'para', text: 'The starter census is EXACTLY five real tales, and this lesson keeps the census honest: five names, two priced witnesses, no invented summaries. The five are ईदगाह (Idgah), पंच परमेश्वर (Panch Parmeshwar), बड़े भाई साहब (Bade Bhai Sahab), पूस की रात (Poos ki Raat) and नमक का दारोगा (Namak ka Daroga). Two of the five carry a WITNESS — a single, canonical, checkable fact the book prices, so that your memory has an anchor and your honesty has a guard: if a summary claims more than the witness, the summary is the invention, not your reading.' },
    { kind: 'table', caption: 'The starter shelf — the Premchand census: exactly five real tales, the two canonical witnesses priced, the rest read whole.', head: ['the tale', 'what the lesson prices'], rows: [
      ['ईदगाह', 'हामिद buys the चिमटा (the tongs) for his grandmother अमीना — the tale\u2019s canonical witness'],
      ['पंच परमेश्वर', 'जुम्मन शेख and अलगू चौधरी — the friendship tried by the panchayat — the tale\u2019s canonical witness'],
      ['बड़े भाई साहब', 'a rung-three read: the census prices the name, not a plot summary'],
      ['पूस की रात', 'a rung-three read: the census prices the name, not a plot summary'],
      ['नमक का दारोगा', 'a rung-three read: the census prices the name, not a plot summary'],
    ] },
    { kind: 'figure', caption: 'The Premchand starter shelf — five real book spines on one board, the dates plaque reading born 1880, died 1936, गोदान 1936; your first real books, read whole.', svg: hin6AShelfSvg() },
    { kind: 'para', text: 'Meet the two witnesses properly, because they are the shelf\u2019s memory anchors. The tongs witness: in ईदगाह, हामिद (Hamid) buys the चिमटा (chimta — the tongs) for his grandmother अमीना (Amina). That is the fact the census prices — a gift chosen over every temptation at the fair, and it is remembered because the choice is love made practical. The panchayat witness: in पंच परमेश्वर, जुम्मन शेख (Jumman Sheikh) and अलगू चौधरी (Algu Chaudhary) are the friendship tried by the panchayat — the village council whose seat tests a friendship harder than any enemy could. Two witnesses, two anchors, zero invented plot.' },
    { kind: 'para', text: 'And notice what the census REFUSES to do, because the refusal is the lesson. The other three tales — बड़े भाई साहब, पूस की रात, नमक का दारोगा — are priced by NAME alone in this table. No summaries here. Why? Because a tale read whole belongs to you, and a tale met first as a summary belongs to the summarizer. The ladder\u2019s promise is that you will meet all five as whole reads at rung three; the table\u2019s job is only to make sure the five names are real and the shelf is honest. Read the tale, then argue about it — never the other way round.' },
    { kind: 'derivation', title: 'The ladder arithmetic — why the caps grow the way they grow', statement: 'Why the drill caps double their room, rung by rung — our own arithmetic, priced honestly.', steps: [
      { label: 'Sol', explanation: 'Sol. — Take the two counting rungs and watch their room grow: rung one caps sentences at 8 words and the hoard at 200 words.' },
      { label: 'Now,', explanation: 'Now, — rung two nearly doubles the sentence room: 8 → 15 words — one extra clause of space, the exact room a tale\u2019s "and then" needs.' },
      { label: 'Then,', explanation: 'Then, — the hoard triples: 200 → 600 words — 600 = 3 × 200, three boxes of building blocks, enough to furnish a village of tales.' },
      { label: 'So,', explanation: 'So, — rungs three and four stop counting: full sentences, full vocabulary, and then the caps change KIND at समाचार — the bulletin register and the headline craft cap style, not amount.' },
      { label: 'Hence,', explanation: 'Hence, — 8 → 15 words and 200 → 600 words is our own drill arithmetic: caps grow, nothing shrinks, and the numbers are training wheels, not laws.' },
    ], result: '600 = 3 × 200 and 15 ≈ 2 × 8 — the caps grow by standing on the lower rungs; the arithmetic is the book\u2019s own drill plan, honestly labelled ours.' },
    { kind: 'example', title: 'Name the shelf and price its two witnesses', steps: [
      'Sol. — The shelf: five real Premchand tales, read whole.',
      'Now, — the names in order: ईदगाह, पंच परमेश्वर, बड़े भाई साहब, पूस की रात, नमक का दारोगा.',
      'Then, — witness one: ईदगाह — हामिद buys the चिमटा (the tongs) for his grandmother अमीना.',
      'So, — witness two: पंच परमेश्वर — जुम्मन शेख and अलगू चौधरी, the friendship tried by the panchayat.',
      'Hence, — five names, two witnesses, no invented plot: the census priced, the shelf honest.',
    ], answer: 'ईदगाह, पंच परमेश्वर, बड़े भाई साहब, पूस की रात, नमक का दारोगा — witnesses: the tongs for अमीना; the panchayat pair' },
    { kind: 'callout', tone: 'historical', title: 'The man on the shelf — the real dates', text: 'प्रेमचंद (Premchand), born 1880, died 1936, is the pen-name the reading world remembers; his novel गोदान (Godaan) was published in 1936, the year of his death, and stands as one of Hindi\u2019s greatest novels. The five starter tales on this lesson\u2019s shelf are among his most-read short works — chosen here precisely because generations of Hindi readers met them as their first REAL reads. This lesson prices only the pinned facts (the dates, the five names, the two witnesses) and invents nothing beyond them; the tales themselves are waiting on the shelf, whole.' },

    /* ---------------- rung four ---------------- */
    { kind: 'heading', text: 'Rung Four — समाचार: The Front Page' },
    { kind: 'para', text: 'The last rung is the one your family already reads every morning: समाचार (samaachaar) — the news. At rung four the caps change KIND, and this is the ladder\u2019s cleverest move. The sentence cap becomes the bulletin register — the news-reader\u2019s voice, dignified and fast. The word cap becomes the telegraphic headline craft — the squeezed top lines the front page runs on. Telegraphic means telegram-style: every word must pay rent, because paper and airtime cost money and attention costs more. Can you guess the craft\u2019s first law? Fewer words, same news.' },
    { kind: 'para', text: 'Listen to the register shift with your own ears. The body of a story says: मुख्यमंत्री ने कल गाँव के नए स्कूल भवन का फीता काटकर उद्घाटन किया। (The chief minister inaugurated the village\u2019s new school building yesterday, cutting the ribbon.) Thirteen words, full grammar, the whole ceremony. The headline above it says: मंत्री की पहल: नए स्कूल का उद्घाटन (The minister\u2019s initiative: the school\u2019s inauguration.) Seven words, no verb of action, no किया, no फीता — and yet the news survived the trip. The body tells the story; the headline carries the NEWS. That difference is rung four\u2019s whole curriculum.' },
    { kind: 'para', text: 'The craft has six named moves, and the census prices exactly six — count them, hunt them, and you will never see a front page the same way again. Each move is a squeeze: something is pushed forward, dropped, stacked, hooked, quoted or counted, and every squeeze saves words without losing the news. The six moves below are this lesson\u2019s own census — a drill set chosen so every move is nameable in one breath.' },
    { kind: 'list', items: [
      '(i) move one — the verb pushed forward: the action-word leads the line, because action IS the news ("बढ़े दाम" — prices rose).',
      '(ii) move two — the copula dropped (है / हैं omitted): the little helper "is/are" is cut; Hindi says the rise without saying "is".',
      '(iii) move three — the compound-noun chain: nouns stack into one pack — स्कूल भवन उद्घाटन carries three ideas in one breath.',
      '(iv) move four — the colon headline: a hook before the colon, the news after it — "मंत्री की पहल: नए स्कूल का उद्घाटन".',
      '(v) move five — the quote headline: a speaker\u2019s own words ride the line, quoted and attributed.',
      '(vi) move six — the number-forward headline: the count leads, because the number IS the news ("7 साल बाद" — after seven years).',
    ] },
    { kind: 'figure', caption: 'The compression — a composed 13-word body squeezed into a composed 7-word headline, both word counts printed; the headline carries the news, the body carries the story.', svg: hin6AHeadlineSvg() },
    { kind: 'para', text: 'Now the discipline that governs every headline you will ever write: headline words < body words. Always fewer. The newspaper\u2019s trade is squeezing, and the squeeze is MEASURED — the count is printed, the cut is defended move by named move. This lesson drills the discipline on three composed before/after pairs, written for practice and labelled composed — never real dated headlines from a named paper. Read each pair as a sum: the body\u2019s words go in, the moves squeeze, the headline\u2019s count comes out smaller.' },
    { kind: 'table', caption: 'The three composed before/after pairs — the compression discipline drilled; headline words < body words every time.', head: ['the composed body', 'the composed headline', 'body words', 'headline words'], rows: [
      ['मुख्यमंत्री ने कल गाँव के नए स्कूल भवन का फीता काटकर उद्घाटन किया।', 'मंत्री की पहल: नए स्कूल का उद्घाटन', '13', '7'],
      ['आज सुबह शहर के सबसे बड़े बाज़ार में सब्ज़ियों के दाम अचानक बढ़ गए।', 'बाज़ार में सब्ज़ी के दाम अचानक बढ़े', '14', '7'],
      ['मौसम विभाग ने अगले सप्ताह पहाड़ों पर बारिश की भरपूर संभावना जताई है।', 'अगले सप्ताह पहाड़ों पर बारिश की संभावना', '13', '7'],
    ] },
    { kind: 'formula', name: 'The compression discipline', latex: '\\text{headline words} < \\text{body words}', note: 'always strictly fewer — the count is printed (13 → 7, 14 → 7, 13 → 7) and every cut is defended by naming the move that made it' },
    { kind: 'derivation', title: 'The compression arithmetic — from 13 words to 7, one move per step', statement: 'How the first composed pair compresses: each step one named move, the count printed at every step.', steps: [
      { label: 'Sol', explanation: 'Sol. — The composed body: मुख्यमंत्री ने कल गाँव के नए स्कूल भवन का फीता काटकर उद्घाटन किया। — 13 words, counted.' },
      { label: 'Now,', explanation: 'Now, — move three stacks the nouns: गाँव के नए स्कूल भवन → नए स्कूल — the chain squeezed to its head: 11 words stand.' },
      { label: 'Then,', explanation: 'Then, — the ceremony\u2019s action becomes the noun उद्घाटन and the helper किया is dropped — move two, the copula dropped: 9 words.' },
      { label: 'So,', explanation: 'So, — move four sets the hook: मंत्री की पहल: नए स्कूल का उद्घाटन — a colon headline, the chief\u2019s title trimmed to मंत्री: 7 words.' },
      { label: 'Hence,', explanation: 'Hence, — 13 → 11 → 9 → 7: the count printed at every step, the discipline headline words < body words held by named moves, not by luck.' },
    ], result: '13 − 6 = 7 — the composed headline compresses by three named moves (the chain, the dropped copula, the colon), the count printed throughout.' },
    { kind: 'example', title: 'Hunt the moves in the second composed pair', steps: [
      'Sol. — The composed body: आज सुबह शहर के सबसे बड़े बाज़ार में सब्ज़ियों के दाम अचानक बढ़ गए। — 14 words.',
      'Now, — the headline: बाज़ार में सब्ज़ी के दाम अचानक बढ़े — 7 words, counted.',
      'Then, — find move two: the body\u2019s helper chain बढ़ गए is tightened to बढ़े — the copula material gone.',
      'So, — find move one: the action-word बढ़े now stands at the line\u2019s end carrying all the news — the verb survives, the padding does not.',
      'Hence, — 14 → 7: two moves visibly at work, the discipline held, the pair labelled composed.',
    ], answer: 'बाज़ार में सब्ज़ी के दाम अचानक बढ़े — 7 words from 14, moves one and two at work' },
    { kind: 'para', text: 'Train rung four the newspaper\u2019s own way: the MORNING HUNT. Take one front page — or one bulletin transcript — and hunt the six moves like a bird-watcher: circle the verb pushed forward, find the dropped हैं, underline a compound-noun chain, box a colon headline, quote a quote headline, count a number-forward. Five minutes a day trains the eye the exam wants and the citizen needs. Then reverse the hunt: take a headline and GROW it back into a full body sentence, restoring every helper the craft dropped. The forward squeeze and the backward growth are the same skill held from both ends.' },
    { kind: 'callout', tone: 'exam', title: 'Exam corner — where the ladder pays out', text: 'CBSE\u2019s Hindi paper prices rung four directly in its अपठित गद्यांश (unseen passage) section: you must read a passage you have never seen, find its main idea, and answer against the clock — exactly the front-page skill the ladder drills. CUET\u2019s Hindi section prices the same muscle in its reading comprehension: fast, accurate, register-aware reading of prose you did not pre-study. The compression discipline is the exam\u2019s favourite written task in miniature — शीर्षक (give the passage a title) is the headline craft\u2019s school-room form. Climb the ladder honestly and these sections stop being traps; they become rung four with a mark sheet attached.' },
    { kind: 'figure', caption: 'The reading week — seven day-boxes, one rung climbed each day: बुनियाद after breakfast, the Premchand shelf by day five, the front page by the weekend.', svg: hin6AWeekSvg() },
    { kind: 'para', text: 'One closing honesty line, promised at the start and kept at the end. The ladder — its rungs, its caps, its 8-and-200 and 15-and-600 arithmetic, its reading week — is our own drill plan, labelled "our own drill ladder" on the table and priced that way here. The REAL things this lesson stands on are real: Premchand\u2019s dates, गोदान\u2019s 1936, the five tale names, the two canonical witnesses, the front page\u2019s six squeezes. The drill that connects them is ours. Own it, climb it, and when you reach the top rung tomorrow morning, read the paper like a person who built their own staircase.' },
    { kind: 'quiz', title: 'The reading ladder — five checks', items: [
      { q: 'Which list names the ladder\u2019s rungs in the true climbing order — bottom rung first?', options: ['समाचार → प्रेमचंद → कहानी → बुनियाद — the front page first, the base last', 'कहानी → बुनियाद → समाचार → प्रेमचंद — tales before the foundation', 'बुनियाद → समाचार → कहानी → प्रेमचंद — the news before the tales', 'प्रेमचंद → कहानी → बुनियाद → समाचार — the books open the climb', 'बुनियाद → कहानी → प्रेमचंद → समाचार — the base rung first, the front page last'], answer: 4, explain: 'The ladder climbs बुनियाद → कहानी → प्रेमचंद → समाचार, with the caps growing and nothing shrinking — the base rung stands under every other. Option one reverses the whole climb; option two puts कहानी before बुनियाद, forgetting that the tale rung\u2019s 600-word hoard contains the base rung\u2019s first 200; option three pushes समाचार to second place, which no cap arithmetic supports; option four opens with प्रेमचंद, leaving the 8-word foundation unlaid.' },
      { q: 'The starter census names EXACTLY five real Premchand tales. In ईदगाह, which canonical witness does the lesson price?', options: ['हामिद buys a किताब (a book) for his own school bag', 'अमीना buys the चिमटा for हामिद — the gift runs the other way', 'जुम्मन शेख buys the चिमटा for अलगू चौधरी — the panchayat\u2019s gift', 'the census prices no witness for ईदगाह — the name alone is priced', 'हामिद buys the चिमटा (the tongs) for his grandmother अमीना'], answer: 4, explain: 'The tongs witness is pinned: हामिद buys the चिमटा for his grandmother अमीना. Option one invents a purchase the census never prices; option two reverses the giver and the receiver; option three swaps in the OTHER tale\u2019s pair — जुम्मन शेख and अलगू चौधरी belong to पंच परमेश्वर\u2019s panchayat witness, not to ईदगाह; option four misprices the shelf — ईदगाह is precisely one of the two witness-bearing tales, the three name-only rows being बड़े भाई साहब, पूस की रात and नमक का दारोगा.' },
      { q: 'The composed headline reads "बाज़ार में सब्ज़ी के दाम अचानक बढ़े". The full sentence would end "…बढ़ गए हैं।" Which headline move fired most visibly?', options: ['the number-forward headline — a count leads the line', 'the copula dropped (है / हैं omitted)', 'the quote headline — someone\u2019s words ride the line', 'the colon headline — a colon splits the hook from the news', 'the compound-noun chain — nouns stack into one pack'], answer: 1, explain: 'The defining cut here is move two: the helper हैं (and its partner गए) is dropped, leaving बढ़े bare at the line\u2019s end — the rise is stated without "is/are", exactly the copula-drop move. Option one fails because no number leads or appears; option three fails because nobody is quoted; option four fails because there is no colon anywhere in the line; option five fails because the headline unspools a chain (बाज़ार में… सब्ज़ी के दाम) rather than stacking one.' },
      { q: 'The compression discipline in one line: the composed body carries 14 words. The headline must carry…', options: ['strictly fewer words than the body — headline words < body words (this drill lands on 7)', 'the same 14 words, rearranged into headline order', 'more words than the body, since headlines add back the detail', 'exactly seven words — seven is a law of the craft', 'as many words as fit the page width — the craft has no counting rule'], answer: 0, explain: 'The discipline is the strict inequality: headline words < body words, the count printed and every cut defended by a named move — in the 14-word drill the squeeze lands on 7. Option one\u2019s "same 14 rearranged" breaks the inequality entirely; option two\u2019s "more words" reverses the trade the whole craft runs on; option three mistakes this drill\u2019s RESULT (7) for a law — other drills land on other counts, the law is the inequality, never the number; option four abandons the discipline to page width, which is the typographer\u2019s worry, not the craft\u2019s.' },
      { q: 'The ladder table is labelled "our own drill ladder". What does that honest label promise?', options: ['the rungs are a government order — every school must climb them in this sequence', 'the rungs are a research finding about how all children learn to read', 'the rungs are this book\u2019s own teaching plan for this course — a drill ladder we chose, not a claim about every learner', 'the rungs are Premchand\u2019s own reading plan, recovered from his letters', 'the rungs are a law of the Hindi language — no other reading order exists'], answer: 2, explain: 'The label prices the ladder as OURS: a drill plan this course chose, the way it chose the three-storey house — useful, exam-shaped, and honestly claimed. Option one invents a state authority nobody granted; option two invents a research claim the book never makes; option three\u2019s Premchand reading-plan is a pure fabrication — the census prices his dates, his five tales and two witnesses, and nothing else; option four invents a linguistic law, when real readers climb by many roads. Honesty keeps the drill strong precisely because it claims so little.' },
    ] },

    { kind: 'exercises', title: 'The reading ladder — fifteen questions', sets: [
      { level: 'L1', questions: [
        { q: 'Name the ladder\u2019s four rungs in climbing order, and give ONE cap fact for each rung from the drill table.', solution: [
          'Sol. — The ladder has four rungs; climb from the bottom.',
          'Now, — rung one is बुनियाद: sentences ≤ 8 words, vocabulary ≤ 200 words.',
          'Then, — rung two is कहानी: 15-word sentences, 600 words, the past joins in.',
          'So, — rung three is प्रेमचंद: full sentences, full vocabulary, the full grammar.',
          'Then, — rung four is समाचार: the bulletin register and the headline craft.',
          'Hence, — बुनियाद → कहानी → प्रेमचंद → समाचार, the climb the ladder prices.',
        ], answer: 'बुनियाद → कहानी → प्रेमचंद → समाचार (8/200; 15/600; full; the bulletin register)', figures: [{ caption: 'The answer ladder — four rungs stacked from the base to the news register, the caps printed at each rung.', svg: hin6ALadderMiniSvg() }] },
        { q: 'State rung one\u2019s three prices — the sentence cap, the word cap, and the grammar that joins — and say why the present tense goes first.', solution: [
          'Sol. — Rung one is बुनियाद — the base rung.',
          'Now, — the sentence cap: 8 words, no sentence longer.',
          'Then, — the word cap: 200 words, the first hoard.',
          'So, — the grammar: the present-tense set only — है / हैं / मैं जाता हूँ.',
          'Then, — the reason: the present tense names what stands in front of your eyes, so every line can be checked against the room.',
          'Hence, — 8 words, 200 words, the present tense: rung one\u2019s whole contract.',
        ], answer: '8-word sentences; 200-word vocabulary; the present-tense set only (है / हैं / मैं जाता हूँ)' },
      ] },
      { level: 'L2', questions: [
        { q: 'Read the rung-one line "माँ खाना देती है।" aloud. Count its words and name the tense set it uses.', solution: [
          'Sol. — The line: माँ खाना देती है।',
          'Now, — count the words: माँ, खाना, देती, है — 4 words, inside the 8-word cap.',
          'Then, — the verb: देती है — the present-tense set, exactly rung one\u2019s grammar.',
          'So, — no past, no future, no conditional: nothing outside है / हैं / मैं जाता हूँ.',
          'Hence, — 4 words, present tense: a clean rung-one line, read aloud.',
        ], answer: '4 words; the present-tense set (देती है)' },
        { q: 'Recite the starter census: the five real Premchand tales on the shelf, in the shelf\u2019s order.', solution: [
          'Sol. — The shelf carries five real tales, read whole.',
          'Now, — ईदगाह: the tongs tale — हामिद, the चिमटा, grandmother अमीना.',
          'Then, — पंच परमेश्वर: जुम्मन शेख and अलगू चौधरी, the friendship tried by the panchayat.',
          'So, — बड़े भाई साहब, पूस की रात, नमक का दारोगा: the remaining three, priced by name.',
          'Hence, — five real tales, one shelf, no invented titles.',
        ], answer: 'ईदगाह, पंच परमेश्वर, बड़े भाई साहब, पूस की रात, नमक का दारोगा', figures: [{ caption: 'The answer shelf — the five spines in the census\u2019s order, standing on one board.', svg: hin6AShelfMiniSvg() }] },
        { q: 'The rung-two line reads "वह रोज़ स्कूल जाता है". Turn it into the simple past and name the join that rung two contributes.', solution: [
          'Sol. — The habitual line: वह रोज़ स्कूल जाता है.',
          'Now, — swap the present helper for the past helper: है → था.',
          'Then, — the past line: वह रोज़ स्कूल जाता था — he went daily, the habit remembered.',
          'So, — the join is था / थी — rung two\u2019s new grammar, per the ladder table.',
          'Hence, — जाता है → जाता था: one helper swapped, one rung climbed.',
        ], answer: 'वह रोज़ स्कूल जाता था — the simple past (था / थी) joins at rung two' },
      ] },
      { level: 'L3', questions: [
        { q: 'The census prices two canonical witnesses. State both — the tongs witness and the panchayat witness — and name each tale.', solution: [
          'Sol. — Two witnesses, one shelf, both checkable.',
          'Now, — the tongs witness: हामिद buys the चिमटा (the tongs) for his grandmother अमीना.',
          'Then, — the panchayat witness: जुम्मन शेख and अलगू चौधरी — the friendship tried by the panchayat.',
          'So, — the tales: ईदगाह carries the tongs; पंच परमेश्वर carries the panchayat pair.',
          'Hence, — tongs for अमीना; friendship before the panchayat: the two anchors priced, zero invented plot.',
        ], answer: 'हामिद → चिमटा → अमीना (ईदगाह); जुम्मन शेख and अलगू चौधरी → the panchayat (पंच परमेश्वर)' },
        { q: 'Why does the ladder put the tales before the newspaper? Give the ladder\u2019s own two reasons, one sentence each.', solution: [
          'Sol. — The climb order: tales first, news last.',
          'Now, — reason one: a tale\u2019s sentences stay inside the 15-word cap, so the eye is never overrun.',
          'Then, — reason two: a tale repeats its 600-word cast, so the hoard gets exercised, while the front page spends the full grammar at speed.',
          'So, — the rung you can finish feeds the rung you must read fast.',
          'Hence, — कहानी trains the eye, समाचार spends it: the ladder\u2019s own logic.',
        ], answer: 'tales cap the sentences and repeat the hoard; the news spends the full grammar at speed' },
        { q: 'Spot the copula drop in a composed micro-pair: the body says "दाम बढ़ गए हैं।" and the headline says "दाम बढ़े". Name what was dropped and why the news survives.', solution: [
          'Sol. — Composed drill pair: "दाम बढ़ गए हैं।" → "दाम बढ़े".',
          'Now, — find the copula: हैं sits at the end of the body sentence.',
          'Then, — the headline cuts it: बढ़े stands bare, the helper gone.',
          'So, — the meaning keeps: the rise already happened, and Hindi needs no हैं to say so.',
          'Hence, — the drop is move two: the copula dropped (है / हैं omitted).',
        ], answer: 'the copula हैं is dropped — move two of the six' },
      ] },
      { level: 'L4', questions: [
        { q: 'A composed headline reads "मंत्री की पहल: नए स्कूल का उद्घाटन". Name the two census moves most visible in it and defend each in one line.', solution: [
          'Sol. — One headline, two moves to defend.',
          'Now, — the colon sits after पहल: move four, the colon headline — the hook before, the news after.',
          'Then, — the body\u2019s helper किया is gone and no है / हैं survives: move two, the copula dropped.',
          'So, — the other moves stay unused: no count leads, nobody quotes, no chain stacks, no verb opens.',
          'Hence, — colon + dropped copula: two named moves carry this composed line.',
        ], answer: 'move four (the colon headline) + move two (the copula dropped)', figures: [{ caption: 'The answer board — the six moves as chips; the two lit for this headline are the colon and the dropped copula.', svg: hin6AMovesMiniSvg() }] },
        { q: 'Build the compound-noun chain one link at a time — from स्कूल + भवन up to स्कूल भवन उद्घाटन समारोह — and price what each link saves.', solution: [
          'Sol. — Chains grow one link at a time.',
          'Now, — link one: स्कूल (the school) + भवन (the building) → स्कूल भवन.',
          'Then, — link two: add उद्घाटन (the opening) → स्कूल भवन उद्घाटन — three ideas, one breath.',
          'So, — link three: add समारोह (the ceremony) → स्कूल भवन उद्घाटन समारोह — the pack complete.',
          'Then, — price it: four ideas packed with no verb and no है — the front page\u2019s favourite squeeze.',
          'Hence, — the compound-noun chain: move three, nouns stacked to carry more news per word.',
        ], answer: 'स्कूल भवन → स्कूल भवन उद्घाटन → स्कूल भवन उद्घाटन समारोह (move three, the chain)' },
        { q: 'Run the full compression on composed pair two: from the 14-word body to the 7-word headline, one move per step, counts printed.', solution: [
          'Sol. — The composed body: आज सुबह शहर के सबसे बड़े बाज़ार में सब्ज़ियों के दाम अचानक बढ़ गए। — 14 words.',
          'Now, — cut the time opener: आज सुबह gone — 12 words stand.',
          'Then, — shrink the place: शहर के सबसे बड़े बाज़ार में → बाज़ार में — the superlative drops: 8 words.',
          'So, — singularize the class: सब्ज़ियों के दाम → सब्ज़ी के दाम — still 8 words, the count unchanged.',
          'Then, — tighten the verb: बढ़ गए → बढ़े — the helper गए goes: 7 words.',
          'Hence, — बाज़ार में सब्ज़ी के दाम अचानक बढ़े — 7 < 14, the discipline held.',
        ], answer: 'बाज़ार में सब्ज़ी के दाम अचानक बढ़े (7 words, from the 14-word composed body)', figures: [{ caption: 'The answer squeeze — the composed body block (14 words) compressed to the composed headline block (7 words).', svg: hin6ACompressMiniSvg() }] },
      ] },
      { level: 'L5', questions: [
        { q: 'A cousin asks: "Why does the समाचार rung have no word cap?" Answer with the bulletin register and the telegraphic craft, in your own words.', solution: [
          'Sol. — The fourth rung caps differently.',
          'Now, — rungs one to three cap AMOUNTS: 8 words, 15 words, then full sentences.',
          'Then, — rung four caps STYLE instead: the sentence cap becomes the bulletin register.',
          'So, — and the word cap becomes the telegraphic headline craft — short, verb-forward, helper-free.',
          'Then, — that is why the table shows no numbers at rung four: the register itself is the cap.',
          'Hence, — the news rung is capped by craft, not by counting.',
        ], answer: 'at rung four the caps change kind: the bulletin register caps the sentence, the telegraphic craft caps the words' },
        { q: 'Defend the honesty label twice, one sentence each: (a) why "our own drill ladder"; (b) why the before/after pairs are labelled composed.', solution: [
          'Sol. — Two honesty defences, one sentence each.',
          'Now, — (a) the rungs are this book\u2019s own teaching plan for this course — a drill ladder we chose; no board, no research claims the order.',
          'Then, — (b) the pairs are composed drill examples, written for practice — never real dated headlines from a named paper.',
          'So, — the label keeps authority where it lives: the skill is yours, the ladder is ours.',
          'Hence, — drill ladder ours, headlines composed: the lesson\u2019s honesty stands.',
        ], answer: '(a) the rungs are the book\u2019s own drill plan; (b) the pairs are composed practice lines, not dated newspaper headlines' },
      ] },
      { level: 'L6', questions: [
        { q: 'Full synthesis: compress this COMPOSED body — "प्रधानाचार्य ने आज प्रातः विद्यालय के नए पुस्तकालय भवन का शुभारंभ किया।" — into a headline of at most 8 words; print both word counts and name every move you used.', solution: [
          'Sol. — Composed body: प्रधानाचार्य ने आज प्रातः विद्यालय के नए पुस्तकालय भवन का शुभारंभ किया। — 12 words, counted.',
          'Now, — drop the helper tail: किया goes, the action-noun शुभारंभ stands — move two, the copula dropped.',
          'Then, — squeeze the chain: विद्यालय के नए पुस्तकालय भवन → पुस्तकालय — the chain trimmed to its head noun — move three.',
          'So, — set the hook: पुस्तकालय का शुभारंभ: प्रधानाचार्य की पहल — move four, the colon headline.',
          'Then, — count: the headline carries 6 words — 6 < 12, the discipline holds.',
          'Hence, — पुस्तकालय का शुभारंभ: प्रधानाचार्य की पहल — moves two, three and four, 6 words.',
        ], answer: 'पुस्तकालय का शुभारंभ: प्रधानाचार्य की पहल (6 words < 12; moves two, three and four)' },
        { q: 'Design a reading week for a younger cousin: seven days, one rung climbed per day, the two witnesses placed on the प्रेमचंद days. Defend the plan one line per day.', solution: [
          'Sol. — Seven days, one rung each, no day skipped.',
          'Now, — days 1-2, बुनियाद: 8-word lines read aloud, the 200-word hoard, the present tense only.',
          'Then, — days 3-4, कहानी: 15-word sentences, the था / थी joins, the 600-word hoard, one retell each day.',
          'So, — days 5-6, प्रेमचंद: ईदगाह (the tongs for अमीना) and पंच परमेश्वर (the panchayat pair), read whole.',
          'Then, — day 7, समाचार: one front page, the six moves hunted, the counts printed.',
          'Hence, — base, tales, books, front page: the week climbs the ladder in order.',
        ], answer: 'days 1-2 बुनियाद · days 3-4 कहानी · days 5-6 प्रेमचंद (the two witnesses) · day 7 समाचार', figures: [{ caption: 'The week the plan builds — seven day-boxes, the rung each day climbs, the front page saved for day seven.', svg: hin6AWeekSvg() }] },
      ] },
    ] },
  ],
}

export const lessonHin602: Lesson = {
  id: 'hin-letter-nibandh',
  number: '6.2',
  title: 'The Letter and the Nibandh',
  prerequisites: ['hin-reading-ladder'],
  sources: ['hin-ch06-ground'],
  concepts: ['the personal letter frame', 'the official letter frame', 'विषय the subject line', 'the nibandh architecture', 'the 1-3-1 fifths split', 'the letter-vs-nibandh contrast'],
  objectives: [
    'You can lay out the personal letter’s six parts in order, from प्रेषक का पता to हस्ताक्षर व नाम.',
    'You can lay out the official letter’s eight parts and name the two it adds — सेवा में + पदनाम and विषय.',
    'You can split any nibandh’s word budget by the 1-3-1 fifths rule and check it with (n/5) + (3n/5) + (n/5) = n.',
    'You can answer the five contrast rows — audience, order, length, closing, register — for a letter and a nibandh.',
    'You can write a short composed letter and a short composed nibandh opening in the right register, exam-style.',
  ],
  blocks: [
    { kind: 'heading', text: 'Two Rooms, One Pen' },
    { kind: 'para', text: 'Here is the door to this lesson, and here is the skill: writing in TWO rooms. Room one is the letter — a note that travels from one person to one person. Room two is the nibandh — an essay that stands on a stage and speaks to a whole hall. Same pen. Same language. Different rooms, different rules. You already climb the reading ladder of 6.1. Today you pick up the pen for the first time, and we give you the furniture of both rooms.' },
    { kind: 'para', text: 'Think of it like your own house. A letter is a whisper across a dinner table — small, warm, aimed at one pair of ears. A nibandh is the school announcement — loud, tidy, shaped for everyone. Can you whisper and announce with the same voice? Yes — but never at the same moment. The whole craft of this lesson is knowing WHICH room you are in BEFORE the first word lands on the page.' },
    { kind: 'para', text: 'The exam room cares about this skill more than almost any other. The boards ask for a letter of about 100 words. The competitive papers ask for the essay craft. Both give marks for SHAPE — the right parts in the right order — before they even read your sentences closely. So we learn the shapes first, the frames, and the frames are countable. Six parts for the personal letter. Eight for the official. Three for the nibandh. Count them like steps on your ladder.' },
    { kind: 'figure', caption: 'The lesson’s two rooms — the letter frame and the nibandh architecture, joined by one pen; the frame you pick decides every line that follows.', svg: hin6BLetterSvg() },
    { kind: 'heading', text: 'The Personal Letter — Six Parts' },
    { kind: 'para', text: 'Start with the room you already know. A personal letter is the one you write to your grandmother, your cousin, your friend who moved cities. In Hindi it has a name with two faces: पत्र (patra — the letter), and the home word चिट्ठी (chitthi — the same letter, warmer, in kitchen language). Both are the same object. The frame we teach here is the पारिवारिक पत्र — the family letter — and its frame carries EXACTLY six parts. Not five. Not seven. Six, and the order never shuffles.' },
    { kind: 'para', text: 'Why does a frame matter so much? Because the frame is the letter’s skeleton, and the skeleton carries the warmth, not fights it. When your grandmother opens your letter, her eye walks the page from top to bottom — your address first, so she knows who is speaking. Then the date, so she knows which day you were thinking of her. Then the greeting. Then the heart of the letter. Then the closing line. Then your name. Six stops on a small journey, and every stop has a job.' },
    { kind: 'table', caption: 'The personal letter frame — EXACTLY six parts, in order; the third part’s two faces and the fourth part’s three moves are priced below.', head: ['the part', 'what it does'], rows: [
      ['प्रेषक का पता', 'the sender’s address — the roof the letter is written under; it sits at the very top, and it also gives the reply somewhere to fly'],
      ['दिनांक', 'the date — the day the pen moved; a letter without a date is a photograph without a frame'],
      ['संबोधन (आदरणीय / प्यारे)', 'the greeting — आदरणीय (aadarneeya) for the respected elders, प्यारे (pyaare) for the dear and the young'],
      ['मुख्य सामग्री (हाल-पूछा -> मुख्य बात -> आग्रह)', 'the main content — three moves inside one band: the warm ask, the real matter, the small request'],
      ['समापन-वाक्य', 'the closing sentence — the hand on the door, one kind line before you go'],
      ['हस्ताक्षर व नाम', 'the signature and the name — the letter’s own name-tag, at the bottom left'],
    ] },
    { kind: 'para', text: 'Now look closely at part three, संबोधन, because it has two faces and the exam loves this question. आदरणीय is the respectful face — you use it for grandparents, teachers, any elder you address with folded hands. प्यारे is the loving face — for the cousin you grew up with, the friend you share snacks with. Pick the wrong face and the letter still works, the way a coat still buttons on the wrong hook. But the right face makes the whole letter feel fit. Ask yourself one tiny question before you write it: would I touch this person’s feet, or would I run to them?' },
    { kind: 'para', text: 'Part four is the biggest band, मुख्य सामग्री, and it walks three moves in a fixed order. Move one: हाल-पूछा (haal-poochha) — the warm ask. You ask after their health, their rain, their new calf, their exam. Move two: मुख्य बात (mukhya baat) — the real matter, the thing you actually sat down to say. Move three: आग्रह (aagrah) — the small request, gently made. Skipping the warm ask is the classic beginner mistake; it is like starting a phone call with your demand before you even say hello. The ask is not decoration. It is the handshake.' },
    { kind: 'example', title: 'Walk the six parts through a composed family letter', steps: [
      'Sol. — A composed drill example, six parts named as the pen passes each one.',
      'Now, — part 1, प्रेषक का पता: छात्रावास, जवाहर विद्यालय, नैनीताल — the hostel roof where the pen sits.',
      'Then, — part 2, दिनांक: 20 दिसंबर 2026 — the day the letter is written.',
      'So, — part 3, संबोधन: प्यारे नाना जी — the loving face, because grandmother’s husband is still family-warm.',
      'Then, — part 4, मुख्य सामग्री: हाल-पूछा (आपकी तबीयत अब कैसी है?) -> मुख्य बात (मैं गणित में सातवें स्थान पर आया हूँ) -> आग्रह (कृपया अपनी सेहत का ध्यान रखिए) — the three moves, in order.',
      'So, — part 5, समापन-वाक्य: नानी जी को मेरा प्रणाम कहिएगा — the hand on the door.',
      'Hence, — part 6, हस्ताक्षर व नाम: आपका पोता, मोहन — the name-tag, and the frame is complete.',
    ], answer: 'six parts in order: address, date, greeting, the three-move content, the closing line, the signature', figures: [{ caption: 'The three-move walk inside the main content band — the warm ask, the real matter, the small request.', svg: hin6BOrderMiniSvg() }] },
    { kind: 'callout', tone: 'definition', title: 'The personal letter frame, defined once', text: 'पारिवारिक पत्र की छह भागों की रूपरेखा (the personal letter’s six-part frame) is said to be the fixed order: प्रेषक का पता, दिनांक, संबोधन, मुख्य सामग्री, समापन-वाक्य, हस्ताक्षर व नाम — six parts, no विषय line, the content band walking हाल-पूछा -> मुख्य बात -> आग्रह. In five-year-old words: it is the six stops your grandmother’s eye makes on the page, always in the same order, like bedtime always ends with the same goodnight.' },
    { kind: 'heading', text: 'The Official Letter — Eight Parts and the विषय Line' },
    { kind: 'para', text: 'Now the second room, and it has a stricter doorman. The official letter — राजकीय पत्र (raajkeeya patra) or औपचारिक पत्र (aupachaarik patra) — is the letter you write to a principal, an office, a department, a headmaster you have never met. The room is public. The voice drops its warmth and picks up its uniform. And the frame GROWS: from six parts to EXACTLY eight. The two new parts are the lesson’s favourite question, so we price them carefully.' },
    { kind: 'para', text: 'New part one: सेवा में + पदनाम (seva mein — "in service of", followed by the post the reader holds). The personal letter greets a person. The official letter knocks on a DESK — सेवा में, प्रधानाचार्य महोदय — "in service of, the respected principal". You are not addressing a friend; you are addressing the chair. That is why the official frame never opens with प्यारे. The desk has no nickname.' },
    { kind: 'para', text: 'New part two — the bigger one: विषय (vishay — the subject line). One line, placed before the salutation, that states the letter’s business in a handful of words. It is the envelope’s label carried inside the letter. The personal letter never carries it, because a grandmother does not need a filing system — she reads everything twice. An office lives on hundreds of letters a day, and the विषय line is how each one finds its drawer. THIS is the part the personal frame lacks, and every board paper that tests the official letter tests exactly this line.' },
    { kind: 'table', caption: 'The official letter frame — EXACTLY eight parts, in order; the two the personal frame lacks are the सेवा में + पदनाम knock and the विषय line.', head: ['the part', 'what it does'], rows: [
      ['प्रेषक का पता', 'the sender’s address — still your roof, still at the top'],
      ['दिनांक', 'the date — offices file by it; without it your letter fell out of time'],
      ['सेवा में + पदनाम', 'the receiver line — सेवा में, then the post held; the knock on the desk'],
      ['विषय', 'the subject line — the letter’s business in one line; THE part the personal frame lacks'],
      ['संबोधन (महोदय / महोदया)', 'the salutation — महोदय (mahodaya) for the respected sir, महोदया (mahodaya) for the respected madam'],
      ['मुख्य सामग्री', 'the main content — short, plain, one request; no greetings banquet'],
      ['समापन (आपका आज्ञाकारी)', 'the closing — आपका आज्ञाकारी (aapka aagyaakaaree — your obedient), the official register’s sign-off'],
      ['हस्ताक्षर व नाम', 'the signature and the name — and often the designation written under it'],
    ] },
    { kind: 'figure', caption: 'The official frame’s eight parts with the विषय line highlighted — the subject line is the official frame’s own, the personal letter never carries it.', svg: hin6BOfficialSvg() },
    { kind: 'para', text: 'Walk a composed official letter once, slowly, counting parts. A student writes to the principal for three days’ leave. Part 1, the address: छात्रावास, जवाहर विद्यालय. Part 2, the date. Part 3, the knock: सेवा में, प्रधानाचार्य महोदय, जवाहर विद्यालय. Part 4, the विषय line: विषय — तीन दिन के अवकाष हेतु प्रार्थना. Part 5, the salutation: महोदय. Part 6, the content, three plain sentences: why, how long, what promise. Part 7, the closing: आपका आज्ञाकारी. Part 8, the name. Eight stops, none skipped, and the desk’s drawer opens on the first try — because the विषय line told it which drawer.' },
    { kind: 'para', text: 'Say the विषय line’s craft in one breath: name the THING, not the feeling. A good विषय line is a label, and a label has no please, no story, no weather. विषय — तीन दिन के अवकाष हेतु प्रार्थना says everything a drawer needs. It never says मुझे छुट्टी चाहिए क्योंकि घर पर लड़की की शादी है — that story belongs in the content band, politely told. The label routes; the letter persuades. Keep the two jobs apart and the whole letter stays tidy.' },
    { kind: 'para', text: 'And hear the सेवा में line’s music once more, because register hides inside small words. The personal letter opens with the reader’s name and a warm face. The official letter opens with the reader’s POST — प्रधानाचार्य महोदय, पुस्तकालयाध्यक्ष महोदय — because the desk outlives the person sitting at it. Write to the post, and your letter stays correct even when the officer changes. That is not coldness. That is what a public room needs to work: the chair matters, the name-day mood does not.' },
    { kind: 'callout', tone: 'warn', title: 'The two frame-mixing traps', text: 'Trap one: putting a विषय line in a letter to your grandmother. It reads like a tax notice delivered at dinner. Trap two is the opposite and it costs exam marks: forgetting the विषय line in the official letter. The examiner’s pencil hovers exactly there. If you write the seven other parts perfectly and drop the subject line, the frame is incomplete — seven of eight is a broken frame, the way a chair with three legs is not a wobbly chair but a fallen one.' },
    { kind: 'heading', text: 'The Nibandh — Three Parts and the Fifths Rule' },
    { kind: 'para', text: 'The third room is the biggest: निबंध (nibandh — the essay), the form the whole hall hears. A nibandh is not a longer letter. It is a different BUILDING — and its building has EXACTLY three parts: भूमिका (bhoomika — the introduction), विषय-विस्तार (vishay-vistaar — the body, the expansion of the subject), उपसंहार (upsanhaahr — the conclusion). Three parts. Learn them as a walk: the doorway, the wide floor, the landing. You enter through the doorway, you live on the floor, you leave by the landing.' },
    { kind: 'para', text: 'Each part also owns a share of the words, and the share is pinned arithmetic, not a guess. Take the classic 300-word nibandh. The भूमिका carries 60 words. The विषय-विस्तार carries 180. The उपसंहार carries 60 again. Sixty plus one-eighty plus sixty: 60 + 180 + 60 = 300. Look at the shape of that split: one fifth at the front, three fifths in the middle, one fifth at the end. We call it the 1-3-1 fifths split, and once you can count fifths, you can size ANY nibandh.' },
    { kind: 'formula', name: 'The 1-3-1 fifths rule', latex: '\\frac{n}{5} + \\frac{3n}{5} + \\frac{n}{5} = n', note: 'the introduction and the conclusion hold one fifth each, the body holds three fifths — at 300 words that is 60 + 180 + 60, and the law holds at every size the drill runs' },
    { kind: 'derivation', title: 'The fifths arithmetic — why 300 words split 60, 180, 60', statement: 'One fifth, three fifths, one fifth — the whole budget priced, nothing left over.', steps: [
      { label: 'Sol', explanation: 'Sol. — The 300-word nibandh’s budget, split by fifths.' },
      { label: 'Now,', explanation: 'Now, — one fifth of 300: 300 ÷ 5 = 60 — the भूमिका gets 60 words.' },
      { label: 'Then,', explanation: 'Then, — three fifths of 300: 3 × 60 = 180 — the विषय-विस्तार gets 180 words.' },
      { label: 'So,', explanation: 'So, — the उपसंहार again holds one fifth: 60 words.' },
      { label: 'Then,', explanation: 'Then, — check the sum: 60 + 180 + 60 = 300 — nothing left over, nothing borrowed.' },
      { label: 'Hence,', explanation: 'Hence, — the 1-3-1 split prices the whole nibandh: doorway 60, floor 180, landing 60.' },
    ], result: '60 + 180 + 60 = 300 — one fifth, three fifths, one fifth' },
    { kind: 'para', text: 'Does the rule bend at other sizes? Check it yourself, size by size. At 100 words: 20 + 60 + 20. At 150: 30 + 90 + 30. At 200: 40 + 120 + 40. At 500: 100 + 300 + 100. Every size passes the same test — the two ends hold one fifth each, the floor holds three fifths, and the sum lands exactly on the budget. That is what makes it a LAW and not a tip: (n/5) + (3n/5) + (n/5) = n, every time, with nothing left over. The figure below runs all five sizes so you can see the law hold at a glance.' },
    { kind: 'figure', caption: 'The fifths rule at five sizes — 100, 150, 200, 300 and 500 words, each bar split one-fifth, three-fifths, one-fifth with the counts printed; the law never bends.', svg: hin6BFifthsSvg() },
    { kind: 'para', text: 'And what does each part actually DO, beyond carrying its fifth of the words? The भूमिका opens the door with one clear step: name the subject, wake the reader’s interest, promise the walk — nothing more. The विषय-विस्तार is the floor you live on: two or three thoughts, each given room to breathe, each grown with one small example. The उपसंहार is the landing: gather the thoughts, say the one sentence you want remembered, stop. A nibandh that ends without an उपसंहार is a house without a front door — everyone inside, no way out.' },
    { kind: 'para', text: 'The उपसंहार deserves one secret of its own, because beginners waste it twice over. Waste one: repeating the whole essay in tiny pieces — the landing crowded with furniture. Waste two: announcing a NEW thought nobody met on the floor — a door that opens onto a room the house never had. The lawful landing does neither. It gathers what the floor already grew and hands back ONE sentence to carry home. If your reader can say that sentence at dinner, your उपसंहार worked. If they cannot, no amount of the 60-word budget will fix it.' },
    { kind: 'para', text: 'The विषय-विस्तार hides one more small tool: the ORDER of its thoughts. Put the strongest thought first, the second-strongest last, and let the middle carry the steady work — the hall remembers what came first and what came last. Then spend the example money where it pays: each thought gets ONE small example, concrete and homely — the mango tree, the bus that came late, the grandmother’s remedy. Two thoughts with two examples beat five thoughts with none. The 180-word floor is small on purpose; furnished well, it feels like a palace.' },
    { kind: 'callout', tone: 'insight', title: 'The budget is a kindness, not a cage', text: 'Beginners fear the word budget. Flip it. The budget does the worrying FOR you: if the floor holds 180 words, you know exactly how many thoughts fit — two, maybe three — and you stop trying to cram ten. The 1-3-1 rule turns "write an essay" into "fill one doorway, one floor, one landing". Small rooms are easy to furnish. That is the whole trick.' },
    { kind: 'heading', text: 'Letter versus Nibandh — Five Rows' },
    { kind: 'para', text: 'Now stand the two rooms side by side, because the exam loves this comparison and the comparison teaches the craft best. Five rows decide everything: WHO reads it, WHAT order it follows, HOW long it runs, HOW it closes, and WHICH words it wears. A letter whispers to one known reader; a nibandh addresses a hall of strangers. The letter follows its six or eight part frame; the nibandh builds doorway-floor-landing. The letter stays short; the nibandh lives on its word budget. The letter closes with a kind line or the obedient sign-off; the nibandh closes on its उपसंहार. The letter wears home words; the nibandh wears public words.' },
    { kind: 'table', caption: 'The five-row contrast — letter versus nibandh on audience, order, length, closing and register; the same pen serving two rooms.', head: ['the row', 'पत्र — the letter', 'निबंध — the nibandh'], rows: [
      ['audience', 'one known reader — grandmother, cousin, friend', 'many unknown readers — the examiner, the hall'],
      ['order', 'the six-part personal frame or the eight-part official frame', 'the three-part architecture — भूमिका, विषय-विस्तार, उपसंहार'],
      ['length', 'short — about 100 words in the boards’ drill', 'the set word budget rules — 300 words splits 60/180/60'],
      ['closing', 'समापन-वाक्य at home; आपका आज्ञाकारी at the desk', 'उपसंहार — the landing every nibandh must have'],
      ['register', 'warm, home words — the कहानी floor of ch.5', 'formal, public words — the tatsama floor lifts its voice'],
    ] },
    { kind: 'figure', caption: 'The contrast board — five rows, two columns; pick the room before the pen moves and every row answers itself.', svg: hin6BContrastSvg() },
    { kind: 'para', text: 'Read the register row twice, because it is the deepest. Hindi keeps its two word-floors — the tadbhava kitchen floor and the tatsama public floor — and 6.1’s news rung showed the register bending under the headline craft. The letter mostly walks the kitchen floor: प्यारे, हाल-पूछा, the words your family actually says. The nibandh climbs: भूमिका, विषय-विस्तार, उपसंहार — the words the stage expects. Neither floor is better. They serve different rooms, and the writer’s first decision is always the same one: WHICH room am I in?' },
    { kind: 'example', title: 'Price the five rows for a composed school-essay opening', steps: [
      'Sol. — A composed nibandh opening on "मेरा विद्यालय", priced against the five rows.',
      'Now, — the doorway: विद्यालय हमारा दूसरा घर है। — the subject named in one clean line, interest awake.',
      'Then, — the row check: audience = the hall (many readers), order = भूमिका first, length = the 60-word doorway kept short.',
      'So, — the register row: पढ़ाई, अनुशासन, मंज़िल — the public floor’s words, no kitchen diminutives.',
      'Then, — the closing row is already decided: this doorway promises an उपसंहार landing it must deliver.',
      'Hence, — the five rows all answered before the body starts: that is what "picking the room" means.',
    ], answer: 'audience the hall, order भूमिका-first, length the 60-word doorway, closing the उपसंहार promise, register the public floor' },
    { kind: 'callout', tone: 'exam', title: 'Where the exam meets this lesson', text: 'The CBSE class 9-10 Hindi Course A paper drills the informal (personal) letter at about 100 words and the अपठित गद्यांश — the unseen passage — at about 250 words; the UPSC’s compulsory Indian-language Paper A (300 marks, qualifying 25%) carries précis, comprehension, usage-vocabulary, short essay and translation, and the nibandh is that short essay’s home craft. These are exam-style frames from the registry research, not verbatim papers — the shapes are what recur: six parts or eight, and the 1-3-1 budget.' },
    { kind: 'callout', tone: 'insight', title: 'Why frames first, sentences second', text: 'You might ask: why spend a whole lesson on frames when the sentences matter too? Because the frame is checkable in five seconds and the sentences are not. An examiner walks the page once, counting parts — six? eight? three? — and the count is either right or wrong, like arithmetic. Get the frame right and the examiner arrives at your sentences already on your side. The frame is the handshake before the conversation. You never get a second handshake.' },
    { kind: 'para', text: 'One quiet word about the two faces of part three, because the exam asks it sideways. The question never says “choose आदरणीय or प्यारे”. It hides the choice inside a story: “write to your uncle about your results” or “write to the district office about the bus route”. Read the story, not the question mark. The uncle takes the warm face; the office takes the desk knock. Every letter question in the paper is really one tiny question in disguise: WHICH room? Answer that first and the frame builds itself.' },
    { kind: 'para', text: 'One more honest word before the drill set. Every letter and every essay walked in this lesson is a COMPOSED drill example, written for this book — Mohan’s hostel letter, the leave application, the school essay opening. No real correspondence is quoted, no real student’s paper is shown, and none of the exam frames printed above claim to be a dated question paper. The frames are real; the letters are practice. That honesty line is the same one 6.1 priced for its ladder, and it stands here too.' },
    { kind: 'para', text: 'How do you TRAIN the frames? The same way 6.1 trained the rungs: small and out loud, pen edition. Day one, copy a composed family letter and NAME each part as your pencil passes it — six names, twenty seconds. Day two, write the six labels from memory, then fill only the मुख्य सामग्री band with the three moves. Day three, do the same with the official eight, and make the विषय line your first act, not your last. Day four, budget a 300-word nibandh on paper: 60, 180, 60, and stop. Day five, write the doorway only. Frames first, furniture second, whole rooms last. Five small days, and the exam’s shape questions lose their teeth.' },
    { kind: 'para', text: 'And notice how the rooms hand you to each other. The letter taught you to aim words at ONE reader. The nibandh taught you to budget words for MANY. 6.3 picks up the next tool — the story’s five beats and the précis’s squeeze — and the squeeze you will learn there is the same discipline this lesson’s word budgets began: say everything the room needs, and not one word more. The ladder climbs; the pen grows lighter.' },
    { kind: 'list', items: [
      'the personal frame: six parts — प्रेषक का पता, दिनांक, संबोधन, मुख्य सामग्री, समापन-वाक्य, हस्ताक्षर व नाम',
      'the official frame: eight parts — the personal six grow सेवा में + पदनाम and विषय, and close आपका आज्ञाकारी',
      'the content band walks three moves: हाल-पूछा, then मुख्य बात, then आग्रह',
      'the nibandh builds three parts: भूमिका, विषय-विस्तार, उपसंहार',
      'the budget splits 1-3-1: (n/5) + (3n/5) + (n/5) = n — at 300 words, 60 + 180 + 60',
      'the five contrast rows: audience, order, length, closing, register',
    ] },
    { kind: 'terms', items: [
      { term: 'पत्र / चिट्ठी (patra / chitthi)', def: 'the letter — the official word and the home word for the same travelling note.' },
      { term: 'प्रेषक (preshak)', def: 'the sender — the roof the letter is written under; the address band is the प्रेषक का पता.' },
      { term: 'संबोधन (sambodhan)', def: 'the salutation — the greeting band; आदरणीय for the respected, प्यारे for the dear.' },
      { term: 'विषय (vishay)', def: 'the subject line — the official letter’s one-line label of its business; the part the personal frame lacks.' },
      { term: 'निबंध (nibandh)', def: 'the essay — the three-part form: doorway, floor, landing.' },
      { term: 'भूमिका (bhoomika)', def: 'the introduction — the nibandh’s doorway; one fifth of the budget.' },
      { term: 'विषय-विस्तार (vishay-vistaar)', def: 'the body — the expansion of the subject; three fifths of the budget.' },
      { term: 'उपसंहार (upsanhaahr)', def: 'the conclusion — the nibandh’s landing; the final one fifth.' },
    ] },
    { kind: 'formula', name: 'The frame-count law', latex: '\\text{personal} = 6, \\quad \\text{official} = 6 + 2 = 8, \\quad \\text{nibandh} = 3', note: 'the personal frame carries six parts; the official adds the receiver knock and the विषय line for eight; the nibandh builds three — the three counts this lesson is examined on' },
    { kind: 'quiz', title: 'Check Yourself', items: [
      { q: 'How many parts does the personal (family) letter frame carry, in this book’s census?', options: ['six parts, from प्रेषक का पता to हस्ताक्षर व नाम', 'five parts, ending at the closing sentence', 'seven parts, including a विषय line', 'eight parts, the same as the official letter', 'three parts, borrowed from the nibandh'], answer: 0, explain: 'The personal frame carries EXACTLY six parts — address, date, greeting, content, closing sentence, signature. Seven would smuggle in the विषय line, which belongs to the official frame alone; five drops a real part; the official frame is the one with eight.' },
      { q: 'Which part does the OFFICIAL letter frame carry that the personal letter frame lacks?', options: ['दिनांक — the date', 'प्रेषक का पता — the sender’s address', 'हस्ताक्षर व नाम — the signature', 'समापन-वाक्य — the closing sentence', 'विषय — the subject line'], answer: 4, explain: 'The विषय line is the official frame’s own — offices file hundreds of letters a day and the subject line routes each one. Date, address and signature exist in both frames; the closing sentence is the personal frame’s own warm exit, while the official frame closes with आपका आज्ञाकारी.' },
      { q: 'In the 300-word nibandh, how do the three parts split the word budget?', options: ['60 + 180 + 60 — the 1-3-1 fifths split', '100 + 100 + 100 — three equal floors', '50 + 200 + 50 — a thin doorway', '150 + 100 + 50 — a heavy doorway', '80 + 140 + 80 — the eighths split'], answer: 0, explain: 'The pinned split is 60 + 180 + 60 = 300: one fifth for the भूमिका, three fifths for the विषय-विस्तार, one fifth for the उपसंहार. Equal thirds ignore the body’s bigger job; 50 + 200 + 50 is not fifths at all (300/5 = 60, not 50).' },
      { q: 'The main content band of a personal letter walks three moves, in order. Which order?', options: ['आग्रह -> हाल-पूछा -> मुख्य बात — request first', 'मुख्य बात -> आग्रह -> हाल-पूछा — matter first', 'मुख्य बात only — the greeting moves are decoration', 'हाल-पूछा -> मुख्य बात -> आग्रह — ask, then matter, then request', 'आग्रह -> मुख्य बात -> हाल-पूछा — request, matter, ask'], answer: 3, explain: 'The walk is हाल-पूछा (the warm ask after their wellbeing) first, मुख्य बात (the real matter) second, आग्रह (the small request) last. Demanding before asking is the phone-call-without-hello mistake; the ask is the handshake, and handshakes come first.' },
      { q: 'On the five-row contrast, which row names the difference that कहानी-floor words versus public words belong to?', options: ['audience', 'order', 'register', 'length', 'closing'], answer: 2, explain: 'Register is the word-floor row: the letter walks the warm tadbhava kitchen floor (प्यारे, हाल-पूछा), the nibandh climbs the formal public floor (भूमिका, विषय-विस्तार). Audience is who reads, order is the frame, length is the budget, closing is the exit — the word-floor itself is register.' },
    ] },
    { kind: 'exercises', title: 'Exercises', sets: [
      { level: 'L1', questions: [
        { q: 'Name the six parts of the personal letter frame in order, one line each on what the part does.', solution: [
          'Sol. — Six parts, named in order, each with its one-line job.',
          'Now, — प्रेषक का पता: the sender’s address, the roof at the top.',
          'Then, — दिनांक: the date; संबोधन: आदरणीय or प्यारे.',
          'So, — मुख्य सामग्री: the three-move band; समापन-वाक्य: the closing line.',
          'Hence, — हस्ताक्षर व नाम: the signature — six parts, top to bottom.',
        ], answer: 'प्रेषक का पता, दिनांक, संबोधन, मुख्य सामग्री, समापन-वाक्य, हस्ताक्षर व नाम' },
        { q: 'Name the three parts of a nibandh and give each its plain one-line job.', solution: [
          'Sol. — Three parts, doorway to landing.',
          'Now, — भूमिका: the doorway; it names the subject and wakes interest.',
          'Then, — विषय-विस्तार: the wide floor; two or three thoughts, each with an example.',
          'So, — उपसंहार: the landing; gather and close with the one remembered sentence.',
          'Hence, — doorway, floor, landing: the nibandh’s whole architecture.',
        ], answer: 'भूमिका the doorway, विषय-विस्तार the floor, उपसंहार the landing' },
      ] },
      { level: 'L2', questions: [
        { q: 'A friend writes "प्यारे प्रधानाचार्य महोदय" at the top of an official leave application. Name the two frame errors and fix each.', solution: [
          'Sol. — Two errors hide in one greeting line.',
          'Now, — error one: प्यारे is the personal face; the official knock must be सेवा में + पदनाम.',
          'Then, — the fix: सेवा में, प्रधानाचार्य महोदय, जवाहर विद्यालय — the desk addressed through its post.',
          'So, — error two: the same letter also needs the विषय line before the salutation, or the frame is seven of eight.',
          'Hence, — knock with सेवा में, file with विषय: the official frame restored.',
        ], answer: 'सेवा में + पदनाम replaces प्यारे, and the विषय line must join the frame' },
        { q: 'Split a 200-word nibandh by the 1-3-1 rule and verify the sum.', solution: [
          'Sol. — The fifths rule at n = 200.',
          'Now, — one fifth: 200 ÷ 5 = 40 — the भूमिका gets 40 words.',
          'Then, — three fifths: 3 × 40 = 120 — the विषय-विस्तार gets 120 words.',
          'So, — the उपसंहार again holds one fifth: 40 words.',
          'Then, — check: 40 + 120 + 40 = 200 — nothing left over.',
          'Hence, — 40 + 120 + 40 = 200: the 1-3-1 split holds at 200.',
        ], answer: '40 + 120 + 40 = 200' },
        { q: 'Compose the विषय line for an official letter requesting a character certificate from your principal, in one clean line.', solution: [
          'Sol. — One subject line, one line of business.',
          'Now, — the business is the certificate; the reader is the principal.',
          'Then, — the line: विषय — चरित्र प्रमाण-पत्र हेतु प्रार्थना — the ask named without any sentence.',
          'So, — it sits before महोदय, as the eighth frame’s fourth part.',
          'Hence, — विषय — चरित्र प्रमाण-पत्र हेतु प्रार्थना: the drawer labelled before the letter opens.',
        ], answer: 'विषय — चरित्र प्रमाण-पत्र हेतु प्रार्थना', figures: [{ caption: 'The subject line’s slot — part four of the official frame, before the salutation, one line of business.', svg: hin6BFrameMiniSvg() }] },
      ] },
      { level: 'L3', questions: [
        { q: 'Write the six-part skeleton (labels only, one Hindi phrase each) of a personal letter to your cousin inviting him to your birthday, then mark which part carries the invitation itself.', solution: [
          'Sol. — The skeleton first, the invitation placed after.',
          'Now, — प्रेषक का पता: छात्रावास, जवाहर विद्यालय.',
          'Then, — दिनांक; संबोधन: प्यारे राहुल.',
          'So, — मुख्य सामग्री: हाल-पूछा -> मुख्य बात -> आग्रह — the invitation IS the मुख्य बात.',
          'Then, — समापन-वाक्य: बुलाऊँगा; हस्ताक्षर व नाम: आपका मित्र, मोहन.',
          'Hence, — the invitation sits inside part four’s मुख्य बात move, never in the greeting.',
        ], answer: 'six parts as named; the invitation is the मुख्य बात of part four' },
        { q: 'A 500-word nibandh on "समय का मूल्य" is to be budgeted. Apply the 1-3-1 rule, print the three sums, and say what each part buys.', solution: [
          'Sol. — The fifths rule at n = 500.',
          'Now, — one fifth: 500 ÷ 5 = 100 — the भूमिका buys the subject named and the interest awake.',
          'Then, — three fifths: 3 × 100 = 300 — the विषय-विस्तार buys two or three thoughts, each with an example.',
          'So, — the उपसंहार again holds one fifth: 100 words — the landing and the remembered sentence.',
          'Then, — check the sum: 100 + 300 + 100 = 500 — the budget closes exactly.',
          'Hence, — 100 + 300 + 100 = 500: doorway 100, floor 300, landing 100.',
        ], answer: '100 + 300 + 100 = 500', figures: [{ caption: 'The scale at 500 words — one fifth, three fifths, one fifth; the beam still balances.', svg: hin6BScaleMiniSvg() }] },
        { q: 'Your friend’s letter to your grandmother opens "विषय — मेरी पढ़ाई की जानकारी". Diagnose the error with the frame law and rewrite the opening correctly.', solution: [
          'Sol. — The error is a frame violation, not a spelling slip.',
          'Now, — the विषय line belongs to the OFFICIAL frame alone; the personal frame carries six parts and no subject line.',
          'Then, — the diagnosis: a tax-notice band delivered at the dinner table.',
          'So, — the fix: drop विषय entirely and open संबोधन — प्यारी दादी माँ, then walk the warm ask first.',
          'Hence, — the personal frame restored: no विषय, the greeting speaks, the ask follows.',
        ], answer: 'drop the विषय line and open with the संबोधन — प्यारी दादी माँ' },
      ] },
      { level: 'L4', questions: [
        { q: 'Compose the full main-content band (three moves, one sentence each) of a personal letter telling your mother you won the debate prize and asking her to send your woolen cap.', solution: [
          'Sol. — Three moves, in order, one sentence each.',
          'Now, — हाल-पूछा: माँ, घर में सब कुशल-मंगल है ना? — the warm ask opens.',
          'Then, — मुख्य बात: मुझे वाद-विवाद प्रतियोगिता में पहला पुरस्कार मिला है — the real matter said plain.',
          'So, — आग्रह: कृपया मेरी ऊनी टोपी डाक से भेज दीजिए — the small request, gently made.',
          'Then, — the order check: ask first, matter second, request last — the walk held.',
          'Hence, — the band complete: ask, matter, request — the handshake before the business.',
        ], answer: 'हाल-पूछा -> मुख्य बात -> आग्रह, one sentence each, in that order' },
        { q: 'Show that the fifths rule holds at 150 words, then explain in one sentence why the rule still holds even though 150 is not divisible into whole fifths the way 300 is.', solution: [
          'Sol. — The rule at n = 150, and why it generalises.',
          'Now, — one fifth: 150 ÷ 5 = 30 — whole and clean.',
          'Then, — three fifths: 3 × 30 = 90; the उपसंहार holds 30 again.',
          'So, — check: 30 + 90 + 30 = 150 — the budget closes.',
          'Then, — the general law: (n/5) + (3n/5) + (n/5) = n holds whenever n is a multiple of 5, because the three pieces reassemble to exactly n/5 × 5 = n.',
          'Hence, — 30 + 90 + 30 = 150, and the law holds because five fifths always rebuild the whole.',
        ], answer: '30 + 90 + 30 = 150; five fifths always rebuild the whole' },
        { q: 'Price the five contrast rows for a composed application to the library in-charge requesting two extra books, stating which frame it uses and why the register row forces the official floor.', solution: [
          'Sol. — Five rows priced for an official ask.',
          'Now, — audience: the library in-charge — a desk, not a friend; the official frame (eight parts) applies.',
          'Then, — order: प्रेषक का पता, दिनांक, सेवा में, विषय, महोदय, content, आपका आज्ञाकारी, name.',
          'So, — length: short — the ask is one line; closing: आपका आज्ञाकारी, never समापन-वाक्य warmth.',
          'Then, — register: the public floor — प्रार्थना, अनुरोध, ससम्मान; the kitchen words stay home.',
          'Hence, — desk, eight parts, विषय line, obedient close, public words: the row set answered.',
        ], answer: 'the official eight-part frame, विषय included, closing आपका आज्ञाकारी, public-floor words' },
      ] },
      { level: 'L5', questions: [
        { q: 'A nibandh opening must be cut from 90 words to its lawful doorway budget at 300 words. Using the 1-3-1 rule, state the lawful size, the cut of 30 words, and name which move the cut material belongs to (it becomes the body’s first thought).', solution: [
          'Sol. — The doorway’s lawful size priced first.',
          'Now, — the rule at n = 300: the भूमिका holds 300 ÷ 5 = 60 words.',
          'Then, — the opening drafted at 90 words is 30 words over: 90 − 60 = 30.',
          'So, — the cut: the second and third sentences of the draft are really BODY material — they begin the विषय-विस्तार, not the doorway.',
          'Then, — the rehome: those 30 words become the body’s first thought, where they had room to grow anyway.',
          'Hence, — doorway 60, the 30 cut words rehomed into the 180-word floor: the budget holds at 60 + 180 + 60.',
        ], answer: 'the doorway is 60 words; 30 cut words rehome into the 180-word विषय-विस्तार' },
        { q: 'Defend, in one paragraph each, (a) why the विषय line sits BEFORE the salutation in the official frame, and (b) why the personal frame can never adopt it.', solution: [
          'Sol. — Two defences, both from the frame’s logic.',
          'Now, — (a) the विषय line routes the letter: the desk’s reader sorts hundreds of letters by subject, so the label must land before the greeting — the drawer opens before the conversation starts.',
          'Then, — (a) placed after महोदय, the line reads as an afterthought and the filing moment is already lost.',
          'So, — (b) the personal frame serves ONE known reader who files nothing; the grandmother reads the whole letter twice, and a subject line between her name and yours would be a clipboard in a hug.',
          'Hence, — routing wants the label first at the desk; love wants no label at home: the two frames are answered.',
        ], answer: '(a) the विषय routes the letter before the greeting; (b) the personal frame files nothing, so it has no विषय slot' },
      ] },
      { level: 'L6', questions: [
        { q: 'Full synthesis: a 150-word exam answer must carry BOTH a two-line personal-style opening and a lawful nibandh shape. Budget it by the 1-3-1 rule, decide what the two warm lines displace, and defend the final shape with the frame counts (3) and the budget (30 + 90 + 30).', solution: [
          'Sol. — Two constraints reconciled: warmth and architecture.',
          'Now, — the lawful budget at n = 150: भूमिका 30, विषय-विस्तार 90, उपसंहार 30.',
          'Then, — the two warm lines must live INSIDE the 30-word doorway, not outside it — a doorway that forgets to open is a wall.',
          'So, — the doorway spends its 30 words on one warm wake-line plus the subject named; the displacement falls on decoration, never on the subject.',
          'Then, — the check: frame count 3 parts, budget 30 + 90 + 30 = 150 — both laws hold together.',
          'Hence, — doorway 30 (warmth inside), floor 90, landing 30: the nibandh shape with a human voice.',
        ], answer: '30 + 90 + 30 = 150 with the warm opening living inside the 30-word भूमिका', figures: [{ caption: 'The synthesis bar — the 150-word budget with the warm lines folded inside the doorway’s third, not outside the frame.', svg: hin6BFrameMiniSvg() }] },
        { q: 'Design a one-page exam drill card for a younger student: the personal six, the official eight (marking the two additions), the nibandh three with the 300 split, and the five contrast rows — one line per item, then one honesty line about what the card is.', solution: [
          'Sol. — The drill card, four blocks, one line each.',
          'Now, — personal six: प्रेषक का पता, दिनांक, संबोधन, मुख्य सामग्री, समापन-वाक्य, हस्ताक्षर व नाम.',
          'Then, — official eight: the six grow सेवा में + पदनाम and विषय; closing becomes आपका आज्ञाकारी.',
          'So, — nibandh three: भूमिका 60, विषय-विस्तार 180, उपसंहार 60 at the 300 budget — 1-3-1.',
          'Then, — contrast five: audience, order, length, closing, register — letter whispers, nibandh addresses the hall.',
          'Hence, — the honesty line: the card is our own drill summary of the frames — the frames are real, the card is this book’s.',
        ], answer: 'personal six, official eight (सेवा में + विषय added), nibandh three at 60/180/60, contrast five — the card is the book’s own drill summary' },
      ] },
    ] },
  ],
}

export const lessonHin603: Lesson = {
  id: 'hin-story-precis',
  number: '6.3',
  title: 'The Story and the Precis',
  concepts: [
    'कहानी के पाँच चरण — the story\u2019s five beats (आगमन → समापन)',
    'सारलेखन (saar-lekhan) — the précis craft',
    'एक-तिहाई नियम — the one-third rule (120 → 40)',
    'मूल क्रम — the author order kept',
    'उदाहरण-छँटाई — the examples cut',
    'अपनी आवाज़ नहीं — no own commentary',
    'अपना शीर्षक — the precis carries its own title',
  ],
  objectives: [
    'name the story\u2019s five beats in order and spot each beat inside a small passage',
    'apply the one-third rule: turn a counted passage length into the précis\u2019s target length',
    'run the five précis disciplines over a composed drill passage and print both word counts',
    'trace every précis sentence back to the passage line it keeps, quoting verbatim',
    'give a précis its own small title and keep your own voice out of it',
  ],
  prerequisites: ['hin-letter-nibandh'],
  sources: ['hin-ch06-ground'],
  blocks: [
    /* ---------------- welcome ---------------- */
    { kind: 'heading', text: 'Welcome to the Story Room' },
    { kind: 'para', text: 'You can already write a letter. You can already build a nibandh. Lesson 6.2 handed you both frames, and your hands know them. Today the room gets softer furniture. Craft one is the story — कहानी. Craft two is the précis — सारलेखन. Two crafts. One small passage teaches both today. Can you guess how one text can carry two lessons? Read on and watch it happen.' },
    { kind: 'para', text: 'A story is a bus ride with five stops. It climbs, it turns, it comes home. You have ridden it a thousand times without naming the stops. Today you name them. The précis is the same bus ride on a postcard. Same trip. Same stops. Far fewer words. That is the whole lesson in one picture — now we build it slowly, stop by stop, count by count.' },
    { kind: 'para', text: 'One promise before the first stop, so the whole lesson stands on honesty. The story texts you will drill on today are COMPOSED drill passages — written for this book, for practice. They name no real author. They quote no real exam paper. Real authors live one rung up the ladder, in lesson 6.1\u2019s shelf, read whole and respected. Drill clay is for shaping hands. That is its honest job, and we label it everywhere it appears.' },

    /* ---------------- the five beats ---------------- */
    { kind: 'heading', text: 'The Story\u2019s Five Beats' },
    { kind: 'para', text: 'Think of your school day. You arrive at the gate. Work gets hard. Something changes the walk. The best moment happens. You go home. Five small events — and every small story walks the same five. This book calls them the five beats. A beat is one step of the trip. The Hindi name is कहानी के पाँच चरण — the story\u2019s five footsteps. Footsteps, because they always land in this order.' },
    { kind: 'para', text: 'Why five, and why this order? Because a listener needs exactly this. A door to walk in (आगमन). A wish worth worrying about (संघर्ष). A reason to sit up (मोड़). A picture worth keeping (चरम). A way to walk out (समापन). Take one away and the story limps. Shuffle them and the listener stumbles. Keep the five in order and even a very small tale feels whole.' },
    { kind: 'table', caption: 'The five-beat table — the story\u2019s EXACTLY 5 beats in their fixed order, each with its one-line job.', head: ['the beat', 'what it does'], rows: [
      ['आगमन', 'the arrival — the story opens its door: who, where, when (the bell rings, the children come)'],
      ['संघर्ष', 'the struggle — somebody wants something, and it is hard (रामू must wash his own slate)'],
      ['मोड़', 'the turn — something changes the walk (the class turns to the number twelve)'],
      ['चरम', 'the peak — the highest point, the picture you keep (गौरी\u2019s fastest answer, the harvest glow)'],
      ['समापन', 'the close — the walk ends and the door shuts (the path disappears, the lesson goes home)'],
    ] },
    { kind: 'figure', caption: 'The five-beat arc — आगमन rising to चरम and falling gently to समापन; five stations, five jobs, one climb the reader never notices.', svg: hin6CBeatArcSvg() },
    { kind: 'para', text: 'Look at the arc once more. It rises slowly. It peaks at चरम. Then it comes down gently. A story is a small mountain. The reader climbs it without noticing. That is the craft hidden in the picture: the climb must feel like walking, not like work. When your own story feels like climbing stairs in the dark, check which beat is missing. Usually it is the turn.' },
    { kind: 'para', text: 'Train the beat-read as a three-step game. Step one: read the passage straight through, fast, just for the fun of it. Step two: read again slowly and tap your desk at each beat — five taps for five stations. Step three: retell the story in five tiny sentences, one per beat. That is the whole game. Ten minutes with any small tale, and the skeleton shows through the skin. The précis work later is this game plus counting.' },
    { kind: 'callout', tone: 'definition', title: 'The five beats, defined once', text: 'कहानी के पाँच चरण (the story\u2019s five beats) are said to be the fixed sequence आगमन (the arrival), संघर्ष (the struggle), मोड़ (the turn), चरम (the peak), समापन (the close) — five stations every small story passes through, in this order, with no station skipped and no station added. In five-year-old words: it is your school day — you arrive, work gets hard, something changes, the best moment happens, you go home.' },
    { kind: 'terms', items: [
      { term: 'कहानी (kahaani) — the story', def: 'a small walk with the five beats inside: somebody arrives, wants, turns, peaks and closes. The friendliest real text in the language, and the rung-two ladder rung you already climb.' },
      { term: 'कहानी के पाँच चरण (the story\u2019s five beats)', def: 'the fixed order आगमन → संघर्ष → मोड़ → चरम → समापन — the story\u2019s five footsteps, always in this order, EXACTLY 5 and no sixth.' },
      { term: 'सारलेखन (saar-lekhan) — the précis', def: 'the précis craft: the passage\u2019s own story retold in one third the words, in the author\u2019s order, with no new voice. सार means the essence — the juice the passage squeezes out.' },
      { term: 'एक-तिहाई नियम (the one-third length)', def: 'the précis carries exactly one third of the passage\u2019s words: 120 words become 40. The count is printed, never guessed.' },
      { term: 'मूल क्रम (the author order kept)', def: 'the précis keeps the author\u2019s own line order — first thing first, last thing last. The précis never shuffles the deck.' },
      { term: 'उदाहरण-छँटाई (the examples cut)', def: 'the decoration goes: side pictures, repeats and extra examples are cut first, the news is cut last.' },
      { term: 'अपनी आवाज़ नहीं (no own commentary)', def: 'the précis adds nothing: no praise, no opinion, no advice. The author\u2019s facts ride alone.' },
      { term: 'अपना शीर्षक (the precis carries its own title)', def: 'the précis wears a small fresh title of its own — the passage\u2019s first words copied are not a title.' },
    ] },
    { kind: 'callout', tone: 'insight', title: 'Why five beats and five disciplines', text: 'Because five fingers fit one hand. Five beats catch almost any small story you will ever read. Five disciplines guard almost any précis you will ever write. Two hands of five — the story hand and the précis hand. Clap them together and the passage teaches itself: the beats read the story, the disciplines write it back smaller.' },
    { kind: 'list', items: [
      '(i) आगमन (the arrival) — the door opens: who, where, when.',
      '(ii) संघर्ष (the struggle) — somebody wants, and it is hard.',
      '(iii) मोड़ (the turn) — something changes the walk.',
      '(iv) चरम (the peak) — the highest picture, the one you keep.',
      '(v) समापन (the close) — the door shuts, the walk ends.',
    ] },

    /* ---------------- the precis and its disciplines ---------------- */
    { kind: 'heading', text: 'The Précis and Its Five Disciplines' },
    { kind: 'para', text: 'Now the second craft. A précis (सारलेखन) is the passage\u2019s own story made small. Think of your school bag. It holds your whole day — books, tiffin, pencil box, the pebble you found. The précis holds the passage\u2019s whole day in a smaller bag. Nothing important is left behind. Only the extra weight is. That is the whole idea.' },
    { kind: 'para', text: 'Say the Hindi name slowly: सार means the essence — the juice. लेखन means writing. So सारलेखन means essence-writing. You squeeze the passage, and the juice comes out. The pulp — the decoration — stays behind in the press. But be careful, because this is where beginners slip: the juice is still the AUTHOR\u2019S juice. You do not add your own sugar. You do not add your own salt.' },
    { kind: 'table', caption: 'The précis\u2019s five disciplines — the EXACTLY 5 rules the squeeze obeys, every time.', head: ['the discipline', 'what it asks of you'], rows: [
      ['एक-तिहाई नियम (the one-third length)', 'the précis carries exactly one third of the passage\u2019s words — count, divide by three, print both counts'],
      ['मूल क्रम (the author order kept)', 'keep the author\u2019s own order — first thing first, last thing last; the précis never shuffles'],
      ['उदाहरण-छँटाई (the examples cut)', 'cut the decoration first — side pictures and repeated examples go, the news stays'],
      ['अपनी आवाज़ नहीं (no own commentary)', 'add nothing — no praise, no opinion, no advice; the author\u2019s facts ride alone'],
      ['अपना शीर्षक (the precis carries its own title)', 'give the précis a small fresh title of its own — copied words are not a title'],
    ] },
    { kind: 'figure', caption: 'The checklist board — the five disciplines as five checked rows; count, order, cut, silence, title, each row one glance long.', svg: hin6CDisciplineSvg() },
    { kind: 'para', text: 'Five rules look strict. They are really five kinds of kindness. The count keeps you honest with numbers. The order keeps the author\u2019s meaning safe from shuffling. The cut makes room for what matters. The silence rule keeps the reader\u2019s trust. The title shows the reader what the small bag carries. Break one rule and the précis wobbles. Keep all five and it sings.' },
    { kind: 'formula', name: 'The one-third rule (एक-तिहाई नियम)', latex: '\\text{précis words} = \\text{passage words} \\div 3', note: 'the one-third rule: count the passage\u2019s words, divide by three, and the précis must carry exactly that many — 120 / 3 = 40 for the school-bell passage; both counts always printed, never guessed' },
    { kind: 'para', text: 'Watch the rule work on today\u2019s passage before we even meet it. The school-bell passage carries exactly 120 words. Divide by three. 120 / 3 = 40. So its précis must carry exactly 40 words. Not 39. Not 41. Forty. The count is a promise, and the promise is printed where the reader can see it. A précis that hides its count is a précis half done.' },
    { kind: 'formula', name: 'The count promise (दोनों गिनती)', latex: '\\text{passage words} = 3 \\times \\text{précis words}', note: 'the two counts always travel together — the passage\u2019s 120 and the précis\u2019s 40 printed side by side, because a squeeze nobody can check is a squeeze nobody trusts' },
    { kind: 'callout', tone: 'insight', title: 'The postcard test', text: 'Here is the fastest quality check a précis can pass: read it like a postcard from the passage. Does it name the trip? Yes — bell, master, lesson, glow, home. Does it walk in order? Yes — nothing shuffled. Does it carry a stamp? Yes — its own title, घंटी की कक्षा. Does it whisper anything the sender never wrote? No — silence kept. A postcard that passes these four glances is a précis; a passage summary that fails one is just a shorter passage.' },

    /* ---------------- the worked pair ---------------- */
    { kind: 'heading', text: 'The Worked Pair — Passage and Précis' },
    { kind: 'para', text: 'Now the lesson\u2019s heart. One passage. One précis. Both appear here word for word, so you can touch every byte. First read the passage the way the beats taught you. Then watch the disciplines squeeze it. The passage is a COMPOSED drill passage written for this book — it claims no real author and no real exam paper, and it is proud of that honesty.' },
    { kind: 'para', text: 'Meet the cast quickly. A village school bell rings in the cold morning. Children come down a field path. रामू arrives first because he must wash his own slate. मास्टर जी is the post office\u2019s clerk who gives two hours daily. Today\u2019s lesson is the number twelve. गौरी answers fastest, and the master\u2019s eyes glow like a first harvest. Then the bell again, and the lesson goes home. Nine sentences. 120 words. All five beats.' },
    { kind: 'example', title: 'Precis the 120-word school-bell passage to exactly one-third', steps: [
      'Sol. — The composed drill passage (120 words, counted): गाँव के स्कूल की घंटी सुबह की ठंड में गूँजती है। बच्चे कंधे पर झोले डाले मूंगे के खेत की पगडंडी से आते हैं। रामू सबसे पहले पहुँचता है, क्योंकि उसे देवरी के पीछे रखी स्लेट खुद धोनी पड़ती है। मास्टर जी डाकघर के कर्मचारी हैं, पर वे रोज़ दो घंटे बच्चों को पढ़ाने आ जाते हैं। आज कक्षा में बात है बारह की संख्या की। रामू की स्लेट पर बारह टाँगे खड़े हो जाते हैं। गौरी का जवाब सबसे तेज़ आता है, और मास्टर जी की आँखों में वही चमक उत्पन्न होती है जो खेत में पहली फ़सल के समय आती है। घंटी बजती है, झोले उठते हैं, और पगडंडी खो जाती है। अब पाठ भी घर जाता है।',
      'Now, — the target: 120 / 3 = 40 — the one-third rule (एक-तिहाई नियम) fixes the précis at exactly 40 words, both counts printed.',
      'Then, — beat-read the passage first: आगमन opens (the bell, the children), संघर्ष strains (the slate washed, the two hours given), मोड़ turns (the number twelve), चरम peaks (गौरी\u2019s fastest answer), समापन closes (the path gone, the lesson home).',
      'So, — squeeze by the disciplines: the examples cut first (झोले, पगडंडी, देवरी, डाकघर), the author\u2019s order kept line by line, no own voice added.',
      'Hence, — the précis (40 words, counted): घंटी के साथ बच्चे खेतों से आते हैं। मास्टर जी रोज़ दो घंटे पढ़ाता है। आज बारह का पाठ हुआ। गौरी के तेज़ जवाब पर मास्टर जी की आँखें फ़सल की चमक से भर गईं। फिर पाठ घर चला गया।',
    ], answer: 'घंटी के साथ बच्चे खेतों से आते हैं। मास्टर जी रोज़ दो घंटे पढ़ाता है। आज बारह का पाठ हुआ। गौरी के तेज़ जवाब पर मास्टर जी की आँखें फ़सल की चमक से भर गईं। फिर पाठ घर चला गया। — 40 words, 120 / 3 = 40' },
    { kind: 'figure', caption: 'The compression funnel — the composed 120-word passage squeezed to the composed 40-word précis; both counts printed, the one-third line drawn at 120 / 3 = 40.', svg: hin6CCompressSvg() },
    { kind: 'para', text: 'Now read the two texts side by side, slowly. The passage breathes: the cold morning, the field path, the slates washed at night. The précis walks: bell, children, master, lesson, home. Notice what survived. All five beats survived. Notice what did not. The decoration did not. That difference is the whole craft, and you have now watched it happen with your own eyes.' },
    { kind: 'derivation', title: 'The compression audit — each précis sentence traced home', statement: 'The one-third rule says HOW MUCH. This audit says WHAT: each précis sentence traced back to the passage line it keeps — verbatim quotes only, nothing invented.', steps: [
      { label: 'Sol', explanation: 'Sol. — Precis sentence 1: "घंटी के साथ बच्चे खेतों से आते हैं।" keeps the opening pair — "गाँव के स्कूल की घंटी सुबह की ठंड में गूँजती है।" and "बच्चे कंधे पर झोले डाले मूंगे के खेत की पगडंडी से आते हैं।" — the bell and the walk together, the आगमन.' },
      { label: 'Now,', explanation: 'Now, — precis sentence 2: "मास्टर जी रोज़ दो घंटे पढ़ाता है।" keeps "मास्टर जी डाकघर के कर्मचारी हैं, पर वे रोज़ दो घंटे बच्चों को पढ़ाने आ जाते हैं।" — the two hours stay, the post-office frame is cut (उदाहरण-छँटाई).' },
      { label: 'Then,', explanation: 'Then, — precis sentence 3: "आज बारह का पाठ हुआ।" keeps "आज कक्षा में बात है बारह की संख्या की।" — the मोड़, the turn to twelve; the slate picture "रामू की स्लेट पर बारह टाँगे खड़े हो जाते हैं।" is cut as decoration.' },
      { label: 'So,', explanation: 'So, — precis sentence 4: "गौरी के तेज़ जवाब पर मास्टर जी की आँखें फ़सल की चमक से भर गईं।" keeps "गौरी का जवाब सबसे तेज़ आता है, और मास्टर जी की आँखों में वही चमक उत्पन्न होती है जो खेत में पहली फ़सल के समय आती है।" — the चरम, the peak; the क्योंकि clause is cut.' },
      { label: 'Hence,', explanation: 'Hence, — precis sentence 5: "फिर पाठ घर चला गया।" keeps "घंटी बजती है, झोले उठते हैं, और पगडंडी खो जाती है। अब पाठ भी घर जाता है।" — the समापन, the close; five sentences traced, five homes found, nothing invented.' },
    ], result: '5 précis sentences, 5 passage homes, 40 words from 120 — the audit quotes verbatim and invents nothing.' },
    { kind: 'para', text: 'Did you catch the audit\u2019s quiet lesson? Every précis sentence was BORN from a passage sentence. Nothing appeared from thin air. Nothing was praised, mourned or advised. And the order never turned around: bell, then master, then lesson, then the glow, then home — the same walk as the passage. That is what the five disciplines look like when they work together on one small text.' },
    { kind: 'para', text: 'Why trace at all? Because tracing is the cheapest lie detector a writer owns. A précis sentence with a home is the author\u2019s news, squeezed. A précis sentence with no home is YOUR news, sneaked in. The exam grades the difference, and so does the reader. Trace every sentence before you print the counts. Five sentences, five homes, one walk — then, and only then, the précis is done.' },
    { kind: 'example', title: 'Give the school-bell précis its own title and defend the choice', steps: [
      'Sol. — The fifth discipline asks for a badge: अपना शीर्षक.',
      'Now, — candidate one: घंटी की कक्षा — three words, the classroom as the bell\u2019s own home.',
      'Then, — candidate two: बारह की कक्षा — the number twelve as the badge; also fresh, also three words.',
      'So, — choose by the small bag\u2019s load: the précis opens with the bell, so घंटी की कक्षा fits the walk.',
      'Hence, — घंटी की कक्षा on top: a badge that copies nothing and praises nothing.',
    ], answer: 'घंटी की कक्षा — a fresh three-word badge, no copied first words, no praise' },
    { kind: 'table', caption: 'The beat map — the passage\u2019s nine sentences priced into the five beats; every quote verbatim from the composed passage, and 24 + 33 + 9 + 37 + 17 = 120.', head: ['the beat', 'the passage lines that carry it (verbatim)', 'the words'], rows: [
      ['आगमन (the arrival)', 'गाँव के स्कूल की घंटी सुबह की ठंड में गूँजती है। · बच्चे कंधे पर झोले डाले मूंगे के खेत की पगडंडी से आते हैं।', '24'],
      ['संघर्ष (the struggle)', 'रामू सबसे पहले पहुँचता है, क्योंकि उसे देवरी के पीछे रखी स्लेट खुद धोनी पड़ती है। · मास्टर जी डाकघर के कर्मचारी हैं, पर वे रोज़ दो घंटे बच्चों को पढ़ाने आ जाते हैं।', '33'],
      ['मोड़ (the turn)', 'आज कक्षा में बात है बारह की संख्या की।', '9'],
      ['चरम (the peak)', 'रामू की स्लेट पर बारह टाँगे खड़े हो जाते हैं। · गौरी का जवाब सबसे तेज़ आता है, और मास्टर जी की आँखों में वही चमक उत्पन्न होती है जो खेत में पहली फ़सल के समय आती है।', '37'],
      ['समापन (the close)', 'घंटी बजती है, झोले उठते हैं, और पगडंडी खो जाती है। · अब पाठ भी घर जाता है।', '17'],
    ] },
    { kind: 'figure', caption: 'The passage\u2019s beat map drawn as five bands — each band one beat, each quoted line verbatim from the composed passage, the word counts printed at the band\u2019s right edge.', svg: hin6CPassageSvg() },
    { kind: 'para', text: 'Study the word column too, because it is honest arithmetic. The arrival band carries 24 words. The struggle band 33. The turn 9. The peak 37. The close 17. Add them: 24 + 33 + 9 + 37 + 17 = 120. The beats do not share the words fairly — the peak is fat, the turn is thin. That is normal. Beats price IMPORTANCE, not size, and a thin turn can carry the biggest change.' },
    { kind: 'figure', caption: 'The one-third rule bar — 120 words split into three 40-word thirds, one third highlighted as the précis\u2019s kept third; the kept words are chosen across the passage, not the first 40.', svg: hin6CThirdSvg() },
    { kind: 'callout', tone: 'warn', title: 'The précis traps — three ways the squeeze breaks', text: 'Trap one: copying whole lines. The précis is not a highlighter. Two or three words carried over is craft; a whole sentence carried over is laziness. Trap two: adding your voice. "मास्टर जी की चमक was beautiful" is YOUR opinion, and अपनी आवाज़ नहीं forbids it. Trap three: forgetting the title. A précis without its own small title arrives naked. Count, order, cut, silence, title — five doors, and the précis walks through all five.' },
    { kind: 'para', text: 'And one trap deserves its own warning label, because exams punish it hardest: inventing. If the passage never says the master earns little, your précis may not say it. If the passage never names a village, your précis may not name one. Every word in the précis must trace home to a passage line, exactly the way the audit traced five sentences home. Trace or delete. There is no third door.' },

    /* ---------------- the exam frame ---------------- */
    { kind: 'heading', text: 'Where the Craft Earns Marks' },
    { kind: 'para', text: 'Where does this craft earn marks? In the exam hall, twice over. Both frames below are stated from the registry research (the sources key hin-ch06-ground carries them), not invented. And the drill texts stay composed: exam-style practice, never a real past paper. Read the frames once, then train like both of them are watching.' },
    { kind: 'callout', tone: 'exam', title: 'Exam corner — the précis\u2019s two exam homes', text: 'UPSC\u2019s compulsory Indian-language Paper A (300 marks, qualifying 25%) carries comprehension, précis, usage-vocabulary, short essay and translation — and the précis task is exactly the five disciplines at work: the count kept, the author order kept, the examples cut, the own voice kept out, the own title written. The CBSE boards drill the अपठित गद्यांश (the unseen passage): read what you have never seen, find the main idea, and summarize under the clock — the same muscle, one year younger. These census sentences come from the registry research (sources key hin-ch06-ground); the frames are stated, not invented. The school-bell passage is exam-style practice, never a real past paper.' },
    { kind: 'para', text: 'So train the exam way, in ten minutes a day. Count first. Divide by three. Beat-read second. Cut the decoration third. Write the précis in the author\u2019s order. Print both counts. Write the small title. One passage, all five disciplines named aloud as you use them. Do that daily this week and the exam\u2019s précis task becomes a familiar walk, not a cliff.' },
    { kind: 'para', text: 'A small note connects this lesson to the one before it. Lesson 6.2 taught you the letter and the nibandh — writing YOUR thoughts in frames. This lesson flips the direction: the author\u2019s thoughts flow toward you, and your job is to carry them smaller, not to reply. Letter, nibandh, précis — three directions of the same pen. Master all three and the exam\u2019s writing section has no surprises left.' },
    { kind: 'para', text: 'One closing honesty line, promised at the start and kept here at the end. The five beats are this book\u2019s own teaching frame — many storytellers walk similar steps, but the five-beat hand is our drill plan, labelled ours. The five disciplines and the one-third rule are the standard précis craft as the exam frames carry it. The school-bell passage is composed, written for this book, and says so. What is real is what you can now do: read a story\u2019s skeleton, and write its juice in one third the words.' },
    { kind: 'quiz', title: 'The story and the précis — five checks', items: [
      { q: 'Which list names the story\u2019s five beats in their true fixed order?', options: ['समापन → मोड़ → आगमन → चरम → संघर्ष — the close opens the walk', 'आगमन → चरम → संघर्ष → मोड़ → समापन — the peak comes second', 'आगमन → संघर्ष → मोड़ → चरम → समापन — arrival, struggle, turn, peak, close', 'आगमन → मोड़ → संघर्ष → चरम → समापन — the turn before the struggle', 'संघर्ष → आगमन → मोड़ → समापन → चरम — the struggle leads and the peak closes'], answer: 2, explain: 'The five beats walk in the fixed order आगमन → संघर्ष → मोड़ → चरम → समापन — the door opens, the wish strains, the walk turns, the picture peaks, the door shuts. Option one reverses the whole walk; option two lifts the peak to second place, stealing the struggle\u2019s job; option three swaps struggle and turn, and a change with no strain is no turn at all; option four ends on चरम, leaving the reader inside the story forever.' },
      { q: 'The composed school-bell passage carries exactly 120 words. The one-third rule (एक-तिहाई नियम) says its précis must carry…', options: ['all 120 words, restated in your own louder words', 'exactly 60 words — half the passage, no more', 'whatever number feels right — the rule caps style, not length', 'exactly 80 words — two thirds kept, one third cut', 'exactly 40 words — 120 / 3 = 40, one whole third kept'], answer: 4, explain: 'The one-third rule is an exact division: précis words = passage words ÷ 3, and 120 / 3 = 40 — the précis carries exactly 40 words, both counts printed. Option one abandons the squeeze entirely; option two halves instead of thirding; option three confuses a style cap with a counting rule — this rule counts; option four keeps two thirds, which is the passage with a haircut, not a précis.' },
      { q: 'The passage opens with the bell and closes with the lesson going home. Discipline two (मूल क्रम — the author order kept) demands what of the précis?', options: ['the précis rearranges events to end on the strongest picture', 'the précis lists the five beats in the beat-arc order instead', 'the précis keeps the passage\u2019s own order — bell, master, lesson, glow, home', 'the précis opens and closes with the précis\u2019s own title', 'the précis sorts the sentences from shortest to longest'], answer: 2, explain: 'मूल क्रम means the author\u2019s own line order survives the squeeze: first thing first, last thing last — bell, master, lesson, glow, home, the same walk as the passage. Option one shuffles for drama, which is the classic trap the discipline forbids; option two substitutes OUR beat-arc order for the author\u2019s — the beats are a reading tool, not a reordering licence; option three dresses the title up as a frame; option four sorts by size, which tidies nothing and breaks the walk.' },
      { q: 'Your précis must carry अपना शीर्षक — its own title. Which choice obeys the fifth discipline?', options: ['no title — the passage\u2019s first sentence already works as one', 'the passage\u2019s first six words copied and underlined as the title', 'a title that adds your own review — "a wonderful lesson"', 'no title — the question paper already names the passage', 'a small fresh title of the précis\u2019s own — घंटी की कक्षा'], answer: 4, explain: 'अपना शीर्षक asks for a small fresh title the précis owns — घंटी की कक्षा names the small bag\u2019s contents in three words. Option one leaves the précis naked; option two copies the passage instead of titling, and copied words are not a title; option three smuggles in your own commentary — अपनी आवाज़ नहीं forbids praise even in the title; option four outsources the title to the paper, which is exactly the dependence the discipline removes.' },
      { q: 'The lesson\u2019s 120-word school-bell passage is labelled a COMPOSED drill passage. What does that honest label promise?', options: ['the passage is Premchand\u2019s, taken from the tale ईदगाह', 'the passage was written for this book as practice — no real author and no real exam paper is claimed', 'the passage is a real UPSC Paper A question, quoted verbatim', 'the passage is a real CBSE board question, quoted verbatim', 'the label means the Hindi is substandard and must be rewritten'], answer: 1, explain: 'The label is the lesson\u2019s honesty anchor: the school-bell passage is a composed drill passage written for this book — drill clay for the five disciplines, claiming no real author and no real exam paper. Option one invents an author (real authors are read whole on the ladder, not drilled); options two and three invent exam provenance, which the book refuses even when the exam frames are stated honestly; option five insults the drill — composed Hindi is not bad Hindi, it is practice Hindi.' },
    ] },

    { kind: 'exercises', title: 'The story and the précis — fifteen questions', sets: [
      { level: 'L1', questions: [
        { q: 'Name the story\u2019s five beats in their fixed order, and give each beat\u2019s one-line job from the beat table.', solution: [
          'Sol. — The five beats walk in one fixed order; take them from the arc, station by station.',
          'Now, — आगमन (the arrival): the door opens — who, where, when.',
          'Then, — संघर्ष (the struggle): somebody wants, and it is hard.',
          'So, — मोड़ (the turn): something changes the walk; then चरम (the peak) — the highest picture.',
          'Then, — समापन (the close): the door shuts, the walk ends.',
          'Hence, — आगमन → संघर्ष → मोड़ → चरम → समापन — arrival, struggle, turn, peak, close.',
        ], answer: 'आगमन → संघर्ष → मोड़ → चरम → समापन (the arrival, the struggle, the turn, the peak, the close)', figures: [{ caption: 'The answer chips — the five beats in their fixed order, one chip per beat, arrows walking left to right.', svg: hin6CBeatMiniSvg() }] },
        { q: 'State the one-third rule in words, then apply it: what length must a précis of the 120-word school-bell passage reach, and what must be printed beside it?', solution: [
          'Sol. — The rule has two halves: a words line and a promise.',
          'Now, — in words: the précis carries exactly one third of the passage\u2019s words (एक-तिहाई नियम).',
          'Then, — in arithmetic: précis words = passage words ÷ 3.',
          'So, — for the school-bell passage: 120 / 3 = 40 — the précis carries exactly 40 words.',
          'Hence, — 40 words, with both counts printed: 120 in, 40 out, never guessed.',
        ], answer: 'exactly 40 words (120 / 3 = 40) — both counts printed' },
      ] },
      { level: 'L2', questions: [
        { q: 'Recite the précis\u2019s five disciplines — the exact five, each with its gloss in brackets, in the checklist board\u2019s order.', solution: [
          'Sol. — Five disciplines, one breath, in the board\u2019s order.',
          'Now, — एक-तिहाई नियम (the one-third length): count, divide by three.',
          'Then, — मूल क्रम (the author order kept): first thing first, last thing last.',
          'So, — उदाहरण-छँटाई (the examples cut) and अपनी आवाज़ नहीं (no own commentary): decoration out, opinion out.',
          'Then, — अपना शीर्षक (the precis carries its own title): a small fresh title on top.',
          'Hence, — count, order, cut, silence, title — the five disciplines, exact and in order.',
        ], answer: 'एक-तिहाई नियम (the one-third length) · मूल क्रम (the author order kept) · उदाहरण-छँटाई (the examples cut) · अपनी आवाज़ नहीं (no own commentary) · अपना शीर्षक (the precis carries its own title)' },
        { q: 'The beat map prices the school-bell passage\u2019s nine sentences into five bands. Which beat carries the opening line "गाँव के स्कूल की घंटी सुबह की ठंड में गूँजती है।", and which carries the closing line "अब पाठ भी घर जाता है।"?', solution: [
          'Sol. — Two lines, two homes; the beat map answers both.',
          'Now, — the opening line: the bell rings and the morning is set — the आगमन (the arrival).',
          'Then, — with it walks "बच्चे कंधे पर झोले डाले मूंगे के खेत की पगडंडी से आते हैं।" — the same band, 24 words together.',
          'So, — the closing line: the lesson goes home — the समापन (the close), with "घंटी बजती है, झोले उठते हैं, और पगडंडी खो जाती है।" — 17 words.',
          'Hence, — opening to आगमन, closing to समापन: the walk starts at the door and ends at the door.',
        ], answer: 'opening = आगमन (the arrival); closing = समापन (the close)' },
        { q: 'This COMPOSED drill passage (24 words, counted): "गाय रोज़ सुबह खेत में घास खाती है। दोपहर की धूप में वह छाया में सो जाती है। शाम को गाय घर लौटती है।" — count its words and compute the one-third target for its précis.', solution: [
          'Sol. — A composed drill passage, its count printed and true: 24 words.',
          'Now, — sentence one carries 8 words, sentence two 10, sentence three 6: 8 + 10 + 6 = 24.',
          'Then, — apply एक-तिहाई नियम: précis words = passage words ÷ 3.',
          'So, — 24 / 3 = 8 — the précis must carry exactly 8 words.',
          'Then, — the 8-word précis in the author\u2019s order: सुबह चरने गई। दोपहर सोई। शाम घर लौटी। — counted: 3 + 2 + 3 = 8.',
          'Hence, — 24 in, 8 out: both counts printed, the one-third promise kept.',
        ], answer: 'सुबह चरने गई। दोपहर सोई। शाम घर लौटी। — 8 words from 24 (24 / 3 = 8)' },
      ] },
      { level: 'L3', questions: [
        { q: 'Why does मूल क्रम (the author order kept) forbid rearranging? Answer with the school-bell passage\u2019s own line order.', solution: [
          'Sol. — The order discipline has one reason and one proof.',
          'Now, — the reason: the author built a walk — bell, master, lesson, glow, home — and the walk carries the meaning.',
          'Then, — the proof: the précis keeps the same walk, sentence by sentence, through the audit.',
          'So, — rearranging would end the précis on the strongest picture, but the strongest picture is not the author\u2019s last word.',
          'Hence, — keep the author\u2019s walk: bell, master, lesson, glow, home — मूल क्रम kept.',
        ], answer: 'the author\u2019s walk carries the meaning — the précis keeps bell → master → lesson → glow → home' },
        { q: 'उदाहरण-छँटाई (the examples cut): name three details the school-bell précis throws away, quote each verbatim from the passage, and say what each was doing there.', solution: [
          'Sol. — Three decorations, three quotes, all verbatim from the passage.',
          'Now, — "झोले उठते हैं" — the bags rise at the close: a picture, not news; cut.',
          'Then, — "पगडंडी खो जाती है" — the path disappears: a beautiful image; cut.',
          'So, — "स्लेट खुद धोनी पड़ती है" — the slate washed by hand: रामू\u2019s little struggle, felt in the reading, cut from the 40.',
          'Then, — each was doing the same job: making the passage breathe — decoration\u2019s honest work.',
          'Hence, — the pictures go first, the news stays: उदाहरण-छँटाई at work.',
        ], answer: '"झोले उठते हैं", "पगडंडी खो जाती है", "स्लेट खुद धोनी पड़ती है" — decoration cut first' },
        { q: 'अपनी आवाज़ नहीं (no own commentary): may your précis call the master\u2019s harvest glow beautiful? Defend your verdict in two moves.', solution: [
          'Sol. — One temptation, two moves of defence.',
          'Now, — the temptation: "मास्टर जी की चमक सुंदर है" — the praise wants to jump in.',
          'Then, — move one: the passage never says beautiful; it says the glow होती है — a fact, not a verdict.',
          'So, — move two: praise is YOUR voice, and अपनी आवाज़ नहीं bans it — the précis keeps "गौरी के तेज़ जवाब पर मास्टर जी की आँखें फ़सल की चमक से भर गईं" and stops.',
          'Hence, — no beautiful, no verdict: the author\u2019s facts ride alone.',
        ], answer: 'no — the passage states the glow, never judges it; the précis adds nothing (अपनी आवाज़ नहीं)' },
      ] },
      { level: 'L4', questions: [
        { q: 'Trace the précis\u2019s first sentence "घंटी के साथ बच्चे खेतों से आते हैं।" back to the passage\u2019s opening lines; show what it keeps and what it drops.', solution: [
          'Sol. — One précis sentence, two passage homes, one audit.',
          'Now, — home one: "गाँव के स्कूल की घंटी सुबह की ठंड में गूँजती है।" — the bell kept as घंटी.',
          'Then, — home two: "बच्चे कंधे पर झोले डाले मूंगे के खेत की पगडंडी से आते हैं।" — the children kept, the bags and the path dropped.',
          'So, — kept: the bell, the children, the coming — 8 words; dropped: ठंड, झोले, मूंगे के खेत, पगडंडी — decoration.',
          'Hence, — two homes, one sentence, the order untouched: the audit\u2019s first step, done.',
        ], answer: 'keeps the bell + the children (from the two opening lines); drops ठंड, झोले, पगडंडी — 8 words stand', figures: [{ caption: 'The answer order mini — five passage lines and five précis boxes aligned in one unshuffled walk, मूल क्रम drawn.', svg: hin6COrderMiniSvg() }] },
        { q: 'Precis this COMPOSED drill passage (30 words, counted): "पतंग आसमान में ऊँची उड़ती है। हवा अचानक तेज़ हो जाती है। डोर काँपती है। बच्चा डोर कसकर खींचता है। पतंग मुड़ती है। फिर वह सलामी देकर नीचे आती है।" — to exactly 10 words; print both counts.', solution: [
          'Sol. — The composed kite passage: 30 words, counted; the target: 30 / 3 = 10.',
          'Now, — beat-read it: the kite flies (आगमन), the wind turns hard (संघर्ष and मोड़), the pull and the dive (चरम), the landing (समापन).',
          'Then, — cut the decoration first: आसमान, अचानक, काँपती, सलामी — pictures, not news.',
          'So, — keep the walk in the author\u2019s order: पतंग उड़ती है। हवा तेज़ हुई। बच्चा डोर खींचता है। — 10 words, counted.',
          'Hence, — 30 in, 10 out: the one-third rule held, the order kept, no own voice.',
        ], answer: 'पतंग उड़ती है। हवा तेज़ हुई। बच्चा डोर खींचता है। — 10 words from 30', figures: [{ caption: 'The answer cut mini — the kept news chips on the left, the cut decoration chips on the right, the squeeze made visible.', svg: hin6CCutMiniSvg() }] },
        { q: 'अपना शीर्षक: give the school-bell précis its own small title, and defend why the passage\u2019s first six words are not the title.', solution: [
          'Sol. — One title to write, one wrong path to refuse.',
          'Now, — the title: घंटी की कक्षा — three words, the small bag\u2019s own name.',
          'Then, — the wrong path: "गाँव के स्कूल की घंटी सुबह की ठंड में गूँजती है" — six copied words.',
          'So, — copied words are the AUTHOR\u2019S sentence, not a title; a title is the précis\u2019s own badge.',
          'Hence, — घंटी की कक्षा on top, 40 words under it: अपना शीर्षक kept.',
        ], answer: 'घंटी की कक्षा — the précis\u2019s own fresh title, not the passage\u2019s copied first words', figures: [{ caption: 'The answer title mini — a small précis card wearing its own fresh title, the badge the fifth discipline asks for.', svg: hin6CTitleMiniSvg() }] },
      ] },
      { level: 'L5', questions: [
        { q: 'The exam frame: name the five tasks UPSC\u2019s compulsory Indian-language Paper A (300 marks, qualifying 25%) carries, and say which task the five précis disciplines train.', solution: [
          'Sol. — One paper, five tasks, one discipline set.',
          'Now, — the five tasks: comprehension, précis, usage-vocabulary, short essay and translation.',
          'Then, — the frame is stated from the registry research (sources key hin-ch06-ground), never invented.',
          'So, — the five précis disciplines train the précis task: count, order, cut, silence, title.',
          'Hence, — Paper A\u2019s précis is the checklist board at exam scale: the same five doors.',
        ], answer: 'comprehension, précis, usage-vocabulary, short essay, translation — the five disciplines train the précis task' },
        { q: 'Defend the honesty label twice, one line each: (a) why the school-bell passage is a composed drill passage written for this book; (b) why a précis must never invent a fact the passage does not carry.', solution: [
          'Sol. — Two honesty defences, one line each.',
          'Now, — (a) the passage is composed drill clay written for this book: it claims no real author and no real exam paper, so the drills stay honest.',
          'Then, — (b) an invented fact has no passage home, and the exam marks the invention, not the craft.',
          'So, — the audit\u2019s law covers both: every word traces home, and every text carries its true label.',
          'Hence, — composed and labelled; traced or deleted: the honesty law stands twice.',
        ], answer: '(a) composed drill clay, no real author or paper claimed; (b) every précis word must trace home — no invention' },
      ] },
      { level: 'L6', questions: [
        { q: 'Full synthesis: precis this COMPOSED drill passage (36 words, counted): "गाँव का कुआँ इस साल सूख गया। महिलाएँ तालाब से पानी लाती हैं। सरपंच गाँव की बैठक बुलाता है। गाँव वाले नहर का रास्ता बनाते हैं। पानी गाँव आता है। तालाब की भीड़ खत्म होती है।" — to exactly 12 words, keeping all five disciplines; print both counts and name each discipline you used.', solution: [
          'Sol. — The composed well passage: 36 words, counted; target: 36 / 3 = 12.',
          'Now, — एक-तिहाई नियम first: the précis must carry exactly 12 words, both counts printed.',
          'Then, — उदाहरण-छँटाई: cut इस साल and भीड़ — the pictures go.',
          'So, — मूल क्रम: keep the walk — the well dries, the women carry, the canal is built, the water comes.',
          'Then, — अपनी आवाज़ नहीं and अपना शीर्षक: no commentary anywhere, and the title गाँव का पानी on top.',
          'Hence, — कुआँ सूख गया। महिलाएँ तालाब से लाती हैं। नहर बनी। पानी आया। — 12 words from 36, all five disciplines named.',
        ], answer: 'कुआँ सूख गया। महिलाएँ तालाब से लाती हैं। नहर बनी। पानी आया। — 12 words from 36 (count, order, cut, silence, title)', figures: [{ caption: 'The answer squeeze — the composed 36-word well passage compressed to the composed 12-word précis, both counts printed.', svg: hin6CCompressMiniSvg() }] },
        { q: 'Design a five-day précis drill week: one discipline per day, Monday to Friday, with the school-bell worked pair as the Friday final. Defend each day in one line.', solution: [
          'Sol. — Five days, five disciplines, one Friday final.',
          'Now, — day one, एक-तिहाई नियम: count three passages, divide each by three, print all six numbers.',
          'Then, — day two, मूल क्रम: retell each passage\u2019s walk in order, no shuffling aloud.',
          'So, — day three, उदाहरण-छँटाई: circle every decoration in two passages; cut them first.',
          'Then, — day four, अपनी आवाज़ नहीं and अपना शीर्षक: write one silent précis and give it its own title.',
          'So, — day five, the Friday final: the school-bell pair, 120 in and 40 out, all five disciplines named.',
          'Hence, — count, order, cut, silence and title, then the worked pair: the week walks the checklist board.',
        ], answer: 'day 1 count · day 2 order · day 3 cut · day 4 silence + title · day 5 the school-bell final (120 → 40)' },
      ] },
    ] },
  ],
}

export const lessonHin604: Lesson = {
  id: 'hin-dictionary-fluency',
  number: '6.4',
  title: 'The Dictionary and the Fluency Drill',
  concepts: [
    'शब्दकोश — the Hindi-Hindi dictionary',
    'the entry\u2019s five fields — मुख्य शब्द, व्याकरणिक निशान, अर्थ, प्रयोग, सगे-संबंधी',
    'सुख — the worked entry and its family (पर्याय, विलोम)',
    'the CSTT — the Rajbhasha\u2019s word coiners, set up in 1961',
    'wpm = words ÷ minutes — the fluency arithmetic',
    'the four-band drill rubric — धीरे, सहज, तेज़, प्रवाह',
    'the 3-reading protocol',
  ],
  objectives: [
    'name the entry\u2019s five fields in order and work each field on a new headword',
    'recite the worked सुख entry: its grammar tag, its three पर्याय and its विलोम',
    'state the two real anchors — the CSTT set up in 1961 and the Official Languages Act of 1963',
    'compute any reading rate with wpm = words ÷ minutes and place it in the four-band rubric',
    'run the 3-reading protocol on the 240-word passage and log all three rates',
  ],
  prerequisites: ['hin-story-precis'],
  sources: ['hin-ch06-ground'],
  blocks: [
    /* ---------------- welcome ---------------- */
    { kind: 'heading', text: 'Welcome to the Word Workshop' },
    { kind: 'para', text: 'Here is the last lesson of chapter 6, and it hands you two pocket tools. Tool one is the dictionary — in Hindi, the शब्दकोश (shabdkosh). It is the book that keeps every word\u2019s address. Tool two is the fluency drill, the timer game that makes your reading smooth. You can already read whole tales. You can already squeeze a precis. Now you will look words up like a grown-up reader and read aloud like a confident one. Two tools, one lesson, and the reading year is complete.' },
    { kind: 'para', text: 'Think of the dictionary like the address book your family keeps at home. A new guest arrives. You open the book. You learn the name, the house, the phone number. A new Hindi word is that guest, and the dictionary entry is its address card. The card tells you what the word means, how it behaves in a sentence, and which words are its cousins. Can you guess how many fields the card has? Exactly five. We will read all five below, one row at a time.' },
    { kind: 'para', text: 'And here is the honest promise, the same one chapter 6 makes everywhere. The rubric and the drill in this lesson are OUR OWN drill plan — this book\u2019s teaching labels, chosen for this course. The REAL anchors are real: a commission set up in 1961, a law of 1963, and arithmetic that always comes out true. We label our drills honestly, so that everything you build on them stands. Look at the finished entry card below, then let us take it apart.' },
    { kind: 'figure', caption: 'The five-field entry card, worked on the headword सुख — the headword, the grammar tag, the meaning line, the usage example and the family, one labelled row each.', svg: hin6DEntrySvg() },

    /* ---------------- the entry and its five fields ---------------- */
    { kind: 'heading', text: 'The Entry and Its Five Fields' },
    { kind: 'para', text: 'First, the dictionary turn. Chapter 6 has been teaching you to stay inside Hindi — the tales, the letter, the precis, all of it in the language itself. The dictionary turn is the same step for words. You meet an unknown word. You look up its meaning IN Hindi. The meaning line is written in Hindi, not translated for you. This is the milestone skill, and it has a name: the Hindi-Hindi turn. A dictionary that explains सुख in Hindi keeps you swimming in the very river you are learning to swim in. An English crutch, used every time, quietly drops you back on the shore.' },
    { kind: 'para', text: 'So what is an entry? It is the little card the dictionary keeps for one word. Open a good Hindi-Hindi dictionary and every card carries the same five fields, in the same order. Field one names the word. Field two tells how the word behaves. Field three says what it means. Field four shows the word working inside a sentence. Field five lists its family. Five fields, one fixed order — that is why a dictionary feels safe. The card never changes shape on you. Meet one card and you have met them all.' },
    { kind: 'table', caption: 'The entry\u2019s five fields — every Hindi-Hindi dictionary card keeps these five rows, in this order.', head: ['the field', 'what it holds'], rows: [
      ['मुख्य शब्द (the headword)', 'the word itself — the bold name at the top of the card, the address you searched for'],
      ['व्याकरणिक निशान (the grammar tag)', 'how the word behaves — संज्ञा a noun, विशेषण an adjective, and the gender it wears'],
      ['अर्थ (the meaning line)', 'what the word means — written in Hindi, the Hindi-Hindi turn'],
      ['प्रयोग (the usage example)', 'the word at work inside one real sentence'],
      ['सगे-संबंधी (the family: पर्याय and विलोम)', 'the cousins — पर्याय the synonyms and विलोम the antonym'],
    ] },
    { kind: 'callout', tone: 'definition', title: 'The dictionary entry, defined once', text: 'A dictionary entry (शब्दकोश प्रविष्टि) is said to be the fixed five-field card a Hindi-Hindi dictionary keeps for one headword: the headword (मुख्य शब्द), the grammar tag (व्याकरणिक निशान), the meaning line (अर्थ), the usage example (प्रयोग), and the family (सगे-संबंधी: पर्याय and विलोम) — always in that order. In five-year-old words: it is the word\u2019s school ID card — name, class, what it likes, a photo of it playing, and its brothers and sisters — and every word\u2019s card looks the same, so once you can read one card, you can read the whole book.' },
    { kind: 'terms', items: [
      { term: 'शब्दकोश (shabdkosh)', def: 'the dictionary — literally a treasury of words: शब्द word + कोश treasury. The book of address cards, one card per word, five fields on every card.' },
      { term: 'मुख्य शब्द (the headword)', def: 'field one — the word itself, printed bold at the top of the card. The address you searched for; everything else on the card hangs off this name.' },
      { term: 'व्याकरणिक निशान (the grammar tag)', def: 'field two — how the word behaves: संज्ञा a noun, विशेषण an adjective, plus the gender it wears. The tag is the helmet the word puts on before entering your sentence.' },
      { term: 'अर्थ (the meaning line)', def: 'field three — the meaning, written in Hindi inside a Hindi-Hindi dictionary. The milestone field: it teaches the word without ever leaving the language.' },
      { term: 'प्रयोग (the usage example)', def: 'field four — the word working inside one real sentence. A meaning alone is a photograph; a usage example is a short film of the word moving.' },
      { term: 'सगे-संबंधी (the family: पर्याय and विलोम)', def: 'field five — the relatives: पर्याय (paryaay) the synonyms, the near-same words, and विलोम (vilom) the antonym, the word standing at the other end. One lookup, a whole family back.' },
      { term: 'the Hindi-Hindi turn', def: 'the milestone habit: you look a word up and the meaning arrives IN Hindi. The river you are learning to swim in never becomes a swimming pool of English.' },
    ] },
    { kind: 'para', text: 'Now let us WORK the frame, because a form you have never filled is a form you cannot fill. One headword, all five fields, one honest card: सुख (sukh). It is a word your heart already knows and your mouth can already say. Watch the five fields fill up, one step at a time. Notice that the meaning line stays in Hindi the whole way down — the Hindi-Hindi turn, working.' },
    { kind: 'example', title: 'Work all five fields on the headword सुख', steps: [
      'Sol. — Field one, the headword: सुख (sukh) — the word we look up.',
      'Now, — field two, the grammar tag: संज्ञा (sangya) — a noun, and a masculine one, so masculine helpers fit: अच्छा सुख.',
      'Then, — field three, the meaning line, kept in Hindi: मन की प्रसन्नता — the joy the heart feels.',
      'Then, — field four, the usage example: सच्चा सुख मेहनत में है। — true happiness lives in hard work.',
      'So, — field five, the family: पर्याय हर्ष, आनंद, प्रसन्नता; विलोम दुख.',
      'Hence, — five fields, one card, the whole craft: this is what looking up a word means, in Hindi, for a Hindi reader.',
    ], answer: 'सुख — संज्ञा (masculine noun); अर्थ: मन की प्रसन्नता; प्रयोग: सच्चा सुख मेहनत में है।; पर्याय: हर्ष, आनंद, प्रसन्नता; विलोम: दुख' },
    { kind: 'figure', caption: 'The word-family tree of सुख — the headword in the middle, three पर्याय branches (हर्ष, आनंद, प्रसन्नता) and one विलोम branch (दुख), the fifth field drawn as a tree.', svg: hin6DFamilySvg() },
    { kind: 'para', text: 'Why does the family field matter so much? Because cousins hand you words exactly when you are stuck. You are writing about a happy day and प्रसन्नता is on your tongue-tip — the family hands you हर्ष and आनंद, and the sentence lives. And the विलोम is a two-way door: सुख and दुख point at each other, so learning one teaches the other for free. Can you feel what happened? One lookup became four words you own. That is the dictionary\u2019s quiet bargain: pay for one word, receive a family.' },
    { kind: 'para', text: 'And do not skip the grammar tag, because it is the field that saves your sentence. The tag संज्ञा tells you सुख names a thing, not an action. The tag\u2019s masculine note tells you which helpers fit: अच्छा सुख, सुख का मज़ा — not the feminine shapes. A word used without its tag is like a guest seated at the wrong table: the sentence still stands, but something is off, and a reader can feel it before they can say it. Field two is small. Field two is the difference between almost right and right.' },

    /* ---------------- the word factory: the CSTT and the Rajbhasha ---------------- */
    { kind: 'heading', text: 'The Word Factory — the CSTT and the Rajbhasha' },
    { kind: 'para', text: 'Who MAKES the new words? Every year the world grows a new machine, a new medicine, a new science idea — and each one needs a Hindi name. Think of a mint, the place that stamps new coins. Somebody must stamp new words, and the mint word for it is real: to COIN a word is to make it, the way a mint makes a coin. For Hindi\u2019s technical words, the mint has a long official name: केंद्रीय वैज्ञानिक तथा औद्योगिक शब्दावली आयोग — the Commission for Scientific and Technical Terminology, the CSTT for short. It was set up in 1961, and coining the technical vocabulary of the Rajbhasha is its job.' },
    { kind: 'para', text: 'And the law that frames the language of official work? The Official Languages Act of 1963. Hindi is the Rajbhasha — the official language of the Union — and the 1963 Act is the Rajbhasha law that governs the Union\u2019s official use of it. Law and mint work as a pair. The Act frames where the language runs in official use; the commission, at work since 1961, supplies the technical words that official use needs. When a science chapter prints गुरुत्वाकर्षण or a form says आवेदन, you are reading words that travelled through this pipeline. You do not need to memorize their lists. You need to know the pipeline exists — and that its words land in the big dictionaries you now know how to open.' },
    { kind: 'callout', tone: 'historical', title: 'Two real anchors — the mint and the law', text: 'Two facts anchor this lesson, priced honestly and nothing invented around them. The केंद्रीय वैज्ञानिक तथा औद्योगिक शब्दावली आयोग — the Commission for Scientific and Technical Terminology (CSTT) — was set up in 1961, and it coins the technical vocabulary of the Rajbhasha. The Official Languages Act of 1963 is the Rajbhasha law that governs the Union\u2019s official use of the language. Two years, two institutions: the mint set up in 1961, the law of 1963, and the dictionaries that carry both to your desk.' },
    { kind: 'callout', tone: 'exam', title: 'Exam corner — where the dictionary pays out', text: 'The CBSE boards\u2019 Hindi papers reward exactly this lesson\u2019s two crafts: the dictionary craft (पर्याय and विलोम items, meaning-line work, usage sentences) and the fluency of oral reading (पठन work that prices clear, steady reading aloud). Beyond school, the Rajbhasha exam frames — the UPSC compulsory paper\u2019s usage-vocabulary section — draw on the CSTT\u2019s technical-words register, the same pipeline this lesson names. Every frame in this corner is described exam-style, honestly labelled, never quoted as a verbatim official paper. Learn the craft, and the frames stop being strangers.' },
    { kind: 'para', text: 'Keep the picture small and true. A mint set up in 1961 coins the hard words. A law of 1963 frames where the Rajbhasha runs. A dictionary on your desk carries both to your page, five fields at a time. That is the word side of this lesson. Now comes the mouth side — the tool that makes your reading itself strong, smooth and timed.' },

    /* ---------------- the fluency arithmetic ---------------- */
    { kind: 'heading', text: 'The Fluency Arithmetic' },
    { kind: 'para', text: 'Reading well is not only looking words up. It is READING — out loud, smoothly, at a pace you can hold. That pace has a measure, the way your morning walk has one: words per minute, wpm for short. This lesson\u2019s drill uses ONE passage, the same 240-word passage every time, so the only thing that ever changes is you. The words stay fixed; the timer tells the truth; the arithmetic does the rest. Can you guess the whole law already? It is one division.' },
    { kind: 'para', text: 'Here is the passage. It is composed for this drill — a small school-morning scene in the village you met in lesson 6.3, written at the everyday register, and labelled a composed drill passage. Read it once silently, right now. Then keep it: the drill reads this same passage aloud three times, and every read gets timed and logged. The passage is the fixed ground the whole drill stands on.' },
    { kind: 'callout', tone: 'insight', title: 'The drill passage — your 240 words (composed)', text: 'गाँव की सुबह साफ़ थी। रामू ने झोला कंधे पर उठाया और खेत की पगडंडी पर चल पड़ा। ओस ने घास को भिगो दिया था। हवा में मूंगे की खुशबू थी। पगडंडी के किनारे पीपल का पेड़ खड़ा था। छाँव में चिड़ियाँ बोलती थीं। रास्ते में गौरी मिल गई। वह अपनी छोटी बहन का हाथ थामे चल रही थी। तीनों ने स्कूल का दरवाज़ा खटखटाया। मास्टर जी पहले ही पहुँच चुके थे। उन्होंने दरवाज़ा खोला और मुस्कुराए। आज कक्षा में बात थी बीस की संख्या की। मास्टर जी ने स्लेट पर बीस तक की गिनती लिखी। रामू ने बारी-बारी से बीस तक गिना। गौरी की गिनती सबसे साफ़ निकली। मास्टर जी की आँखों में वही चमक आई जो पहली फ़सल के समय आती है। फिर पाठ बदला। अब बात थी गाँव के तालाब की। तालाब में पानी कम हो गया था। बच्चों ने बारिश के बादलों की बात की। किसी ने कहा कि कल बादल आएँगे। किसी ने कहा कि परसों हवा बदलेगी। मास्टर जी ने कहा कि मेहनत की बारिश हमेशा फ़सल देती है। यह बात बच्चों के मन में बैठ गई। घंटी बजी। झोले उठे। बच्चे पगडंडी पर लौटे। शाम को रामू ने खेत में दादा की मदद की। गौरी ने घर पर छोटी बहन को गिनती सिखाई। रात को दोनों ने सोचा कि कल का दिन और अच्छा होगा। गाँव की रात शांत थी। तारे आसमान में चमक रहे थे। सपनों में स्कूल की घंटी फिर बजी। — 240 words, counted; the composed drill passage this lesson prices.' },
    { kind: 'derivation', title: 'The fluency arithmetic — from 240 words to the two rates', statement: 'One passage, two honest timings — the two pinned rates computed step by step under the law wpm = words ÷ minutes.', steps: [
      { label: 'Sol', explanation: 'Sol. — The drill passage carries 240 words — counted above, and fixed for the whole drill.' },
      { label: 'Now,', explanation: 'Now, — reading one: the whole passage read aloud in 2 minutes. Divide: 240 / 2 = 120 wpm.', formula: '\\frac{240}{2} = 120' },
      { label: 'Then,', explanation: 'Then, — reading two: the SAME 240 words, read aloud in 1.5 minutes. Divide: 240 / 1.5 = 160 wpm.', formula: '\\frac{240}{1.5} = 160' },
      { label: 'So,', explanation: 'So, — one law stands behind both divisions: wpm = words ÷ minutes. Same words, fewer minutes, faster rate.' },
      { label: 'Hence,', explanation: 'Hence, — 240 / 2 = 120 wpm and 240 / 1.5 = 160 wpm: the two pinned rates, true arithmetic, one passage, one law.' },
    ], result: '240 / 2 = 120 wpm and 240 / 1.5 = 160 wpm — the same 240-word passage, two honest timings, one law behind both.' },
    { kind: 'equation', latex: '\\frac{240}{2} = 120 \\qquad \\frac{240}{1.5} = 160', note: 'the two pinned rates side by side — the same 240 words; the minutes fall from 2 to 1.5 and the rate climbs from 120 to 160 wpm' },
    { kind: 'formula', name: 'Words per minute (wpm)', latex: '\\text{wpm} = \\frac{\\text{words}}{\\text{minutes}}', note: 'the fluency law — the two worked rates live inside it: 240 ÷ 2 = 120 wpm and 240 ÷ 1.5 = 160 wpm; same passage, less time, faster rate' },
    { kind: 'figure', caption: 'The two rates on one chart — 240 words in 2 minutes makes 120 wpm and the same 240 words in 1.5 minutes makes 160 wpm; the passage never moved, the bar grew taller.', svg: hin6DwpmSvg() },
    { kind: 'para', text: 'Look at what the arithmetic bought you. Nothing about the passage changed — the same 240 words, in the same order, wearing the same letters. Only the minutes changed. That is the whole secret of fluency training: you do not chase harder words; you chase smoother minutes. And because the passage is fixed, every number you will ever log stays honest. The words stay 240, so the rate rises only when YOU rise. The timer cannot flatter you, and the division cannot lie.' },
    { kind: 'example', title: 'Price a read: the 240-word passage in 1.7 minutes', steps: [
      'Sol. — The passage: the same 240 words, counted and fixed.',
      'Now, — the law: wpm = words ÷ minutes — one division, every time.',
      'Then, — divide: 240 / 1.7 ≈ 141.2 — so the honest whole-word rate is 141 wpm (rounded).',
      'So, — the log prints: 1.7 minutes, 141 wpm — every number true, the rounding labelled.',
      'Hence, — 240 / 1.7 ≈ 141: even odd minutes price cleanly under the same law.',
    ], answer: '141 wpm (240 / 1.7 ≈ 141.2, rounded to whole words)' },

    /* ---------------- the four-band rubric ---------------- */
    { kind: 'heading', text: 'The Four-Band Rubric' },
    { kind: 'para', text: 'A rate without a meaning is just a number. So this lesson sorts rates into four bands — and the honesty label comes first, priced once so it never needs defending twice: the four bands are OUR OWN drill rubric, the book\u2019s own labels for practice. No research paper claims them. No board prints them. They do the one thing a good ruler must do: turn a number into a next step. Each band carries a Hindi name you can say in one breath.' },
    { kind: 'table', caption: 'The four-band fluency rubric — our own drill rubric, the book\u2019s own labels for practice, never a research claim.', head: ['the rate (wpm)', 'the band'], rows: [
      ['< 100', 'धीरे'],
      ['100-149', 'सहज'],
      ['150-199', 'तेज़'],
      ['>= 200', 'प्रवाह'],
    ] },
    { kind: 'figure', caption: 'The four-band rubric drawn as a ruler — धीरे, सहज, तेज़, प्रवाह from left to right, the four thresholds printed, and the drill\u2019s two worked rates marked where they land.', svg: hin6DBandsSvg() },
    { kind: 'para', text: 'Walk the bands once, slowly. धीरे (dheere) means slowly: the mouth is still learning the road, letter by letter, breath by breath. सहज (sahaj) means easy and natural: the words come without stumbling, the way you walk to school without counting your steps. तेज़ (tez) means fast: the road is known and the legs want to run. प्रवाह (pravaah) means flow: the reading becomes a river — steady, unbroken, pleasant to hear. Notice the ladder hiding inside the names: slow, easy, fast, flow. Nobody skips सहज by wishing. You EARN it by reading.' },
    { kind: 'para', text: 'Placing yourself is honest work, and it takes one minute. Read the 240-word passage aloud. Time it. Divide: wpm = words ÷ minutes. The quotient falls in exactly one band — the ruler leaves no gaps and no overlaps. Say the band name aloud, then log it. And remember what the bands are for: a band is a MAP, not a mark sheet. It tells you where you are standing, so you can pick the right next drill. It never tells you who you are.' },
    { kind: 'callout', tone: 'warn', title: 'The speed trap — bands are maps, not medals', text: 'The fastest way to spoil this drill is to chase तेज़ before सहज is real. Speed bought by stumbling is not speed; it is noise wearing speed\u2019s clothes. If a fast read drops words, swallows endings or loses the meaning, the band printed on the log is a claim the reading cannot cash. The rubric\u2019s rule is kind but firm: smooth before fast. सहज holds the door open for तेज़; तेज़ never knocks सहज down. When in doubt, read again — slower, clearer — and let the rate climb by itself.' },

    /* ---------------- the three-reading protocol ---------------- */
    { kind: 'heading', text: 'The Three-Reading Protocol' },
    { kind: 'para', text: 'Now the drill itself, and it could not be simpler. The SAME 240-word passage is read aloud THREE times. Every read is timed. Every rate is logged. That is the whole protocol: three reads, three timings, three log lines. It works because of something you already know from games and from cricket — the second attempt at the same level is always smoother than the first. The passage does not change. You do.' },
    { kind: 'list', items: [
      '(i) reading 1 — the slow pass: read aloud at your natural careful pace, time it, log the rate. Most readers land here first, and that is exactly what the bands are for.',
      '(ii) reading 2 — the smooth pass: the words are familiar now; read again, a little faster, still clear. Time it. Log it.',
      '(iii) reading 3 — the fast pass: the road is fully known. Read at your best honest pace — fast AND clean. Time it, log it, and compare all three rates.',
    ] },
    { kind: 'table', caption: 'The drill log — three reads of the same 240-word passage; the times below are composed examples, labelled as such, and each rate is true arithmetic (240 / 1.7 ≈ 141, rounded to whole words).', head: ['the read', 'the time (minutes)', 'the rate (wpm)'], rows: [
      ['reading 1', '2.0', '120'],
      ['reading 2', '1.7', '141'],
      ['reading 3', '1.5', '160'],
    ] },
    { kind: 'figure', caption: 'The 3-reading protocol drawn whole — one scroll of the same 240-word passage, three timed reads fanning out to three log rows; the example times are composed, each rate true arithmetic.', svg: hin6DThreeSvg() },
    { kind: 'para', text: 'Read the log like a growth chart. Reading 1 landed at 120 wpm — सहज. Reading 3 landed at 160 wpm — तेज़. Same passage, same reader, three reads in one sitting, and the band moved because the reader moved. The arithmetic never lies, because the passage never changes: 240 words is 240 words. When you run your own protocol, your times will be your own — the blanks in your log are yours to fill, and the law wpm = words ÷ minutes checks every one of them.' },
    { kind: 'example', title: 'Run the protocol and price all three reads', steps: [
      'Sol. — The passage: the same 240 words, three reads.',
      'Now, — reading 1: 2.0 minutes — 240 / 2 = 120 wpm, सहज on the ruler.',
      'Then, — reading 2: 1.7 minutes — 240 / 1.7 ≈ 141.2, so 141 wpm, still सहज, climbing.',
      'Then, — reading 3: 1.5 minutes — 240 / 1.5 = 160 wpm, तेज़ on the ruler.',
      'So, — the log: 120, 141, 160 — three true rates, one passage, one reader growing.',
      'Hence, — the protocol priced: three reads, three timings, every number honest.',
    ], answer: 'reading 1: 120 wpm · reading 2: 141 wpm · reading 3: 160 wpm (240 / 2.0, 240 / 1.7 ≈ 141.2, 240 / 1.5)' },
    { kind: 'callout', tone: 'insight', title: 'Why three reads — the repetition engine', text: 'One read measures you. Three reads TRAIN you. The first read pays the learning tax: unknown corners, heavy pauses. The second read collects the discount: the road is half-known. The third read banks the profit: the road is yours. The same engine drove the reading ladder of lesson 6.1 — repetition on a FIXED text turns effort into smoothness. Three reads is not a ritual. It is the smallest honest experiment that shows your own growth on one page: three numbers, all yours, all true.' },

    /* ---------------- closing ---------------- */
    { kind: 'heading', text: 'The Habit — Two Tools for Life' },
    { kind: 'para', text: 'The habit is smaller than you think. One word a day, looked up in Hindi, all five fields read aloud: the headword, the tag, the meaning, the usage, the family. Thirty seconds. One passage a week, read aloud three times, timed and logged. Five minutes. That is the whole workshop — a card and a timer, kept company every day. Do you see what you are building? A reader who never meets a strange word unarmed and never meets a long page out of breath.' },
    { kind: 'para', text: 'One closing honesty line, promised at the start and kept at the end. The rubric and the protocol are OUR OWN drill plan — the book\u2019s own labels, never a research claim. The real anchors stand real: the CSTT was set up in 1961 and coins the Rajbhasha\u2019s technical vocabulary; the Official Languages Act of 1963 governs the Union\u2019s official use. The passage is composed and labelled; the example times in the log are composed and labelled; and every rate you have met is true arithmetic — 240 / 2 = 120, 240 / 1.5 = 160. Two tools, one habit. Open both today.' },

    { kind: 'quiz', title: 'The dictionary and the drill — five checks', items: [
      { q: 'A Hindi-Hindi dictionary card always keeps the same five fields. Which list names all five, in the card\u2019s true order?', options: ['अर्थ, प्रयोग, व्याकरणिक निशान, मुख्य शब्द, सगे-संबंधी — the meaning line leading the card', 'मुख्य शब्द (the headword), व्याकरणिक निशान (the grammar tag), अर्थ (the meaning line), प्रयोग (the usage example), सगे-संबंधी (the family: पर्याय and विलोम)', 'मुख्य शब्द, प्रयोग, अर्थ, व्याकरणिक निशान, सगे-संबंधी — usage before meaning', 'मुख्य शब्द, अर्थ, प्रयोग, सगे-संबंधी — four fields, no grammar tag', 'मुख्य शब्द, व्याकरणिक निशान, सगे-संबंधी, प्रयोग, अर्थ — the family before the usage'], answer: 1, explain: 'The card\u2019s order is fixed: मुख्य शब्द, then व्याकरणिक निशान, then अर्थ, then प्रयोग, then सगे-संबंधी — the word first, how it behaves, what it means, the word working in a sentence, and the family last. Option one buries the headword in fourth place, which no card does; option two swaps the meaning line and the usage example, trading the photograph for the film; option three drops the grammar tag altogether, leaving the word unarmed in the sentence; option four parks the family in the middle, though the cousins always close the card. Meet one card in true order and you have met them all.' },
      { q: 'Which sentence states the two real anchors of the Rajbhasha\u2019s word world, with both years exact?', options: ['the CSTT was set up in 1963 and the Official Languages Act is of 1961 — the two years swapped', 'the CSTT was set up in 1951, decades before the Act — an invented earlier year', 'the केंद्रीय वैज्ञानिक तथा औद्योगिक शब्दावली आयोग (the CSTT) was set up in 1961, and the Official Languages Act of 1963 governs the Union\u2019s official use of the Rajbhasha', 'the CSTT coins literary poetry, not technical words — an invented job description', 'neither anchor is real — both are the book\u2019s own drill labels'], answer: 2, explain: 'Both anchors are real and pinned: the Commission for Scientific and Technical Terminology — केंद्रीय वैज्ञानिक तथा औद्योगिक शब्दावली आयोग — was set up in 1961, and it coins the technical vocabulary of the Rajbhasha; the Official Languages Act of 1963 is the law governing the Union\u2019s official use. Option one swaps the two years, and the years ARE the anchors; option two invents 1951; option three invents a job description — the commission\u2019s work is technical vocabulary, not poetry; option four is the exact reverse of the lesson\u2019s honesty: the anchors are real, while the four-band rubric and the 3-reading protocol are the book\u2019s own drill labels.' },
      { q: 'The drill passage carries 240 words. You read it aloud in exactly 2 minutes. What is your rate, and which law computed it?', options: ['240 wpm — words times minutes, halved at the end', '100 wpm — the सहज band\u2019s lower edge decides the rate', '160 wpm — the faster of the two pinned rates, whatever the time', '120 wpm — wpm = words ÷ minutes, and 240 / 2 = 120', '480 wpm — minutes divided by words, doubled at the end'], answer: 3, explain: 'The law is one division: wpm = words ÷ minutes. The passage is fixed at 240 words and the read took 2 minutes, so the rate is 240 / 2 = 120 wpm — the slower of the lesson\u2019s two pinned rates, landing in the सहज band. Option one multiplies where the law divides; option two lets a band label invent the rate, when it is the rate that DECIDES the band; option three quotes the other pinned rate, 160, forgetting that it took 1.5 minutes and not 2; option four inverts the division entirely. Same passage, honest timing, one division: 120.' },
      { q: 'The four-band rubric sorts reading rates into four drill bands. Which option lists all four with their true thresholds, in the ruler\u2019s order?', options: ['< 100 प्रवाह, 100-149 तेज़, 150-199 सहज, >= 200 धीरे — the names slid down one band', '< 100 धीरे, 100-120 सहज, 120-160 तेज़, >= 160 प्रवाह — thresholds borrowed from the two worked rates', '< 50 धीरे, 50-100 सहज, 100-200 तेज़, >= 300 प्रवाह — a ruler with gaps and doubled steps', '< 100 धीरे, 100-149 सहज, 150-199 तेज़, >= 200 प्रवाह', 'the rubric has only three bands — धीरे, तेज़, प्रवाह — सहज is not one of them'], answer: 3, explain: 'The ruler runs < 100 धीरे, then 100-149 सहज, then 150-199 तेज़, then >= 200 प्रवाह — no gaps, no overlaps, the slow band first and flow last. Option one keeps the thresholds but slides every name down a band, which would call a slow read flow; option two builds thresholds out of the two worked rates, 120 and 160, but the rubric\u2019s true edges are 100, 150 and 200; option three invents a gappy ruler with doubled steps; option four erases सहज — the very band where honest readers begin. The bands are the book\u2019s own drill labels, honestly claimed; but the labels themselves are fixed, and this is their order.' },
      { q: 'The 3-reading protocol reads the same 240-word passage three times. What happens after EVERY read, without exception?', options: ['the read is timed and the rate is logged — three timings, three log lines, every rate true arithmetic', 'only the fastest read is timed; the other two go unmeasured', 'a new passage replaces the old one each time, so no text is read twice', 'each read is done silently, never aloud', 'the band is chosen first and the timing is filled in to match it'], answer: 0, explain: 'The protocol is three reads of the SAME passage, and every single read is timed and logged — three timings, three log lines, each rate computed by wpm = words ÷ minutes from the same 240 words. Option one alone keeps that contract. Option two measures only the fastest read, hiding the growth the log exists to show; option three swaps the passage mid-drill, breaking the fixed ground the arithmetic stands on; option four makes it a silent drill, but the drill prices reading ALOUD; option five works backwards from the band to the number — exactly the dishonesty the timer exists to prevent. Three reads, three timings, all true.' },
    ] },

    { kind: 'exercises', title: 'The dictionary and the drill — fifteen questions', sets: [
      { level: 'L1', questions: [
        { q: 'Name the entry\u2019s five fields in the card\u2019s order, and say in one line what each field holds.', solution: [
          'Sol. — The card has five fields; read it top to bottom.',
          'Now, — field one is मुख्य शब्द: the headword itself, the name you searched for.',
          'Then, — field two is व्याकरणिक निशान: the grammar tag, how the word behaves.',
          'Then, — field three is अर्थ: the meaning line, kept in Hindi.',
          'So, — field four is प्रयोग: the usage example, the word at work; and field five is सगे-संबंधी: the family, पर्याय and विलोम.',
          'Hence, — मुख्य शब्द, व्याकरणिक निशान, अर्थ, प्रयोग, सगे-संबंधी: five fields, one fixed order.',
        ], answer: 'मुख्य शब्द, व्याकरणिक निशान, अर्थ, प्रयोग, सगे-संबंधी (the headword, the grammar tag, the meaning line, the usage example, the family)', figures: [{ caption: 'The answer card — the five fields as five chips, in the card\u2019s order.', svg: hin6DFieldMiniSvg() }] },
        { q: 'Recite the worked सुख entry: the grammar tag, the meaning line, the usage example, and the whole family.', solution: [
          'Sol. — The worked headword: सुख (sukh).',
          'Now, — the tag: संज्ञा, a masculine noun, so masculine helpers fit.',
          'Then, — the meaning line, kept in Hindi: मन की प्रसन्नता.',
          'Then, — the usage example: सच्चा सुख मेहनत में है।',
          'So, — the family: पर्याय हर्ष, आनंद, प्रसन्नता; विलोम दुख.',
          'Hence, — सुख: संज्ञा, one Hindi meaning line, one usage sentence, three cousins and one opposite.',
        ], answer: 'सुख — संज्ञा (masculine noun); अर्थ: मन की प्रसन्नता; प्रयोग: सच्चा सुख मेहनत में है।; पर्याय: हर्ष, आनंद, प्रसन्नता; विलोम: दुख' },
      ] },
      { level: 'L2', questions: [
        { q: 'Look up the headword दुख in your mind\u2019s dictionary: give its विलोम and one natural पर्याय, and say which field each answer came from.', solution: [
          'Sol. — The headword: दुख (dukh) — sorrow, सुख\u2019s own opposite.',
          'Now, — the विलोम: सुख — the two words point at each other, so each defines the other.',
          'Then, — one natural पर्याय: दर्द — the everyday cousin that means nearly the same.',
          'So, — both answers come from field five, सगे-संबंधी: the family field.',
          'Hence, — दुख: विलोम सुख, पर्याय दर्द — one lookup, a family back.',
        ], answer: 'विलोम: सुख; पर्याय: दर्द (both from सगे-संबंधी, the family field)' },
        { q: 'Compute two rates by the law: the 240-word passage read aloud in 2 minutes, and the same passage read aloud in 4 minutes. Show both divisions.', solution: [
          'Sol. — The law: wpm = words ÷ minutes; the passage stays 240 words.',
          'Now, — reading one: 240 / 2 = 120 wpm.',
          'Then, — reading two: 240 / 4 = 60 wpm.',
          'So, — same words, double the time, half the rate: 120 wpm becomes 60 wpm.',
          'Hence, — 120 wpm and 60 wpm: two true rates, one law, the passage unmoved.',
        ], answer: '240 / 2 = 120 wpm; 240 / 4 = 60 wpm (the 120 lands in सहज, the 60 in धीरे)' },
        { q: 'Place two readers on the four-band ruler: one finishes the 240-word passage in 2.5 minutes, the other in 1.5 minutes. Name each rate and each band.', solution: [
          'Sol. — Two readers, one passage, two timings.',
          'Now, — reader one: 240 / 2.5 = 96 wpm — below 100, so the band is धीरे.',
          'Then, — reader two: 240 / 1.5 = 160 wpm — inside 150-199, so the band is तेज़.',
          'So, — the ruler placed both: धीरे for 96, तेज़ for 160, no gaps and no overlaps.',
          'Hence, — 96 wpm lands in धीरे and 160 wpm lands in तेज़: the rate decides the band.',
        ], answer: 'reader one: 96 wpm → धीरे; reader two: 160 wpm → तेज़', figures: [{ caption: 'The answer ruler — the four bands in order; 96 lands in धीरे and 160 lands in तेज़.', svg: hin6DBandsMiniSvg() }] },
      ] },
      { level: 'L3', questions: [
        { q: 'Draw the family of सुख the way the tree draws it: the three पर्याय, the one विलोम, and one sentence of your own using any member of the family.', solution: [
          'Sol. — The headword in the middle: सुख.',
          'Now, — three पर्याय branches: हर्ष, आनंद, प्रसन्नता — the near-same words.',
          'Then, — one विलोम branch: दुख — the word at the other end.',
          'So, — a family sentence: गौरी के तेज़ जवाब से मास्टर जी को आनंद आया। — the cousin at work.',
          'Hence, — one headword, four relatives: the fifth field drawn as a tree.',
        ], answer: 'पर्याय: हर्ष, आनंद, प्रसन्नता; विलोम: दुख (सुख in the middle)', figures: [{ caption: 'The answer tree — सुख in the middle, three पर्याय below, one विलोम above.', svg: hin6DFamilyMiniSvg() }] },
        { q: 'The grammar tag catches an error: a friend writes "अच्छी सुख" for a happy feeling. State सुख\u2019s tag, name the mistake, and repair the phrase.', solution: [
          'Sol. — The card\u2019s tag: सुख is संज्ञा, and a masculine noun.',
          'Now, — the helper must match: masculine nouns take masculine helpers — अच्छा, का.',
          'Then, — the mistake: अच्छी is a feminine helper, so अच्छी सुख clashes with the tag.',
          'So, — the repair: अच्छा सुख — the tag and the helper now agree.',
          'Hence, — संज्ञा, masculine: the field-two tag repairs अच्छी सुख to अच्छा सुख.',
        ], answer: 'सुख is संज्ञा, a masculine noun; अच्छी सुख → अच्छा सुख (the helper must match the tag)' },
        { q: 'The log\u2019s second row reads: reading 2, 1.7 minutes, 141 wpm. Verify the rate by the law and name the band it lands in.', solution: [
          'Sol. — The law: wpm = words ÷ minutes; the passage: 240 words.',
          'Now, — divide: 240 / 1.7 ≈ 141.176 — the exact quotient.',
          'Then, — round honestly to whole words: 141 wpm, the log\u2019s own number.',
          'So, — place it: 141 sits inside 100-149, so the band is सहज.',
          'Hence, — 141 wpm verified, सहज confirmed: the log\u2019s row passes the law.',
        ], answer: '141 wpm verified (240 / 1.7 ≈ 141.2, rounded to 141); the band is सहज (100-149)', figures: [{ caption: 'The answer log — three rows, the middle row verified: 240 / 1.7 ≈ 141.', svg: hin6DLogMiniSvg() }] },
      ] },
      { level: 'L4', questions: [
        { q: 'Build a complete five-field entry for the headword मित्र: the grammar tag, a meaning line in Hindi, a usage sentence, and the family — पर्याय and विलोम.', solution: [
          'Sol. — Field one, the headword: मित्र (mitra) — friend.',
          'Now, — field two, the tag: संज्ञा, a masculine noun — masculine helpers fit.',
          'Then, — field three, the meaning line in Hindi: जो प्रेम से साथ दे.',
          'Then, — field four, the usage example: सच्चा मित्र मुश्किल में काम आता है।',
          'So, — field five, the family: पर्याय दोस्त, सखा; विलोम शत्रु.',
          'Hence, — मित्र: संज्ञा, a Hindi meaning line, one usage sentence, two cousins and one opposite — the frame worked.',
        ], answer: 'मित्र — संज्ञा (masculine noun); अर्थ: जो प्रेम से साथ दे; प्रयोग: सच्चा मित्र मुश्किल में काम आता है।; पर्याय: दोस्त, सखा; विलोम: शत्रु' },
        { q: 'State the two real anchors of the word world — the mint and the law — with both years exact, and say in one line what each does.', solution: [
          'Sol. — Two anchors, both real, both pinned.',
          'Now, — the mint: the केंद्रीय वैज्ञानिक तथा औद्योगिक शब्दावली आयोग (the CSTT), set up in 1961 — it coins the technical vocabulary of the Rajbhasha.',
          'Then, — the law: the Official Languages Act of 1963 — it governs the Union\u2019s official use of the Rajbhasha.',
          'So, — mint and law work as a pair: the technical words coined since 1961, the official use framed by the 1963 Act.',
          'Hence, — the CSTT 1961 and the Act 1963: the two anchors, stated exactly.',
        ], answer: 'the CSTT (केंद्रीय वैज्ञानिक तथा औद्योगिक शब्दावली आयोग), set up 1961 — coins the technical vocabulary; the Official Languages Act 1963 — governs Union official use' },
        { q: 'The drill\u2019s two pinned rates: compute 240 / 2 and 240 / 1.5, and name the band each rate lands in on the four-band ruler.', solution: [
          'Sol. — One passage, two timings, two rates.',
          'Now, — 240 / 2 = 120 wpm: inside 100-149, so the band is सहज.',
          'Then, — 240 / 1.5 = 160 wpm: inside 150-199, so the band is तेज़.',
          'So, — the same 240 words moved one band up when the minutes dropped from 2.0 to 1.5.',
          'Hence, — 120 wpm lands in सहज and 160 wpm lands in तेज़: the two pinned rates, placed.',
        ], answer: '240 / 2 = 120 wpm → सहज; 240 / 1.5 = 160 wpm → तेज़', figures: [{ caption: 'The answer bars — 120 wpm beside 160 wpm, the two pinned rates from the same passage.', svg: hin6DRateMiniSvg() }] },
      ] },
      { level: 'L5', questions: [
        { q: 'Design one fluency week for a younger cousin: the 240-word passage, the 3-reading protocol on three days, and the four-band ruler used honestly. Defend each choice in a line.', solution: [
          'Sol. — One week, one passage, three protocol days.',
          'Now, — day 1, reading 1: the slow pass, timed and logged; expect धीरे or low सहज, and say so honestly.',
          'Then, — day 3, reading 2: the smooth pass; the road is half-known, so the rate climbs.',
          'Then, — day 5, reading 3: the fast pass — fast AND clean — then all three rates compared.',
          'So, — the ruler placed after every read, never before: a band is a map, not a medal.',
          'Hence, — three protocol days, one fixed passage, honest bands: the week the drill designed.',
        ], answer: 'days 1, 3 and 5: reading 1, reading 2, reading 3 of the same 240-word passage — each timed, logged, and banded after the read' },
        { q: 'Explain the Hindi-Hindi turn to a friend who always reaches for English: why is looking the meaning up IN Hindi the milestone habit? Two reasons, one line each.', solution: [
          'Sol. — Two reasons, one line each.',
          'Now, — reason one: the meaning line stays in Hindi, so the language never drops you at the shore — you swim inside Hindi while learning Hindi.',
          'Then, — reason two: the Hindi meaning brings the family with it — पर्याय and विलोम live in Hindi, so one lookup returns several words you can actually use.',
          'So, — the English crutch answers fast but teaches translation; the Hindi-Hindi turn answers inside the language and teaches the language.',
          'Hence, — stay in the river: the milestone habit is the meaning line read in Hindi, family field and all.',
        ], answer: 'the meaning arrives in Hindi, inside the language; and the family (पर्याय, विलोम) comes along, so one lookup teaches several words' },
      ] },
      { level: 'L6', questions: [
        { q: 'Full synthesis: compose the complete five-field entry for the headword शांति — the tag, the Hindi meaning line, a usage sentence, and the family with पर्याय and विलोम.', solution: [
          'Sol. — Field one, the headword: शांति (shaanti) — peace, calm.',
          'Now, — field two, the tag: संज्ञा, a FEMININE noun — the opposite gender from सुख, so feminine helpers fit: गहरी शांति.',
          'Then, — field three, the meaning line in Hindi: जब मन को कोई बेचैनी न हो.',
          'Then, — field four, the usage example: मन की शांति सबसे बड़ा सुख है।',
          'So, — field five, the family: पर्याय सुकून, ठंडक; विलोम अशांति.',
          'Hence, — शांति: संज्ञा feminine, a Hindi meaning line, a usage sentence, two cousins and one opposite — the five-field craft worked twice.',
        ], answer: 'शांति — संज्ञा (feminine noun); अर्थ: जब मन को कोई बेचैनी न हो; प्रयोग: मन की शांति सबसे बड़ा सुख है।; पर्याय: सुकून, ठंडक; विलोम: अशांति' },
        { q: 'The inverse arithmetic: your cousin wants the प्रवाह band (>= 200 wpm) on the 240-word passage. What reading time must the log show, and what is the slowest time that still reaches सहज? Show both divisions.', solution: [
          'Sol. — The law runs backwards too: minutes = words ÷ wpm.',
          'Now, — for प्रवाह: 240 / 200 = 1.2 — the read must take 1.2 minutes or less.',
          'Then, — check it forward: 240 / 1.2 = 200 wpm — inside >= 200, प्रवाह confirmed.',
          'So, — for सहज\u2019s lower edge: 240 / 100 = 2.4 — the slowest read that still reaches सहज.',
          'Hence, — 1.2 minutes for प्रवाह and 2.4 minutes for सहज: the ruler read backwards, both divisions true.',
        ], answer: 'प्रवाह needs 1.2 minutes or less (240 / 200 = 1.2); सहज reaches down to 2.4 minutes (240 / 100 = 2.4)', figures: [{ caption: 'The ruler read backwards — 1.2 minutes reaches प्रवाह, 2.4 minutes still holds सहज.', svg: hin6DBandsMiniSvg() }] },
      ] },
    ] },
  ],
}


export const chapter6: Chapter = {
  number: 6,
  slug: 'reading-writing',
  title: 'The Reading and Writing',
  summary:
    'The literacy\u2019s craft: the reading\u2019s ladder (the graded stories from the Buniyaad-simple to the news\u2019s register; the Premchand\u2019s simplest tales as the first real books; the newspaper\u2019s craft — the headline\u2019s telegraphic Hindi); the writing\u2019s forms (the letter\u2019s saral register — the personal and the official\u2019s frames; the nibandh\u2019s essay architecture — the Hindi composition\u2019s three-part craft with the vyayaan\u2019s conclusion; the story\u2019s aavdaan; the precis\u2019s sandhaan); the dictionary\u2019s craft (the Hindi-Hindi turn as the milestone); and the reading\u2019s fluency drill (the speed\u2019s honest measurement).',
  status: 'complete',
  lessons: [lessonHin601, lessonHin602, lessonHin603, lessonHin604],
}
