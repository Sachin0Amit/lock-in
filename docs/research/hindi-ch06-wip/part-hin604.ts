import type { Lesson } from '../../../src/data/library/types'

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
