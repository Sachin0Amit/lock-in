import type { Lesson } from '../../../src/data/library/types'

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

