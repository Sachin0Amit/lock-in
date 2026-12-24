import type { Lesson } from '../../../src/data/library/types'

/**
 * hindi — chapter 5 — lesson 5.1 "The Three-Storey House"
 * (SEAT A of the hindi-ch05 authoring swarm; task 5-A; authored
 * ORCHESTRATOR-SOLO per the amendment-5 ladder after two empty swarm
 * waves — the RUN 45/46 precedent).
 *
 * The lesson carries Hindi's vocabulary as a three-storey house: the
 * tadbhava floor (8 pairs), the tatsama floor, the persianate-ara floor
 * (6 words), the deshaja hearth (4 words) — 8 + 6 + 4 = 18 word rows —
 * and the register-picker craft that moves the speaker between floors.
 *
 * Prefix law: every helper and figure function carries the hin5A prefix.
 * Palette: BOOK_FORMAT vivid warm hues only (no blue/indigo, no retired hexes).
 */

/* ------------------------------------------------------------------ */
/* vivid palette + ink (BOOK_FORMAT vivid table — warm hues only)      */
/* ------------------------------------------------------------------ */
const hin5Ac = {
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

const hin5Ahalo = `paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"`

/* ------------------------------------------------------------------ */
/* figure builders                                                     */
/* ------------------------------------------------------------------ */

function hin5AHouseSvg(): string {
  return `<svg viewBox="0 0 720 400" role="img" aria-label="The three-storey vocabulary house: the tadbhava ground floor, the tatsama upper storey, the persianate side wing, and the deshaja hearth at the entrance">`
    + `<rect x="10" y="10" width="700" height="380" fill="${hin5Ac.white}" stroke="${hin5Ac.green}" stroke-width="2"/>`
    + `<text x="360" y="42" text-anchor="middle" font-size="20" font-weight="bold" fill="${hin5Ac.deep}" ${hin5Ahalo}>शब्द-भंडार का तीन-मंज़िला घर — the word-hoard\u2019s three-storey house</text>`
    + `<rect x="40" y="250" width="420" height="110" fill="${hin5Ac.panel}" stroke="${hin5Ac.green}" stroke-width="2.4"/>`
    + `<text x="250" y="285" text-anchor="middle" font-size="17" font-weight="bold" fill="${hin5Ac.deep}" ${hin5Ahalo}>तद्भव floor — the inherited speech</text>`
    + `<text x="250" y="312" text-anchor="middle" font-size="14" fill="${hin5Ac.ink}" ${hin5Ahalo}>पानी · आँख · सोना · फूल · रात — worn smooth by mouths</text>`
    + `<text x="250" y="338" text-anchor="middle" font-size="13" fill="${hin5Ac.tealInk}" ${hin5Ahalo}>the kitchen floor — 8 pairs live here</text>`
    + `<rect x="40" y="130" width="420" height="110" fill="${hin5Ac.panel2}" stroke="${hin5Ac.teal}" stroke-width="2.4"/>`
    + `<text x="250" y="165" text-anchor="middle" font-size="17" font-weight="bold" fill="${hin5Ac.tealInk}" ${hin5Ahalo}>तत्सम floor — the Sanskrit loft</text>`
    + `<text x="250" y="192" text-anchor="middle" font-size="14" fill="${hin5Ac.ink}" ${hin5Ahalo}>जल · नेत्र · स्वर्ण · पुष्प · रात्रि — the essay and the government</text>`
    + `<text x="250" y="218" text-anchor="middle" font-size="13" fill="${hin5Ac.tealInk}" ${hin5Ahalo}>the formal floor — the same 8 pairs, dressed</text>`
    + `<rect x="500" y="130" width="180" height="230" fill="${hin5Ac.white}" stroke="${hin5Ac.amber}" stroke-width="2.4"/>`
    + `<text x="590" y="165" text-anchor="middle" font-size="16" font-weight="bold" fill="${hin5Ac.amber}" ${hin5Ahalo}>पर्सियन-अरबी wing</text>`
    + `<text x="590" y="192" text-anchor="middle" font-size="13" fill="${hin5Ac.ink}" ${hin5Ahalo}>अदब · दुश्मन · किताब</text>`
    + `<text x="590" y="214" text-anchor="middle" font-size="12" fill="${hin5Ac.ink}" ${hin5Ahalo}>ख़बर · शौक़ · वक़्त</text>`
    + `<text x="590" y="246" text-anchor="middle" font-size="12" fill="${hin5Ac.tealInk}" ${hin5Ahalo}>the Urdu line\u2019s</text>`
    + `<text x="590" y="264" text-anchor="middle" font-size="12" fill="${hin5Ac.tealInk}" ${hin5Ahalo}>Khari Boli partner</text>`
    + `<rect x="120" y="355" width="260" height="28" fill="${hin5Ac.white}" stroke="${hin5Ac.orange}" stroke-width="2"/>`
    + `<text x="250" y="374" text-anchor="middle" font-size="13" font-weight="bold" fill="${hin5Ac.orange}" ${hin5Ahalo}>देहज hearth: आग · मुँह · गाँव · धागा</text>`
    + `<text x="60" y="70" font-size="13" fill="${hin5Ac.lime}" ${hin5Ahalo}>8 + 6 + 4 = 18 word rows across the floors</text>`
    + `</svg>`
}

function hin5ABridgeSvg(): string {
  const pairs: Array<[string, string, string]> = [
    ['पानी', 'जल', 'water'], ['आँख', 'नेत्र', 'eye'], ['सोना', 'स्वर्ण', 'gold'],
    ['फूल', 'पुष्प', 'flower'], ['गाय', 'गौ', 'cow'], ['रात', 'रात्रि', 'night'],
    ['दूध', 'दुग्ध', 'milk'], ['हाथ', 'हस्त', 'hand'],
  ]
  let s = `<svg viewBox="0 0 760 470" role="img" aria-label="Eight tadbhava to tatsama bridge pairs: each pair two word cards joined across a bridge">`
  s += `<rect x="8" y="8" width="744" height="454" fill="${hin5Ac.white}" stroke="${hin5Ac.green}" stroke-width="2"/>`
  s += `<text x="380" y="36" text-anchor="middle" font-size="18" font-weight="bold" fill="${hin5Ac.deep}" ${hin5Ahalo}>तद्भव → तत्सम — the eight bridges</text>`
  s += `<text x="185" y="60" text-anchor="middle" font-size="13" fill="${hin5Ac.tealInk}" ${hin5Ahalo}>the worn word (tadbhava)</text>`
  s += `<text x="575" y="60" text-anchor="middle" font-size="13" fill="${hin5Ac.tealInk}" ${hin5Ahalo}>the dressed word (tatsama)</text>`
  pairs.forEach(([t, ts, gl], i) => {
    const y = 80 + i * 48
    s += `<rect x="60" y="${y}" width="190" height="36" fill="${hin5Ac.panel}" stroke="${hin5Ac.green}" stroke-width="1.8" rx="6"/>`
    s += `<text x="155" y="${y + 24}" text-anchor="middle" font-size="16" font-weight="bold" fill="${hin5Ac.deep}" ${hin5Ahalo}>${t}</text>`
    s += `<rect x="510" y="${y}" width="190" height="36" fill="${hin5Ac.panel2}" stroke="${hin5Ac.teal}" stroke-width="1.8" rx="6"/>`
    s += `<text x="605" y="${y + 24}" text-anchor="middle" font-size="16" font-weight="bold" fill="${hin5Ac.tealInk}" ${hin5Ahalo}>${ts}</text>`
    s += `<line x1="250" y1="${y + 18}" x2="510" y2="${y + 18}" stroke="${hin5Ac.amber}" stroke-width="1.8" stroke-dasharray="6 4"/>`
    s += `<text x="380" y="${y + 24}" text-anchor="middle" font-size="12" fill="${hin5Ac.amber}" ${hin5Ahalo}>${gl}</text>`
  })
  s += `</svg>`
  return s
}

function hin5ARouteSvg(): string {
  return `<svg viewBox="0 0 720 260" role="img" aria-label="The persianate route: Arabic and Persian wells flowing through the Urdu line into Khari Boli and arriving in Hindi">`
    + `<rect x="8" y="8" width="704" height="244" fill="${hin5Ac.white}" stroke="${hin5Ac.green}" stroke-width="2"/>`
    + `<rect x="30" y="60" width="150" height="120" fill="${hin5Ac.panel}" stroke="${hin5Ac.amber}" stroke-width="2.4" rx="8"/>`
    + `<text x="105" y="95" text-anchor="middle" font-size="15" font-weight="bold" fill="${hin5Ac.amber}" ${hin5Ahalo}>अरबी + फ़ारसी</text>`
    + `<text x="105" y="120" text-anchor="middle" font-size="12" fill="${hin5Ac.ink}" ${hin5Ahalo}>the wells:</text>`
    + `<text x="105" y="142" text-anchor="middle" font-size="13" fill="${hin5Ac.ink}" ${hin5Ahalo}>ख़बर · किताब · वक़्त</text>`
    + `<text x="105" y="164" text-anchor="middle" font-size="11" fill="${hin5Ac.tealInk}" ${hin5Ahalo}>6-word register, each routed</text>`
    + `<line x1="180" y1="120" x2="270" y2="120" stroke="${hin5Ac.green}" stroke-width="2.4" marker-end="url(#hin5Aarrow)"/>`
    + `<defs><marker id="hin5Aarrow" markerWidth="10" markerHeight="10" refX="8" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6" fill="none" stroke="${hin5Ac.green}" stroke-width="1.8"/></marker></defs>`
    + `<rect x="272" y="60" width="150" height="120" fill="${hin5Ac.panel2}" stroke="${hin5Ac.orange}" stroke-width="2.4" rx="8"/>`
    + `<text x="347" y="98" text-anchor="middle" font-size="15" font-weight="bold" fill="${hin5Ac.orange}" ${hin5Ahalo}>उर्दू line</text>`
    + `<text x="347" y="126" text-anchor="middle" font-size="12" fill="${hin5Ac.ink}" ${hin5Ahalo}>the shared spoken base</text>`
    + `<text x="347" y="150" text-anchor="middle" font-size="12" fill="${hin5Ac.ink}" ${hin5Ahalo}>दुश्मन · शौक़ · अदब</text>`
    + `<text x="347" y="172" text-anchor="middle" font-size="11" fill="${hin5Ac.tealInk}" ${hin5Ahalo}>one Khari Boli, two scripts</text>`
    + `<line x1="422" y1="120" x2="512" y2="120" stroke="${hin5Ac.green}" stroke-width="2.4" marker-end="url(#hin5Aarrow)"/>`
    + `<rect x="514" y="60" width="170" height="120" fill="${hin5Ac.white}" stroke="${hin5Ac.green}" stroke-width="2.4" rx="8"/>`
    + `<text x="599" y="98" text-anchor="middle" font-size="15" font-weight="bold" fill="${hin5Ac.deep}" ${hin5Ahalo}>हिंदी floor</text>`
    + `<text x="599" y="126" text-anchor="middle" font-size="12" fill="${hin5Ac.ink}" ${hin5Ahalo}>the persianate words</text>`
    + `<text x="599" y="150" text-anchor="middle" font-size="12" fill="${hin5Ac.ink}" ${hin5Ahalo}>arrive in Devanagari</text>`
    + `<text x="599" y="172" text-anchor="middle" font-size="11" fill="${hin5Ac.tealInk}" ${hin5Ahalo}>the shairi register\u2019s taste</text>`
    + `<text x="360" y="228" text-anchor="middle" font-size="13" fill="${hin5Ac.lime}" ${hin5Ahalo}>the wing\u2019s honesty: Hindi OWNS these six — they are not guests, they are the house\u2019s own wing</text>`
    + `</svg>`
}

function hin5ACensusSvg(): string {
  return `<svg viewBox="0 0 640 300" role="img" aria-label="The floor census bar: eight tadbhava rows, six persianate rows, four deshaja rows, eighteen in all">`
    + `<rect x="8" y="8" width="624" height="284" fill="${hin5Ac.white}" stroke="${hin5Ac.green}" stroke-width="2"/>`
    + `<text x="320" y="34" text-anchor="middle" font-size="17" font-weight="bold" fill="${hin5Ac.deep}" ${hin5Ahalo}>the floor census — 18 word rows</text>`
    + `<rect x="70" y="60" width="320" height="44" fill="${hin5Ac.panel}" stroke="${hin5Ac.green}" stroke-width="2"/>`
    + `<text x="86" y="88" font-size="14" font-weight="bold" fill="${hin5Ac.deep}" ${hin5Ahalo}>तद्भव pairs: 8</text>`
    + `<text x="404" y="88" font-size="13" fill="${hin5Ac.deep}" ${hin5Ahalo}>8</text>`
    + `<rect x="70" y="114" width="240" height="44" fill="${hin5Ac.panel2}" stroke="${hin5Ac.amber}" stroke-width="2"/>`
    + `<text x="86" y="142" font-size="14" font-weight="bold" fill="${hin5Ac.amber}" ${hin5Ahalo}>persianate wing: 6</text>`
    + `<text x="324" y="142" font-size="13" fill="${hin5Ac.amber}" ${hin5Ahalo}>6</text>`
    + `<rect x="70" y="168" width="160" height="44" fill="${hin5Ac.white}" stroke="${hin5Ac.orange}" stroke-width="2"/>`
    + `<text x="86" y="196" font-size="14" font-weight="bold" fill="${hin5Ac.orange}" ${hin5Ahalo}>deshaja hearth: 4</text>`
    + `<text x="244" y="196" font-size="13" fill="${hin5Ac.orange}" ${hin5Ahalo}>4</text>`
    + `<text x="70" y="248" font-size="14" fill="${hin5Ac.ink}" ${hin5Ahalo}>8 + 6 + 4 = 18 word rows — the lesson\u2019s own census,</text>`
    + `<text x="70" y="270" font-size="13" fill="${hin5Ac.tealInk}" ${hin5Ahalo}>a teaching register, not a count of the whole language</text>`
    + `</svg>`
}

function hin5ASortFlowSvg(): string {
  return `<svg viewBox="0 0 700 220" role="img" aria-label="The pair-sorting flow: ask who wears the word at home or in the essay, then place it on the tadbhava or tatsama floor">`
    + `<rect x="8" y="8" width="684" height="204" fill="${hin5Ac.white}" stroke="${hin5Ac.green}" stroke-width="2"/>`
    + `<rect x="270" y="30" width="160" height="44" fill="${hin5Ac.panel}" stroke="${hin5Ac.green}" stroke-width="2" rx="8"/>`
    + `<text x="350" y="57" text-anchor="middle" font-size="14" font-weight="bold" fill="${hin5Ac.deep}" ${hin5Ahalo}>the word arrives</text>`
    + `<line x1="350" y1="74" x2="350" y2="100" stroke="${hin5Ac.green}" stroke-width="2"/>`
    + `<rect x="240" y="100" width="220" height="40" fill="${hin5Ac.panel2}" stroke="${hin5Ac.amber}" stroke-width="2" rx="8"/>`
    + `<text x="350" y="125" text-anchor="middle" font-size="13" font-weight="bold" fill="${hin5Ac.amber}" ${hin5Ahalo}>who wears it — the kitchen or the essay?</text>`
    + `<line x1="240" y1="120" x2="150" y2="160" stroke="${hin5Ac.green}" stroke-width="2"/>`
    + `<line x1="460" y1="120" x2="550" y2="160" stroke="${hin5Ac.green}" stroke-width="2"/>`
    + `<rect x="40" y="160" width="220" height="36" fill="${hin5Ac.white}" stroke="${hin5Ac.green}" stroke-width="2" rx="8"/>`
    + `<text x="150" y="183" text-anchor="middle" font-size="13" font-weight="bold" fill="${hin5Ac.deep}" ${hin5Ahalo}>kitchen → तद्भव (पानी)</text>`
    + `<rect x="440" y="160" width="220" height="36" fill="${hin5Ac.white}" stroke="${hin5Ac.teal}" stroke-width="2" rx="8"/>`
    + `<text x="550" y="183" text-anchor="middle" font-size="13" font-weight="bold" fill="${hin5Ac.tealInk}" ${hin5Ahalo}>essay → तत्सम (जल)</text>`
    + `</svg>`
}

function hin5AWheelSvg(): string {
  return `<svg viewBox="0 0 560 300" role="img" aria-label="The register-picker wheel: one idea, water, priced on three floors with the picker rule choose by distance and occasion">`
    + `<rect x="8" y="8" width="544" height="284" fill="${hin5Ac.white}" stroke="${hin5Ac.green}" stroke-width="2"/>`
    + `<text x="280" y="36" text-anchor="middle" font-size="16" font-weight="bold" fill="${hin5Ac.deep}" ${hin5Ahalo}>one idea, three floors: WATER</text>`
    + `<circle cx="280" cy="160" r="34" fill="${hin5Ac.panel}" stroke="${hin5Ac.green}" stroke-width="2.4"/>`
    + `<text x="280" y="166" text-anchor="middle" font-size="15" font-weight="bold" fill="${hin5Ac.deep}" ${hin5Ahalo}>जल/पानी</text>`
    + `<line x1="250" y1="140" x2="130" y2="90" stroke="${hin5Ac.teal}" stroke-width="2"/>`
    + `<line x1="310" y1="140" x2="430" y2="90" stroke="${hin5Ac.amber}" stroke-width="2"/>`
    + `<line x1="280" y1="194" x2="280" y2="240" stroke="${hin5Ac.orange}" stroke-width="2"/>`
    + `<rect x="30" y="56" width="200" height="44" fill="${hin5Ac.panel2}" stroke="${hin5Ac.teal}" stroke-width="2" rx="8"/>`
    + `<text x="130" y="76" text-anchor="middle" font-size="13" font-weight="bold" fill="${hin5Ac.tealInk}" ${hin5Ahalo}>essay floor: जल पूर्ति</text>`
    + `<text x="130" y="94" text-anchor="middle" font-size="11" fill="${hin5Ac.tealInk}" ${hin5Ahalo}>formal distance</text>`
    + `<rect x="330" y="56" width="200" height="44" fill="${hin5Ac.white}" stroke="${hin5Ac.amber}" stroke-width="2" rx="8"/>`
    + `<text x="430" y="76" text-anchor="middle" font-size="13" font-weight="bold" fill="${hin5Ac.amber}" ${hin5Ahalo}>shairi floor: मय्-ए-गुलफ़ाम</text>`
    + `<text x="430" y="94" text-anchor="middle" font-size="11" fill="${hin5Ac.tealInk}" ${hin5Ahalo}>the wing\u2019s own taste</text>`
    + `<rect x="170" y="240" width="220" height="40" fill="${hin5Ac.panel}" stroke="${hin5Ac.orange}" stroke-width="2" rx="8"/>`
    + `<text x="280" y="266" text-anchor="middle" font-size="13" font-weight="bold" fill="${hin5Ac.orange}" ${hin5Ahalo}>home floor: पानी भर दो</text>`
    + `</svg>`
}

function hin5AClassifierSvg(): string {
  return `<svg viewBox="0 0 700 200" role="img" aria-label="The floor classifier table-figure: four test words each placed on their floor by the who-wears-it test">`
    + `<rect x="8" y="8" width="684" height="184" fill="${hin5Ac.white}" stroke="${hin5Ac.green}" stroke-width="2"/>`
    + `<text x="350" y="34" text-anchor="middle" font-size="15" font-weight="bold" fill="${hin5Ac.deep}" ${hin5Ahalo}>the classifier at work — four test words</text>`
    + `<rect x="30" y="50" width="150" height="110" fill="${hin5Ac.panel}" stroke="${hin5Ac.green}" stroke-width="2" rx="6"/>`
    + `<text x="105" y="78" text-anchor="middle" font-size="15" font-weight="bold" fill="${hin5Ac.deep}" ${hin5Ahalo}>सोना</text>`
    + `<text x="105" y="102" text-anchor="middle" font-size="12" fill="${hin5Ac.ink}" ${hin5Ahalo}>the bazaar\u2019s gold</text>`
    + `<text x="105" y="126" text-anchor="middle" font-size="12" fill="${hin5Ac.tealInk}" ${hin5Ahalo}>→ तद्भव</text>`
    + `<text x="105" y="148" text-anchor="middle" font-size="11" fill="${hin5Ac.tealInk}" ${hin5Ahalo}>स्वर्ण waits upstairs</text>`
    + `<rect x="200" y="50" width="150" height="110" fill="${hin5Ac.panel2}" stroke="${hin5Ac.teal}" stroke-width="2" rx="6"/>`
    + `<text x="275" y="78" text-anchor="middle" font-size="15" font-weight="bold" fill="${hin5Ac.tealInk}" ${hin5Ahalo}>रात्रि</text>`
    + `<text x="275" y="102" text-anchor="middle" font-size="12" fill="${hin5Ac.ink}" ${hin5Ahalo}>the bulletin\u2019s night</text>`
    + `<text x="275" y="126" text-anchor="middle" font-size="12" fill="${hin5Ac.tealInk}" ${hin5Ahalo}>→ तत्सम</text>`
    + `<text x="275" y="148" text-anchor="middle" font-size="11" fill="${hin5Ac.tealInk}" ${hin5Ahalo}>रात wears at home</text>`
    + `<rect x="370" y="50" width="150" height="110" fill="${hin5Ac.white}" stroke="${hin5Ac.amber}" stroke-width="2" rx="6"/>`
    + `<text x="445" y="78" text-anchor="middle" font-size="15" font-weight="bold" fill="${hin5Ac.amber}" ${hin5Ahalo}>ख़बर</text>`
    + `<text x="445" y="102" text-anchor="middle" font-size="12" fill="${hin5Ac.ink}" ${hin5Ahalo}>the paper\u2019s news</text>`
    + `<text x="445" y="126" text-anchor="middle" font-size="12" fill="${hin5Ac.tealInk}" ${hin5Ahalo}>→ पर्सियन-अरबी</text>`
    + `<text x="445" y="148" text-anchor="middle" font-size="11" fill="${hin5Ac.tealInk}" ${hin5Ahalo}>routed through Urdu</text>`
    + `<rect x="540" y="50" width="130" height="110" fill="${hin5Ac.white}" stroke="${hin5Ac.orange}" stroke-width="2" rx="6"/>`
    + `<text x="605" y="78" text-anchor="middle" font-size="15" font-weight="bold" fill="${hin5Ac.orange}" ${hin5Ahalo}>आग</text>`
    + `<text x="605" y="102" text-anchor="middle" font-size="12" fill="${hin5Ac.ink}" ${hin5Ahalo}>the hearth\u2019s fire</text>`
    + `<text x="605" y="126" text-anchor="middle" font-size="12" fill="${hin5Ac.tealInk}" ${hin5Ahalo}>→ देहज</text>`
    + `<text x="605" y="148" text-anchor="middle" font-size="11" fill="${hin5Ac.tealInk}" ${hin5Ahalo}>pre-borrowing core</text>`
    + `</svg>`
}

/* ------------------------------------------------------------------ */
/* the lesson                                                          */
/* ------------------------------------------------------------------ */
export const lessonHin501: Lesson = {
  id: 'hin-three-storey-house',
  number: '5.1',
  title: 'The Three-Storey House',
  concepts: [
    'तद्भव (tadbhava) — the inherited floor',
    'तत्सम (tatsama) — the Sanskrit loft',
    'the persianate-ara wing',
    'देहज (deshaja) — the hearth words',
    'the register-picker craft',
    'the 8-pair bridge census',
    'the purity myth, priced honestly',
  ],
  objectives: [
    'classify any common Hindi word onto its floor of the three-storey house',
    'recite the eight tadbhava→tatsama bridges with both words and glosses',
    'name the six persianate register words and their Arabic/Persian routes',
    'price the register-picker rule: choose the floor by distance and occasion',
    'refuse the purity myth: explain why living Hindi floors through all three registers',
  ],
  prerequisites: ['hin-sov-core-discipline'],
  sources: ['hin-ch05-ground'],
  blocks: [
    { kind: 'heading', text: 'The House and Its Floors' },
    { kind: 'para', text: 'Chapter 2 built the noun\u2019s gender logic and chapter 4 built the sentence\u2019s architecture; now the word-hoard itself needs a floor plan. Listen to a Hindi household for one evening and you will hear the same idea arrive on different floors: the mother asks for पानी (paani) at the table, the elder brother reads जल संरक्षण (jal sanrakshan — water conservation) in his exam guide, the neighbour\u2019s daughter hums a qawwali where the beloved\u2019s eyes are नैना (naina) and the wine of longing flows in words that came from Persia a thousand years ago. Nothing is wrong with any of these. Hindi does not own one vocabulary; it owns a three-storey house, and a fluent speaker is simply a good housekeeper who knows which floor to stand on.' },
    { kind: 'para', text: 'This lesson builds that floor plan. The ground floor is the तद्भव (tadbhava — "born of that") storey: Sanskrit-descended words that a thousand years of kitchens, markets and cradles wore smooth into their natural speech shapes. The upper storey is the तत्सम (tatsama — "the same as that") loft: words borrowed straight from classical Sanskrit, unworn and formal, the register of essays, bulletins and government files. And on the side, with its own entrance, stands the पर्सियन-अरबी (Persian-Arabic) wing: the words that rode in with the Delhi Sultanate and the Mughal court, settled into the Urdu line of the shared spoken base, and are now as much Hindi\u2019s as anyone\u2019s — किताब (kitaab) is not a guest in this house; it holds a room on the ground floor of every bookshop in the country.' },
    { kind: 'para', text: 'Under all three floors, at the entrance, sits the hearth: the देहज (deshaja) words so old they pre-date the borrowing story altogether — आग (aag), मुँह (munh), गाँव (gaon), धागा (dhaaga) — the body\u2019s words, the fire\u2019s word, the settlement\u2019s word. Grammar books argue about the exact borders of this hearth; our lesson keeps it honest and small: four words we can price and defend, and a warning that the floor between deshaja and tadbhava is a slope, not a wall. The census of this lesson\u2019s house is deliberately compact: 8 pairs across the tadbhava-tatsama bridge, 6 words in the persianate wing, 4 words at the hearth — 8 + 6 + 4 = 18 word rows that every exam paper of this register expects you to place without hesitation.' },
    { kind: 'callout', tone: 'definition', title: 'The three floors, defined once', text: 'तद्भव (tadbhava): a word descended from Sanskrit through natural speech change — "born of that" Sanskrit source, worn by use. तत्सम (tatsama): a word taken straight from Sanskrit, "the same as that" — unworn, formal. पर्सियन-अरबी (the persianate wing): words borrowed from Persian and Arabic routes, carried into Hindi largely through the Urdu line of the shared spoken base. देहज (deshaja): the indigenous hearth words that belong to no borrowing story.' },
    { kind: 'terms', items: [
      { term: 'तद्भव (tadbhava)', def: 'the inherited floor — a Sanskrit-descended word worn into its natural speech shape by centuries of use (पानी, आँख, रात). The kitchen\u2019s floor of the house.' },
      { term: 'तत्सम (tatsama)', def: 'the Sanskrit loft — a word taken straight from the classical lexicon, unworn and formal (जल, नेत्र, रात्रि). The essay\u2019s and the government file\u2019s floor.' },
      { term: 'the persianate wing', def: 'the side storey of court-and-scripture borrowings — Arabic and Persian words that rode the Urdu line of the shared Khari Boli base into Hindi (किताब, दुश्मन, वक़्त). Owned, not tenanted.' },
      { term: 'देहज (deshaja)', def: 'the hearth at the entrance — words so old they sit outside every borrowing story (आग, मुँह, गाँव, धागा). A slope into the tadbhava floor, not a wall.' },
      { term: 'the register-picker', def: 'the craft that chooses the floor: WHO wears the word at home, and HOW FAR the occasion stands from the everyday. Distance prices the booking — kitchen → tadbhava, essay → tatsama, shairi → persianate.' },
      { term: 'the who-wears-it test', def: 'the classifier\u2019s first question: the same substance booked differently by the kitchen and the essay (पानी भर दो vs जल पूर्ति) — the fastest floor-sorter the exam hall offers.' },
    ] },
    { kind: 'figure', caption: 'The word-hoard\u2019s three-storey house — the tadbhava ground floor, the tatsama loft, the persianate side wing, and the deshaja hearth at the entrance; the census line reads 8 + 6 + 4 = 18 word rows.', svg: hin5AHouseSvg() },
    { kind: 'para', text: 'Keep the honesty price visible from the first paragraph: the floors are a TEACHING map, not a census of the language. Nobody has counted Hindi\u2019s vocabulary into three clean piles, and the dictionary does not label its entries by floor. What the map prices — and what the exam papers pay for — is the CLASSIFIER: given a word, can you place it, and given an occasion, can you pick the floor? The eight-plus-six-plus-four census below is our own drill set, chosen so that every row teaches a move the real exam hall asks for.' },

    { kind: 'heading', text: 'The Tadbhava Floor — the Inherited Speech' },
    { kind: 'para', text: 'The tadbhava floor is where Hindi actually lives. A tadbhava word is "born of" its Sanskrit ancestor the way a grandchild is born of a grandparent: the bone structure survives, but time has reshaped everything soft. Sanskrit\u2019s जल (jala) and our पानी (paani) do not look like siblings — but आँख (aankh) and नेत्र (netra), सोना (sona) and स्वर्ण (svarna), रात (raat) and रात्रि (raatri) trace real, documented descents through the Prakrit and Apabhramsha centuries. The descent is not a corruption; it is the language\u2019s own weathering, the same process that turned Latin\u2019s aurum into French\u2019s or. What the kitchen uses, the street wears, and the child learns first — that is tadbhava.' },
    { kind: 'para', text: 'The floor\u2019s register is intimacy: the home, the market, the lullaby, the everyday verb. फूल (phool) blooms in every garden and every compliment; दूध (doodh) is what the shop sells and the child drinks; हाथ (haath) is what you extend when a guest arrives. The exam hall prices this register exactly because it is the DEFAULT: when a paper asks which word is tadbhava, it is asking whether you can hear the weathering — the worn shape against the dressed one. The eight bridges below are the drill set; each row is one word standing on both floors at once.' },
    { kind: 'table', caption: 'The eight tadbhava→tatsama bridges — the lesson\u2019s core drill set.', head: ['तद्भव (tadbhava)', 'तत्सम (tatsama)', 'gloss'], rows: [
      ['पानी', 'जल', 'water'],
      ['आँख', 'नेत्र', 'eye'],
      ['सोना', 'स्वर्ण', 'gold'],
      ['फूल', 'पुष्प', 'flower'],
      ['गाय', 'गौ', 'cow'],
      ['रात', 'रात्रि', 'night'],
      ['दूध', 'दुग्ध', 'milk'],
      ['हाथ', 'हस्त', 'hand'],
    ] },
    { kind: 'figure', caption: 'The eight bridges — each row pairs the worn kitchen word (left, amber-tinted) with its dressed essay word (right), the gloss riding the bridge between them.', svg: hin5ABridgeSvg() },
    { kind: 'para', text: 'Read the table as a ladder of occasions, not a list of synonyms. पानी and जल name one substance; but the wedding invitation says जल पूर्ति (the ritual water-service) and never पानी पूर्ति, while the guest at your table says पानी भर दो and never जल भर दो unless he is joking about being posh. गाय grazes in every village conversation; गौ carries the scripture\u2019s respect — गौ-हत्या (cow-slaughter, the legal register) is the law\u2019s phrase, not the shepherd\u2019s. The bridge is the point: the SAME word-hoard, two floors, and the speaker\u2019s foot choosing where to land.' },
    { kind: 'derivation', title: 'How one ancestor split into two floors — the descent of water', statement: 'How one ancestor split into two floors — the descent of water', steps: [
      { label: 'Sol', explanation: 'Sol. — Take the Sanskrit ancestor: अप् (ap) / जल (jala), the water-words of the classical lexicon.' },
      { label: 'Now,', explanation: 'Now, — the Apabhramsha centuries wear the spoken line: the Prakrit streams reshape the cluster, and the northern speech settles on a form the grammarians write as पानीय (paaniya) — "of drinking".' },
      { label: 'Then,', explanation: 'Then, — the drinking-suffix fuses and wears: पानीय → पानी, the final vowel lightened, the word fully naturalised in the kitchen.' },
      { label: 'So,', explanation: 'So, — the essay floor keeps the classical untouched: जल never weathered because the learned register re-borrowed it whole, and the government file writes जल-निगम (water corporation) in tatsama dress.' },
      { label: 'Hence,', explanation: 'Hence, — one ancestor, two floors: पानी (the weathered tadbhava) and जल (the re-dressed tatsama) — the house\u2019s whole story in one glass of water.' },
    
    ], result: 'पानी (tadbhava, worn) and जल (tatsama, re-dressed) descend from the same classical well — the floor split is history, not vocabulary taste.' },
    { kind: 'para', text: 'The derivation\u2019s method generalises. Behind most of the eight bridges stands the same two-step: a Prakrit-Apabhramsha weathering on the spoken line, and a later Sanskrit re-borrowing on the learned line. आँख weathered from the eye-word cluster while नेत्र came back dressed; सोना weathered through the goldsmiths\u2019 stalls while स्वर्ण returned in the hymns. When you see a pair, ask which floor was NEVER left: the answer is always both — the kitchen never stopped speaking, and the scholars never stopped borrowing.' },

    { kind: 'heading', text: 'The Tatsama Loft — the Formal Register' },
    { kind: 'para', text: 'The tatsama loft is the house\u2019s formal storey: words taken straight from Sanskrit, without the weathering, because the occasion demanded the classical dignity. The news bulletin opens with प्रधानमंत्री (pradhanmantri), not the worn everyday line; the exam paper writes परीक्षार्थी (pariksharthi) and the government file writes आवेदन (aavedan). The loft\u2019s grammar is the same Hindi you already own — chapter 2\u2019s agreement and chapter 3\u2019s tense system do not change — but the WORDS stand straighter: more syllables, fewer worn vowels, and a compact compound-building power that lets जल + संरक्षण become जल-संरक्षण in one breath.' },
    { kind: 'para', text: 'The loft\u2019s practical use is threefold. First, the WRITTEN register: essays, editorials, official orders — the rajbhasha file that chapter 9\u2019s doorstep will drill runs tatsama-heavy by design. Second, the TECHNICAL register: every school subject\u2019s terminology is tatsama-built (आवर्तन for rotation, संधि for the vowel-fusion, व्यंजन for the consonants). Third, the CEREMONIAL register: the invitation card, the oath, the blessing — occasions where distance is the point, exactly as the modals\u2019 ladder in the english book prices distance in grammar. The tatsama loft is Hindi\u2019s formal wear, and chapter 7\u2019s honorifics ladder will meet it again on the social side.' },
    { kind: 'para', text: 'A word about the loft\u2019s SPEED, because learners misread it. The tatsama floor is not slower to understand — it is FASTER at compounding. Where the floor uses a phrase (पानी बचाने की ज़रूरत — the need to save water), the loft builds one word (जल-संचयन — water-conservation), and the file, the headline and the textbook all prefer the compact form because it names a CONCEPT, not an instruction. Chapter 3\u2019s compound-verb engine taught the spoken compacts (खाकर, डालना); the loft\u2019s compacts are nominal (समिति, आयोग, संरक्षण), and they stack: जल-संचयन-समिति builds a committee out of two floors in one word. The skill the exam hall pays for is unrolling these stacks back into the floor\u2019s phrases — the reading craft\u2019s Hindi version, and chapter 6\u2019s reading ladder will drill it with real passages.' },
    { kind: 'para', text: 'And one word about the loft\u2019s SOUND, which the ears of chapter 7 will meet again: the tatsama rows carry the classical clusters that the tadbhava floor wore away — the स्व of स्वर्ण, the द्ध of दुग्ध spoken carefully, the त्र of नेत्र. The bulletin-reader articulates them; the kitchen melts them (दूध\u2019s middle consonant survives only in the dressed form). This is why the same speaker\u2019s voice sounds different on the two floors: the loft\u2019s phonology is the classical lexicon\u2019s, held upright by the occasion\u2019s distance — exactly the respect-ladder\u2019s आप spoken where तुम would trip.' },
    { kind: 'callout', tone: 'insight', title: 'The loft is not better, only higher', text: 'Learners often read the tatsama loft as the "pure" or "correct" storey and the tadbhava floor as sloppy. The house has no such snobbery: पानी is not a mistake for जल, and no bulletin-reader drinks जल. The loft is higher because the OCCASIONS it serves are higher — distance, formality, ceremony — not because its words are worth more. Chapter 7\u2019s honorifics ladder (तुम/आप) makes the same point on the social floor: register is occasion-priced, never virtue-priced.' },
    { kind: 'example', title: 'Price one idea on all three floors: the school\u2019s water notice', steps: [
      'Sol. — The notice\u2019s heading must carry the loft: "जल-संरक्षण दिवस" (Water-Conservation Day) — tatsama, ceremonial, notice-board dignified.',
      'Now, — the body\u2019s first line loosens one rung: "स्कूल में पानी की बरबादी रोको" (stop the waste of water in school) — the tadbhava पानी in the everyday frame, the instruction direct.',
      'Then, — the playground announcement drops the paper entirely: "पानी बंद कर दो!" — the floor\u2019s own voice, the verb bare.',
      'So, — one substance, one notice, three floors: जल (the heading), पानी (the body), पानी (the shout) — and a shairi version would reach for the wing\u2019s tasting-cup instead.',
      'Hence, — the register-picker is not choosing synonyms; it is choosing DISTANCE, exactly as the english book\u2019s politeness ladder prices can → could → would → might.',
    ], answer: 'जल-संरक्षण (loft) → पानी की बरबादी (floor) → पानी बंद कर दो (the shout) — one notice, three floors' },

    { kind: 'heading', text: 'The Persianate Wing — the Shared Inheritance' },
    { kind: 'para', text: 'The house\u2019s side wing was built over six centuries of Sultanate and Mughal Delhi. Persian was the court\u2019s language and Arabic the scripture\u2019s; their words rode the bazaars, the kitchens and the love-songs into the everyday speech of the Gangetic plain. That everyday speech — the shared spoken base — is Khari Boli, and from it the two literary sisters drew their dress: Urdu took the wing\u2019s words plus the Persian script, Hindi took the floors\u2019 words plus Devanagari, and BOTH took the wing. किताब (kitaab), दुश्मन (dushman), वक़्त (vaqt), ख़बर (khabar), शौक़ (shauq), अदब (adab) — a Hindi speaker who refuses the wing cannot order a book, read a headline, or tell the time.' },
    { kind: 'para', text: 'The wing\u2019s six-word census in this lesson is chosen from the daily core: अदब (adab — literature, refined manners; the Arabic route), दुश्मन (dushman — enemy; the Persian route), शौक़ (shauq — fondness, hobby; the Persian-Arabic route), ख़बर (khabar — news; the Arabic route), किताब (kitaab — book; the Arabic route), वक़्त (vaqt — time; the Arabic route). Three things price the wing honestly. One: the nukta letters (क़, ख़, ग़, ज़, फ़) are the wing\u2019s accent — they mark sounds Devanagari did not originally carry, and everyday spelling often drops them (किताब without the dot, ज़रूर written जरूर). Two: the wing\u2019s register is the same as the tadbhava floor\u2019s — intimacy, market, song — so the wing is not a "formal" rival to the loft; it is the OTHER everyday voice. Three: the wing\u2019s ownership is complete. A word that has ridden the language for five hundred years is the language\u2019s own; the exam papers that ask for पर्सियन-अरबी classification are asking you to RECOGNISE the wing, never to disown it.' },
    { kind: 'figure', caption: 'The persianate route — the Arabic and Persian wells feeding the Urdu line of the shared Khari Boli base, from which Hindi\u2019s wing words arrive in Devanagari; the ownership line priced at the bottom.', svg: hin5ARouteSvg() },
    { kind: 'table', caption: 'The persianate wing\u2019s six-word census, with each word\u2019s route.', head: ['word', 'gloss', 'route'], rows: [
      ['अदब', 'literature, refined manners', 'Arabic'],
      ['दुश्मन', 'enemy', 'Persian'],
      ['शौक़', 'fondness, hobby', 'Persian/Arabic'],
      ['ख़बर', 'news', 'Arabic'],
      ['किताब', 'book', 'Arabic'],
      ['वक़्त', 'time', 'Arabic'],
    ] },
    { kind: 'para', text: 'Notice how the wing\u2019s words behave grammatically: they are full citizens of chapter 2\u2019s nominal system. किताब takes Hindi plurals (किताबें) and postpositions (किताब में, किताब पर); दुश्मन takes the oblique (दुश्मनों से); वक़्त rides the case engine like any tadbhava noun (वक़्त पर — on time). The wing is not a grammar island; only its WORDS are borrowed, and even they were borrowed long enough ago that the sand has settled. The lesson\u2019s honesty law says it once: Hindi OWNS these six — they are not guests, they are the house\u2019s own wing.' },
    { kind: 'para', text: 'The wing also hands the learner a memory gift: its rows are the FREQUENCY set. किताब, वक़्त, ख़बर, दुश्मन, शौक़, अदब — six rows that a single morning\u2019s newspaper will use between them a dozen times, because the news is built on time (वक़्त), events (ख़बर), conflict (दुश्मन), taste (शौक़), manners (अदब) and books (किताब). Drill them by reading one headline aloud and pointing at the wing-words it wears; the floor plan stops being a list and becomes a habit of the ear, which is precisely what the exam\u2019s classification items test — recognition at speed, never recitation.' },
    { kind: 'callout', tone: 'warn', title: 'The purity myth, refused once', text: 'A lazy exam answer calls tatsama words "pure Hindi" and persianate words "Urdu words in Hindi". Both claims are wrong, and the papers reward the correction. Tatsama words are BORROWINGS from Sanskrit (a re-dressing, centuries after the spoken line had moved on); persianate words are BORROWINGS from the courts and the scripture that Hindi has owned for half a millennium. The living language floors through all three storeys every single day — the bulletin-reader says जल-संरक्षण and then drinks पानी at the canteen and complains about the वक़्त. Purity is not a floor of the house; it is a myth the house does not rent rooms to.' },

    { kind: 'heading', text: 'The Deshaja Hearth — the Words Before the Story' },
    { kind: 'para', text: 'At the entrance, before any borrowing story begins, sit the hearth words: आग (aag — fire), मुँह (munh — mouth), गाँव (gaon — village), धागा (dhaaga — thread). Four words, priced honestly as our drill set\u2019s own hearth. Each is the body\u2019s or the settlement\u2019s core: the fire you cook on and warm your hands at, the mouth every word leaves from, the village the language grew up in, the thread every craft hangs from. Grammar books debate where the hearth ends and the tadbhava floor begins — some of these words have distant Indo-Aryan cousins that complicate the story — and our lesson prices that debate instead of pretending it away: the hearth is a slope into the tadbhava floor, and the four rows here are the words most confidently placed at its mouth.' },
    { kind: 'para', text: 'The hearth\u2019s teaching value is its PRIOR claim. When the exam paper asks "which word is indigenous?", the answer choices usually pit a tatsama word against a persianate word against a hearth word — and the hearth word (आग, मुँह, गाँव, धागा) is the one that belongs to no borrowing route at all. The rest of the drill set works the same muscle: the eight bridges teach the weathering story, the six wing-words teach the route story, and the four hearth-words teach the BEFORE story. Three stories, eighteen rows, one house.' },
    { kind: 'figure', caption: 'The floor census — 8 tadbhava rows, 6 persianate rows, 4 deshaja rows; the 8 + 6 + 4 = 18 arithmetic priced as the lesson\u2019s own drill census, not a count of the whole language.', svg: hin5ACensusSvg() },
    { kind: 'list', items: [
      '(i) The tadbhava floor: 8 bridge pairs — पानी/जल, आँख/नेत्र, सोना/स्वर्ण, फूल/पुष्प, गाय/गौ, रात/रात्रि, दूध/दुग्ध, हाथ/हस्त — the weathering story.',
      '(ii) The persianate wing: 6 routed words — अदब, दुश्मन, शौक़, ख़बर, किताब, वक़्त — the court-and-scripture story.',
      '(iii) The deshaja hearth: 4 hearth words — आग, मुँह, गाँव, धागा — the before-the-story story.',
      '(iv) The census: 8 + 6 + 4 = 18 word rows, every row a floor the exam papers expect you to place.',
    ] },

    { kind: 'heading', text: 'The Register Picker — the Craft That Chooses' },
    { kind: 'para', text: 'The house\u2019s last lesson is the craft that moves between floors. The register-picker rule is the politeness ladder\u2019s vocabulary cousin: choose the floor by the DISTANCE the occasion prices. The greater the occasion\u2019s distance — ceremonial, written, official — the higher the floor it reaches for; the smaller the distance — the kitchen, the playground, the market — the lower and warmer the floor. Distance is not formality alone: the qawwali\u2019s wing is intimate but literary, the bulletin\u2019s loft is formal but public. The picker asks two questions: WHO is speaking to WHOM, and HOW FAR is the occasion standing from the everyday?' },
    { kind: 'formula', name: 'The register-picker rule', latex: '\\text{floor} = f(\\text{distance}) \\; : \\; \\text{kitchen} \\to \\text{tadbhava}, \\; \\text{essay} \\to \\text{tatsama}, \\; \\text{shairi} \\to \\text{persianate}', note: 'the picker prices the occasion\u2019s distance, never the word\u2019s worth — पानी and जल are equal citizens standing on different floors' },
    { kind: 'figure', caption: 'The register-picker wheel — one idea (water) priced on three floors, the picker rule choosing by distance and occasion.', svg: hin5AWheelSvg() },
    { kind: 'callout', tone: 'definition', title: 'The picker\u2019s two questions, stated once', text: 'Question one: who wears the word at home and who wears it in the essay? (The who-wears-it test sorts the eight bridges.) Question two: how far does the occasion stand from the everyday? (The distance dial picks the floor: kitchen → tadbhava, essay/bulletin/file → tatsama, song/qawwali/market-taste → persianate.) Two questions, one floor each time.' },
    { kind: 'para', text: 'The picker generalises to every floor boundary you will meet in this book. Chapter 7\u2019s तुम/आप ladder is the same craft on the social floor (choose the pronoun by the relationship\u2019s distance); chapter 9\u2019s government register is the same craft on the administrative floor (choose the tatsama file-phrase by the document\u2019s distance). Even the english book\u2019s politeness ladder — can, could, would, might — is the same lesson in another language: register is distance-priced. A learner who owns the picker stops memorising "fancy words" and starts reading the occasion, which is the actual skill the exam papers and the real conversations both pay for.' },
    { kind: 'example', title: 'Classify four test words with the two-question picker', steps: [
      'Sol. — सोना: the kitchen and the bazaar wear it; its dressed twin स्वर्ण waits in the hymns → the tadbhava floor.',
      'Now, — रात्रि: the bulletin\u2019s word; the home says रात → the tatsama loft (the dressed twin of the floor\u2019s रात).',
      'Then, — ख़बर: the paper\u2019s news, routed Arabic → Urdu line → Hindi, nukta letter and all → the persianate wing.',
      'So, — आग: the hearth\u2019s fire, belonging to no borrowing route → the deshaja hearth.',
      'Hence, — four words, three floors and a hearth: the classifier prices each row the way the exam paper will.',
    ], answer: 'सोना → tadbhava; रात्रि → tatsama; ख़बर → persianate wing; आग → deshaja hearth' },
    { kind: 'figure', caption: 'The classifier at work — four test words (सोना, रात्रि, ख़बर, आग) placed by the who-wears-it and distance tests.', svg: hin5AClassifierSvg() },
    { kind: 'callout', tone: 'exam', title: 'Exam corner — how the papers price this floor plan', text: 'CUET\u2019s Hindi section, UGC-NET\u2019s Hindi paper and the CBSE board\u2019s grammar questions all price the floor plan in three question-shapes: (1) the classification item — "which of these is tadbhava?" — answered by the who-wears-it test; (2) the pair item — match the tadbhava to its tatsama twin — answered by the eight bridges; (3) the register item — "which sentence\u2019s vocabulary suits the news bulletin?" — answered by the distance dial. Drill the 18 rows until the classifier fires without translation, and every shape is a two-second answer.' },
    { kind: 'para', text: 'One closing honesty line before the drills. The three-storey house is OUR OWN teaching map — a compact, exam-shaped model of what the grammarians describe at length. The real language is messier: words sit between floors (पानी has tatsama cousins), families split across floors (the gau/gaay pair splits by respect, not by floor), and every Indian city compounds the whole house into one sentence without noticing. The map\u2019s value is the CLASSIFIER it builds in your ear; the honesty is knowing the map is the learner\u2019s ladder, not the language\u2019s cage. With the house built, the next lesson walks the newest floor: the English words still deciding whether they are guests or citizens.' },
    { kind: 'quiz', title: 'The three floors — five checks', items: [
      { q: 'The notice reads "जल-संरक्षण दिवस". On which floor does जल stand, and why not पानी?', options: ['the tadbhava floor — जल is the kitchen\u2019s worn word', 'the persianate wing — जल arrived with the court registers', 'the tatsama loft — the occasion\u2019s distance (a notice\u2019s heading) reaches for the formal floor', 'the deshaja hearth — जल pre-dates every borrowing story', 'the wing\u2019s singing rung — जल is the qawwali\u2019s water-word'], answer: 2, explain: 'The notice\u2019s heading is a high-distance, written, ceremonial occasion — exactly the tatsama loft\u2019s booking. पानी is the SAME substance\u2019s tadbhava form (the kitchen\u2019s word), which is why the body of the notice loosens to it, but the heading\u2019s distance is priced by जल. Option one reverses the floors (पानी is the worn word); option three invents a route जल never took; option four misplaces a classical word at the hearth; option five borrows the qawwali\u2019s booking for a notice-board word.' },
      { q: 'Which of the four test words sits on the persianate wing, and by which route?', options: ['सोना — the goldsmiths\u2019 Sanskrit route', 'आग — the pre-borrowing hearth route', 'रात्रि — the Prakrit weathering route', 'ख़बर — the Arabic well, carried through the Urdu line of Khari Boli', 'फूल — the garden\u2019s borrowed flower-word'], answer: 3, explain: 'ख़बर (news) is one of the wing\u2019s six census words, routed from Arabic through the court-and-bazaar centuries into the shared spoken base, arriving in Hindi in Devanagari with its nukta letter. सोना is tadbhava (weathered), आग is deshaja hearth, रात्रि is tatsama (the dressed twin of रात), and फूल is the tadbhava floor\u2019s own blooming word (its dressed twin is पुष्प).' },
      { q: 'The eight bridges pair a worn word with a dressed word. Which pairing is CORRECT?', options: ['पानी — नेत्र (water — eye)', 'दूध — दुग्ध (milk — milk)', 'फूल — गौ (flower — cow)', 'हाथ — रात्रि (hand — night)', 'गाय — पुष्प (cow — flower)'], answer: 1, explain: 'दूध (the kitchen\u2019s milk) and दुग्ध (the dressed milk of the hymns and the milk-advertisement) are the genuine fourth bridge. पानी pairs with जल (not नेत्र, which is आँख\u2019s twin); फूल pairs with पुष्प (गौ is गाय\u2019s twin); हाथ pairs with हस्त (रात्रि is रात\u2019s twin); गाय pairs with गौ (पुष्प is फूल\u2019s twin). The bridge is learned pair-by-pair — the drill set exists precisely so the wrong bridges never look tempting.' },
      { q: 'A classmate says किताब is "an Urdu word, not real Hindi". What does the house\u2019s honesty law answer?', options: ['the wing\u2019s words are Hindi\u2019s own inheritance: five centuries of use make किताब a full citizen of the language\u2019s persianate wing', 'he is right — किताब belongs to the wing and the wing is Urdu\u2019s property', 'किताब is actually tatsama — a Sanskrit re-borrowing', 'the word should be replaced by पुस्तक in every context', 'किताब is a deshaja hearth word — it pre-dates every borrowing'], answer: 0, explain: 'The wing is Hindi\u2019s OWN wing: किताब, दुश्मन, वक़्त, ख़बर, शौक़, अदब rode the shared Khari Boli base for centuries and take Hindi plurals and postpositions like any floor word. Option one disowns half the language; option three invents a false route; option four confuses the register-picker (पुस्तक is the loft\u2019s booking for formal occasions, not a replacement law — the bazaar will go on selling किताबें); option five misplaces a routed borrowing at the hearth.' },
      { q: 'Which sentence books the DESHAJA hearth correctly?', options: ['"आग धागा से गाँव में मुँह तक — the hearth\u2019s four rows all carry the before-the-story claim"', '"स्वर्ण आग में चमकता है — a tatsama word on the hearth"', '"वक़्त की आग — the wing\u2019s time burning"', '"नेत्र में आग — the loft\u2019s eye on fire"', '"पुष्पों की आग — the dressed flowers burning"'], answer: 0, explain: 'The hearth\u2019s drill set is exactly four words — आग (fire), मुँह (mouth), गाँव (village), धागा (thread) — and option one prices all four together, which is the census\u2019s own line. Option two dresses the fire in स्वर्ण (a loft word); option three borrows the wing\u2019s वक़्त; option four pulls नेत्र off the bridge; option five stacks the loft\u2019s पुष्प on a hearth noun. The hearth is small on purpose: four defensible rows, one slope into the tadbhava floor.' },
    ] },
    { kind: 'exercises', title: 'The three floors — fifteen questions', sets: [
      { level: 'L1', questions: [
        { q: 'Name the three floors of the word-hoard\u2019s house and the hearth at the entrance, each with one example word.', solution: ['Sol. — The house has three storeys and a hearth.', 'Now, — the tadbhava floor: the inherited speech — पानी.', 'Then, — the tatsama loft: the Sanskrit re-dressing — जल.', 'So, — the persianate wing: the court-and-scripture borrowings — किताब.', 'Hence, — and the deshaja hearth at the entrance: आग — the word before every story.'], answer: 'tadbhava (पानी), tatsama (जल), persianate wing (किताब), deshaja hearth (आग)' },
        { q: 'Sort these four words onto their floors: रात, रात्रि, वक़्त, धागा.', solution: ['Sol. — Four words, the two-question picker.', 'Now, — रात: the kitchen\u2019s night → the tadbhava floor.', 'Then, — रात्रि: the bulletin\u2019s dressed night → the tatsama loft.', 'So, — वक़्त: the wing\u2019s time, routed Arabic → Urdu line → Hindi → the persianate wing.', 'Hence, — धागा: the craft\u2019s thread, before every story → the deshaja hearth.'], answer: 'रात tadbhava; रात्रि tatsama; वक़्त persianate; धागा deshaja' },
      ] },
      { level: 'L2', questions: [
        { q: 'Recite the eight tadbhava→tatsama bridges of the drill set, both words each.', solution: ['Sol. — The bridge census is eight rows.', 'Now, — पानी→जल, आँख→नेत्र, सोना→स्वर्ण, फूल→पुष्प.', 'Then, — गाय→गौ, रात→रात्रि, दूध→दुग्ध, हाथ→हस्त.', 'So, — every row is one word on two floors: the kitchen\u2019s shape and the essay\u2019s shape.', 'Hence, — eight bridges, the weathering story made drillable.'], answer: 'पानी/जल, आँख/नेत्र, सोना/स्वर्ण, फूल/पुष्प, गाय/गौ, रात/रात्रि, दूध/दुग्ध, हाथ/हस्त', figures: [{ caption: 'The bridge drill\u2019s answer board — the eight pairs with the worn cards left and the dressed cards right, the gloss riding each bridge.', svg: hin5ABridgeSvg() }] },
        { q: 'The invitation says "शुभ विवाह" while the neighbour says "शादी तय हो गई". Price both choices.', solution: ['Sol. — One event, two floors.', 'Now, — विवाह is the loft\u2019s booking: the card\u2019s ceremonial distance wants the dressed word.', 'Then, — शादी is the everyday voice — the market\u2019s and the courtyard\u2019s booking for the same event.', 'So, — the picker\u2019s distance dial explains both: the card stands far from the everyday, the neighbour stands in it.', 'Hence, — neither word is wrong; each is floor-correct for its occasion.'], answer: 'विवाह = the loft\u2019s ceremonial booking; शादी = the everyday floor\u2019s booking' },
        { q: 'Which two of the wing\u2019s six words would survive a formal essay\u2019s editor, and which two belong to the market\u2019s register?', solution: ['Sol. — The wing is intimate like the tadbhava floor, but its rows differ in wear.', 'Now, — किताब and वक़्त are so naturalised that even formal prose keeps them — the editor lets them stand.', 'Then, — शौक़ and अदब carry the wing\u2019s literary taste — the essay reaches for रुचि and साहित्य instead when the loft\u2019s distance is demanded.', 'So, — the wing is not uniform: its rows sit at different depths of naturalisation.', 'Hence, — keep किताब/वक़्त in the essay; trade शौक़/अदब for the loft when the distance demands it.'], answer: 'essay-keepers: किताब, वक़्त; market/shairi taste: शौक़, अदब' },
      ] },
      { level: 'L3', questions: [
        { q: 'Run the derivation yourself: trace पानी from its classical well to the kitchen, naming each century\u2019s move.', solution: ['Sol. — The ancestor stands in the classical lexicon: जल / अप्.', 'Now, — the Apabhramsha centuries wear the spoken line toward पानीय — "of drinking".', 'Then, — the suffix fuses and lightens: पानीय → पानी, fully naturalised in the kitchen.', 'So, — the learned line re-borrows जल whole — the loft\u2019s water never weathered.', 'Hence, — one well, two floors: पानी the worn tadbhava, जल the dressed tatsama.'], answer: 'जल/अप् → पानीय (the wearing) → पानी (the kitchen); जल re-borrowed whole for the loft' },
        { q: 'The bulletin says "प्रधानमंत्री ने कहा". Which floor is the compound on, and what would the floor\u2019s own voice say instead?', solution: ['Sol. — The compound प्रधानमंत्री is tat-purisha-built: प्रधान + मंत्री.', 'Now, — both members are Sanskrit-dressed: the loft\u2019s compound-building power at work.', 'Then, — the floor\u2019s own voice would untie the compound: "सरकार के मुखिया ने कहा" — the everyday frame, the market\u2019s word for the leader.', 'So, — the loft compacts, the floor unspools — the same information, two distances.', 'Hence, — register-picker: the bulletin\u2019s distance books the loft; the tea-stall\u2019s distance books the floor.'], answer: 'प्रधानमंत्री = the loft\u2019s compound; the floor\u2019s voice: सरकार के मुखिया' },
        { q: 'Why does the lesson refuse to call the tatsama loft the "pure" floor? State the refusal in one line and price one counter-example.', solution: ['Sol. — The purity myth claims the loft\u2019s words are the language\u2019s own and the floors\u2019 are degraded.', 'Now, — the derivation already refused it: tatsama words are RE-BORROWINGS, dressed centuries after the spoken line moved on.', 'Then, — the counter-example: पानी never left the language — it is the continuous spoken descendant, while जल is the returning scholar.', 'So, — if any floor has the longer unbroken citizenship here, it is the floor, not the loft.', 'Hence, — purity is occasion-distance, not word-virtue; the house rents no rooms to the myth.'], answer: 'tatsama is a re-borrowing (जल), while पानी never left — the loft is higher, not purer', figures: [{ caption: 'The purity-refusal flow — the derivation\u2019s two-step drawn as the correction\u2019s own diagram: the worn spoken line continuous, the dressed line returning.', svg: hin5ASortFlowSvg() }] },
      ] },
      { level: 'L4', questions: [
        { q: 'Build the classifier\u2019s two questions into a flow and run three unlisted words through it: सूरज, मेज़बान, पवन.', solution: ['Sol. — Question one: who wears the word at home? Question two: how far is the occasion?', 'Now, — सूरज: the kitchen\u2019s sun (the loft\u2019s सूर्य waits) → the tadbhava floor.', 'Then, — मेज़बान: the host — routed Persian (मेज़ the table + बान the keeper) → the persianate wing.', 'So, — पवन: the breeze\u2019s literary name (the floor\u2019s हवा books the everyday) → the tatsama loft in poetic dress.', 'Hence, — three new words, three floors — the picker generalises beyond the 18-row drill set.'], answer: 'सूरज tadbhava; मेज़बान persianate; पवन tatsama (poetic dress)', figures: [{ caption: 'The picker\u2019s decision wheel applied to the three unlisted words — सूरज, मेज़बान, पवन each landing on its floor.', svg: hin5AWheelSvg() }] },
        { q: 'The qawwali line prices the beloved\u2019s eyes as नैना. Which floor is नैना standing on, and why does the shairi voice reach for it instead of आँख?', solution: ['Sol. — नैना is the worn tadbhava twin of नयन (which itself tracks the tatsama नेत्र family).', 'Now, — the shairi voice\u2019s distance is intimate-literary: it wants the wing\u2019s taste without leaving the floor\u2019s warmth.', 'Then, — नैना delivers both: tadbhava bones, song-dressed shape.', 'So, — the picker\u2019s dial reads the occasion as intimate + literary → the floor\u2019s own poetic rung.', 'Hence, — नैना is not a fourth floor; it is the tadbhava floor\u2019s singing register.'], answer: 'नैना = the tadbhava floor\u2019s singing rung (intimate + literary distance)' },
        { q: 'Price the compound split: "जल-संरक्षण" versus "पानी की बचत". Why does the government file take the first and the WhatsApp group the second?', solution: ['Sol. — Same idea, two distances, two grammars.', 'Now, — जल-संरक्षण is the loft\u2019s compound: compact, dignified, file-shaped.', 'Then, — पानी की बचत unspools the compound into the floor\u2019s frame — the possessive postposition की doing the joining.', 'So, — the file\u2019s distance books the loft (and its compound-builder); the group\u2019s distance books the floor (and its postpositions).', 'Hence, — the house\u2019s grammar and its vocabulary floors move together — register prices syntax too.'], answer: 'जल-संरक्षण = loft compound for the file; पानी की बचत = floor frame for the group' },
      ] },
      { level: 'L5', questions: [
        { q: 'A student claims the eight bridges prove Hindi "doubles every word". Write the honest correction, pricing the derivation\u2019s history.', solution: ['Sol. — The claim mistakes the map for the territory.', 'Now, — the eight rows are one word\u2019s two shapes, split by history: the weathered spoken line and the re-dressed learned line.', 'Then, — the derivation showed the split is TIME-deep, not dictionary padding: पानीय wore down while जल returned.', 'So, — most everyday words have no double (the hearth\u2019s आग has no loft twin in daily use), and the doubles that exist are occasion-priced, not free variations.', 'Hence, — the bridges are the house\u2019s weathering story made drillable — not a claim that the language pays rent twice.'], answer: 'the rows are historical floor-splits, occasion-priced — not a word-doubling law' },
        { q: 'Design a floor-drill for a younger cousin: three rounds, each round one story (weathering, route, before-the-story), each round one example row.', solution: ['Sol. — Three rounds, one story each.', 'Now, — round one, the weathering: show पानी and जल side by side; ask who wears each at home and in the essay.', 'Then, — round two, the route: walk ख़बर from the Arabic well through the Urdu line into the Devanagari headline.', 'So, — round three, the before-story: set आग against both अग्नि (loft) and the wing\u2019s fire-words, and let the hearth\u2019s prior claim land.', 'Hence, — three stories, three rows, one house — the drill teaches the classifier, not a list.'], answer: 'round 1 पानी/जल (weathering); round 2 ख़बर (route); round 3 आग (before-the-story)' },
      ] },
      { level: 'L6', questions: [
        { q: 'The essay claims: "The three-storey house is itself a persianate-era idea — the floors were carved by the very courts that built the wing." Defend or refuse the claim with the derivation\u2019s history.', solution: ['Sol. — Test the claim against the two-step history.', 'Now, — the floors EXIST in the spoken record before the courts: the Prakrit weathering is pre-Sultanate; पानी\u2019s line was wearing long before Persian arrived.', 'Then, — what the courts DID build is the VISIBLE SPLIT: the learned register\u2019s Sanskrit re-dressing was institutionalised precisely in the court-and-scholar centuries, when the wing\u2019s pressure made the loft a badge of identity.', 'So, — the claim\u2019s half-truth: the floors are older than the courts, but the POLITE consciousness of floors — the picker as a social skill — is the court era\u2019s inheritance.', 'Hence, — refuse the strong claim (the floors are not persianate-era inventions), price the weak one (the picker\u2019s social sharpness owes the wing its edge).'], answer: 'floors pre-date the courts; the court era sharpened the PICKER — the claim\u2019s weak half stands, the strong half falls' },
        { q: 'Compose one six-line paragraph that moves through all three floors on one idea (the rain), labelling each floor\u2019s booking in brackets — and keep the picker\u2019s distance logic visible.', solution: ['Sol. — One idea, one walk, six lines.', 'Now, — line one opens on the floor: "बादल घने हो आए" (the clouds thickened) — tadbhava booking [floor].', 'Then, — line two stays close: "पहली बूँद गिरी" (the first drop fell) [floor].', 'So, — line three rises for the essay\u2019s sentence: "वर्षा-ऋतु का आगमन हुआ" (the arrival of the rains) [loft].', 'Then, — line four reaches the loft\u2019s compound: "जल-संचयन की आवश्यकता" (the need for water-storage) [loft].', 'Hence, — lines five-six end in the wing\u2019s taste: "सावन का मौसम, शायरी की बरसात" [wing] — one rain, three floors, the picker visible in every booking.'], answer: 'बादल/बूँद [floor] → वर्षा-ऋतु, जल-संचयन [loft] → सावन/शायरी की बरसात [wing]' },
      ] },
    ],
    },
  ],
}
