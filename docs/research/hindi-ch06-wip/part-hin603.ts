import type { Lesson } from '../../../src/data/library/types'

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
