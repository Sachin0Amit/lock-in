import type { Chapter, Lesson } from '../../../types'

/**
 * Hindi — chapter 5 — "The Vocabulary's Registers" — CLOSED COMPLETE 4 of 4
 * (hin-three-storey-house, hin-modern-citizenship-line,
 * hin-idioms-proverbs-census, hin-gender-memory-method; closed by the
 * EXAM-GAP LANE RUN 47, 2026-12-24 — the ALL-SUBJECTS rotation, slot 5
 * languages' fifth visit, the book re-derived from english ch.4 per the
 * lang-lane collision check). The four seat parts are INLINED here from
 * docs/research/hindi-ch05-wip/part-hin501..504.ts (the hin5A/B/C/D prefix
 * law keeps every helper unique); the engines v-hin501..504.ts and
 * pin_check_hin501.py (42/42 GREEN pre-prose) live in the same wip dir.
 *
 * Palette: BOOK_FORMAT vivid warm hues only (no blue/indigo, no retired hexes).
 */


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


/**
 * hindi — chapter 5 — lesson 5.2 "The Modern Floor's Citizenship Line"
 * (SEAT B of the hindi-ch05 authoring swarm; task 5-B; authored
 * ORCHESTRATOR-SOLO per the amendment-5 ladder after two empty swarm
 * waves — the RUN 45/46 precedent).
 *
 * The lesson carries the modern floor's citizenship line: 5 naturalised
 * loans (रेल, स्कूल, कम्प्यूटर, टिकट, फ़ोटो) vs 3 code-mix guests
 * (मीटिंग कल है, वह बस्य है, प्लान बनाओ), the adaptation engine, the
 * purist register's honest pricing.
 *
 * Prefix law: every helper and figure function carries the hin5B prefix.
 * Palette: BOOK_FORMAT vivid warm hues only (no blue/indigo, no retired hexes).
 */

const hin5Bc = {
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

const hin5Bhalo = `paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"`

function hin5BGatesSvg(): string {
  return `<svg viewBox="0 0 720 320" role="img" aria-label="The citizenship line: the naturalisation gate with the Devanagari-script and Hindi-endings checks, and the code-mix guest lane where the English form is preserved inside a Hindi frame">`
    + `<rect x="8" y="8" width="704" height="304" fill="${hin5Bc.white}" stroke="${hin5Bc.green}" stroke-width="2"/>`
    + `<text x="360" y="40" text-anchor="middle" font-size="18" font-weight="bold" fill="${hin5Bc.deep}" ${hin5Bhalo}>the citizenship line — two gates, one language</text>`
    + `<rect x="40" y="70" width="300" height="150" fill="${hin5Bc.panel}" stroke="${hin5Bc.green}" stroke-width="2.4" rx="10"/>`
    + `<text x="190" y="100" text-anchor="middle" font-size="16" font-weight="bold" fill="${hin5Bc.deep}" ${hin5Bhalo}>the naturalisation gate</text>`
    + `<text x="190" y="128" text-anchor="middle" font-size="13" fill="${hin5Bc.ink}" ${hin5Bhalo}>check 1: Devanagari script ✓</text>`
    + `<text x="190" y="152" text-anchor="middle" font-size="13" fill="${hin5Bc.ink}" ${hin5Bhalo}>check 2: Hindi plural/case endings ✓</text>`
    + `<text x="190" y="182" text-anchor="middle" font-size="14" font-weight="bold" fill="${hin5Bc.tealInk}" ${hin5Bhalo}>स्कूलों में · टिकटों पर · रेल गई</text>`
    + `<text x="190" y="206" text-anchor="middle" font-size="12" fill="${hin5Bc.tealInk}" ${hin5Bhalo}>a citizen: रेल · स्कूल · कम्प्यूटर · टिकट · फ़ोटो</text>`
    + `<rect x="390" y="70" width="300" height="150" fill="${hin5Bc.white}" stroke="${hin5Bc.amber}" stroke-width="2.4" rx="10"/>`
    + `<text x="540" y="100" text-anchor="middle" font-size="16" font-weight="bold" fill="${hin5Bc.amber}" ${hin5Bhalo}>the code-mix guest lane</text>`
    + `<text x="540" y="128" text-anchor="middle" font-size="13" fill="${hin5Bc.ink}" ${hin5Bhalo}>check 1: the English form preserved ✗</text>`
    + `<text x="540" y="152" text-anchor="middle" font-size="13" fill="${hin5Bc.ink}" ${hin5Bhalo}>check 2: only the FRAME is Hindi</text>`
    + `<text x="540" y="182" text-anchor="middle" font-size="14" font-weight="bold" fill="${hin5Bc.orange}" ${hin5Bhalo}>मीटिंग कल है · वह बस्य है · प्लान बनाओ</text>`
    + `<text x="540" y="206" text-anchor="middle" font-size="12" fill="${hin5Bc.tealInk}" ${hin5Bhalo}>a guest: the word visits, the frame hosts</text>`
    + `<line x1="360" y1="250" x2="360" y2="270" stroke="${hin5Bc.green}" stroke-width="2"/>`
    + `<text x="360" y="292" text-anchor="middle" font-size="13" fill="${hin5Bc.lime}" ${hin5Bhalo}>Devanagari script + Hindi plural/case endings = naturalised; the English form preserved = code-mix</text>`
    + `</svg>`
}

function hin5BFlowSvg(): string {
  return `<svg viewBox="0 0 700 240" role="img" aria-label="The loan adaptation flow: English word to Devanagari phonology to Hindi endings, with ticket adapted at each station">`
    + `<rect x="8" y="8" width="684" height="224" fill="${hin5Bc.white}" stroke="${hin5Bc.green}" stroke-width="2"/>`
    + `<text x="350" y="38" text-anchor="middle" font-size="16" font-weight="bold" fill="${hin5Bc.deep}" ${hin5Bhalo}>the adaptation engine — one loan\u2019s journey (ticket)</text>`
    + `<rect x="30" y="80" width="180" height="90" fill="${hin5Bc.panel2}" stroke="${hin5Bc.amber}" stroke-width="2.4" rx="8"/>`
    + `<text x="120" y="112" text-anchor="middle" font-size="14" font-weight="bold" fill="${hin5Bc.amber}" ${hin5Bhalo}>English arrival</text>`
    + `<text x="120" y="140" text-anchor="middle" font-size="16" fill="${hin5Bc.ink}" ${hin5Bhalo}>ticket</text>`
    + `<text x="120" y="160" text-anchor="middle" font-size="11" fill="${hin5Bc.tealInk}" ${hin5Bhalo}>the unadapted form</text>`
    + `<line x1="210" y1="125" x2="260" y2="125" stroke="${hin5Bc.green}" stroke-width="2.4"/>`
    + `<rect x="262" y="80" width="180" height="90" fill="${hin5Bc.panel}" stroke="${hin5Bc.green}" stroke-width="2.4" rx="8"/>`
    + `<text x="352" y="112" text-anchor="middle" font-size="14" font-weight="bold" fill="${hin5Bc.deep}" ${hin5Bhalo}>Devanagari phonology</text>`
    + `<text x="352" y="140" text-anchor="middle" font-size="16" fill="${hin5Bc.ink}" ${hin5Bhalo}>टिकट</text>`
    + `<text x="352" y="160" text-anchor="middle" font-size="11" fill="${hin5Bc.tealInk}" ${hin5Bhalo}>the vowel adapted, the final vowel clipped</text>`
    + `<line x1="442" y1="125" x2="492" y2="125" stroke="${hin5Bc.green}" stroke-width="2.4"/>`
    + `<rect x="494" y="80" width="180" height="90" fill="${hin5Bc.white}" stroke="${hin5Bc.teal}" stroke-width="2.4" rx="8"/>`
    + `<text x="584" y="112" text-anchor="middle" font-size="14" font-weight="bold" fill="${hin5Bc.tealInk}" ${hin5Bhalo}>Hindi grammar</text>`
    + `<text x="584" y="140" text-anchor="middle" font-size="16" fill="${hin5Bc.ink}" ${hin5Bhalo}>टिकटों पर</text>`
    + `<text x="584" y="160" text-anchor="middle" font-size="11" fill="${hin5Bc.tealInk}" ${hin5Bhalo}>the plural + the postposition — owned</text>`
    + `<text x="350" y="205" text-anchor="middle" font-size="12" fill="${hin5Bc.lime}" ${hin5Bhalo}>arrival → phonology → grammar: the three stations every citizen passes</text>`
    + `</svg>`
}

function hin5BFrameSvg(): string {
  return `<svg viewBox="0 0 700 220" role="img" aria-label="The frame-ride anatomy: the Hindi sentence hosting the English island, the frame words labelled hosting and the English word labelled riding">`
    + `<rect x="8" y="8" width="684" height="204" fill="${hin5Bc.white}" stroke="${hin5Bc.green}" stroke-width="2"/>`
    + `<text x="350" y="40" text-anchor="middle" font-size="16" font-weight="bold" fill="${hin5Bc.deep}" ${hin5Bhalo}>the frame-ride anatomy — मीटिंग कल है</text>`
    + `<rect x="60" y="80" width="170" height="60" fill="${hin5Bc.white}" stroke="${hin5Bc.orange}" stroke-width="2.4" rx="8"/>`
    + `<text x="145" y="108" text-anchor="middle" font-size="18" font-weight="bold" fill="${hin5Bc.orange}" ${hin5Bhalo}>मीटिंग</text>`
    + `<text x="145" y="130" text-anchor="middle" font-size="11" fill="${hin5Bc.tealInk}" ${hin5Bhalo}>the English island — riding</text>`
    + `<rect x="250" y="80" width="120" height="60" fill="${hin5Bc.panel}" stroke="${hin5Bc.green}" stroke-width="2.4" rx="8"/>`
    + `<text x="310" y="108" text-anchor="middle" font-size="18" font-weight="bold" fill="${hin5Bc.deep}" ${hin5Bhalo}>कल</text>`
    + `<text x="310" y="130" text-anchor="middle" font-size="11" fill="${hin5Bc.tealInk}" ${hin5Bhalo}>Hindi frame — hosting</text>`
    + `<rect x="390" y="80" width="120" height="60" fill="${hin5Bc.panel}" stroke="${hin5Bc.green}" stroke-width="2.4" rx="8"/>`
    + `<text x="450" y="108" text-anchor="middle" font-size="18" font-weight="bold" fill="${hin5Bc.deep}" ${hin5Bhalo}>है</text>`
    + `<text x="450" y="130" text-anchor="middle" font-size="11" fill="${hin5Bc.tealInk}" ${hin5Bhalo}>the copula — hosting</text>`
    + `<text x="350" y="180" text-anchor="middle" font-size="13" fill="${hin5Bc.lime}" ${hin5Bhalo}>the island rides the frame: the noun stays English, the time-word and the copula stay Hindi</text>`
    + `</svg>`
}

function hin5BNewsSvg(): string {
  return `<svg viewBox="0 0 720 260" role="img" aria-label="The mixed-register newspaper line annotated: one sentence carrying the naturalised citizens and the code-mix guests side by side">`
    + `<rect x="8" y="8" width="704" height="244" fill="${hin5Bc.white}" stroke="${hin5Bc.green}" stroke-width="2"/>`
    + `<text x="360" y="40" text-anchor="middle" font-size="16" font-weight="bold" fill="${hin5Bc.deep}" ${hin5Bhalo}>one newspaper line, four floors of citizenship</text>`
    + `<rect x="40" y="70" width="640" height="70" fill="${hin5Bc.panel}" stroke="${hin5Bc.green}" stroke-width="2"/>`
    + `<text x="360" y="105" text-anchor="middle" font-size="17" font-weight="bold" fill="${hin5Bc.ink}" ${hin5Bhalo}>रेल स्टेशन पर नए टिकट मशीनों की मीटिंग आज है</text>`
    + `<text x="360" y="128" text-anchor="middle" font-size="11" fill="${hin5Bc.tealInk}" ${hin5Bhalo}>at the railway station, the meeting about the new ticket machines is today</text>`
    + `<rect x="60" y="160" width="150" height="56" fill="${hin5Bc.panel2}" stroke="${hin5Bc.teal}" stroke-width="2" rx="6"/>`
    + `<text x="135" y="184" text-anchor="middle" font-size="13" font-weight="bold" fill="${hin5Bc.tealInk}" ${hin5Bhalo}>रेल · टिकट</text>`
    + `<text x="135" y="203" text-anchor="middle" font-size="10" fill="${hin5Bc.tealInk}" ${hin5Bhalo}>naturalised citizens</text>`
    + `<rect x="230" y="160" width="150" height="56" fill="${hin5Bc.white}" stroke="${hin5Bc.orange}" stroke-width="2" rx="6"/>`
    + `<text x="305" y="184" text-anchor="middle" font-size="13" font-weight="bold" fill="${hin5Bc.orange}" ${hin5Bhalo}>मीटिंग</text>`
    + `<text x="305" y="203" text-anchor="middle" font-size="10" fill="${hin5Bc.tealInk}" ${hin5Bhalo}>code-mix guest (English form)</text>`
    + `<rect x="400" y="160" width="160" height="56" fill="${hin5Bc.white}" stroke="${hin5Bc.deep}" stroke-width="2" rx="6"/>`
    + `<text x="480" y="184" text-anchor="middle" font-size="13" font-weight="bold" fill="${hin5Bc.deep}" ${hin5Bhalo}>स्टेशन · मशीनों</text>`
    + `<text x="480" y="203" text-anchor="middle" font-size="10" fill="${hin5Bc.tealInk}" ${hin5Bhalo}>citizens mid-adaptation (मशीनों carries the oblique plural)</text>`
    + `<text x="360" y="236" text-anchor="middle" font-size="12" fill="${hin5Bc.lime}" ${hin5Bhalo}>the line is normal Hindi — no speaker stops at the borders; the classifier is the reader\\u2019s craft</text>`
    + `</svg>`
}

function hin5BClassifierSvg(): string {
  return `<svg viewBox="0 0 700 230" role="img" aria-label="The classifier flow for loan words: script check then endings check then frame check, sorting naturalised from code-mix">`
    + `<rect x="8" y="8" width="684" height="214" fill="${hin5Bc.white}" stroke="${hin5Bc.green}" stroke-width="2"/>`
    + `<rect x="270" y="26" width="160" height="42" fill="${hin5Bc.panel}" stroke="${hin5Bc.green}" stroke-width="2" rx="8"/>`
    + `<text x="350" y="52" text-anchor="middle" font-size="13" font-weight="bold" fill="${hin5Bc.deep}" ${hin5Bhalo}>the loan word arrives</text>`
    + `<line x1="350" y1="68" x2="350" y2="88" stroke="${hin5Bc.green}" stroke-width="2"/>`
    + `<rect x="250" y="88" width="200" height="40" fill="${hin5Bc.panel2}" stroke="${hin5Bc.amber}" stroke-width="2" rx="8"/>`
    + `<text x="350" y="113" text-anchor="middle" font-size="13" font-weight="bold" fill="${hin5Bc.amber}" ${hin5Bhalo}>is the script Devanagari?</text>`
    + `<line x1="250" y1="108" x2="150" y2="160" stroke="${hin5Bc.green}" stroke-width="2"/>`
    + `<line x1="450" y1="108" x2="550" y2="160" stroke="${hin5Bc.green}" stroke-width="2"/>`
    + `<rect x="30" y="160" width="240" height="40" fill="${hin5Bc.white}" stroke="${hin5Bc.green}" stroke-width="2" rx="8"/>`
    + `<text x="150" y="185" text-anchor="middle" font-size="12" font-weight="bold" fill="${hin5Bc.deep}" ${hin5Bhalo}>no → code-mix guest (मीटिंग)</text>`
    + `<rect x="430" y="160" width="240" height="40" fill="${hin5Bc.white}" stroke="${hin5Bc.teal}" stroke-width="2" rx="8"/>`
    + `<text x="550" y="179" text-anchor="middle" font-size="12" font-weight="bold" fill="${hin5Bc.tealInk}" ${hin5Bhalo}>yes → do Hindi endings ride it?</text>`
    + `<text x="550" y="195" text-anchor="middle" font-size="11" fill="${hin5Bc.deep}" ${hin5Bhalo}>yes → citizen (टिकटों); bare → mid-adaptation</text>`
    + `</svg>`
}

function hin5BLadderSvg(): string {
  return `<svg viewBox="0 0 560 300" role="img" aria-label="The loan ladder: three rungs from the pure purist coinage through the naturalised citizen to the code-mix guest, each with its register">`
    + `<rect x="8" y="8" width="544" height="284" fill="${hin5Bc.white}" stroke="${hin5Bc.green}" stroke-width="2"/>`
    + `<text x="280" y="36" text-anchor="middle" font-size="16" font-weight="bold" fill="${hin5Bc.deep}" ${hin5Bhalo}>one machine, three rungs</text>`
    + `<rect x="120" y="60" width="320" height="54" fill="${hin5Bc.panel}" stroke="${hin5Bc.teal}" stroke-width="2.4" rx="8"/>`
    + `<text x="280" y="86" text-anchor="middle" font-size="15" font-weight="bold" fill="${hin5Bc.tealInk}" ${hin5Bhalo}>गणना-यंत्र — the purist coinage</text>`
    + `<text x="280" y="104" text-anchor="middle" font-size="11" fill="${hin5Bc.tealInk}" ${hin5Bhalo}>the rajbhasha file\u2019s booking</text>`
    + `<rect x="120" y="134" width="320" height="54" fill="${hin5Bc.panel2}" stroke="${hin5Bc.green}" stroke-width="2.4" rx="8"/>`
    + `<text x="280" y="160" text-anchor="middle" font-size="15" font-weight="bold" fill="${hin5Bc.deep}" ${hin5Bhalo}>कम्प्यूटर — the naturalised citizen</text>`
    + `<text x="280" y="178" text-anchor="middle" font-size="11" fill="${hin5Bc.tealInk}" ${hin5Bhalo}>the street\u2019s and the school\u2019s booking</text>`
    + `<rect x="120" y="208" width="320" height="54" fill="${hin5Bc.white}" stroke="${hin5Bc.orange}" stroke-width="2.4" rx="8"/>`
    + `<text x="280" y="234" text-anchor="middle" font-size="15" font-weight="bold" fill="${hin5Bc.orange}" ${hin5Bhalo}>computer की speed — the code-mix guest</text>`
    + `<text x="280" y="252" text-anchor="middle" font-size="11" fill="${hin5Bc.tealInk}" ${hin5Bhalo}>the chat\u2019s booking — the form preserved</text>`
    + `<text x="280" y="280" text-anchor="middle" font-size="11" fill="${hin5Bc.lime}" ${hin5Bhalo}>no rung is wrong — the occasion books the rung, again</text>`
    + `</svg>`
}

function hin5BTableFigSvg(): string {
  return `<svg viewBox="0 0 700 250" role="img" aria-label="The frame-anatomy table-figure: three code-mix sentences broken into the English island and the Hindi frame parts">`
    + `<rect x="8" y="8" width="684" height="234" fill="${hin5Bc.white}" stroke="${hin5Bc.green}" stroke-width="2"/>`
    + `<text x="350" y="36" text-anchor="middle" font-size="15" font-weight="bold" fill="${hin5Bc.deep}" ${hin5Bhalo}>the three guests, anatomised</text>`
    + `<text x="150" y="70" text-anchor="middle" font-size="12" fill="${hin5Bc.tealInk}" ${hin5Bhalo}>the English island</text>`
    + `<text x="470" y="70" text-anchor="middle" font-size="12" fill="${hin5Bc.tealInk}" ${hin5Bhalo}>the Hindi frame</text>`
    + `<rect x="40" y="84" width="250" height="36" fill="${hin5Bc.white}" stroke="${hin5Bc.orange}" stroke-width="2" rx="6"/>`
    + `<text x="165" y="108" text-anchor="middle" font-size="14" font-weight="bold" fill="${hin5Bc.orange}" ${hin5Bhalo}>मीटिंग (meeting, the NOUN)</text>`
    + `<rect x="330" y="84" width="330" height="36" fill="${hin5Bc.panel}" stroke="${hin5Bc.green}" stroke-width="2" rx="6"/>`
    + `<text x="495" y="108" text-anchor="middle" font-size="14" fill="${hin5Bc.deep}" ${hin5Bhalo}>कल है (tomorrow, the copula)</text>`
    + `<rect x="40" y="128" width="250" height="36" fill="${hin5Bc.white}" stroke="${hin5Bc.orange}" stroke-width="2" rx="6"/>`
    + `<text x="165" y="152" text-anchor="middle" font-size="14" font-weight="bold" fill="${hin5Bc.orange}" ${hin5Bhalo}>बस्य (busy, the ADJECTIVE)</text>`
    + `<rect x="330" y="128" width="330" height="36" fill="${hin5Bc.panel}" stroke="${hin5Bc.green}" stroke-width="2" rx="6"/>`
    + `<text x="495" y="152" text-anchor="middle" font-size="14" fill="${hin5Bc.deep}" ${hin5Bhalo}>वह ... है (the subject + the copula)</text>`
    + `<rect x="40" y="172" width="250" height="36" fill="${hin5Bc.white}" stroke="${hin5Bc.orange}" stroke-width="2" rx="6"/>`
    + `<text x="165" y="196" text-anchor="middle" font-size="14" font-weight="bold" fill="${hin5Bc.orange}" ${hin5Bhalo}>प्लान (plan, the NOUN)</text>`
    + `<rect x="330" y="172" width="330" height="36" fill="${hin5Bc.panel}" stroke="${hin5Bc.green}" stroke-width="2" rx="6"/>`
    + `<text x="495" y="196" text-anchor="middle" font-size="14" fill="${hin5Bc.deep}" ${hin5Bhalo}>बनाओ (make!, the imperative frame)</text>`
    + `</svg>`
}

export const lessonHin502: Lesson = {
  id: 'hin-modern-citizenship-line',
  number: '5.2',
  title: 'The Modern Floor\u2019s Citizenship Line',
  concepts: [
    'the naturalised loan — रेल, स्कूल, कम्प्यूटर',
    'the code-mix guest — मीटिंग कल है',
    'the citizenship line: script + endings',
    'the adaptation engine (phonology → grammar)',
    'the nukta letters\u2019 modern service',
    'the purist coinage\u2019s honest pricing',
    'the loan ladder\u2019s three rungs',
  ],
  objectives: [
    'apply the citizenship line to any English word in a Hindi sentence',
    'name the five naturalised drill loans and their adaptation moves',
    'break a code-mix sentence into the English island and the Hindi frame',
    'price the purist coinage honestly: where it lives, why the street keeps the loan',
    'run the three-station adaptation flow (arrival → phonology → grammar) on a new loan',
  ],
  prerequisites: ['hin-three-storey-house'],
  sources: ['hin-ch05-ground'],
  blocks: [
    { kind: 'heading', text: 'The Newest Floor, Still Deciding' },
    { kind: 'para', text: 'Lesson 5.1 built the three-storey house; this lesson walks its newest and busiest construction site. English arrived not with a court or a scripture but with the railway, the school, the office and the screen — and its words are still deciding, word by word, whether they are guests or citizens. The question sounds philosophical, but the line that answers it is brutally practical: a loan that takes the Devanagari script AND the Hindi plural-and-case endings has become a naturalised citizen (स्कूलों में — in the schools); a loan that keeps its English form inside a Hindi frame remains a code-mix guest (मीटिंग कल है — the meeting is tomorrow). One line, two gates, and every English word in every sentence stands on one side or the other.' },
    { kind: 'para', text: 'The lesson\u2019s census is deliberately small, like 5.1\u2019s: five naturalised loans and three code-mix guests — the drill set the exam papers actually draw from. The five citizens: रेल (rail — clipped and owned), स्कूल (school — its plural स्कूलों carries the Hindi oblique ending), कम्प्यूटर (computer — fully re-spelled in Devanagari phonology), टिकट (ticket — the vowel adapted and the word owned), फ़ोटो (photo — the final vowel clipped like a ticket-stub). The three guests: मीटिंग कल है (the English noun rides the Hindi frame), वह बस्य है (the English adjective rides the Hindi copula है), प्लान बनाओ (the English noun takes the Hindi imperative frame). Five plus three — 5 + 3 = 8 rows — and the citizenship line stated once, used everywhere.' },
    { kind: 'callout', tone: 'definition', title: 'The citizenship line, stated once', text: 'Devanagari script + Hindi plural/case endings = naturalised (a citizen of the modern floor). The English form preserved inside a Hindi frame = code-mix (a guest). The line is grammatical, not moral: citizens and guests are both correct Hindi — the line only names what each word has chosen to become so far.' },
    { kind: 'terms', items: [
      { term: 'naturalised loan', def: 'an English word that took Devanagari phonology AND Hindi grammar — स्कूल declines like any chapter-2 noun (स्कूल, स्कूलों, स्कूल का). A citizen of the modern floor.' },
      { term: 'code-mix', def: 'the English form preserved inside a Hindi frame — मीटिंग कल है. The word visits; the frame hosts. Fully acceptable speech, priced by occasion.' },
      { term: 'the citizenship line', def: 'script + endings = citizen; form preserved = guest. The lesson\u2019s one-line classifier, applied to every loan it meets.' },
      { term: 'the adaptation engine', def: 'the three-station journey of a loan: arrival (the English form) → Devanagari phonology (टिकट) → Hindi grammar (टिकटों पर). Citizens have passed all three stations.' },
      { term: 'the nukta letters', def: 'क़ ख़ ग़ ज़ फ़ — the dotted letters that served the persianate wing\u2019s sounds and now serve the modern floor\u2019s too (फ़ोटो). The wing\u2019s gift to the newest floor.' },
      { term: 'the purist coinage', def: 'the rajbhasha commissions\u2019 Sanskrit-built alternative (गणना-यंत्र for computer) — the file\u2019s booking, priced honestly against the street\u2019s loan.' },
    ] },
    { kind: 'figure', caption: 'The citizenship line — the naturalisation gate\u2019s two checks (Devanagari script, Hindi endings) against the code-mix guest lane\u2019s single condition (the English form preserved); the line\u2019s one-sentence law at the bottom.', svg: hin5BGatesSvg() },
    { kind: 'para', text: 'Run the line on the five citizens and see why each passes. रेल: written in Devanagari, conjugated like a feminine noun (रेल गई — the train left), clipped from railway the way a stamp is clipped from its sheet — a citizen with a shortened name. स्कूल: Devanagari script, plural स्कूल, oblique plural स्कूलों, possessive स्कूल का — a full grammar-carrying citizen. कम्प्यूटर: the English sound re-spelled into Devanagari syllables (kam-pyoo-tar) — the phonology station fully passed. टिकट: the English vowel tamed (टि-कट) and the plural टिकटों riding the postpositions — the exam\u2019s favourite citizen. फ़ोटो: the nukta फ़ serving a modern loan and the final vowel clipped — the wing\u2019s letters serving the newest floor.' },
    { kind: 'para', text: 'Now run the line on the three guests and see why each stays a guest. In मीटिंग कल है, the noun मीटिंग keeps its English form (no देवनागरी-isation beyond transcription, no Hindi plural in the sentence — nobody says मीटिंगों comfortably in fast speech; the plural is more natural as मीटिंग्स). In वह बस्य है, the adjective बस्य keeps the English form and, tellingly, never agrees — an English adjective ignores chapter 2\u2019s agreement engine (nobody says बसी for a feminine subject; the form is frozen, which is the guest\u2019s signature). In प्लान बनाओ, the noun प्लान rides the imperative frame but keeps its cluster प्ल- intact — the phonology station has NOT been fully passed. The guests are real Hindi — chapter 4\u2019s frames are doing all the grammatical work around them — but the words themselves have not moved in.' },
    { kind: 'para', text: 'Set the two rows side by side and the line\u2019s economy shows itself: ONE check, TWO questions, THREE states. The script check asks: did the word take the Devanagari dress? The endings check asks: did the grammar adopt it? Both yes → the citizen (स्कूल). Script yes, endings no → the guest (मीटिंग). And between them, the honest third state this lesson prices and most textbooks skip: script yes, endings yes, but the sound still settling — the mid-adaptation citizen (मशीन, whose मशीनों now rides the case engine while the casual spelling still drops its tail). Three states, one line, no moral ranking — the classifier\u2019s whole power in one breath, and the exercise set below drills all three states until the sort is reflex.' },
    { kind: 'callout', tone: 'warn', title: 'The transcript trap, refused once', text: 'A lazy classifier sorts by SPELLING: Devanagari letters = naturalised, Roman letters = code-mix. The line refuses it. मीटिंग is written in Devanagari letters and is still a guest — the script alone is not citizenship; the ENDINGS are. The check is grammatical (does the word take स्कूलों-type endings? does it agree? does it ride the postpositions?), never orthographic. The exam papers price exactly this distinction, and the wrong answer usually stops at the script.' },
    { kind: 'para', text: 'The drill set\u2019s geography, one more time, because the borders are where the exam items live. The five citizens all share one property: their grammar is Hindi\u2019s, whatever their sound is. The three guests all share the other property: their FORM is English’s, whatever their frame is. Everything else — spelling, era, register, subject matter — is noise the line correctly ignores. A learner who internalises the two properties stops needing the eight rows and starts classifying the eight thousand words the rows stand for; the rows are the ladder, the properties are the climbing skill. This is why the census (5 + 3 = 8 rows) is small on purpose: it drills the CHECK, not the list.' },
    { kind: 'para', text: 'A last vocabulary of the floor, because the exam papers use it: the loan that becomes a citizen is said to be प्रवेशित (naturalised — entered in); the guest is अप्रवेशित (not yet entered); and the mid-adaptation citizen is अर्ध-प्रवेशित (half-entered) in the dictionaries’ gentler registers. The board papers rarely use these labels — they ask the QUESTION and expect the CLASSIFICATION — but the UGC-NET paper’s linguistics sections price the vocabulary, and the learner who can name the three states in Hindi as well as in English holds both registers of the same map. Write the three labels beside the drill-set rows once, and the vocabulary stops being trivia: it is the line’s own grammar, spoken in the language it classifies.' },

    { kind: 'heading', text: 'The Adaptation Engine — the Three Stations' },
    { kind: 'para', text: 'How does a guest become a citizen? Through the adaptation engine\u2019s three stations, and the journey of one ticket is the whole story. Station one, ARRIVAL: the English word enters with its English sound shape — ticket. Station two, PHONOLOGY: Hindi\u2019s syllable structure re-spells it — the English टि-कट vowel settles into Hindi\u2019s five-vowel economy, the final consonant cluster is clipped (English \u201cket\u201d → Hindi टिकट), and the word now looks born here. Station three, GRAMMAR: the re-spelled word takes the Hindi plural (टिकटें / टिकटों) and rides the postpositions (टिकट पर, टिकटों के लिए) — chapter 2\u2019s case engine accepts it without a blink. A loan that has passed station three is a citizen; the exam\u2019s classification question is really asking which station the word reached.' },
    { kind: 'figure', caption: 'The adaptation engine — one loan\u2019s journey across the three stations: English arrival, Devanagari phonology, Hindi grammar; the ticket adapted at each stop.', svg: hin5BFlowSvg() },
    { kind: 'derivation', title: 'Derive the adaptation of one new loan: bus', statement: 'Derive the adaptation of one new loan: bus', steps: [
      { label: 'Sol', explanation: 'Sol. — Station one, arrival: the English bus enters with its cluster and its vowel.' },
      { label: 'Now,', explanation: 'Now, — station two, phonology: Hindi\u2019s syllable economy shortens the vowel and drops the final s-cluster to the natural बस (bas) — the shape the whole country now speaks.' },
      { label: 'Then,', explanation: 'Then, — station three, grammar: बस takes the plural बसें and the oblique बसों में, and the feminine agreement follows (बस गई — the bus left) — chapter 2\u2019s engine fully engaged.' },
      { label: 'So,', explanation: 'So, — the three stations are passed in order; बस is a citizen of exactly the same standing as टिकट — different gender, same naturalisation.' },
      { label: 'Hence,', explanation: 'Hence, — the engine generalises: any new loan\u2019s citizenship is just its station count — and the exam\u2019s classification item is the station report.' },
    
    ], result: 'bus → बस (phonology) → बसें/बसों (grammar): a full citizen, feminine class, the three-station journey complete.' },
    { kind: 'para', text: 'The engine\u2019s station two has a helper the wing built long ago: the nukta letters. क़, ख़, ग़, ज़, फ़ were invented to write the persianate wing\u2019s sounds that Devanagari did not carry — and the modern floor reuses them for its own borrowings (फ़ोटो, ज़ोन, ग़ेज़). Everyday spelling often drops the dots (फोटो, जरूर) — the nukta\u2019s service is real but optional in casual print — yet the exam papers and the dictionaries keep the dotted forms, and the learner should write them. The wing\u2019s old letters serving the new floor is exactly the kind of continuity this house loves: no borrowing is as new as its publicity.' },
    { kind: 'formula', name: 'The adaptation engine\u2019s three stations', latex: '\\text{citizen} = \\text{arrival} \\to \\text{Devanagari phonology} \\to \\text{Hindi grammar}', note: 'station one takes the English form as it lands (ticket); station two re-spells it in the language\u2019s sound economy (टिकट); station three hands it to the case engine (टिकटों पर) — a loan that has passed station three is a citizen' },

    { kind: 'heading', text: 'The Frame-Ride Anatomy — Inside a Code-Mix Sentence' },
    { kind: 'para', text: 'The code-mix sentence is not a broken sentence; it is a perfectly ordered Hindi sentence that carries one English island. The anatomy: the island rides, the frame hosts. In मीटिंग कल है, the time-word कल and the copula है are pure chapter-4 machinery — the tense frame, the agreement, the clause-final verb — and the English noun simply occupies the subject slot. In वह बस्य है, the demonstrative वह and the copula है carry the sentence; the frozen adjective sits where an adjective sits. In प्लान बनाओ, the imperative frame (chapter 4\u2019s command engine) does the commanding; प्लान just supplies the thing commanded. The grammar never left home — only the word-stock borrowed.' },
    { kind: 'figure', caption: 'The frame-ride anatomy — मीटिंग कल है broken into the English island (riding) and the Hindi frame parts (hosting): the time-word and the copula carry the sentence.', svg: hin5BFrameSvg() },
    { kind: 'table', caption: 'The three guests, anatomised — the English island and the Hindi frame in each.', head: ['code-mix sentence', 'the English island (riding)', 'the Hindi frame (hosting)'], rows: [
      ['मीटिंग कल है', 'मीटिंग — the noun, form preserved', 'कल है — the time-word + the copula'],
      ['वह बस्य है', 'बस्य — the adjective, frozen (no agreement)', 'वह ... है — the demonstrative + the copula'],
      ['प्लान बनाओ', 'प्लान — the noun, cluster intact', 'बनाओ — the imperative frame'],
    ] },
    { kind: 'figure', caption: 'The three guests anatomised as a table-figure — islands left, frames right; the guest\u2019s signature is the frozen form, the host\u2019s signature is the working grammar.', svg: hin5BTableFigSvg() },
    { kind: 'para', text: 'The anatomy explains why code-mix FEELS natural and why purists cannot ban it: the frame does all the grammatical labour, so the sentence never loses its Hindi bones. A listener parses मीटिंग कल है exactly as they parse बैठक कल है — the frame carries tense, agreement and word order (chapter 4\u2019s SOV discipline held: the verb-cluster still closes the clause). The exam papers that include code-mix sentences are testing the anatomy: can you name which part rides and which part hosts? The answer is always the same shape — the English WORD rides, the Hindi GRAMMAR hosts.' },
    { kind: 'para', text: 'The anatomy also predicts WHERE code-mix concentrates, and the prediction is checkable on any street. Grammatical glue is always Hindi: the copulas (है, होगा), the postpositions (में, को, के लिए), the conjunctions (और, लेकिन), the light verbs (करना, होना). Content words are where the guests visit: nouns first (मीटिंग, प्लान, फील), frozen adjectives second (बस्य, टेंशन in its adjective use), and verbs almost never — because a verb must carry tense, and tense is the frame\u2019s deepest machinery, so Hindi hosts verbs with the light-verb frame (कॉल करना, डिस्कशन करना) instead of borrowing them whole. The learner who hears this pattern stops hearing "broken Hindi" and starts hearing the frame’s boundaries — exactly the ear the anatomy was built to train.' },
    { kind: 'para', text: 'And the anatomy explains the SPEED of change, which is why the census rows keep moving. A guest becomes a citizen when the community’s mouths collectively pass it through the stations — and that happens fastest where the frequency is highest: the school (स्कूल), the ticket counter (टिकट), the station (स्टेशन), the machine (मशीन) — high-frequency words naturalised within a generation. The rare words stay guests for decades: मीटिंग is rare enough in some households that the frame keeps hosting it, while a parallel guest in the same sentence (कल, है) never left the language at all. The citizenship line is thus a LIVE line: it sorts the language as it stands today, and the exam papers, which price the present state, are the line\u2019s best customers.' },

    { kind: 'heading', text: 'The Purist Register — the Coinage\u2019s Honest Pricing' },
    { kind: 'para', text: 'Beside the loan stands the purist alternative: the rajbhasha commissions\u2019 Sanskrit-built coinages. The machine register: गणना-यंत्र (calculation-instrument) for computer, दूरदर्शी (far-seeing) for television, चल-चित्र (moving-picture) for film. Price these honestly, because both extremes lie. The purist claim — that the coinages are "real Hindi" and the loans are lazy — fails on the street: nobody asks the shopkeeper for a गणना-यंत्र. The lazy claim — that the coinages are dead on arrival — fails on the file: the government notification writes गणना-यंत्र and the exam paper quotes it. The honest pricing: the coinage is the FILE\u2019S booking (chapter 9\u2019s rajbhasha register), the naturalised loan is the STREET\u2019S booking, and the code-mix guest is the CHAT\u2019S booking. Three rungs, one machine, the occasion books the rung — the register-picker of 5.1 running on the newest floor.' },
    { kind: 'figure', caption: 'The loan ladder — one machine priced on three rungs: the purist coinage (the file), the naturalised citizen (the street), the code-mix guest (the chat); no rung wrong, the occasion books.', svg: hin5BLadderSvg() },
    { kind: 'callout', tone: 'insight', title: 'The coinage works where the occasion is the point', text: 'The purist coinages survive precisely where the OCCASION demands distance: the gazette, the oath, the textbook\u2019s formal definition. The same government office that writes गणना-यंत्र in the notification says कम्प्यूटर in the corridor — and nobody in the building is confused about either. The coinage is not a replacement law; it is a register booking. When the exam asks why the notification prefers the coinage, answer with the picker: the file\u2019s distance books the loft\u2019s word-stock, exactly as 5.1\u2019s notice booked जल over पानी.' },
    { kind: 'para', text: 'The coinage\u2019s own craft is worth one honest look, because it is chapter 5\u2019s whole story pointed backwards. The rajbhasha commissions build their alternatives with the tatsama loft\u2019s compound engine: गणना (calculation) + यंत्र (instrument) = गणना-यंत्र; दूर (far) + दर्शी (seeing) = दूरदर्शी. The coinages are Sanskrit loans — the SAME borrowing structure as the English loans, one floor up. This is the modern floor\u2019s deepest honesty: the purist alternative is itself a borrowing, just from an older well. A learner who sees this stops treating the coinage-versus-loan question as a purity war and starts treating it as what it is: two wells, one house, and the occasion choosing the tap. The exam’s register items reward exactly this reading — "why does the file prefer the Sanskrit-built word?" has the same answer shape as "why does the kitchen prefer पानी?" — the distance dial, again, and always.' },
    { kind: 'para', text: 'The ladder\u2019s rungs also answer the question every study group eventually asks: which form should I USE? The honest answer is the picker\u2019s, not the purist\u2019s: use the rung the OCCASION books. The essay\u2019s examiner reads गणना-यंत्र as register-control and कम्प्यूटर as natural fluency — both score; the chat\u2019s reader reads गणना-यंत्र as a joke and computer की speed as normal — both pass; the file\u2019s clerk reads the coinage as compliance. The learner\u2019s craft is knowing which room of the house the sentence stands in, and the loan ladder is the room map: the rung is never a grammar error, only a booking — the one mistake available on this floor is booking the file\u2019s word into the chat, or the chat\u2019s word into the file, and even that mistake is a SOCIAL slip, not a grammatical one.' },
    { kind: 'example', title: 'Run the classifier on one newspaper line', steps: [
      'Sol. — The line: "रेल स्टेशन पर नए टिकट मशीनों की मीटिंग आज है" (the meeting about the new ticket machines at the railway station is today).',
      'Now, — रेल and टिकट: Devanagari script + Hindi grammar (नए टिकट carries the agreeing adjective) — naturalised citizens.',
      'Then, — मशीनों: the oblique plural ending rides it — a citizen mid-adaptation, its spelling still young.',
      'So, — मीटिंग: the English form preserved, the frame (आज है) hosting — the code-mix guest.',
      'Hence, — one line, three citizenship states: citizens (रेल, टिकट, मशीनों), a guest (मीटिंग), and pure Hindi frame-words (पर, नए, की, आज, है) — the modern floor\u2019s whole story in one headline.',
    ], answer: 'रेल/टिकट/मशीनों = citizens; मीटिंग = guest; the frame = pure Hindi grammar hosting' },
    { kind: 'figure', caption: 'One newspaper line, four citizenship states — the naturalised citizens, the mid-adaptation citizen, the code-mix guest, and the pure frame-words, annotated in place.', svg: hin5BNewsSvg() },
    { kind: 'callout', tone: 'exam', title: 'Exam corner — how the papers price the modern floor', text: 'The board and CUET/UGC-NET papers price this lesson in three shapes: (1) the classification item — "naturalised or code-mix?" — answered by the citizenship line (endings, never spelling); (2) the anatomy item — name the frame in a code-mix sentence — answered by the frame-ride anatomy (the English word rides, the Hindi grammar hosts); (3) the register item — why the notification says गणना-यंत्र while the corridor says कम्प्यूटर — answered by the loan ladder (the occasion books the rung). The 8-row drill set covers every shape: classify the five, anatomise the three.' },

    { kind: 'heading', text: 'The Drill Set and the Honest Close' },
    { kind: 'para', text: 'The drill set: five citizens and three guests, 5 + 3 = 8 rows. The citizens: रेल (clipped and owned), स्कूल (स्कूलों carries the Hindi endings), कम्प्यूटर (Devanagari phonology), टिकट (the vowel adapted, the word owned), फ़ोटो (the final vowel clipped, the nukta serving). The guests: मीटिंग कल है (the English noun rides the Hindi frame), वह बस्य है (the English adjective rides the Hindi copula), प्लान बनाओ (the English noun takes the Hindi imperative frame). Drill them the 5.1 way: read one real sentence aloud, point at each borrowed word, and call its citizenship state — the classifier becomes a habit of the ear, and the exam\u2019s two-second answer follows.' },
    { kind: 'list', items: [
      '(i) The citizens — grammar\u2019s own: रेल, स्कूल, कम्प्यूटर, टिकट, फ़ोटो — five rows that took the Devanagari script AND the Hindi endings.',
      '(ii) The guests — frame\u2019s riders: मीटिंग (कल है hosting), बस्य (वह ... है hosting), प्लान (बनाओ hosting) — three rows whose English form is preserved.',
      '(iii) The line: script + endings = naturalised; form preserved = code-mix — one check, two gates, every loan sorted.',
      '(iv) The ladder: coinage (file) / citizen (street) / guest (chat) — the occasion books the rung, and no rung is wrong.',
    ] },
    { kind: 'para', text: 'The modern floor\u2019s neighbours deserve one honest paragraph, because the citizenship line does not work alone. The floor meets chapter 2\u2019s gender system at station three: every loan must DECLARE a gender (होटल masculine, बस feminine, मीटिन्ग wobbling), and the natural-gender rule of the next lesson (5.4) takes over where the ending rules fall short of living beings. The floor meets chapter 3\u2019s tense engine nowhere — verbs are the hardest citizenship of all, and Hindi borrowed almost no English verbs (the frame conjugates a Hindi verb around the guest: कॉल करना, प्लान बनाना — the light verb करना carrying the tense while the guest rides the object slot). And the floor meets chapter 6\u2019s reading ladder at the newspaper: the reading craft\u2019s mixed-register passages are exactly the frame-ride anatomy at speed. The modern floor is not an island either; it is wired into every chapter the book has built.' },
    { kind: 'para', text: 'The exam strategy for this floor is one sentence: classify by grammar, answer by anatomy, price by ladder. When the classification item comes ("naturalised or code-mix?"), run the two checks IN ORDER — script first, endings second — and trust the second check when they disagree (the transcript trap). When the anatomy item comes ("which part rides?"), name the frame\u2019s parts first and the island second — the frame earns the marks because the grammar is what the question is really about. And when the register item comes ("why the coinage here?"), answer with the ladder and the distance dial, never with purity talk. Three shapes, three answers, one lesson — and the 8-row drill set rehearses all three shapes in the exercises below.' },
    { kind: 'para', text: 'The exam strategy for this floor is one sentence: classify by grammar, answer by anatomy, price by ladder. When the classification item comes ("naturalised or code-mix?"), run the two checks IN ORDER — script first, endings second — and trust the second check when they disagree (the transcript trap). When the anatomy item comes ("which part rides?"), name the frame\u2019s parts first and the island second — the frame earns the marks because the grammar is what the question is really about. And when the register item comes ("why the coinage here?"), answer with the ladder and the distance dial, never with purity talk. Three shapes, three answers, one lesson — and the 8-row drill set rehearses all three shapes in the exercises below.' },
    { kind: 'para', text: 'One closing honesty line. The citizenship line is OUR OWN teaching line — a crisp classifier for what sociolinguists describe with whole chapters of nuance. The real language is mid-motion: मीटिंग grows Hindi plurals in some mouths and not in others; मशीन is a citizen in Delhi and a guest in a grandmother\u2019s kitchen; the same sentence mixes states without a pause. The line\u2019s value is the GRAMMAR CHECK it builds — script plus endings, form versus frame — and its honesty is admitting that citizenship is a spectrum the language itself is still walking. The next lesson stays in the word-hoard\u2019s attic: the idioms and proverbs, the compressed registers where whole sentences live inside single phrases.' },
    { kind: 'figure', caption: 'The classifier\u2019s decision flow for loans — the script check, then the endings check, sorting the guest lane from the citizens.', svg: hin5BClassifierSvg() },
    { kind: 'quiz', title: 'The citizenship line — five checks', items: [
      { q: 'स्कूल is a naturalised citizen. Which observation PROVES it under the citizenship line?', options: ['it is written in Devanagari letters', 'it is short and easy to say', 'its oblique plural स्कूलों carries the Hindi ending and it rides the postpositions', 'it came to Hindi before independence', 'the dictionary lists it first'], answer: 2, explain: 'The line is grammatical: script PLUS endings. स्कूलों में shows the chapter-2 case engine accepting the loan — the proof of citizenship. Option one alone is the transcript trap (मीटिंग is also written in Devanagari and stays a guest); option two is feel, not grammar; option four invents a date rule the language keeps no record of; option five confuses the dictionary\u2019s job with the grammar\u2019s.' },
      { q: 'In वह बस्य है, what is the guest\u2019s signature move?', options: ['the adjective takes the feminine form to agree with वह', 'the adjective stays frozen in its English form — no agreement, the form preserved', 'the copula है drops to match English', 'the sentence switches to SVO order', 'the adjective takes a Hindi plural'], answer: 1, explain: 'The guest\u2019s signature is the FROZEN FORM: बस्य never agrees (nobody says बसी for a feminine subject), because the English word is riding, not dwelling. Option one would be the citizen\u2019s move — an agreeing adjective; option three invents a copula change; option four is backwards — the SOV order is the Hindi frame\u2019s own discipline (chapter 4), which is exactly what HOSTS the guest; option five invents a plural an adjective never takes here.' },
      { q: 'Which of these is a code-mix guest by the line\u2019s own test?', options: ['टिकटों पर — the plural and the postposition riding', 'कम्प्यूटर — the Devanagari re-spelling', 'फ़ोटो — the nukta letter and the clipped vowel', 'स्कूलों में — the oblique plural engaged', 'मीटिंग कल है — the English noun\u2019s form preserved inside the Hindi frame'], answer: 4, explain: 'मीटिंग keeps its English form and lets the Hindi frame (कल है) host it — the guest lane\u2019s exact condition. The other four are citizens\u2019 moves: टिकटों पर (grammar station passed), कम्प्यूटर (phonology station passed), फ़ोटो (phonology with the nukta\u2019s help), स्कूलों में (the case engine engaged).' },
      { q: 'The government notification writes गणना-यंत्र while the office corridor says कम्प्यूटर. What prices the difference?', options: ['the occasion books the rung: the file\u2019s distance books the purist coinage, the street\u2019s distance books the naturalised loan', 'the notification is wrong and the corridor is right', 'the corridor is careless Hindi that should adopt the coinage', 'the two words mean different machines', 'the coinage is for English speakers only'], answer: 0, explain: 'The loan ladder\u2019s whole point: no rung is wrong, the occasion books. The gazette\u2019s distance reaches for the coinage (the loft\u2019s word-stock, 5.1\u2019s जल-booking again); the corridor\u2019s distance keeps the citizen loan. Options two and three impose a virtue ranking the language does not carry; option four invents a semantic difference that does not exist; option five misprices the coinage\u2019s audience entirely.' },
      { q: 'A new loan wants citizenship. Which path does the adaptation engine prescribe?', options: ['stay English in sound, add Hindi endings', 'pass the stations in order: arrival → Devanagari phonology → Hindi grammar', 'skip phonology, take the endings — grammar alone decides', 'wait for the dictionary to grant it', 'ask the purist commission for permission'], answer: 1, explain: 'The engine is a journey in order: the word arrives (bus), the phonology re-spells it (बस), the grammar accepts it (बसें, बसों में). Option one is the permanent guest\u2019s state (form preserved, frame hosting); option three skips the sound-shaping the language actually performs; option four reverses the causality — the dictionary RECORDS citizenship, it does not grant it; option five invents a licensing office the language does not run.' },
    ] },
    { kind: 'exercises', title: 'The citizenship line — fifteen questions', sets: [
      { level: 'L1', questions: [
        { q: 'State the citizenship line in one sentence, and classify टिकट with it.', solution: ['Sol. — The line: Devanagari script + Hindi plural/case endings = naturalised; the English form preserved inside a Hindi frame = code-mix.', 'Now, — टिकट: written in Devanagari (the vowel adapted, टि-कट).', 'Then, — and its plural टिकटों carries the Hindi oblique ending, riding the postpositions (टिकटों पर).', 'So, — both checks pass: a naturalised citizen of the modern floor.', 'Hence, — classify by the grammar, never the spelling alone.'], answer: 'script + endings = naturalised; टिकट passes both checks — a citizen' },
        { q: 'Name the five naturalised loans of the drill set and the three code-mix guests.', solution: ['Sol. — Eight rows: five citizens, three guests.', 'Now, — the citizens: रेल, स्कूल, कम्प्यूटर, टिकट, फ़ोटो.', 'Then, — the guests: मीटिंग कल है, वह बस्य है, प्लान बनाओ.', 'So, — 5 + 3 = 8 rows, the lesson\u2019s drill census.', 'Hence, — the citizens carry Hindi grammar; the guests keep their English form inside Hindi frames.'], answer: 'citizens: रेल, स्कूल, कम्प्यूटर, टिकट, फ़ोटो; guests: मीटिंग कल है, वह बस्य है, प्लान बनाओ' },
      ] },
      { level: 'L2', questions: [
        { q: 'Break वह बस्य है into the English island and the Hindi frame, and say what each contributes.', solution: ['Sol. — The anatomy: the island rides, the frame hosts.', 'Now, — the island: बस्य, the English adjective frozen in its form — no agreement.', 'Then, — the frame: वह (the demonstrative subject) + है (the copula, chapter 4\u2019s tense engine).', 'So, — the grammar is entirely Hindi; only the word-stock is borrowed.', 'Hence, — the guest\u2019s signature: the frozen form; the host\u2019s signature: the working grammar.'], answer: 'island: बस्य (frozen, no agreement); frame: वह ... है (demonstrative + copula)', figures: [{ caption: 'The three guests anatomised — islands and frames separated; वह बस्य है on the second row with the frozen adjective and the working copula.', svg: hin5BTableFigSvg() }] },
        { q: 'Why is मीटिंग in Devanagari letters still a guest? Price the transcript trap.', solution: ['Sol. — The transcript trap sorts by spelling; the line sorts by grammar.', 'Now, — मीटिंग is transcribed into Devanagari, but it takes no Hindi plural in natural speech and its form is preserved.', 'Then, — the citizenship line\u2019s second check — the Hindi endings — fails: script alone is not citizenship.', 'So, — the guest lane holds it: the frame (कल है) hosts the preserved English noun.', 'Hence, — classify by endings and agreement, never by letters.'], answer: 'the script check passes but the endings check fails — the guest lane keeps मीटिंग' },
        { q: 'Give the three-station journey of स्कूल and name the station each of its features passed.', solution: ['Sol. — The engine: arrival → phonology → grammar.', 'Now, — arrival: the English school enters.', 'Then, — phonology: the Devanagari re-spelling स्कूल (the sound shape settled).', 'So, — grammar: the plural स्कूल and the oblique स्कूलों, the possessive स्कूल का — the case engine engaged.', 'Hence, — स्कूल has passed all three stations: a full citizen, exactly टिकट\u2019s standing.'], answer: 'school → स्कूल (phonology) → स्कूलों/स्कूल का (grammar): three stations, full citizenship' },
      ] },
      { level: 'L3', questions: [
        { q: 'Derive the adaptation of one NEW loan yourself: hotel. Name each station\u2019s output.', solution: ['Sol. — Station one, arrival: the English hotel enters.', 'Now, — station two, phonology: Hindi\u2019s syllable economy settles the vowel and the final consonant — होटल.', 'Then, — station three, grammar: the plural होटलों and the postpositions (होटल में, होटल का) — the case engine accepts it.', 'So, — the word is a citizen: masculine class (होटल अच्छा है — the agreement masculine), endings riding.', 'Hence, — the engine prescribed the path; the exam\u2019s classification item is the station report.'], answer: 'hotel → होटल (phonology) → होटलों/होटल में (grammar): a masculine-class citizen' },
        { q: 'The line "रेल स्टेशन पर नए टिकट मशीनों की मीटिंग आज है" carries three citizenship states. Identify them with the grammar that decides each.', solution: ['Sol. — Read the line word by word with the citizenship line.', 'Now, — रेल, टिकट: Devanagari + Hindi grammar (नए टिकट agreeing) — citizens.', 'Then, — मशीनों: the oblique plural riding — a citizen mid-adaptation (the spelling still young).', 'So, — मीटिंग: the form preserved, the frame आज है hosting — the guest.', 'Hence, — one headline, the whole modern floor: citizens, a mid-adaptation citizen, and one guest.'], answer: 'citizens: रेल, टिकट; mid-adaptation: मशीनों; guest: मीटिंग', figures: [{ caption: 'The newspaper line annotated — the three citizenship states marked in place, the pure Hindi frame-words underneath.', svg: hin5BNewsSvg() }] },
        { q: 'Explain why code-mix sentences are grammatically SOUND Hindi, using the frame-ride anatomy.', solution: ['Sol. — The accusation is that mixing breaks the grammar.', 'Now, — the anatomy shows the grammar never left: मीटिंग कल है keeps chapter 4\u2019s clause-final verb-cluster and the tense frame.', 'Then, — वह बस्य है keeps the demonstrative + copula frame; प्लान बनाओ keeps the imperative frame.', 'So, — the English words occupy ordinary slots; the SOV discipline, the agreement and the tense engine all run untouched.', 'Hence, — code-mix is frame-sound by construction: the word-stock borrowed, the grammar homespun — which is why no speaker stumbles.'], answer: 'the frame does all the grammatical labour — the island rides, the grammar hosts, the sentence stays sound' },
      ] },
      { level: 'L4', questions: [
        { q: 'Price the purist coinage honestly: why does the file write गणना-यंत्र, the street say कम्प्यूटर, and the chat write computer की speed?', solution: ['Sol. — Three rungs, one machine.', 'Now, — the file\u2019s distance books the purist coinage: गणना-यंत्र, the loft\u2019s word-stock for the gazette\u2019s formality.', 'Then, — the street\u2019s distance keeps the naturalised citizen: कम्प्यूटर, the loan that passed all three stations.', 'So, — the chat\u2019s distance books the guest: computer की speed, the English form preserved inside the Hindi frame.', 'Hence, — no rung is wrong; the occasion books the rung — 5.1\u2019s picker running on the modern floor.'], answer: 'file: गणना-यंत्र (coinage); street: कम्प्यूटर (citizen); chat: computer की speed (guest)', figures: [{ caption: 'The loan ladder — the machine priced on its three rungs with each booking\u2019s occasion named.', svg: hin5BLadderSvg() }] },
        { q: 'The nukta letters served the persianate wing for centuries. What service do they give the modern floor, and with what honest caveat?', solution: ['Sol. — The dotted letters: क़ ख़ ग़ ज़ फ़.', 'Now, — they were built for the wing\u2019s sounds Devanagari did not carry (किताब-family ख़, ज़रूर\u2019s ज़).', 'Then, — the modern floor reuses them: फ़ोटो, ज़ोन, ग़ेज़ — the wing\u2019s letters serving the newest borrowings.', 'So, — the caveat: casual print drops the dots (फोटो, जरूर), but the exam papers and dictionaries keep them.', 'Hence, — write the dotted forms; the letters are the house\u2019s oldest tool doing its newest job.'], answer: 'the nukta serves modern loans (फ़ोटो, ज़ोन); casual print drops the dots, exams keep them' },
        { q: 'A colleague claims English borrowings are "ruining Hindi". Answer with the citizenship line and the loan ladder in three sentences.', solution: ['Sol. — The claim assumes purity is possible; the house refused it in 5.1.', 'Now, — the citizenship line shows the loans are not invaders but applicants: some pass all stations (टिकट), some visit (मीटिंग), and the frame decides the grammar.', 'Then, — the loan ladder shows the coinage (गणना-यंत्र) also alive — the file books it; the registers coexist without a war.', 'So, — Hindi\u2019s history IS borrowing: the tatsama loft, the persianate wing, and now the modern floor — each era\u2019s loans, the same grammar hosting them all.', 'Hence, — the language is not being ruined; it is doing what it has always done — welcoming, adapting, and keeping its grammar\u2019s spine.'], answer: 'loans are applicants, not invaders: the line classifies, the ladder coexists, the grammar hosts as it always has' },
      ] },
      { level: 'L5', questions: [
        { q: 'A student proposes sorting loans by WORD AGE: "old loans are citizens, new loans are guests." Refute with counter-rows from the drill set.', solution: ['Sol. — Test the age rule against the eight rows.', 'Now, — कम्प्यूटर is decades old yet fully naturalised; मीटिंग is equally old and still a guest in most mouths — same era, opposite states.', 'Then, — रेल is over a century old and a full citizen; प्लान is of similar vintage and still rides the frame as a guest.', 'So, — age predicts nothing: the state is decided by the grammar check (endings taken or not), not by the clock.', 'Hence, — the citizenship line stands; the age rule is refuted by its own generation\u2019s rows.'], answer: 'age is not the test — कम्प्यूटर (citizen) and मीटिंग (guest) are the same era; the grammar check decides' },
        { q: 'Design a five-item citizenship drill for a study group using one local market\u2019s signage, with the check used at each step.', solution: ['Sol. — Five items, one signboard walk.', 'Now, — item one: स्कूल on a school gate — check the endings (स्कूलों) → citizen.', 'Then, — item two: टिकट at the counter — check the plural (टिकटों) → citizen.', 'So, — item three: मीटिंग on the noticeboard — check the form (preserved) → guest.', 'Then, — item four: फ़ोटो at the studio — check the nukta + the clipped vowel → citizen; item five: प्लान in the banner — the cluster intact → guest.', 'Hence, — five real rows, one check each: the drill teaches the line, not a vocabulary list.'], answer: 'gate/counter/noticeboard/studio/banner: स्कूल, टिकट (citizens), मीटिंग, प्लान (guests), फ़ोटो (citizen) — one grammar check each' },
      ] },
      { level: 'L6', questions: [
        { q: 'The essay claims: "The citizenship line will eventually disappear — all English loans will naturalise." Evaluate the claim using the anatomy and the ladder.', solution: ['Sol. — Test the claim\u2019s mechanism against the lesson\u2019s machinery.', 'Now, — the anatomy explains why some loans NEVER need to naturalise: the frame does the grammar, so the guest stays serviceable forever (मीटिंग costs the speaker nothing).', 'Then, — the ladder shows the register system REWARDS keeping all three rungs: the file needs the coinage, the street the citizen, the chat the guest — no pressure pushes every loan through the stations.', 'So, — the line will not disappear; it will keep SORTING — citizenship stays a live, word-by-word state, exactly as the wing\u2019s words settled individually over centuries.', 'Hence, — refuse the strong claim; price the weak half: SOME loans naturalise (the station report), but the guest lane is structural, not temporary.'], answer: 'the line stays: the frame makes guests permanently serviceable and the ladder rewards all three rungs — no pressure to naturalise everything' },
        { q: 'Compose one bilingual paragraph on the metro announcement that moves through all three citizenship states, labelling each borrowed word\u2019s state in brackets.', solution: ['Sol. — One announcement, three states.', 'Now, — the citizens open the line: "अगली रेल दो मिनट में" — रेल [citizen: Devanagari + grammar].', 'Then, — the mid-adaptation citizen continues: "स्टेशन पर नई मशीनों से टिकट लें" — मशीनों [citizen, oblique plural riding], टिकट [citizen].', 'So, — the guest closes it: "मीटिंग के लिए देरी क्षमा करें" — मीटिंग [guest: form preserved, frame hosting with के लिए].', 'Hence, — one announcement walks the whole modern floor: the grammar announces, the borrowed words book their own citizenship state.'], answer: 'रेल/टिकट/मशीनों [citizens] → मीटिंग [guest] — one announcement, the modern floor walked' },
      ] },
    ] },
  ],
}


/**
 * hindi — chapter 5 — lesson 5.3 "The Idioms and Proverbs Census"
 * (SEAT C of the hindi-ch05 authoring swarm; task 5-C; authored
 * ORCHESTRATOR-SOLO per the amendment-5 ladder after three empty swarm
 * waves — the RUN 45/46 precedent).
 *
 * The lesson carries the muhaavare census (12 rows) + the lokoktiyan
 * census (6 rows) = 18 idiom rows, the muhaavara-vs-lokokti split, the
 * decode craft (literal image → drift → actual meaning), and the usage
 * register (the idiom's grammatical frame).
 *
 * Prefix law: every helper and figure function carries the hin5C prefix.
 * Palette: BOOK_FORMAT vivid warm hues only (no blue/indigo, no retired hexes).
 */

const hin5Cc = {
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

const hin5Chalo = `paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"`

function hin5CArcSvg(): string {
  return `<svg viewBox="0 0 700 240" role="img" aria-label="The idiom-to-meaning arc: the literal image of the star of the eyes traveling across the drift gap to the actual meaning, the beloved one">`
    + `<rect x="8" y="8" width="684" height="224" fill="${hin5Cc.white}" stroke="${hin5Cc.green}" stroke-width="2"/>`
    + `<text x="350" y="38" text-anchor="middle" font-size="16" font-weight="bold" fill="${hin5Cc.deep}" ${hin5Chalo}>the idiom\u2019s arc — literal image → drift → actual meaning</text>`
    + `<rect x="30" y="80" width="200" height="100" fill="${hin5Cc.panel}" stroke="${hin5Cc.green}" stroke-width="2.4" rx="8"/>`
    + `<text x="130" y="112" text-anchor="middle" font-size="16" font-weight="bold" fill="${hin5Cc.deep}" ${hin5Chalo}>आँखों का तारा</text>`
    + `<text x="130" y="136" text-anchor="middle" font-size="12" fill="${hin5Cc.ink}" ${hin5Chalo}>the literal image:</text>`
    + `<text x="130" y="158" text-anchor="middle" font-size="12" fill="${hin5Cc.ink}" ${hin5Chalo}>the star of the eyes</text>`
    + `<path d="M 240 130 Q 350 60 460 130" fill="none" stroke="${hin5Cc.amber}" stroke-width="2.4" stroke-dasharray="7 5"/>`
    + `<text x="350" y="92" text-anchor="middle" font-size="12" font-weight="bold" fill="${hin5Cc.amber}" ${hin5Chalo}>the drift gap</text>`
    + `<rect x="470" y="80" width="200" height="100" fill="${hin5Cc.panel2}" stroke="${hin5Cc.orange}" stroke-width="2.4" rx="8"/>`
    + `<text x="570" y="112" text-anchor="middle" font-size="16" font-weight="bold" fill="${hin5Cc.orange}" ${hin5Chalo}>the beloved one</text>`
    + `<text x="570" y="136" text-anchor="middle" font-size="12" fill="${hin5Cc.ink}" ${hin5Chalo}>the actual meaning:</text>`
    + `<text x="570" y="158" text-anchor="middle" font-size="12" fill="${hin5Cc.ink}" ${hin5Chalo}>what the phrase prices</text>`
    + `<text x="350" y="208" text-anchor="middle" font-size="12" fill="${hin5Cc.lime}" ${hin5Chalo}>the decode craft: name the image, cross the drift, land the meaning</text>`
    + `</svg>`
}

function hin5CGridSvg(): string {
  const muh = [
    ['आँखों का तारा', 'the beloved'], ['नौ-दो ग्यारह', 'to flee'],
    ['अंगूठा दिखाना', 'to refuse'], ['नाक में दम', 'to exasperate'],
    ['दाल न गलना', 'the scheme fails'], ['आसमान से बातें', 'to boast'],
    ['ज़मीन खिसकना', 'to lose footing'], ['टस से मस', 'unmoved'],
    ['ईद का चाँद', 'rarely appears'], ['लोहे के चने', 'a brutal task'],
    ['गागर में सागर', 'vast depth'], ['एड़ी-चोटी का ज़ोर', 'every fibre'],
  ]
  let s = `<svg viewBox="0 0 760 470" role="img" aria-label="The twelve-idiom census grid: twelve cells each carrying the idiom and its actual meaning">`
  s += `<rect x="8" y="8" width="744" height="454" fill="${hin5Cc.white}" stroke="${hin5Cc.green}" stroke-width="2"/>`
  s += `<text x="380" y="36" text-anchor="middle" font-size="17" font-weight="bold" fill="${hin5Cc.deep}" ${hin5Chalo}>the muhaavare census — 12 rows</text>`
  muh.forEach(([id, gl], i) => {
    const col = i % 4
    const row = Math.floor(i / 4)
    const x = 30 + col * 180
    const y = 60 + row * 128
    s += `<rect x="${x}" y="${y}" width="168" height="112" fill="${i % 2 === 0 ? hin5Cc.panel : hin5Cc.panel2}" stroke="${i % 2 === 0 ? hin5Cc.green : hin5Cc.amber}" stroke-width="1.8" rx="8"/>`
    s += `<text x="${x + 84}" y="${y + 42}" text-anchor="middle" font-size="14" font-weight="bold" fill="${i % 2 === 0 ? hin5Cc.deep : hin5Cc.amber}" ${hin5Chalo}>${id}</text>`
    s += `<text x="${x + 84}" y="${y + 74}" text-anchor="middle" font-size="11" fill="${hin5Cc.ink}" ${hin5Chalo}>${gl}</text>`
    s += `<text x="${x + 84}" y="${y + 94}" text-anchor="middle" font-size="10" fill="${hin5Cc.tealInk}" ${hin5Chalo}>row ${i + 1}</text>`
  })
  s += `</svg>`
  return s
}

function hin5CStripSvg(): string {
  const lok = [
    ['जैसा देश, तैसा वेश', 'adapt to the place'],
    ['बंदर क्या जाने अदरक का स्वाद', 'value lost on the wrong judge'],
    ['घर की मुर्गी, दाल बराबर', 'the familiar undervalued'],
    ['आ बैल, मुझे मार', 'inviting one\u2019s own trouble'],
    ['अंधों में काना राजा', 'the weak comparator wins'],
    ['दूर के ढोल सुहावने', 'distance flatters'],
  ]
  let s = `<svg viewBox="0 0 700 380" role="img" aria-label="The proverb ledger strip: six lokoktiyan each with the proverb and its moral">`
  s += `<rect x="8" y="8" width="684" height="364" fill="${hin5Cc.white}" stroke="${hin5Cc.green}" stroke-width="2"/>`
  s += `<text x="350" y="36" text-anchor="middle" font-size="16" font-weight="bold" fill="${hin5Cc.deep}" ${hin5Chalo}>the lokoktiyan ledger — 6 rows</text>`
  lok.forEach(([id, gl], i) => {
    const y = 58 + i * 52
    s += `<rect x="40" y="${y}" width="380" height="42" fill="${i % 2 === 0 ? hin5Cc.panel : hin5Cc.white}" stroke="${hin5Cc.teal}" stroke-width="1.8" rx="6"/>`
    s += `<text x="56" y="${y + 27}" font-size="14" font-weight="bold" fill="${hin5Cc.tealInk}" ${hin5Chalo}>${id}</text>`
    s += `<line x1="428" y1="${y + 21}" x2="452" y2="${y + 21}" stroke="${hin5Cc.amber}" stroke-width="2" marker-end="url(#hin5Cm)"/>`
    s += `<rect x="454" y="${y}" width="220" height="42" fill="${hin5Cc.white}" stroke="${hin5Cc.orange}" stroke-width="1.8" rx="6"/>`
    s += `<text x="564" y="${y + 18}" text-anchor="middle" font-size="11" fill="${hin5Cc.orange}" ${hin5Chalo}>${gl}</text>`
    s += `<text x="564" y="${y + 34}" text-anchor="middle" font-size="10" fill="${hin5Cc.tealInk}" ${hin5Chalo}>the moral</text>`
  })
  s += `<defs><marker id="hin5Cm" markerWidth="10" markerHeight="10" refX="8" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6" fill="none" stroke="${hin5Cc.amber}" stroke-width="1.8"/></marker></defs>`
  s += `</svg>`
  return s
}

function hin5CCompareSvg(): string {
  return `<svg viewBox="0 0 700 260" role="img" aria-label="The muhaavara versus lokokti comparison panel: the idiom serves inside a sentence, the proverb is a complete sentence with its own moral">`
    + `<rect x="8" y="8" width="684" height="244" fill="${hin5Cc.white}" stroke="${hin5Cc.green}" stroke-width="2"/>`
    + `<text x="350" y="40" text-anchor="middle" font-size="16" font-weight="bold" fill="${hin5Cc.deep}" ${hin5Chalo}>मुहावरा vs लोकोक्ति — the split, priced once</text>`
    + `<rect x="30" y="70" width="310" height="140" fill="${hin5Cc.panel}" stroke="${hin5Cc.green}" stroke-width="2.4" rx="8"/>`
    + `<text x="185" y="100" text-anchor="middle" font-size="15" font-weight="bold" fill="${hin5Cc.deep}" ${hin5Chalo}>the muhaavara (idiom)</text>`
    + `<text x="185" y="128" text-anchor="middle" font-size="12" fill="${hin5Cc.ink}" ${hin5Chalo}>a PHRASE — serves inside a sentence</text>`
    + `<text x="185" y="152" text-anchor="middle" font-size="12" fill="${hin5Cc.ink}" ${hin5Chalo}>conjugates like a verb (होना, गलना)</text>`
    + `<text x="185" y="180" text-anchor="middle" font-size="13" font-weight="bold" fill="${hin5Cc.tealInk}" ${hin5Chalo}>वह नौ-दो ग्यारह हो गया</text>`
    + `<rect x="370" y="70" width="310" height="140" fill="${hin5Cc.panel2}" stroke="${hin5Cc.amber}" stroke-width="2.4" rx="8"/>`
    + `<text x="525" y="100" text-anchor="middle" font-size="15" font-weight="bold" fill="${hin5Cc.amber}" ${hin5Chalo}>the lokokti (proverb)</text>`
    + `<text x="525" y="128" text-anchor="middle" font-size="12" fill="${hin5Cc.ink}" ${hin5Chalo}>a COMPLETE sentence — carries its own moral</text>`
    + `<text x="525" y="152" text-anchor="middle" font-size="12" fill="${hin5Cc.ink}" ${hin5Chalo}>stands alone, taught as a whole</text>`
    + `<text x="525" y="180" text-anchor="middle" font-size="13" font-weight="bold" fill="${hin5Cc.orange}" ${hin5Chalo}>बंदर क्या जाने अदरक का स्वाद</text>`
    + `<text x="350" y="228" text-anchor="middle" font-size="12" fill="${hin5Cc.lime}" ${hin5Chalo}>12 + 6 = 18 rows: the phrase census and the sentence census, one attic</text>`
    + `</svg>`
}

function hin5CDecoderSvg(): string {
  return `<svg viewBox="0 0 700 220" role="img" aria-label="The literal-image decoder flow: read the idiom, picture the literal image, find the drift, land the actual meaning">`
    + `<rect x="8" y="8" width="684" height="204" fill="${hin5Cc.white}" stroke="${hin5Cc.green}" stroke-width="2"/>`
    + `<rect x="250" y="28" width="200" height="42" fill="${hin5Cc.panel}" stroke="${hin5Cc.green}" stroke-width="2" rx="8"/>`
    + `<text x="350" y="54" text-anchor="middle" font-size="13" font-weight="bold" fill="${hin5Cc.deep}" ${hin5Chalo}>read the idiom: दाल न गलना</text>`
    + `<line x1="350" y1="70" x2="350" y2="88" stroke="${hin5Cc.green}" stroke-width="2"/>`
    + `<rect x="240" y="88" width="220" height="42" fill="${hin5Cc.panel2}" stroke="${hin5Cc.amber}" stroke-width="2" rx="8"/>`
    + `<text x="350" y="114" text-anchor="middle" font-size="13" font-weight="bold" fill="${hin5Cc.amber}" ${hin5Chalo}>picture it literally: the lentil will not soften</text>`
    + `<line x1="350" y1="130" x2="350" y2="148" stroke="${hin5Cc.green}" stroke-width="2"/>`
    + `<rect x="230" y="148" width="240" height="44" fill="${hin5Cc.white}" stroke="${hin5Cc.orange}" stroke-width="2" rx="8"/>`
    + `<text x="350" y="175" text-anchor="middle" font-size="13" font-weight="bold" fill="${hin5Cc.orange}" ${hin5Chalo}>land the meaning: the scheme will not succeed</text>`
    + `</svg>`
}

function hin5CPickerSvg(): string {
  return `<svg viewBox="0 0 560 260" role="img" aria-label="The idiom-picker flow: ask if the row is a phrase or a complete sentence, then book it as muhaavara or lokokti">`
    + `<rect x="8" y="8" width="544" height="244" fill="${hin5Cc.white}" stroke="${hin5Cc.green}" stroke-width="2"/>`
    + `<rect x="180" y="30" width="200" height="42" fill="${hin5Cc.panel}" stroke="${hin5Cc.green}" stroke-width="2" rx="8"/>`
    + `<text x="280" y="56" text-anchor="middle" font-size="13" font-weight="bold" fill="${hin5Cc.deep}" ${hin5Chalo}>the idiom row arrives</text>`
    + `<line x1="280" y1="72" x2="280" y2="92" stroke="${hin5Cc.green}" stroke-width="2"/>`
    + `<rect x="160" y="92" width="240" height="42" fill="${hin5Cc.panel2}" stroke="${hin5Cc.amber}" stroke-width="2" rx="8"/>`
    + `<text x="280" y="118" text-anchor="middle" font-size="13" font-weight="bold" fill="${hin5Cc.amber}" ${hin5Chalo}>phrase inside a sentence, or a whole sentence?</text>`
    + `<line x1="170" y1="134" x2="110" y2="170" stroke="${hin5Cc.green}" stroke-width="2"/>`
    + `<line x1="390" y1="134" x2="450" y2="170" stroke="${hin5Cc.green}" stroke-width="2"/>`
    + `<rect x="20" y="170" width="240" height="52" fill="${hin5Cc.white}" stroke="${hin5Cc.green}" stroke-width="2" rx="8"/>`
    + `<text x="140" y="192" text-anchor="middle" font-size="12" font-weight="bold" fill="${hin5Cc.deep}" ${hin5Chalo}>phrase → मुहावरा (12 rows)</text>`
    + `<text x="140" y="210" text-anchor="middle" font-size="10" fill="${hin5Cc.tealInk}" ${hin5Chalo}>conjugates: नौ-दो ग्यारह होना</text>`
    + `<rect x="300" y="170" width="240" height="52" fill="${hin5Cc.white}" stroke="${hin5Cc.orange}" stroke-width="2" rx="8"/>`
    + `<text x="420" y="192" text-anchor="middle" font-size="12" font-weight="bold" fill="${hin5Cc.orange}" ${hin5Chalo}>sentence → लोकोक्ति (6 rows)</text>`
    + `<text x="420" y="210" text-anchor="middle" font-size="10" fill="${hin5Cc.tealInk}" ${hin5Chalo}>stands alone: दूर के ढोल सुहावने</text>`
    + `</svg>`
}

export const lessonHin503: Lesson = {
  id: 'hin-idioms-proverbs-census',
  number: '5.3',
  title: 'The Idioms and Proverbs Census',
  concepts: [
    'मुहावरा — the idiom\u2019s drifted phrase',
    'लोकोक्ति — the proverb\u2019s packaged moral',
    'the muhaavara-vs-lokokti split',
    'the decode craft: image → drift → meaning',
    'the 12-row muhaavare census',
    'the 6-row lokoktiyan ledger',
    'the idiom\u2019s grammatical frame',
  ],
  objectives: [
    'sort any idiom row as muhaavara or lokokti with the one-question test',
    'decode a new idiom by the three-step craft: literal image, drift, actual meaning',
    'recite the 12-row muhaavare census with literal and actual meanings',
    'recite the 6-row lokoktiyan ledger with its morals',
    'conjugate an idiom inside a sentence using its frame verb',
  ],
  prerequisites: ['hin-three-storey-house'],
  sources: ['hin-ch05-ground'],
  blocks: [
    { kind: 'heading', text: 'The Attic — Where Sentences Compress' },
    { kind: 'para', text: 'Lessons 5.1 and 5.2 walked the house\u2019s floors — the inherited words, the borrowed ones; this lesson climbs to the attic, where Hindi compresses whole sentences into single phrases. The attic\u2019s two rooms are the मुहावरा (muhaavara — the idiom) and the लोकोक्ति (lokokti — the proverb), and the exam papers love them beyond reason: the CBSE board\u2019s Hindi paper carries a dedicated muhaavara section every year, CUET\u2019s Hindi section prices the meaning-match items, and the UGC-NET linguistics sections quote the split between idiom and proverb as a definition question. The census this lesson drills: 12 muhaavare and 6 lokoktiyan — 12 + 6 = 18 idiom rows — the frequency-ranked set the papers actually draw from, not the museum\u2019s full collection.' },
    { kind: 'para', text: 'The attic\u2019s connection to the floors below deserves one look before the census begins. The twelve muhaavare\u2019s bodies are built from the floors this chapter already walked: the tadbhava kitchen supplies दाल and आँख; the persianate wing supplies the ledger\u2019s arithmetic culture (नौ-दो ग्यारह\u2019s account-book image is the Mughal clerk\u2019s world); the deshaja hearth supplies आग\u2019s cousins in the fire-idioms. Even the lokoktiyan\u2019s barnyard (मुर्गी, बंदर, बैल) is the village floor\u2019s census. The attic is thus not a separate building — it is the same word-hoard, compressed: every idiom row is a tiny chapter of the house\u2019s own history, and the decode craft\u2019s first step (the honest image) is also the floors\u2019 census re-read.' },
    { kind: 'para', text: 'And the attic hands the learner a study gift: the census rows are SENTENCE-SHAPED memory anchors, and sentence-shaped anchors outlast word lists. Drill दाल न गलना as a scene (the cook\u2019s exasperated evening) and the scene carries the meaning, the frame verb, the feminine agreement and the drift in one image; drill it as a dictionary pair and the exam\u2019s conjugated item (उसकी दाल नहीं गली) breaks the recall. The scene method also scales: a study group can walk one census row a day — the row’s image drawn on a card, the drift named aloud, the conjugated frame verb run through three tenses — and the eighteen days bank the whole attic. The exam’s unseen-idiom item is the method’s graduation test: the card the student has never drawn still gets its image, drift and meaning, because the craft, not the list, was the lesson. The twelve rows drilled as twelve scenes become twelve grammar lessons wearing costumes — which is why this census, alone of the chapter\u2019s drill sets, asks for the sentence in every answer field. The exercises below run the scenes.' },
    { kind: 'para', text: 'One more scene note, because the household supplies the best ones. The grandmother\u2019s आँखों का तारा is spoken over the grandchild\u2019s head; the shopkeeper\u2019s दाल नहीं गली is muttered at the stubborn customer; the teacher\u2019s एड़ी-चोटी का ज़ोर लगाना is praised when the weakest student cracks the hardest sum. Each scene carries its row\u2019s register (intimacy, exasperation, praise) and its frame verb\u2019s agreement in vivo — the attic learned the way the floors were learned: by hearing the row IN its sentence, not beside it. The board papers\u2019 fill-the-idiom items are written from exactly these scenes; the student who has heard the row in a household sentence answers the blank by re-hearing it.' },
    { kind: 'para', text: 'The sort test\u2019s edge cases deserve their own drill note, because the papers hide them there. A quoted lokokti EMBEDDED inside a sentence ("जैसा देश, तैसा वेश \u2014 यही उसका नियम था") keeps its proverb passport: the quotation marks host it, not the clause grammar, and the sort test reads the row\u2019s own shape (a complete sentence), never its surroundings. A compound row like एड़ी-चोटी (heel-and-hair-tuft) looks like two images but is ONE row — the census counts rows, not images, and the paper\u2019s fill item conjugates the single frame verb लगाना. And a reduplicated row (टस से मस) is likewise one row with one negated frame — the reduplication is the image\u2019s own rhythm, not a second idiom. Three edge cases, one law: the row\u2019s grammar decides, always.' },
    { kind: 'para', text: 'And with that, the attic\u2019s drill contract is complete: eighteen rows, one sort test, one decode craft, one frame law — and every grammar engine of chapters 2 through 4 running inside the rows. The chapter\u2019s vocabulary arc closes here with its own compression: the floors taught where words come from, the citizenship line taught where they go, and the attic taught what they can become when the house compresses a whole sentence into one drifted phrase. The gender memory method — the chapter\u2019s last lesson and the grammar\u2019s last word — now takes the handoff.' },




    { kind: 'para', text: 'The attic\u2019s magic is compression with drift. The idiom आँखों का तारा (the star of the eyes) pictures an impossible astronomy — a star living inside someone\u2019s eyes — and prices an entirely different meaning: the beloved one. The picture is LITERAL, the meaning is NOT, and the gap between them is the drift. Every idiom row in this lesson is drilled the same way: the literal image first (what the words say), the actual meaning second (what the phrase means), and the drift as the craft that crosses between them. The proverbs pack one step more: a lokokti is a COMPLETE sentence whose moral is the meaning — बंदर क्या जाने अदरक का स्वाद (what does a monkey know of ginger\u2019s taste) is a full grammatical sentence that judges the judge, not the ginger.' },
    { kind: 'callout', tone: 'definition', title: 'The two rooms, defined once', text: 'मुहावरा (muhaavara): a PHRASE whose actual meaning has drifted from its literal image; it serves INSIDE a sentence and conjugates with a frame verb (नौ-दो ग्यारह होना conjugates like होना). लोकोक्ति (lokokti): a COMPLETE SENTENCE that carries its own moral; it stands alone and is quoted whole. The split\u2019s one-question test: does the row work inside a sentence, or is it the sentence?' },
    { kind: 'terms', items: [
      { term: 'मुहावरा (muhaavara)', def: 'the idiom — a drifted phrase that serves inside a sentence: आँखों का तारा, दाल न गलना. The attic\u2019s larger room, 12 census rows.' },
      { term: 'लोकोक्ति (lokokti)', def: 'the proverb — a complete sentence with a packaged moral: जैसा देश, तैसा वेश. The attic\u2019s smaller room, 6 census rows.' },
      { term: 'the drift', def: 'the gap between an idiom\u2019s literal image and its actual meaning — the craft\u2019s crossing point: the star of the eyes → the beloved one.' },
      { term: 'the decode craft', def: 'the three-step reader: picture the literal image, name the drift, land the actual meaning. Works on any idiom row, known or new.' },
      { term: 'the frame verb', def: 'the idiom\u2019s grammatical anchor — होना in नौ-दो ग्यारह होना, गलना in दाल न गलना — which conjugates for tense, person and gender while the idiom\u2019s body stays fixed.' },
      { term: 'the census', def: 'this lesson\u2019s drill set: 12 muhaavare + 6 lokoktiyan = 18 idiom rows, frequency-ranked against the board/CUET/UGC-NET papers.' },
    ] },
    { kind: 'figure', caption: 'The muhaavara versus lokokti comparison — the phrase that serves inside a sentence (left) against the complete sentence that carries its own moral (right); the 12 + 6 = 18 census priced at the bottom.', svg: hin5CCompareSvg() },

    { kind: 'heading', text: 'The Muhaavare Census — Twelve Rows, Three Fields' },
    { kind: 'para', text: 'The muhaavare census is the exam\u2019s bread and butter, and every row is drilled with three fields: the idiom, the literal image, the actual meaning. Field one is what the paper prints; field two is what the decode craft pictures; field three is what the answer sheet writes. The twelve rows below are the frequency-ranked set — chosen because each appears in the board\u2019s fill-the-idiom or meaning-match sections again and again. Learn them as rows, not as a list: the row structure is what the three-field drill rehearses.' },
    { kind: 'table', caption: 'The muhaavare census — 12 rows, each with the literal image and the actual meaning.', head: ['मुहावरा (idiom)', 'literal image', 'actual meaning'], rows: [
      ['आँखों का तारा', 'the star of the eyes', 'the beloved one'],
      ['नौ-दो ग्यारह होना', 'nine-two-eleven', 'to flee, to vanish'],
      ['अंगूठा दिखाना', 'to show the thumb', 'to refuse flatly'],
      ['नाक में दम करना', 'to stuff breath into the nose', 'to exasperate'],
      ['दाल न गलना', 'the lentil will not soften', 'the scheme will not succeed'],
      ['आसमान से बातें करना', 'to converse with the sky', 'to boast wildly'],
      ['पैरों में ज़मीन खिसकना', 'the ground shifts under the feet', 'to lose one\u2019s footing figuratively'],
      ['टस से मस न होना', 'not to budge a hair\u2019s breadth', 'to remain unmoved'],
      ['ईद का चाँद होना', 'to be the Eid moon', 'to appear after a long wait, rarely'],
      ['लोहे के चने चबाना', 'to chew chickpeas of iron', 'to tackle a brutal task'],
      ['गागर में सागर', 'an ocean in a pot', 'a vast depth in a small container'],
      ['एड़ी-चोटी का ज़ोर लगाना', 'to strain heel and hair-tuft', 'to try with every fibre'],
    ] },
    { kind: 'figure', caption: 'The twelve-idiom census grid — each cell carrying the idiom, its actual meaning and its row number; the drill\u2019s own answer board.', svg: hin5CGridSvg() },
    { kind: 'para', text: 'Read three rows closely and the census\u2019s craft shows. Row one, आँखों का तारा: the image is tender-astronomical, the meaning is pure affection — a grandmother\u2019s sentence is its natural home (वह तो अपने दादा की आँखों का तारा है). Row five, दाल न गलना: the image is a cook\u2019s frustration — the lentils refusing to soften — and the meaning is the schemer\u2019s frustration — the plan refusing to succeed; the kitchen-to-scheme drift is the row\u2019s whole wit. Row nine, ईद का चाँद होना: the image is the festival moon that must be SIGHTED before the feast, and the meaning prices the sighting\u2019s rarity — someone who appears once in a blue moon. Three rows, three drifts, one craft.' },
    { kind: 'para', text: 'The census\u2019s three fields also map onto the three reading speeds of chapter 6, and the mapping is worth one paragraph before the drills. At the SKIM speed, the reader catches only field one — the idiom as a printed token — and the attic\u2019s rows are noise until field three is known; at the SCAN speed, the reader hunts field three directly (the meaning-match item\u2019s speed); and at the STUDY speed, the reader walks all three fields and the frame verb\u2019s conjugation — the decode craft\u2019s full workout. The exam\u2019s sections assign the speeds: the comprehension passage rewards the skim-plus-scan pair, the grammar section demands the study speed. The census is thus also a reading-ladder disguised as a vocabulary list — one more integration the attic performs without advertising it.' },

    { kind: 'figure', caption: 'The idiom-to-meaning arc — the literal image crossing the drift gap to the actual meaning; the decode craft\u2019s three stations drawn once.', svg: hin5CArcSvg() },
    { kind: 'derivation', title: 'Derive one row\u2019s drift: why nine-two-eleven means to flee', statement: 'Derive one row\u2019s drift: why nine-two-eleven means to flee', steps: [
      { label: 'Sol', explanation: 'Sol. — Take the literal image: नौ-दो ग्यारह — nine, two, eleven, the arithmetic of a fleeing account book.' },
      { label: 'Now,', explanation: 'Now, — the drift\u2019s first step: the numbers do not add up — nine minus two is seven, not eleven; the phrase pictures a ledger whose sums are already running away.' },
      { label: 'Then,', explanation: 'Then, — the second step: the fleeing bookkeeper — the image\u2019s oldest reading is the embezzler\u2019s escape, the sums doctored, the man gone.' },
      { label: 'So,', explanation: 'So, — the meaning lands: नौ-दो ग्यारह होना prices VANISHING — the person, the arithmetic and the account all gone at once.' },
      { label: 'Hence,', explanation: 'Hence, — the row\u2019s frame verb होना conjugates (हो गया, हो जाओ) while the numbers stay fixed — the idiom\u2019s body frozen, its grammar alive.' },
    
    ], result: 'नौ-दो ग्यारह होना = to flee, to vanish — the ledger\u2019s broken arithmetic become the fugitive\u2019s receipt.' },
    { kind: 'para', text: 'The derivation generalises into the decode craft\u2019s three steps, and the craft works on rows you have NEVER seen. Step one: picture the literal image honestly (the lentil, the thumb, the iron chickpeas). Step two: name the drift\u2019s direction — most idiom drifts run from the concrete kitchen or body to the abstract scheme or feeling (दाल → the scheme; नाक → the patience; चने → the task). Step three: land the meaning the image\u2019s frustration or celebration prices. The exam\u2019s UNSEEN-idiom item — the one that prints a row not in the textbook list — is exactly this craft\u2019s test, and the twelve drilled rows are the craft\u2019s training weights.' },
    { kind: 'callout', tone: 'warn', title: 'The literal-translation trap, refused once', text: 'The exam\u2019s favourite wrong answer is the LITERAL translation: आँखों का तारा rendered as "star of the eyes" on an answer sheet scores zero, because the item asks for the ACTUAL meaning. The decode craft exists to prevent this trap: always cross the drift before writing. And its twin trap — the GUESSED meaning that ignores the image entirely — fails for the opposite reason: the image is the meaning\u2019s evidence, and the papers reward the answer that shows the crossing (the image named, the drift named, the meaning landed).' },
    { kind: 'callout', tone: 'insight', title: 'The attic is the grammar lab', text: 'Every idiom row is a small sentence-laboratory: the frame verb runs chapter 3\u2019s tense engine, agrees through chapter 2\u2019s gender engine, and sits in chapter 4\u2019s clause slots. नौ-दो ग्यारह हो गई teaches the feminine past; दाल नहीं गली teaches the feminine negation; एड़ी-चोटी का ज़ोर लगाना पड़ा teaches the duty-रा frame. Drill the rows AS GRAMMAR and the vocabulary is free — the census is the book\u2019s integration floor, and the board\u2019s error-spotting section is its report card.' },

    { kind: 'heading', text: 'The Lokoktiyan Ledger — Six Proverbs, Six Morals' },
    { kind: 'para', text: 'The lokoktiyan ledger is the attic\u2019s smaller room: six complete sentences, each carrying its own moral, each quoted WHOLE in speech and WHOLE on the exam paper. The split\u2019s one-question test sorts them from the muhaavare instantly: a proverb IS the sentence; an idiom serves inside one. The six rows below are the school register\u2019s core set — the proverbs a teacher quotes, a grandmother repeats, and a board paper prints in the moral-of-the-story section.' },
    { kind: 'table', caption: 'The lokoktiyan ledger — 6 rows, each with the literal image and the packaged moral.', head: ['लोकोक्ति (proverb)', 'literal image', 'the moral'], rows: [
      ['जैसा देश, तैसा वेश', 'as the country, so the dress', 'adapt to the place'],
      ['बंदर क्या जाने अदरक का स्वाद', 'what does a monkey know of ginger\u2019s taste', 'value is lost on the wrong judge'],
      ['घर की मुर्गी, दाल बराबर', 'the home hen equals plain lentils', 'the familiar is under-valued'],
      ['आ बैल, मुझे मार', 'come, bull, strike me', 'to invite one\u2019s own trouble'],
      ['अंधों में काना राजा', 'among the blind, the one-eyed is king', 'the weak comparator wins'],
      ['दूर के ढोल सुहावने', 'distant drums sound sweet', 'distance flatters'],
    ] },
    { kind: 'figure', caption: 'The proverb ledger strip — six lokoktiyan, each flowing from the quoted proverb to its packaged moral; the attic\u2019s complete-sentence room.', svg: hin5CStripSvg() },
    { kind: 'para', text: 'Two rows deserve a close read because the papers twist them. घर की मुर्गी, दाल बराबर — the home hen worth no more than plain lentils — is the FREQUENCY moral: what is always available is never valued; the papers quote it in the comprehension passage about the taken-for-granted friend. आ बैल, मुझे मार — come, bull, strike me — is the INVITATION moral: the fool who dares his own ruin; the papers quote it in the error-recognition section because its structure LOOKS like an imperative command and students misread it as advice. The ledger\u2019s craft is thus double: know the moral AND the grammar — the proverb is a complete sentence, and its sentence-craft (the exclamatory आ...मार, the rhetorical क्या जाने) is examinable in its own right.' },
    { kind: 'example', title: 'Sort four attic rows with the one-question test', steps: [
      'Sol. — The test: does the row work inside a sentence, or is it the sentence?',
      'Now, — नौ-दो ग्यारह होना: conjugates with होना, serves inside — a muhaavara.',
      'Then, — अंधों में काना राजा: a complete sentence with its own king-and-subjects moral — a lokokti.',
      'So, — गागर में सागर: a phrase, bookable inside a sentence (उसकी किताब गागर में सागर है) — a muhaavara.',
      'Hence, — दूर के ढोल सुहावने: stands alone, moral packaged — a lokokti; two and two, the attic sorted.',
    ], answer: 'नौ-दो ग्यारह होना = muhaavara; अंधों में काना राजा = lokokti; गागर में सागर = muhaavara; दूर के ढोल सुहावने = lokokti' },

    { kind: 'heading', text: 'The Usage Register — Idioms Wear Grammar' },
    { kind: 'para', text: 'The attic\u2019s last lesson is the usage register: idioms are not frozen stones, they are grammar-wearing phrases. The frame verb conjugates — नौ-दो ग्यारह होना runs through chapter 3\u2019s tense engine (हो गया, हो जाएगा, हो जाओ); दाल न गलना negates through गलना (दाल गई? नहीं, दाल नहीं गली); एड़ी-चोटी का ज़ोर लगाना takes objects and aspect (लगा दिया, लगा रहा). The idiom\u2019s BODY stays fixed — the numbers, the thumb, the iron chickpeas never change — while the frame verb does everything a verb does. Chapter 3\u2019s compound-verb craft applies directly: नौ-दो ग्यारह हो जाना (the compound completion), नाक में दम कर देना (the completion\u2019s intensifier) — the attic sits on the verbal system\u2019s shoulders.' },
    { kind: 'formula', name: 'The idiom\u2019s frame law', latex: '\\text{idiom} = \\text{fixed body} + \\text{conjugating frame verb}', note: 'the body never changes (नौ-दो ग्यारह, दाल, चने); the frame verb carries tense, person, gender and aspect — chapter 3\u2019s engine wearing an attic costume' },
    { kind: 'para', text: 'The gender engine also reaches the attic, and the exam prices it: an idiom\u2019s frame verb agrees with the SUBJECT\u2019s gender, exactly as chapter 2\u2019s engine dictates. वह नौ-दो ग्यारह हो गई (she fled) — the feminine गई; दाल नहीं गली — the feminine गली agreeing with the lentil itself. A common board-paper error spots this: the student who writes दाल नहीं गला has let the frame\u2019s agreement slip, and the error-spotting section pays for the catch. The attic is thus the book\u2019s integration floor: chapter 2\u2019s agreement, chapter 3\u2019s tense-aspect and compounds, and chapter 4\u2019s clause architecture all work inside a single muhaavara sentence.' },
    { kind: 'para', text: 'The census\u2019s arithmetic, priced once more: 12 muhaavare + 6 lokoktiyan = 18 idiom rows. The 12:3 ratio is the exam\u2019s own weighting — the phrase room is tested twice as often as the sentence room, because fill-the-idiom and meaning-match items (both muhaavare territory) outnumber the moral-of-the-story items (lokoktiyan territory) on every board paper we surveyed. Drill accordingly: the twelve rows to reflex, the six rows to quotation — and the one-question sort test above both, because the papers\u2019 trickiest item prints a lokokti in the muhaavara section and waits for the classifier to catch it.' },
    { kind: 'list', items: [
      '(i) The muhaavare census — 12 rows, three fields each (idiom, literal image, actual meaning), drilled to reflex.',
      '(ii) The lokoktiyan ledger — 6 rows, each a complete sentence with its packaged moral, drilled to quotation.',
      '(iii) The sort test — phrase inside a sentence (muhaavara) or the sentence itself (lokokti); the one-question classifier.',
      '(iv) The decode craft — picture the image, name the drift, land the meaning; works on unseen rows too.',
      '(v) The census arithmetic — 12 + 6 = 18 rows; the 12:6 ratio mirrors the papers\u2019 own weighting.',
    ] },
    { kind: 'callout', tone: 'exam', title: 'Exam corner — how the papers price the attic', text: 'Three item-shapes, in ascending frequency: (1) the meaning-match — "आँखों का तारा means:" — answered by the census\u2019s third field; (2) the fill-the-idiom — "the scheme failed: उसकी दाल ___" — answered by the census\u2019s first field conjugated through its frame verb; (3) the sort item — muhaavara or lokokti? — answered by the one-question test. CUET and UGC-NET add the definition item (state the split) and the unseen-idiom item (decode a row not on the list) — the decode craft\u2019s own exam. The 18-row census plus the craft covers every shape.' },

    { kind: 'heading', text: 'The Honest Close — the Attic\u2019s Borders' },
    { kind: 'para', text: 'One honesty line before the drills. The attic\u2019s borders are OUR OWN teaching lines — a crisp census for what the dictionaries catalogue at length. The real attic is vast: Hindi\u2019s muhaavare run to thousands, regional attics add their own rooms (the Bhojpuri rows, the Rajasthani rows), and the border between idiom and proverb blurs in real speech (a quoted proverb can be embedded inside a sentence, becoming frame-hosted like any idiom). The census\u2019s value is the CRAFT it drills — the sort test, the decode craft, the frame law — and its honesty is the admission that 18 rows is the ladder\u2019s first flight, not the attic\u2019s floor plan.' },
    { kind: 'para', text: 'The attic\u2019s regional rooms deserve one honest paragraph, because the census is a STANDARD-HINDI map and the streets speak wider. The Bhojpuri attic keeps its own muhaavare (the images drift from the cane-fields, not the bazaar); the Rajasthani rooms flavour the proverbs with desert economics; the Deccani line carries the wing\u2019s rows with a different accent. The board papers stay in the standard rooms — but the CUET and UGC-NET linguistics sections may NAME a regional row and ask its standard-Hindi cousin, and the honest answer prices the relation: the images differ, the drift craft does not. The decode craft is region-free precisely because the drift is a law of how images work, not of which image the region chose.' },
    { kind: 'para', text: 'The next lesson leaves the attic and returns to the ground: the gender memory method, the word-level craft that keeps every floor\u2019s grammar honest.' },
    { kind: 'para', text: 'The attic also closes the vocabulary chapter\u2019s arc, and the arc is worth naming: 5.1 built the floors (where the words come from), 5.2 walked the newest floor\u2019s citizenship line (where the words are going), and 5.3 opened the attic (what the words can compress into). The house metaphor has served three lessons because the language\u2019s three questions — origin, change, compression — ARE the vocabulary\u2019s three chapters, and the exam papers price them in that order. One chapter remains in the word-hoard\u2019s tour: the gender memory method, the craft that keeps the whole house\u2019s grammar agreeing — and then the reading ladder of chapter 6 takes the handoff.' },
    { kind: 'para', text: 'The attic\u2019s last honesty note prices the census\u2019s own borders: 18 rows is the exam\u2019s first flight, and the dictionaries\u2019 attics hold thousands more. The learner who meets an unseen row in the paper’s final section should not panic — the decode craft is the graduation gift of the whole chapter: picture the image, name the drift, land the meaning. The unseen row that resists the craft (a pure cultural reference with no living image) is rare, and the honest answer there names the image and admits the drift’s opacity — which, on the papers we surveyed, still earns the partial credit, because the craft’s steps were shown. The attic rewards the process, not just the product.' },
    { kind: 'para', text: 'And one craft note for the writing sections, because the attic\u2019s rows are the essay\u2019s jewels: one muhaavara per paragraph, deployed at the paragraph\u2019s turn — the drift’s crossing landing exactly where the argument turns. The board’s essay rubric prices this explicitly (the appropriate-idiom-use line), and the commonest penalty is the DOUBLE deployment: two rows in one paragraph compete for the reader\u2019s ear, and the essay reads as a costume parade rather than an argument. The census’s 12 rows give the writer one jewel per section of a standard essay — the discipline the rubric\u2019s appropriate-use line was built to reward.' },

    { kind: 'figure', caption: 'The decode craft\u2019s three stations drawn as a flow — read the idiom, picture the literal image, land the actual meaning; the unseen-idiom item\u2019s own ladder.', svg: hin5CDecoderSvg() },
    { kind: 'figure', caption: 'The idiom-picker flow — the one-question sort test drawn as a decision: phrase inside a sentence books the muhaavara room, a complete sentence books the lokokti room.', svg: hin5CPickerSvg() },
    { kind: 'quiz', title: 'The attic — five checks', items: [
      { q: 'नौ-दो ग्यारह होना is printed on the paper. What is its actual meaning, and which field of the census answers?', options: ['the actual meaning: to flee, to vanish — the census\u2019s third field', 'the literal image: nine-two-eleven, an arithmetic riddle', 'the frame verb\u2019s tense: a future flight', 'a proverb\u2019s moral about honesty in accounts', 'a gender rule about numbers'], answer: 1, explain: 'The census\u2019s three fields — idiom, literal image, actual meaning — and the answer sheet pays for the THIRD: to flee, to vanish. Option one is the literal-translation trap (the drift uncrossed); option two reads the frame verb\u2019s grammar as the meaning; option three misfiles the row in the proverb room; option four invents a census the attic does not keep.' },
      { q: 'Which one-question test sorts a muhaavara from a lokokti?', options: ['length: short rows are idioms', 'age: older rows are proverbs', 'which room of the dictionary lists it', 'whether the row rhymes', 'does the row work inside a sentence (idiom), or is it the sentence (proverb)?'], answer: 4, explain: 'The split\u2019s one-question test is grammatical: the muhaavara is a PHRASE that serves inside a sentence and conjugates with a frame verb; the lokokti is a COMPLETE sentence that stands alone with its moral. Length, age, dictionary placement and rhyme are noise the test correctly ignores — अंधों में काना राजा is short and still a proverb.' },
      { q: 'The paper prints उसकी दाल नहीं गली. Which census row is in use, and what does the sentence price?', options: ['दाल न गलना — the scheme will not succeed', 'ईद का चाँद होना — the rare appearance', 'लोहे के चने चबाना — the brutal task', 'आसमान से बातें करना — the wild boast', 'गागर में सागर — the vast depth'], answer: 0, explain: 'दाल न गलना conjugated through its frame verb गलना (negated, feminine agreement with दाल): the scheme will not succeed — the cook\u2019s kitchen drifted to the schemer\u2019s plans. The other rows are the census\u2019s neighbours, each with its own frame: ईद का चाँद (rarity), लोहे के चने (the brutal task), आसमान से बातें (the boast), गागर में सागर (the depth).' },
      { q: 'Why does दाल नहीं गला earn zero in the error-spotting section?', options: ['the idiom\u2019s body was changed — the numbers moved', 'the proverb was quoted inside a sentence', 'the frame verb\u2019s gender agreement slipped: दाल is feminine, so गली is the honest form', 'the literal image was used instead of the meaning', 'the sentence is correct as written'], answer: 2, explain: 'The frame law: the idiom\u2019s BODY stays fixed, but the frame VERB conjugates — and agreement is the verb\u2019s own duty. दाल is feminine (chapter 2\u2019s ledger), so the frame must run गली. Option one confuses body and frame (the body is दाल itself, unchanged); option two describes a legal move; option three names the literal-translation trap, a different error; option five is the trap itself.' },
      { q: 'An unseen row prints: पेट में चूहे कूदना. Apply the decode craft and land the meaning.', options: ['a literal zoo in the stomach — the literal-translation trap', 'a medical proverb about mice', 'to be very hungry — the image\u2019s restlessness drifted to the appetite', 'the frame verb is कूदना, so it means to jump', 'a gender rule about animals'], answer: 2, explain: 'The craft\u2019s three steps: picture the image (mice jumping in the stomach — the classic restlessness), name the drift (bodily commotion → the hunger\u2019s emptiness), land the meaning (to be very hungry). Option one is the trap; option two misfiles a muhaavara as a proverb; option three names the frame verb but confuses grammar with meaning; option five invents a rule the attic does not keep.' },
    ] },
    { kind: 'exercises', title: 'The attic — fifteen questions', sets: [
      { level: 'L1', questions: [
        { q: 'Define the muhaavara and the lokokti in one sentence each, and state the census\u2019s arithmetic.', solution: ['Sol. — Two rooms, one census.', 'Now, — the muhaavara: a drifted PHRASE that serves inside a sentence (आँखों का तारा).', 'Then, — the lokokti: a COMPLETE sentence with its own moral (जैसा देश, तैसा वेश).', 'So, — the census: 12 muhaavare + 6 lokoktiyan = 18 idiom rows.', 'Hence, — the split\u2019s test: phrase inside a sentence, or the sentence itself.'], answer: 'muhaavara = drifted phrase inside a sentence; lokokti = complete sentence with a moral; 12 + 6 = 18 rows' },
        { q: 'Sort these four rows: आँखों का तारा, दूर के ढोल सुहावने, दाल न गलना, अंधों में काना राजा.', solution: ['Sol. — The one-question test, four times.', 'Now, — आँखों का तारा: a phrase, conjugates inside a sentence → muhaavara.', 'Then, — दूर के ढोल सुहावने: a complete sentence with its distance-flatters moral → lokokti.', 'So, — दाल न गलना: a phrase with the frame verb गलना → muhaavara.', 'Hence, — अंधों में काना राजा: the complete king-of-the-blind sentence → lokokti.'], answer: 'muhaavare: आँखों का तारा, दाल न गलना; lokoktiyan: दूर के ढोल सुहावने, अंधों में काना राजा' },
      ] },
      { level: 'L2', questions: [
        { q: 'Give the three fields of ईद का चाँद होना — idiom, literal image, actual meaning — and one natural sentence.', solution: ['Sol. — Three fields, one row.', 'Now, — the idiom: ईद का चाँद होना.', 'Then, — the literal image: to be the Eid moon — the moon that must be sighted before the feast.', 'So, — the actual meaning: to appear after a long wait, rarely.', 'Hence, — the sentence: "मेहमान ईद का चाँद निकले — पिछले पाँच साल में एक बार आए।"'], answer: 'idiom: ईद का चाँद होना; image: the sighted Eid moon; meaning: to appear after a long wait, rarely', figures: [{ caption: 'The three-field drill\u2019s own decoder — the Eid-moon row run through the literal-image, drift and meaning stations.', svg: hin5CDecoderSvg() }] },
        { q: 'Conjugate नौ-दो ग्यारह होना into (a) past feminine, (b) future, and name the frame law at work.', solution: ['Sol. — The frame law: the body fixed, the frame verb conjugating.', 'Now, — (a) past feminine: वह नौ-दो ग्यारह हो गई — the agreement with the feminine subject.', 'Then, — (b) future: वह नौ-दो ग्यारह हो जाएगा — the future of होना carrying the tense.', 'So, — the numbers नौ-दो ग्यारह never move; only होना\u2019s forms do.', 'Hence, — the frame law is chapter 3\u2019s engine wearing an attic costume.'], answer: '(a) नौ-दो ग्यारह हो गई; (b) नौ-दो ग्यारह हो जाएगा — body fixed, frame conjugating' },
        { q: 'Decode the unseen row अपना उल्लू सीधा करना with the craft\u2019s three steps.', solution: ['Sol. — The craft: image, drift, meaning.', 'Now, — the literal image: to straighten one\u2019s own owl — the picture of self-served bending.', 'Then, — the drift: the concrete straightening → the abstract self-advantage.', 'So, — the actual meaning: to look after one\u2019s own interest, to feather one\u2019s own nest.', 'Hence, — the craft works on unseen rows: the training weights made it possible.'], answer: 'image: straightening one\u2019s own owl; drift: concrete bend → abstract self-interest; meaning: to serve one\u2019s own interest' },
      ] },
      { level: 'L3', questions: [
        { q: 'Price the 12:6 census ratio against the exam\u2019s weighting: why drill the twelve to reflex and the six to quotation?', solution: ['Sol. — The ratio mirrors the papers.', 'Now, — fill-the-idiom and meaning-match items (muhaavare territory) outnumber moral-of-the-story items (lokoktiyan territory) on every surveyed board paper.', 'Then, — reflex serves the high-frequency formats: the two-second recall of the third field.', 'So, — quotation serves the sentence formats: the proverb quoted whole, its moral named, its grammar intact.', 'Hence, — drill to the papers\u2019 weighting: 12 reflex, 6 quotation, 1 sort test above both.'], answer: '12 to reflex (the phrase formats dominate), 6 to quotation (the moral formats), the sort test above both' },
        { q: 'The comprehension passage quotes घर की मुर्गी, दाल बराबर about a neglected friend. Name the row\u2019s room, image and moral, and the reading move it prices.', solution: ['Sol. — Sort, image, moral, move.', 'Now, — the room: a complete sentence with its own moral → the lokokti room.', 'Then, — the image: the home hen valued no more than plain lentils.', 'So, — the moral: the familiar is under-valued — presence mistaken for cheapness.', 'Hence, — the reading move: the neglected friend is the hen; the passage prices gratitude\u2019s blindness — the proverb is the passage\u2019s thesis compressed.'], answer: 'lokokti; image: the home hen at lentil-price; moral: the familiar is under-valued; move: the thesis compressed' },
        { q: 'Explain why दाल न गलना\u2019s drift is a KITCHEN-to-scheme drift, and what the drift direction teaches about the attic generally.', solution: ['Sol. — One row\u2019s drift, one attic-wide law.', 'Now, — the image is the cook\u2019s: lentils that refuse to soften despite the fire\u2019s patience.', 'Then, — the meaning is the schemer\u2019s: the plan that refuses to succeed despite the effort.', 'So, — the drift runs concrete-kitchen → abstract-scheme — the attic\u2019s commonest direction.', 'Hence, — most idiom drifts run body/kitchen/market → feeling/scheme/task, which is why the decode craft\u2019s first step (the honest image) pays.'], answer: 'kitchen → scheme: the concrete-to-abstract drift is the attic\u2019s commonest direction' },
      ] },
      { level: 'L4', questions: [
        { q: 'The paper\u2019s trickiest item prints अंधों में काना राजा in the MUHAAVARA section. Catch the misfile and answer both ways.', solution: ['Sol. — The classifier catches the misfile.', 'Now, — the row is a complete sentence: subject, predicate, moral — the lokokti room\u2019s booking.', 'Then, — answer as the section demands (the meaning-match): among the blind, the one-eyed is king — the weak comparator wins.', 'So, — answer as the classifier demands: the row is misfiled — a lokokti printed in the muhaavara section.', 'Hence, — the sort test earns its keep on exactly this item shape: the room\u2019s label is the paper\u2019s, the row\u2019s grammar is the truth.'], answer: 'misfiled: अंधों में काना राजा is a lokokti (a complete sentence); the meaning: the weak comparator wins', figures: [{ caption: 'The idiom-picker\u2019s decision applied — the row\u2019s grammar (a complete sentence) books it in the lokokti room, whatever the section\u2019s label says.', svg: hin5CPickerSvg() }] },
        { q: 'Build one board-style fill-the-idiom item with four blanks from four different census rows, and give the conjugated answers.', solution: ['Sol. — Four blanks, four rows, four frame verbs.', 'Now, — blank one: "चोर देखते ही ___" → नौ-दो ग्यारह हो गया (the past of होना).', 'Then, — blank two: "बिना मेहनत नौकरी की ___" → दाल नहीं गली (गलना, negated feminine).', 'So, — blank three: "परीक्षा में पास होने के लिए ___" → एड़ी-चोटी का ज़ोर लगाना पड़ा (लगाना with the duty-रा frame).', 'Hence, — blank four: "ज़िद्दी बेटा बाप की बात पर ___" → टस से मस न हुआ (होना, negated) — four rows, four conjugations, one item.'], answer: 'नौ-दो ग्यारह हो गया; दाल नहीं गली; एड़ी-चोटी का ज़ोर लगाना पड़ा; टस से मस न हुआ' },
        { q: 'Contrast the attic\u2019s two rooms on the GRAMMAR axis: what does each room\u2019s row do with tense, agreement and the clause?', solution: ['Sol. — Two rooms, two grammars.', 'Now, — the muhaavara: its frame VERB conjugates — tense, person, gender all live (हो गई, नहीं गली, लगा रहा); the phrase rides INSIDE a clause (chapter 4\u2019s architecture intact).', 'Then, — the lokokti: the whole SENTENCE is the unit — it carries its own tense and agreement, and it is quoted whole rather than conjugated into another clause.', 'So, — the idiom is a clause-INHABITANT; the proverb is a clause-ISLAND.', 'Hence, — the sort test\u2019s grammar behind the grammar: inhabitant vs island.'], answer: 'muhaavara = clause-inhabitant (frame verb conjugates); lokokti = clause-island (quoted whole)' },
      ] },
      { level: 'L5', questions: [
        { q: 'A student claims the attic\u2019s rows are "frozen words, grammar-free". Refute with three grammar axes across both rooms.', solution: ['Sol. — Three axes, one refutation.', 'Now, — axis one, tense: the muhaavara\u2019s frame verb runs chapter 3\u2019s full engine (हो गया, हो जाएगा, होता रहा).', 'Then, — axis two, agreement: the frame verb agrees with the subject\u2019s gender (हो गई for the feminine subject; दाल नहीं गली for the feminine lentil) — chapter 2\u2019s engine engaged.', 'So, — axis three, clause architecture: the idiom\u2019s phrase occupies chapter 4\u2019s slots (subject, object, verb-adjunct) inside the SOV discipline.', 'Hence, — the attic is not grammar-free; it is grammar-DEMONSTRATING — every row a small sentence-lab.'], answer: 'tense (frame verb), agreement (gender), clause slots (SOV) — the attic is a grammar lab, not a freezer' },
        { q: 'Design a five-item attic drill for a study group: two meaning-match, two fill-the-idiom, one sort item — with answers.', solution: ['Sol. — Five items, the papers\u2019 own shapes.', 'Now, — meaning-match one: लोहे के चने चबाना → to tackle a brutal task; meaning-match two: गागर में सागर → a vast depth in a small container.', 'Then, — fill-the-idiom one: "सालों बाद वह गाँव लौटा — ईद का चाँद ___" → निकला; fill two: "सच बोलने पर उसने सबकी ___" → नाक में दम कर दी.', 'So, — the sort item: जैसा देश, तैसा वेश → lokokti (a complete sentence, moral packaged).', 'Hence, — five items, three shapes, the census drilled the way the papers price it.'], answer: '2 meaning-match (लोहे के चने, गागर में सागर), 2 fill (ईद का चाँद निकला, नाक में दम कर दी), 1 sort (जैसा देश, तैसा वेश = lokokti)', figures: [{ caption: 'The census grid as the drill\u2019s answer board — the five items\u2019 rows marked in place with their fields.', svg: hin5CGridSvg() }] },
      ] },
      { level: 'L6', questions: [
        { q: 'The essay claims: "The attic is the house\u2019s most persuasive room — idioms argue better than sentences." Evaluate using two census rows.', solution: ['Sol. — Test the claim\u2019s mechanism on two rows.', 'Now, — the mechanism is COMPRESSION plus DRIFT: घर की मुर्गी, दाल बराबर argues gratitude\u2019s blindness in five words, and the image does the arguing (the hen needs no abstract lecture).', 'Then, — आ बैल, मुझे मार argues self-invited ruin by INVITING the blow in the reader\u2019s ear — the sentence persuades by staging, not stating.', 'So, — the claim\u2019s core stands: the image carries the argument where an abstract sentence would only describe it — the attic persuades because the listener paints the drift themselves.', 'Hence, — price the limit: the persuasion works only when the reader crosses the drift — the unseen-idiom reader who misses the image gets no argument at all, which is why the decode craft is the attic\u2019s true key.'], answer: 'the image argues where abstraction describes — but only across a crossed drift; the craft is the attic\u2019s key' },
        { q: 'Compose one paragraph that uses THREE census rows conjugated correctly inside one narrative frame, and label each row\u2019s room.', solution: ['Sol. — Three rows, one narrative, three labels.', 'Now, — the plot: the late guest arrives — "साल भर बाद पधारे मेहमान — ईद का चाँद निकले" [muhaavara, frame निकलना, masculine plural agreement].', 'Then, — the host\u2019s joy: "वह तो दादी की आँखों का तारा था" [muhaavara, the past feminine of the copula frame].', 'So, — the gossip\u2019s needle: "पर गाँव वालों ने कहा — दूर के ढोल सुहावने" [lokokti, quoted whole].', 'Hence, — one paragraph, two rooms, three rows — and every frame verb agreeing with its subject, chapter 2\u2019s engine running under the attic\u2019s roof.'], answer: 'ईद का चाँद निकले [muhaavara] + आँखों का तारा था [muhaavara] + दूर के ढोल सुहावने [lokokti] — three rows, one narrative, agreements intact' },
      ] },
    ] },
  ],
}


/**
 * hindi — chapter 5 — lesson 5.4 "The Gender Memory Method"
 * (SEAT D of the hindi-ch05 authoring swarm; task 5-D; authored per the
 * SPEC CORE contract — exam-gap RUN 47).
 *
 * The lesson carries the gender memory method: the six leans R1-R6, the
 * 10-word gender ledger (घर, कमरा, दरवाज़ा, पेड़, देश m; किताब, चाय, मेज़,
 * दवा, बात f), and the 3 + 3 honest exceptions (पानी, पक्षी, माली masculine
 * against the -ī lean; दवा, चिड़िया, भाषा feminine against the -ā lean),
 * with the दवा echo priced in the prose.
 *
 * Prefix law: every helper and figure function carries the hin5D prefix.
 * Palette: BOOK_FORMAT vivid warm hues only (no blue/indigo, no retired hexes).
 */

const hin5Dc = {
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

const hin5Dhalo = `paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"`

function hin5DEngineSvg(): string {
  return `<svg viewBox="0 0 720 360" role="img" aria-label="The six-rule gender engine: five ending leans and the natural-gender override, each rule with its own drill rows">`
    + `<rect x="8" y="8" width="704" height="344" fill="${hin5Dc.white}" stroke="${hin5Dc.green}" stroke-width="2"/>`
    + `<text x="360" y="38" text-anchor="middle" font-size="17" font-weight="bold" fill="${hin5Dc.deep}" ${hin5Dhalo}>the six-rule gender engine — leans, never laws</text>`
    + `<rect x="40" y="60" width="320" height="82" fill="${hin5Dc.panel}" stroke="${hin5Dc.green}" stroke-width="2" rx="8"/>`
    + `<text x="200" y="86" text-anchor="middle" font-size="13" font-weight="bold" fill="${hin5Dc.deep}" ${hin5Dhalo}>R1 — the -ī ending leans feminine</text>`
    + `<text x="200" y="108" text-anchor="middle" font-size="14" fill="${hin5Dc.ink}" ${hin5Dhalo}>लड़की · नदी · रोटी — स्त्रीलिंग</text>`
    + `<text x="200" y="130" text-anchor="middle" font-size="11" fill="${hin5Dc.tealInk}" ${hin5Dhalo}>exceptions: पानी · पक्षी · माली (m)</text>`
    + `<rect x="380" y="60" width="320" height="82" fill="${hin5Dc.panel2}" stroke="${hin5Dc.amber}" stroke-width="2" rx="8"/>`
    + `<text x="540" y="86" text-anchor="middle" font-size="13" font-weight="bold" fill="${hin5Dc.amber}" ${hin5Dhalo}>R2 — the -ā ending leans masculine</text>`
    + `<text x="540" y="108" text-anchor="middle" font-size="14" fill="${hin5Dc.ink}" ${hin5Dhalo}>कमरा · दरवाज़ा · लड़का — पुल्लिंग</text>`
    + `<text x="540" y="130" text-anchor="middle" font-size="11" fill="${hin5Dc.tealInk}" ${hin5Dhalo}>exceptions: दवा · चिड़िया · भाषा (f)</text>`
    + `<rect x="40" y="152" width="320" height="82" fill="${hin5Dc.white}" stroke="${hin5Dc.teal}" stroke-width="2" rx="8"/>`
    + `<text x="200" y="178" text-anchor="middle" font-size="13" font-weight="bold" fill="${hin5Dc.tealInk}" ${hin5Dhalo}>R3 — the -an/-ant words lean masculine</text>`
    + `<text x="200" y="200" text-anchor="middle" font-size="14" fill="${hin5Dc.ink}" ${hin5Dhalo}>गाँव · कुआँ · विद्वान — पुल्लिंग</text>`
    + `<text x="200" y="222" text-anchor="middle" font-size="11" fill="${hin5Dc.tealInk}" ${hin5Dhalo}>the settlement and the learned world</text>`
    + `<rect x="380" y="152" width="320" height="82" fill="${hin5Dc.white}" stroke="${hin5Dc.lime}" stroke-width="2" rx="8"/>`
    + `<text x="540" y="178" text-anchor="middle" font-size="13" font-weight="bold" fill="${hin5Dc.deep}" ${hin5Dhalo}>R4 — loans: -a masculine, -ī feminine</text>`
    + `<text x="540" y="200" text-anchor="middle" font-size="14" fill="${hin5Dc.ink}" ${hin5Dhalo}>दरवाज़ा (m) · ज़िंदगी (f) · हवेली (f)</text>`
    + `<text x="540" y="222" text-anchor="middle" font-size="11" fill="${hin5Dc.tealInk}" ${hin5Dhalo}>the tail grants the class on arrival</text>`
    + `<rect x="40" y="244" width="320" height="82" fill="${hin5Dc.white}" stroke="${hin5Dc.orange}" stroke-width="2" rx="8"/>`
    + `<text x="200" y="270" text-anchor="middle" font-size="13" font-weight="bold" fill="${hin5Dc.orange}" ${hin5Dhalo}>R5 — the -at/-iyat route leans feminine</text>`
    + `<text x="200" y="292" text-anchor="middle" font-size="14" fill="${hin5Dc.ink}" ${hin5Dhalo}>ज़रूरत · मोहब्बत · विलायत — स्त्रीलिंग</text>`
    + `<text x="200" y="314" text-anchor="middle" font-size="11" fill="${hin5Dc.tealInk}" ${hin5Dhalo}>the Persian abstract-noun factory</text>`
    + `<rect x="380" y="244" width="320" height="82" fill="${hin5Dc.panel}" stroke="${hin5Dc.red}" stroke-width="2" rx="8"/>`
    + `<text x="540" y="270" text-anchor="middle" font-size="13" font-weight="bold" fill="${hin5Dc.red}" ${hin5Dhalo}>R6 — living beings take natural gender</text>`
    + `<text x="540" y="292" text-anchor="middle" font-size="14" fill="${hin5Dc.ink}" ${hin5Dhalo}>लड़की (f) · माली (m) · पक्षी (m)</text>`
    + `<text x="540" y="314" text-anchor="middle" font-size="11" fill="${hin5Dc.tealInk}" ${hin5Dhalo}>the override that beats every lean</text>`
    + `<text x="360" y="348" text-anchor="middle" font-size="12" fill="${hin5Dc.lime}" ${hin5Dhalo}>leans suggest, exceptions correct, nature overrides — the engine in one line</text>`
    + `</svg>`
}

function hin5DLadderSvg(): string {
  return `<svg viewBox="0 0 720 340" role="img" aria-label="The -ī and -ā ladders with exception trap-doors: the feminine-leaning ladder holding on ladki, nadi, roti, jheel with pani, pakshi, maali dropping through; the masculine-leaning ladder holding on kamra, darwaaza, ladka, sapna with davaa, chidiya, bhaasha dropping through">`
    + `<rect x="8" y="8" width="704" height="324" fill="${hin5Dc.white}" stroke="${hin5Dc.green}" stroke-width="2"/>`
    + `<text x="360" y="36" text-anchor="middle" font-size="16" font-weight="bold" fill="${hin5Dc.deep}" ${hin5Dhalo}>two ladders, six trap-doors</text>`
    + `<rect x="40" y="60" width="300" height="190" fill="${hin5Dc.panel}" stroke="${hin5Dc.green}" stroke-width="2.4" rx="10"/>`
    + `<text x="190" y="86" text-anchor="middle" font-size="14" font-weight="bold" fill="${hin5Dc.deep}" ${hin5Dhalo}>the -ī ladder — leaning feminine</text>`
    + `<text x="190" y="112" text-anchor="middle" font-size="13" fill="${hin5Dc.ink}" ${hin5Dhalo}>लड़की (girl) · नदी (river)</text>`
    + `<text x="190" y="134" text-anchor="middle" font-size="13" fill="${hin5Dc.ink}" ${hin5Dhalo}>रोटी (bread) · झील (lake)</text>`
    + `<text x="190" y="162" text-anchor="middle" font-size="12" fill="${hin5Dc.tealInk}" ${hin5Dhalo}>the lean holds: R1 fires, स्त्रीलिंग</text>`
    + `<rect x="60" y="180" width="260" height="52" fill="${hin5Dc.white}" stroke="${hin5Dc.red}" stroke-width="2" rx="6"/>`
    + `<text x="190" y="202" text-anchor="middle" font-size="12" font-weight="bold" fill="${hin5Dc.red}" ${hin5Dhalo}>trap-doors: पानी · पक्षी · माली</text>`
    + `<text x="190" y="222" text-anchor="middle" font-size="11" fill="${hin5Dc.tealInk}" ${hin5Dhalo}>-ī shapes that are MASCULINE</text>`
    + `<rect x="380" y="60" width="300" height="190" fill="${hin5Dc.panel2}" stroke="${hin5Dc.amber}" stroke-width="2.4" rx="10"/>`
    + `<text x="530" y="86" text-anchor="middle" font-size="14" font-weight="bold" fill="${hin5Dc.amber}" ${hin5Dhalo}>the -ā ladder — leaning masculine</text>`
    + `<text x="530" y="112" text-anchor="middle" font-size="13" fill="${hin5Dc.ink}" ${hin5Dhalo}>कमरा (room) · दरवाज़ा (door)</text>`
    + `<text x="530" y="134" text-anchor="middle" font-size="13" fill="${hin5Dc.ink}" ${hin5Dhalo}>लड़का (boy) · सपना (dream)</text>`
    + `<text x="530" y="162" text-anchor="middle" font-size="12" fill="${hin5Dc.tealInk}" ${hin5Dhalo}>the lean holds: R2 fires, पुल्लिंग</text>`
    + `<rect x="400" y="180" width="260" height="52" fill="${hin5Dc.white}" stroke="${hin5Dc.red}" stroke-width="2" rx="6"/>`
    + `<text x="530" y="202" text-anchor="middle" font-size="12" font-weight="bold" fill="${hin5Dc.red}" ${hin5Dhalo}>trap-doors: दवा · चिड़िया · भाषा</text>`
    + `<text x="530" y="222" text-anchor="middle" font-size="11" fill="${hin5Dc.tealInk}" ${hin5Dhalo}>-ā shapes that are FEMININE</text>`
    + `<text x="360" y="282" text-anchor="middle" font-size="13" fill="${hin5Dc.lime}" ${hin5Dhalo}>3 + 3 = 6 drilled exceptions: the trap-doors drop the lean\u2019s guess</text>`
    + `<text x="360" y="310" text-anchor="middle" font-size="12" fill="${hin5Dc.tealInk}" ${hin5Dhalo}>lean first, exception list second — one reflex, not two steps</text>`
    + `</svg>`
}

function hin5DBalanceSvg(): string {
  return `<svg viewBox="0 0 720 320" role="img" aria-label="The ten-word gender ledger as a balance: the masculine pan with ghar, kamra, darwaaza, ped, desh against the feminine pan with kitaab, chaay, mez, davaa, baat — five and five, the beam level">`
    + `<rect x="8" y="8" width="704" height="304" fill="${hin5Dc.white}" stroke="${hin5Dc.green}" stroke-width="2"/>`
    + `<text x="360" y="38" text-anchor="middle" font-size="16" font-weight="bold" fill="${hin5Dc.deep}" ${hin5Dhalo}>the 10-word ledger, weighed</text>`
    + `<line x1="150" y1="96" x2="570" y2="96" stroke="${hin5Dc.sep}" stroke-width="2.4"/>`
    + `<line x1="360" y1="96" x2="360" y2="220" stroke="${hin5Dc.amber}" stroke-width="2.4"/>`
    + `<line x1="260" y1="240" x2="460" y2="240" stroke="${hin5Dc.amber}" stroke-width="2.4"/>`
    + `<text x="360" y="266" text-anchor="middle" font-size="13" font-weight="bold" fill="${hin5Dc.amber}" ${hin5Dhalo}>5 = 5: the beam level</text>`
    + `<rect x="40" y="110" width="290" height="130" fill="${hin5Dc.panel}" stroke="${hin5Dc.green}" stroke-width="2" rx="8"/>`
    + `<text x="185" y="134" text-anchor="middle" font-size="13" font-weight="bold" fill="${hin5Dc.deep}" ${hin5Dhalo}>the masculine pan — पुल्लिंग</text>`
    + `<text x="185" y="158" text-anchor="middle" font-size="13" fill="${hin5Dc.ink}" ${hin5Dhalo}>घर (house) · कमरा (room)</text>`
    + `<text x="185" y="180" text-anchor="middle" font-size="13" fill="${hin5Dc.ink}" ${hin5Dhalo}>दरवाज़ा (door) · पेड़ (tree)</text>`
    + `<text x="185" y="202" text-anchor="middle" font-size="13" fill="${hin5Dc.ink}" ${hin5Dhalo}>देश (country)</text>`
    + `<text x="185" y="226" text-anchor="middle" font-size="11" fill="${hin5Dc.tealInk}" ${hin5Dhalo}>2 rows by the -ā lean, 3 by memory</text>`
    + `<rect x="390" y="110" width="290" height="130" fill="${hin5Dc.panel2}" stroke="${hin5Dc.teal}" stroke-width="2" rx="8"/>`
    + `<text x="535" y="134" text-anchor="middle" font-size="13" font-weight="bold" fill="${hin5Dc.tealInk}" ${hin5Dhalo}>the feminine pan — स्त्रीलिंग</text>`
    + `<text x="535" y="158" text-anchor="middle" font-size="13" fill="${hin5Dc.ink}" ${hin5Dhalo}>किताब (book) · चाय (tea)</text>`
    + `<text x="535" y="180" text-anchor="middle" font-size="13" fill="${hin5Dc.ink}" ${hin5Dhalo}>मेज़ (table) · दवा (medicine)</text>`
    + `<text x="535" y="202" text-anchor="middle" font-size="13" fill="${hin5Dc.ink}" ${hin5Dhalo}>बात (matter)</text>`
    + `<text x="535" y="226" text-anchor="middle" font-size="11" fill="${hin5Dc.tealInk}" ${hin5Dhalo}>1 row by the -āt lean, 1 exception, 3 by memory</text>`
    + `<text x="360" y="296" text-anchor="middle" font-size="12" fill="${hin5Dc.lime}" ${hin5Dhalo}>5 + 5 = 10 rows: the memory method\u2019s spine, both classes drilled as equals</text>`
    + `</svg>`
}

function hin5DOverrideSvg(): string {
  return `<svg viewBox="0 0 700 280" role="img" aria-label="The natural-gender override diagram: the ending lean entering the living-being gate and leaving overwritten where the body decides — ladki feminine, maali masculine, pakshi masculine">`
    + `<rect x="8" y="8" width="684" height="264" fill="${hin5Dc.white}" stroke="${hin5Dc.green}" stroke-width="2"/>`
    + `<text x="350" y="38" text-anchor="middle" font-size="16" font-weight="bold" fill="${hin5Dc.deep}" ${hin5Dhalo}>R6 — the living-being gate</text>`
    + `<rect x="40" y="70" width="180" height="70" fill="${hin5Dc.panel}" stroke="${hin5Dc.amber}" stroke-width="2.4" rx="8"/>`
    + `<text x="130" y="100" text-anchor="middle" font-size="13" font-weight="bold" fill="${hin5Dc.amber}" ${hin5Dhalo}>the ending\u2019s lean</text>`
    + `<text x="130" y="124" text-anchor="middle" font-size="12" fill="${hin5Dc.ink}" ${hin5Dhalo}>-ī says feminine</text>`
    + `<line x1="220" y1="105" x2="270" y2="105" stroke="${hin5Dc.green}" stroke-width="2.4"/>`
    + `<text x="245" y="96" text-anchor="middle" font-size="11" fill="${hin5Dc.tealInk}" ${hin5Dhalo}>enters</text>`
    + `<rect x="272" y="66" width="180" height="78" fill="${hin5Dc.panel2}" stroke="${hin5Dc.red}" stroke-width="2.4" rx="8"/>`
    + `<text x="362" y="96" text-anchor="middle" font-size="13" font-weight="bold" fill="${hin5Dc.red}" ${hin5Dhalo}>R6 — is it alive?</text>`
    + `<text x="362" y="120" text-anchor="middle" font-size="12" fill="${hin5Dc.ink}" ${hin5Dhalo}>a person, a bird, a being</text>`
    + `<text x="362" y="138" text-anchor="middle" font-size="11" fill="${hin5Dc.tealInk}" ${hin5Dhalo}>nature decides first</text>`
    + `<line x1="452" y1="105" x2="502" y2="105" stroke="${hin5Dc.green}" stroke-width="2.4"/>`
    + `<text x="477" y="96" text-anchor="middle" font-size="11" fill="${hin5Dc.tealInk}" ${hin5Dhalo}>leaves</text>`
    + `<rect x="504" y="60" width="170" height="90" fill="${hin5Dc.white}" stroke="${hin5Dc.deep}" stroke-width="2.4" rx="8"/>`
    + `<text x="589" y="84" text-anchor="middle" font-size="12" font-weight="bold" fill="${hin5Dc.deep}" ${hin5Dhalo}>लड़की — the girl</text>`
    + `<text x="589" y="104" text-anchor="middle" font-size="12" fill="${hin5Dc.ink}" ${hin5Dhalo}>feminine — nature</text>`
    + `<text x="589" y="122" text-anchor="middle" font-size="12" fill="${hin5Dc.ink}" ${hin5Dhalo}>agrees with the lean</text>`
    + `<text x="589" y="142" text-anchor="middle" font-size="11" fill="${hin5Dc.tealInk}" ${hin5Dhalo}>no conflict</text>`
    + `<rect x="120" y="176" width="220" height="60" fill="${hin5Dc.white}" stroke="${hin5Dc.deep}" stroke-width="2.4" rx="8"/>`
    + `<text x="230" y="200" text-anchor="middle" font-size="12" font-weight="bold" fill="${hin5Dc.deep}" ${hin5Dhalo}>माली — the gardener</text>`
    + `<text x="230" y="222" text-anchor="middle" font-size="12" fill="${hin5Dc.ink}" ${hin5Dhalo}>MASCULINE — nature overrules -ī</text>`
    + `<rect x="370" y="176" width="220" height="60" fill="${hin5Dc.white}" stroke="${hin5Dc.deep}" stroke-width="2.4" rx="8"/>`
    + `<text x="480" y="200" text-anchor="middle" font-size="12" font-weight="bold" fill="${hin5Dc.deep}" ${hin5Dhalo}>पक्षी — the bird</text>`
    + `<text x="480" y="222" text-anchor="middle" font-size="12" fill="${hin5Dc.ink}" ${hin5Dhalo}>MASCULINE — nature overrules -ī</text>`
    + `<text x="350" y="258" text-anchor="middle" font-size="12" fill="${hin5Dc.lime}" ${hin5Dhalo}>person and bird beat vowel: two of the -ī exceptions are R6\u2019s own work</text>`
    + `</svg>`
}

function hin5DDecisionFlowSvg(): string {
  return `<svg viewBox="0 0 720 440" role="img" aria-label="The gender-decision flow: nature first, then the ending leans R1 R2 R5 R3 R4, then the ledger memory, with the exception check attached to the -ī and -ā gates">`
    + `<rect x="8" y="8" width="704" height="424" fill="${hin5Dc.white}" stroke="${hin5Dc.green}" stroke-width="2"/>`
    + `<text x="360" y="34" text-anchor="middle" font-size="16" font-weight="bold" fill="${hin5Dc.deep}" ${hin5Dhalo}>the decision order — one pass, exam speed</text>`
    + `<rect x="40" y="52" width="300" height="40" fill="${hin5Dc.panel}" stroke="${hin5Dc.red}" stroke-width="2" rx="8"/>`
    + `<text x="190" y="77" text-anchor="middle" font-size="13" font-weight="bold" fill="${hin5Dc.red}" ${hin5Dhalo}>1. a living being? → R6 natural gender</text>`
    + `<rect x="420" y="52" width="260" height="40" fill="${hin5Dc.white}" stroke="${hin5Dc.deep}" stroke-width="2" rx="8"/>`
    + `<text x="550" y="71" text-anchor="middle" font-size="12" fill="${hin5Dc.ink}" ${hin5Dhalo}>लड़की f · माली m · पक्षी m · चिड़िया f</text>`
    + `<text x="550" y="87" text-anchor="middle" font-size="10" fill="${hin5Dc.tealInk}" ${hin5Dhalo}>the body decides, the ending waits</text>`
    + `<rect x="40" y="112" width="300" height="40" fill="${hin5Dc.panel}" stroke="${hin5Dc.green}" stroke-width="2" rx="8"/>`
    + `<text x="190" y="137" text-anchor="middle" font-size="13" font-weight="bold" fill="${hin5Dc.deep}" ${hin5Dhalo}>2. final -ī? → R1 feminine</text>`
    + `<rect x="420" y="112" width="260" height="40" fill="${hin5Dc.white}" stroke="${hin5Dc.red}" stroke-width="2" rx="8"/>`
    + `<text x="550" y="131" text-anchor="middle" font-size="12" fill="${hin5Dc.ink}" ${hin5Dhalo}>लड़की · नदी · रोटी · झील — स्त्रीलिंग</text>`
    + `<text x="550" y="147" text-anchor="middle" font-size="10" fill="${hin5Dc.tealInk}" ${hin5Dhalo}>check the exceptions: पानी · पक्षी · माली</text>`
    + `<rect x="40" y="172" width="300" height="40" fill="${hin5Dc.panel2}" stroke="${hin5Dc.amber}" stroke-width="2" rx="8"/>`
    + `<text x="190" y="197" text-anchor="middle" font-size="13" font-weight="bold" fill="${hin5Dc.amber}" ${hin5Dhalo}>3. final -ā? → R2 masculine</text>`
    + `<rect x="420" y="172" width="260" height="40" fill="${hin5Dc.white}" stroke="${hin5Dc.red}" stroke-width="2" rx="8"/>`
    + `<text x="550" y="191" text-anchor="middle" font-size="12" fill="${hin5Dc.ink}" ${hin5Dhalo}>कमरा · दरवाज़ा · लड़का · सपना — पुल्लिंग</text>`
    + `<text x="550" y="207" text-anchor="middle" font-size="10" fill="${hin5Dc.tealInk}" ${hin5Dhalo}>check the exceptions: दवा · चिड़िया · भाषा</text>`
    + `<rect x="40" y="232" width="300" height="40" fill="${hin5Dc.white}" stroke="${hin5Dc.orange}" stroke-width="2" rx="8"/>`
    + `<text x="190" y="257" text-anchor="middle" font-size="13" font-weight="bold" fill="${hin5Dc.orange}" ${hin5Dhalo}>4. final -at/-iyat? → R5 feminine</text>`
    + `<rect x="420" y="232" width="260" height="40" fill="${hin5Dc.white}" stroke="${hin5Dc.teal}" stroke-width="2" rx="8"/>`
    + `<text x="550" y="251" text-anchor="middle" font-size="12" fill="${hin5Dc.ink}" ${hin5Dhalo}>ज़रूरत · मोहब्बत · विलायत — स्त्रीलिंग</text>`
    + `<text x="550" y="267" text-anchor="middle" font-size="10" fill="${hin5Dc.tealInk}" ${hin5Dhalo}>the Persian abstract-noun route</text>`
    + `<rect x="40" y="292" width="300" height="40" fill="${hin5Dc.white}" stroke="${hin5Dc.lime}" stroke-width="2" rx="8"/>`
    + `<text x="190" y="317" text-anchor="middle" font-size="13" font-weight="bold" fill="${hin5Dc.deep}" ${hin5Dhalo}>5. -an/-ant? → R3 masculine</text>`
    + `<rect x="420" y="292" width="260" height="40" fill="${hin5Dc.white}" stroke="${hin5Dc.teal}" stroke-width="2" rx="8"/>`
    + `<text x="550" y="311" text-anchor="middle" font-size="12" fill="${hin5Dc.ink}" ${hin5Dhalo}>गाँव · कुआँ · विद्वान · धन — पुल्लिंग</text>`
    + `<text x="550" y="327" text-anchor="middle" font-size="10" fill="${hin5Dc.tealInk}" ${hin5Dhalo}>loans: -a masculine, -ī feminine (R4)</text>`
    + `<rect x="40" y="352" width="300" height="40" fill="${hin5Dc.panel}" stroke="${hin5Dc.deep}" stroke-width="2" rx="8"/>`
    + `<text x="190" y="377" text-anchor="middle" font-size="13" font-weight="bold" fill="${hin5Dc.deep}" ${hin5Dhalo}>6. no route? → the ledger remembers</text>`
    + `<rect x="420" y="352" width="260" height="40" fill="${hin5Dc.white}" stroke="${hin5Dc.deep}" stroke-width="2" rx="8"/>`
    + `<text x="550" y="371" text-anchor="middle" font-size="12" fill="${hin5Dc.ink}" ${hin5Dhalo}>घर m · पेड़ m · देश m · किताब f · चाय f · मेज़ f</text>`
    + `<text x="550" y="387" text-anchor="middle" font-size="10" fill="${hin5Dc.tealInk}" ${hin5Dhalo}>memory fills every gap the shapes leave</text>`
    + `<text x="360" y="416" text-anchor="middle" font-size="12" fill="${hin5Dc.lime}" ${hin5Dhalo}>nature → lean → exception → ledger: no step overrides an earlier one</text>`
    + `</svg>`
}

function hin5DSorterSvg(): string {
  return `<svg viewBox="0 0 700 260" role="img" aria-label="The exception sorter: two trays holding the three -ī masculines pani, pakshi, maali and the three -ā feminines davaa, chidiya, bhaasha, each with its gloss and its agreeing frame">`
    + `<rect x="8" y="8" width="684" height="244" fill="${hin5Dc.white}" stroke="${hin5Dc.green}" stroke-width="2"/>`
    + `<text x="350" y="36" text-anchor="middle" font-size="15" font-weight="bold" fill="${hin5Dc.deep}" ${hin5Dhalo}>the exception sorter — 3 + 3 = 6 rows</text>`
    + `<text x="180" y="64" text-anchor="middle" font-size="12" fill="${hin5Dc.tealInk}" ${hin5Dhalo}>the -ī tray — MASCULINE</text>`
    + `<text x="520" y="64" text-anchor="middle" font-size="12" fill="${hin5Dc.tealInk}" ${hin5Dhalo}>the -ā tray — FEMININE</text>`
    + `<rect x="40" y="76" width="280" height="42" fill="${hin5Dc.panel}" stroke="${hin5Dc.red}" stroke-width="2" rx="6"/>`
    + `<text x="180" y="94" text-anchor="middle" font-size="13" font-weight="bold" fill="${hin5Dc.red}" ${hin5Dhalo}>पानी — water</text>`
    + `<text x="180" y="112" text-anchor="middle" font-size="11" fill="${hin5Dc.tealInk}" ${hin5Dhalo}>पानी ठंडा है — the masculine tag</text>`
    + `<rect x="380" y="76" width="280" height="42" fill="${hin5Dc.panel2}" stroke="${hin5Dc.deep}" stroke-width="2" rx="6"/>`
    + `<text x="520" y="94" text-anchor="middle" font-size="13" font-weight="bold" fill="${hin5Dc.deep}" ${hin5Dhalo}>दवा — medicine (also in the ledger)</text>`
    + `<text x="520" y="112" text-anchor="middle" font-size="11" fill="${hin5Dc.tealInk}" ${hin5Dhalo}>दवा अच्छी है — the feminine tag</text>`
    + `<rect x="40" y="126" width="280" height="42" fill="${hin5Dc.panel}" stroke="${hin5Dc.red}" stroke-width="2" rx="6"/>`
    + `<text x="180" y="144" text-anchor="middle" font-size="13" font-weight="bold" fill="${hin5Dc.red}" ${hin5Dhalo}>पक्षी — bird</text>`
    + `<text x="180" y="162" text-anchor="middle" font-size="11" fill="${hin5Dc.tealInk}" ${hin5Dhalo}>पक्षी उड़ता है — R6\u2019s nature call</text>`
    + `<rect x="380" y="126" width="280" height="42" fill="${hin5Dc.panel2}" stroke="${hin5Dc.deep}" stroke-width="2" rx="6"/>`
    + `<text x="520" y="144" text-anchor="middle" font-size="13" font-weight="bold" fill="${hin5Dc.deep}" ${hin5Dhalo}>चिड़िया — the small bird</text>`
    + `<text x="520" y="162" text-anchor="middle" font-size="11" fill="${hin5Dc.tealInk}" ${hin5Dhalo}>चिड़िया गाती है — nature\u2019s own pair</text>`
    + `<rect x="40" y="176" width="280" height="42" fill="${hin5Dc.panel}" stroke="${hin5Dc.red}" stroke-width="2" rx="6"/>`
    + `<text x="180" y="194" text-anchor="middle" font-size="13" font-weight="bold" fill="${hin5Dc.red}" ${hin5Dhalo}>माली — gardener</text>`
    + `<text x="180" y="212" text-anchor="middle" font-size="11" fill="${hin5Dc.tealInk}" ${hin5Dhalo}>माली काम करता है — a person, masculine</text>`
    + `<rect x="380" y="176" width="280" height="42" fill="${hin5Dc.panel2}" stroke="${hin5Dc.deep}" stroke-width="2" rx="6"/>`
    + `<text x="520" y="194" text-anchor="middle" font-size="13" font-weight="bold" fill="${hin5Dc.deep}" ${hin5Dhalo}>भाषा — language</text>`
    + `<text x="520" y="212" text-anchor="middle" font-size="11" fill="${hin5Dc.tealInk}" ${hin5Dhalo}>भाषा सुंदर है — the feminine tag</text>`
    + `<text x="350" y="240" text-anchor="middle" font-size="12" fill="${hin5Dc.lime}" ${hin5Dhalo}>six closed rows, drilled with their agreeing frames — never guessed, always remembered</text>`
    + `</svg>`
}

function hin5DLedgerTableSvg(): string {
  return `<svg viewBox="0 0 700 300" role="img" aria-label="The ten-word ledger table-figure: the masculine column ghar, kamra, darwaaza, ped, desh beside the feminine column kitaab, chaay, mez, davaa, baat, each row with its gloss">`
    + `<rect x="8" y="8" width="684" height="284" fill="${hin5Dc.white}" stroke="${hin5Dc.green}" stroke-width="2"/>`
    + `<text x="350" y="36" text-anchor="middle" font-size="15" font-weight="bold" fill="${hin5Dc.deep}" ${hin5Dhalo}>the ledger, tabulated — 5 + 5 = 10</text>`
    + `<text x="185" y="62" text-anchor="middle" font-size="13" font-weight="bold" fill="${hin5Dc.deep}" ${hin5Dhalo}>पुल्लिंग — the masculine five</text>`
    + `<text x="515" y="62" text-anchor="middle" font-size="13" font-weight="bold" fill="${hin5Dc.tealInk}" ${hin5Dhalo}>स्त्रीलिंग — the feminine five</text>`
    + `<rect x="40" y="74" width="290" height="36" fill="${hin5Dc.panel}" stroke="${hin5Dc.green}" stroke-width="2" rx="6"/>`
    + `<text x="185" y="97" text-anchor="middle" font-size="13" fill="${hin5Dc.ink}" ${hin5Dhalo}>घर — the house (m)</text>`
    + `<rect x="370" y="74" width="290" height="36" fill="${hin5Dc.panel2}" stroke="${hin5Dc.teal}" stroke-width="2" rx="6"/>`
    + `<text x="515" y="97" text-anchor="middle" font-size="13" fill="${hin5Dc.ink}" ${hin5Dhalo}>किताब — the book (f)</text>`
    + `<rect x="40" y="114" width="290" height="36" fill="${hin5Dc.panel}" stroke="${hin5Dc.green}" stroke-width="2" rx="6"/>`
    + `<text x="185" y="137" text-anchor="middle" font-size="13" fill="${hin5Dc.ink}" ${hin5Dhalo}>कमरा — the room (m, the -ā lean)</text>`
    + `<rect x="370" y="114" width="290" height="36" fill="${hin5Dc.panel2}" stroke="${hin5Dc.teal}" stroke-width="2" rx="6"/>`
    + `<text x="515" y="137" text-anchor="middle" font-size="13" fill="${hin5Dc.ink}" ${hin5Dhalo}>चाय — the tea (f)</text>`
    + `<rect x="40" y="154" width="290" height="36" fill="${hin5Dc.panel}" stroke="${hin5Dc.green}" stroke-width="2" rx="6"/>`
    + `<text x="185" y="177" text-anchor="middle" font-size="13" fill="${hin5Dc.ink}" ${hin5Dhalo}>दरवाज़ा — the door (m, the -ā lean)</text>`
    + `<rect x="370" y="154" width="290" height="36" fill="${hin5Dc.panel2}" stroke="${hin5Dc.teal}" stroke-width="2" rx="6"/>`
    + `<text x="515" y="177" text-anchor="middle" font-size="13" fill="${hin5Dc.ink}" ${hin5Dhalo}>मेज़ — the table (f)</text>`
    + `<rect x="40" y="194" width="290" height="36" fill="${hin5Dc.panel}" stroke="${hin5Dc.green}" stroke-width="2" rx="6"/>`
    + `<text x="185" y="217" text-anchor="middle" font-size="13" fill="${hin5Dc.ink}" ${hin5Dhalo}>पेड़ — the tree (m)</text>`
    + `<rect x="370" y="194" width="290" height="36" fill="${hin5Dc.panel2}" stroke="${hin5Dc.red}" stroke-width="2" rx="6"/>`
    + `<text x="515" y="217" text-anchor="middle" font-size="13" fill="${hin5Dc.ink}" ${hin5Dhalo}>दवा — the medicine (f, the -ā exception)</text>`
    + `<rect x="40" y="234" width="290" height="36" fill="${hin5Dc.panel}" stroke="${hin5Dc.green}" stroke-width="2" rx="6"/>`
    + `<text x="185" y="257" text-anchor="middle" font-size="13" fill="${hin5Dc.ink}" ${hin5Dhalo}>देश — the country (m)</text>`
    + `<rect x="370" y="234" width="290" height="36" fill="${hin5Dc.panel2}" stroke="${hin5Dc.teal}" stroke-width="2" rx="6"/>`
    + `<text x="515" y="257" text-anchor="middle" font-size="13" fill="${hin5Dc.ink}" ${hin5Dhalo}>बात — the matter (f, the -āt lean)</text>`
    + `<text x="350" y="286" text-anchor="middle" font-size="12" fill="${hin5Dc.lime}" ${hin5Dhalo}>the echo row: दवा carries the SAME feminine gender in the ledger and the exception tray</text>`
    + `</svg>`
}

export const lessonHin504: Lesson = {
  id: 'hin-gender-memory-method',
  number: '5.4',
  title: 'The Gender Memory Method',
  concepts: [
    'the six gender leans R1-R6',
    'the 10-word gender ledger',
    'the 3 + 3 honest exceptions',
    'natural gender — the living override',
    'the decision order: nature, lean, exception, ledger',
    'स्त्रीलिंग and पुल्लिंग at exam speed',
  ],
  objectives: [
    'apply the six leans R1-R6 to any new noun and call its gender with the rule named',
    'carry the 10-word ledger (5 masculine, 5 feminine) as the method\u2019s memory spine',
    'name the 3 + 3 honest exceptions and refuse the endings-are-laws trap',
    'override the leans with natural gender (R6) wherever a living being appears',
    'run the decision order — nature, lean, exception, ledger — on unseen words at exam speed',
  ],
  prerequisites: ['hin-genders-logic'],
  sources: ['hin-ch05-ground'],
  blocks: [
    { kind: 'heading', text: 'A Grammar That Guesses Well' },
    { kind: 'para', text: 'Chapter 2 built the gender engine and chapter 4 put it to work; this lesson makes its fastest decision automatic. Every Hindi noun stands in one of two classes — पुल्लिंग (pull-ling, the masculine) or स्त्रीलिंग (stri-ling, the feminine) — and every adjective, every past-tense verb, every plural shape leans on that call (लड़का पढ़ता है versus लड़की पढ़ती है — one letter of agreement, the whole sentence\u2019s grammar tilting). At reading speed there is no time to look each noun up, so the language offers something better than a dictionary: a set of ENDING LEANS — झुकाव (jhukaav, the lean) — shapes that suggest a gender strongly enough to carry exam speed, plus one override for living beings, six memorised exceptions, and one ten-word ledger that anchors the whole method. The lesson\u2019s promise is exact: a learner who carries the six leans and the ledger can make the gender call on a word they have never seen, be right most of the time, and — just as important — know precisely when to distrust themselves.' },
    { kind: 'para', text: 'The drill census is deliberately small, like every census in this chapter. Six rules — R1 to R6 — carry the leans: the -ī ending leaning feminine (R1), the -ā ending leaning masculine (R2), the -an/-ant shapes leaning masculine (R3), the loan words arriving -a masculine and -ī feminine (R4), the Persian -at/-iyat route leaning feminine (R5), and living beings taking their natural gender over any ending (R6). Ten ledger words anchor the memory: घर, कमरा, दरवाज़ा, पेड़, देश on the masculine pan; किताब, चाय, मेज़, दवा, बात on the feminine pan — 5 + 5 = 10 rows, the balance the method is built around. And six honest exceptions keep the method truthful: three -ī words that are masculine (पानी, पक्षी, माली) and three -ā words that are feminine (दवा, चिड़िया, भाषा) — 3 + 3 = 6 rows, closed and drilled. Six leans, ten ledger words, six exceptions: the whole memory method, and each rule below is drilled with its own three examples and three drill words so the reflex, not the reference card, does the work.' },
    { kind: 'callout', tone: 'definition', title: 'The memory method, stated once', text: 'Nature first (R6): a living being takes its natural gender. Lean second (R1-R5): the ending suggests — -ī feminine, -ā masculine, -an/-ant masculine, loans -a masculine and -ī feminine, -at/-iyat feminine. Exception third: the six memorised counter-rows (पानी, पक्षी, माली, दवा, चिड़िया, भाषा) beat the lean. Ledger last: when no rule reaches the shape, the ten-word ledger remembers the call. The order never changes, and no step overrides an earlier one — nature beats lean, exception beats lean, memory fills the gaps.' },
    { kind: 'terms', items: [
      { term: 'स्त्रीलिंग / पुल्लिंग', def: 'stri-ling — the feminine gender; pull-ling — the masculine gender. Hindi\u2019s two noun classes, met in chapter 2 and recalled here by lean: every adjective and past-tense verb in the sentence carries the class\u2019s tag.' },
      { term: 'the lean (झुकाव)', def: 'an ending\u2019s suggestion of gender — R1\u2019s -ī leans feminine, R2\u2019s -ā leans masculine — a strong bias, never a law; the six exceptions exist precisely to keep the bias honest.' },
      { term: 'the gender ledger', def: 'the ten drilled words — घर, कमरा, दरवाज़ा, पेड़, देश (m); किताब, चाय, मेज़, दवा, बात (f) — 5 + 5 = 10 rows carried cold, the method\u2019s memory spine.' },
      { term: 'honest exception', def: 'a word that runs against its ending\u2019s lean and is memorised as such — the three -ī masculines (पानी water, पक्षी bird, माली gardener) and the three -ā feminines (दवा medicine, चिड़िया bird, भाषा language).' },
      { term: 'natural gender (R6)', def: 'the living override: beings whose sex the language marks take the gender their body names — लड़की f, माली m — regardless of the ending; the rule that explains why two of the -ī exceptions are masculine.' },
      { term: 'the memory method', def: 'the three-layer decision this lesson drills: leans first, exceptions corrected, ledger carried — nature, lean, exception, ledger, in that order, every noun, exam speed.' },
    ] },
    { kind: 'figure', caption: 'The six-rule gender engine — the five ending leans (R1-R5) beside the natural-gender override (R6), each rule shown with its own drill rows; leans suggest, exceptions correct, nature overrides.', svg: hin5DEngineSvg() },
    { kind: 'heading', text: 'The Six Leans, Rule by Rule' },
    { kind: 'para', text: 'R1 — the -ī ending leans feminine. The proof row: लड़की (ladki, the girl), नदी (nadi, the river), रोटी (roti, the bread) — three of the most frequent nouns in the language, all feminine, all closing in the long ी matra, the same stroke that closes स्त्री itself. Drill the lean on three more: झील (jheel, the lake), कहानी (kahaani, the story), गाड़ी (gaadi, the vehicle) — feminine, feminine, feminine, the lean holding at full rate. The grammar confirms at speed: नदी बहती है (the river flows — the feminine tag riding the verb), कहानी छोटी है (the story is short — the adjective agreeing). The exam\u2019s two-second rule: see the ी, lean feminine, then run the six-word exception check once (पानी, पक्षी, माली among them) and commit. The lean is not a law — this very paragraph\u2019s neighbour meets its honest exceptions — but as a first guess it wins far more often than a coin toss, and the drills are chosen so the exception check becomes part of the lean itself: one reflex, not two steps.' },
    { kind: 'para', text: 'R2 — the -ā ending leans masculine. The proof row: कमरा (kamra, the room), दरवाज़ा (darwaaza, the door), लड़का (ladka, the boy) — the closing ा stroke waving the masculine flag across the house\u2019s whole vocabulary. Drill three more: सपना (sapna, the dream), पहाड़ (pahaad, the mountain), क़िस्सा (qissa, the tale) — masculine, masculine, masculine, and notice two of the three are themselves loan arrivals priced by R4 below. The grammar confirms: कमरा बड़ा है (the room is big — the masculine आ tag on the adjective), दरवाज़ा खुला है (the door is open). And the same stroke hides the trap: दवा, चिड़िया and भाषा end in the identical ा shape and are FEMININE — the three drilled counter-rows that stop the lean from becoming a law. The -ā lean is the most productive masculine route in the language, which is exactly why its three exceptions are set as exam traps: the bigger the lean, the harder the counter-row falls, and the more the drilled list earns its keep.' },
    { kind: 'figure', caption: 'The -ī and -ā ladders with their exception trap-doors — the feminine-leaning ladder holding on लड़की, नदी, रोटी, झील while पानी, पक्षी, माली drop through; the masculine-leaning ladder holding on कमरा, दरवाज़ा, लड़का, सपना while दवा, चिड़िया, भाषा drop through: 3 + 3 = 6 drilled counter-rows.', svg: hin5DLadderSvg() },
    { kind: 'para', text: 'R3 — the -an and -ant shapes lean masculine. The proof row: गाँव (gaon, the village), कुआँ (kuaan, the well), विद्वान (vidvaan, the scholar) — the nasal ँ and the -ant tail leaning masculine across the settlement\u2019s and the learned world\u2019s nouns. Drill three more: धन (dhan, wealth), वचन (vachan, the promise), भवन (bhavan, the mansion) — all masculine, the bias inherited from Sanskrit\u2019s -ant stems and carried forward wholesale. The grammar confirms: गाँव सुंदर है (the village is beautiful — the masculine adjective tail). The lean\u2019s honest limit shows right here: दुकान (the shop) wears an -ān-looking tail yet stands FEMININE — an Arabic arrival whose shape tempts R3 and whose call is simply remembered. The lesson refuses to pretend the leans are laws; it drills the check instead, and दुकान joins the family of words the ledger habit covers without ceremony. Read the whole tail before leaning: -an and -ant lean masculine, but a tail that merely ends in t is not R3\u2019s business at all.' },
    { kind: 'para', text: 'R4 — loans arrive gendered by their tail: -a masculine, -ī feminine. The proof row: दरवाज़ा (the Persian door that walked in masculine), क़िस्सा (the Arabic-Persian tale, masculine), ज़िंदगी (the Persian life, feminine) — three arrivals that took Hindi\u2019s gender market by their final vowel. Drill three more: हवेली (haveli, the mansion — feminine by its ī), मजबूरी (majboori, the compulsion — feminine), दरिया (dariya, the river — masculine by its ā). The pattern explains why the modern floor\u2019s loans settle so smoothly: the tail lean gives each arrival an instant grammatical home — 5.2\u2019s कम्प्यूटर masculine family, 5.2\u2019s बस feminine by its shape neighbourhood — and the agreement engine starts agreeing from the first sentence. A loan\u2019s gender is not negotiated in committee; it is read off the tail, the same read the tadbhava stock has been giving the language for a thousand years, which is why R4 feels less like a rule and more like the house\u2019s oldest habit wearing a new badge.' },
    { kind: 'para', text: 'R5 — the Persian -at and -iyat route leans feminine. The proof row: ज़रूरत (zaroorat, the necessity), मोहब्बत (mohabbat, the love), विलायत (vilaayat, the foreign land) — the Arabic-Persian abstract tail landing in Hindi as one of the most dependable feminine factories in the language. Drill three more: शरारत (sharaarat, the mischief), हकीकत (hakeekat, the truth), क़यामत (qayaamat, the day of judgement) — feminine, feminine, feminine. The grammar confirms: मोहब्बत सच्ची है (the love is true — the feminine tag riding the adjective). The shelf extends for pages — हालत (the condition), शिकायत (the complaint), इबादत (the worship) — every one feminine, which is why the route earns its own rule rather than a footnote. And the ledger\u2019s बात (the matter) rhymes with the same -āt shape and is feminine too: the route\u2019s lean explains the ledger\u2019s row for free, one of those small agreements that make the method feel less invented and more remembered.' },
    { kind: 'derivation', title: 'Derive the gender of one unseen word: ज़रूरत', statement: 'Run the method\u2019s full order — nature, lean, exception, ledger — on a word the learner has never met: ज़रूरत (zaroorat, the necessity).', steps: [
      { label: 'Nature first (R6)', explanation: 'ज़रूरत names no living being — a necessity is an abstraction — so the natural-gender override does not fire, and the endings get their turn.' },
      { label: 'The lean (R5)', explanation: 'The word closes in -at, the Persian abstract route — the route leans feminine, and the shelf confirms the bias: मोहब्बत, हकीकत, इबादत all feminine.' },
      { label: 'The exception check', explanation: 'The six memorised counter-rows are all -ī or -ā words — पानी, पक्षी, माली, दवा, चिड़िया, भाषा — so no exception stands against the -at lean.' },
      { label: 'The ledger check', explanation: 'The ledger\u2019s nearest row is बात (f), which rhymes with the same -āt shape — the memory supports the lean and never contradicts it.' },
      { label: 'The call', explanation: 'Feminine, with the grammar to confirm: ज़रूरत है (it is a necessity), बड़ी ज़रूरत (a great necessity) — the feminine tag riding the adjective in the open.' },
    ], result: 'ज़रूरत — feminine: nature silent, the -at lean (R5) unopposed, no exception standing, the ledger agreeing — the method\u2019s full order run on one unseen word, every step named.' },
    { kind: 'formula', name: 'The memory method\u2019s decision order', latex: '\\text{call} = \\text{nature (R6)} \\Rightarrow \\text{lean (R1-R5)} \\Rightarrow \\text{exception check} \\Rightarrow \\text{ledger memory}', note: 'the order is strict: nature beats lean (माली masculine despite -ī), exceptions beat leans (पानी masculine despite -ī; दवा feminine despite -ā), and the ledger fills every shape the routes do not reach (किताब, चाय, मेज़) — one pass, four stations, exam speed' },
    { kind: 'heading', text: 'The Ledger and the Exceptions' },
    { kind: 'para', text: 'The ledger is the method\u2019s spine: ten words, five and five, chosen because they are everywhere — the house\u2019s own words, met daily, carried cold. The masculine pan: घर (ghar, the house), कमरा (kamra, the room), दरवाज़ा (darwaaza, the door), पेड़ (ped, the tree), देश (desh, the country) — five rows of which two ride the -ā lean (कमरा, दरवाज़ा) and three are carried by memory alone (घर, पेड़, देश — their final consonants offer no route at all). The feminine pan: किताब (kitaab, the book), चाय (chaay, the tea), मेज़ (mez, the table), दवा (davaa, the medicine), बात (baat, the matter) — five rows of which बात\u2019s -āt shape rides R5\u2019s route family, दवा is the priced -ā exception, and किताब, चाय, मेज़ are remembered outright (the -āb, -āy and -ez shapes offer no route either). The balance is the point: 5 = 5, no pan heavier, the two classes drilled as equals so the learner\u2019s ear never tips toward one gender as the default.' },
    { kind: 'figure', caption: 'The ten-word gender ledger as a balance — the masculine pan (घर, कमरा, दरवाज़ा, पेड़, देश) against the feminine pan (किताब, चाय, मेज़, दवा, बात): five and five, 5 + 5 = 10, the method\u2019s level beam with each row\u2019s pricing named beneath its pan.', svg: hin5DBalanceSvg() },
    { kind: 'table', caption: 'The ten-word gender ledger — the memory method\u2019s drilled spine, five masculine rows and five feminine rows, each priced by its lean or by memory.', head: ['ledger word', 'gender', 'gloss', 'priced by'], rows: [
      ['घर', 'पुल्लिंग (m)', 'house', 'memory — the final consonant offers no route'],
      ['कमरा', 'पुल्लिंग (m)', 'room', 'R2 — the -ā lean'],
      ['दरवाज़ा', 'पुल्लिंग (m)', 'door', 'R2 — the -ā lean (a Persian arrival, R4\u2019s -a row too)'],
      ['पेड़', 'पुल्लिंग (m)', 'tree', 'memory — no ending route'],
      ['देश', 'पुल्लिंग (m)', 'country', 'memory — no ending route'],
      ['किताब', 'स्त्रीलिंग (f)', 'book', 'memory — the -āb shape offers no route'],
      ['चाय', 'स्त्रीलिंग (f)', 'tea', 'memory — the -āy shape offers no route'],
      ['मेज़', 'स्त्रीलिंग (f)', 'table', 'memory — the -ez shape offers no route'],
      ['दवा', 'स्त्रीलिंग (f)', 'medicine', 'the priced exception — feminine against R2\u2019s -ā lean'],
      ['बात', 'स्त्रीलिंग (f)', 'matter', 'R5\u2019s route family — the -āt shape leaning feminine'],
    ] },
    { kind: 'para', text: 'Now the honest half of the method: the exceptions, EXACTLY three against each lean. The -ī exceptions are masculine — पानी (paani, the water), पक्षी (pakshi, the bird), माली (maali, the gardener) — three words wearing the feminine-leaning ी stroke and standing masculine in every sentence they enter (पानी ठंडा है — the water is cold, the adjective carrying the masculine tag; पक्षी उड़ता है — the bird flies, the verb agreeing masculine). The -ā exceptions are feminine — दवा (davaa, the medicine), चिड़िया (chidiya, the small bird), भाषा (bhaasha, the language) — three words wearing the masculine-leaning ा stroke and standing feminine (दवा अच्छी है — the medicine is good; भाषा सुंदर है — the language is beautiful, both tags feminine). 3 + 3 = 6 rows: small enough to memorise in one sitting, and exactly the rows the exam papers set as one-mark traps. Notice what the exceptions are NOT: not a licence to guess, not a hint that the leans are negotiable — they are a closed list, six words, carried like the ledger, drilled with their agreeing frames so the counter-call is heard in the ear and not merely read on the page.' },
    { kind: 'para', text: 'One word in the drill set appears twice, and the doubling is deliberate: दवा sits in the ledger\u2019s feminine pan AND in the -ā exception row — the same word, the SAME feminine gender, priced in both places. Read the echo properly. In the ledger, दवा is drilled as one of the five feminine anchors — recall work: the word met daily, carried cold, its agreeing tag दवा अच्छी है worn smooth. In the exception row, दवा is the teaching specimen — the word that proves the -ā lean is a lean and not a law, because here the ending\u2019s masculine suggestion loses to the drilled feminine fact. The two rows teach different skills with one word: the ledger row trains recall, the exception row trains distrust of the shape. A learner who meets दवा in both places stops asking which list is right and starts seeing the method\u2019s architecture — the lists agree with each other (both say feminine) and jointly against the lean. That agreement-against-the-lean is exactly what the exam\u2019s trap items price: the shape says one thing, the drilled rows say another, and the drilled rows win, because memory of real words outranks the statistics of shapes.' },
    { kind: 'callout', tone: 'warn', title: 'The two ending traps, priced once each', text: 'Trap one: "every -ī word is feminine." पानी, पक्षी, माली refuse it — three masculine words in ी clothing, each drilled with its masculine tag (पानी ठंडा है; पक्षी उड़ता है). Trap two: "every -ā word is masculine." दवा, चिड़िया, भाषा refuse it — three feminine words in ा clothing (दवा अच्छी है; भाषा सुंदर है). The papers set both traps as one-mark items, and the wrong answer is always the lean applied as a law. The repair is one habit: after the lean fires, run the six-word list — पानी, पक्षी, माली, दवा, चिड़िया, भाषा — before committing. Six words, one breath, the trap closed.' },
    { kind: 'heading', text: 'Natural Gender — the Override' },
    { kind: 'para', text: 'R6 — living beings take their natural gender, not the ending\u2019s. This is the override that beats every lean: where the noun names a being whose sex the language marks, the BODY decides and the shape waits. The proof row: लड़की (the girl — feminine, and here nature and the lean agree), माली (the gardener — masculine, nature overriding the -ī lean), माँ (the mother — feminine by nature, the word carrying no lean at all). Drill three more: पक्षी (the bird — masculine, the -ī lean overridden), चिड़िया (the small bird — feminine, nature\u2019s own call), बहन (the sister — feminine, remembered beside her brother भाई). The override explains the exception list\u2019s shape, which is the method\u2019s deepest elegance: माली and पक्षी are masculine BECAUSE they are living beings — they are R6\u2019s work, filed under the -ī exceptions for convenience of drill. The learner who sees this stops memorising the exceptions as arbitrariness and starts reading them as nature\u2019s signatures: person and bird beat vowel, and the pair पक्षी/चिड़िया shows the language marking the difference by gender exactly where nature gives it a difference to mark.' },
    { kind: 'figure', caption: 'The natural-gender override (R6) — the ending\u2019s lean entering the living-being gate and leaving overwritten where the body decides: लड़की feminine (nature agrees with the lean), माली masculine (nature overrules -ī), पक्षी masculine (nature overrules -ī).', svg: hin5DOverrideSvg() },
    { kind: 'para', text: 'Put the whole method in one walk — nature, lean, exception, ledger — and run it across the drill set. सपना (the dream): not a living being; the -ā lean (R2) fires masculine; no exception stands; commit. कहानी (the story): not living; the -ī lean (R1) fires feminine; no exception; commit. हकीकत (the truth): not living; the -at route (R5) leans feminine; no exception; commit. माली: living — R6 fires first and the call is masculine before the lean is even consulted. दवा: not living; the -ā lean says masculine; the exception row answers feminine — the drilled fact wins. किताब: not living; the -āb tail offers no route; the ledger remembers: feminine. Six walks, the whole machine, and every walk ends with the grammar\u2019s own confirmation — the agreeing tag in a real sentence — which is why the method can be practised alone: the language grades every guess a speaker makes, aloud, in the very next word.' },
    { kind: 'example', title: 'Run the method on one shop sign', steps: [
      'Sol. — The sign over the lane: "चाय की दुकान" (the tea shop).',
      'Now, — चाय: not a living being, and the -āy tail offers no route — so memory: the ledger\u2019s feminine row, चाय f.',
      'Then, — की: the feminine genitive rides the phrase — the grammar confirming the ledger\u2019s call before the tea is even poured.',
      'So, — दुकान: the -ān shape tempts R3\u2019s masculine lean, but the ledger habit remembers it feminine — the leans lean, the memory decides.',
      'Hence, — चाय f (ledger memory), दुकान f (remembered, the shape outside the routes\u2019 reach): one sign, two calls, the method\u2019s honest mix on display.',
    ], answer: 'चाय feminine (ledger memory); दुकान feminine (remembered — the -ān shape is outside the six routes\u2019 reach, so memory decides)' },
    { kind: 'callout', tone: 'insight', title: 'Why leans instead of laws', text: 'The method\u2019s honesty is its engine. A law that fails once is broken; a lean that fires nine times in ten is worth carrying — and the -ī and -ā leans fire far more often than that across the language\u2019s real lexicon. Hindi\u2019s gender system is historical sediment, not logic: endings drifted, loans arrived with their own shapes, nature kept its rights over the beings it named. The six rules compress that history into shapes a learner can hold; the exceptions and the ledger carry what the shapes miss. The lesson refuses the false choice between "memorise every word" (impossible) and "trust the ending" (wrong six times in this drill set alone) — the method is leans WITH memory, and that combination is what a thousand years of speakers have actually been running.' },
    { kind: 'para', text: 'The method\u2019s neighbours deserve one paragraph, because it does not work alone. It meets chapter 2\u2019s agreement engine at every call: the gender decision is only the first move, and the agreeing adjective, verb and genitive (बड़ा/बड़ी, उड़ता/उड़ती, का/की) are the moves that grade it — which is why every drill below ends in a real sentence rather than a bare label. It meets 5.2\u2019s citizenship line at the loan gate: R4 is the modern floor\u2019s gender desk, granting each arrival (कम्प्यूटर, बस, फ़ोटो) its class by tail so the case engine can start work the same day. And it meets 5.3\u2019s idiom census at the proverb shelf, where gender agreement is often the punchline\u2019s hinge — घर की मुर्गी leans on मुर्गी\u2019s feminine exactly as the ledger would predict. The memory method is not a standalone trick; it is the reflex underneath three chapters of grammar, installed once and reused everywhere the language asks a noun\u2019s class.' },
    { kind: 'heading', text: 'The Drill Set and the Honest Close' },
    { kind: 'para', text: 'Drill the method the chapter\u2019s way: aloud, in real sentences, with the call spoken before the grammar confirms it. The sentence frames do the teaching: यह किताब है (this is a book), वह मेज़ है (that is a table), चाय गरम है (the tea is hot), दरवाज़ा बंद है (the door is shut), पानी ठंडा है (the water is cold — the exception confirming itself in the masculine adjective), दवा अच्छी है (the medicine is good — the other trap confirming in the feminine). Read the frame, call the gender, listen for the agreeing tag: the language checks every call a speaker makes, which is why the drill self-corrects and why a wrong call sounds wrong the moment it is spoken. Ten ledger words in ten frames, the six exceptions each met once in their own agreeing frame, and the method is installed — the leans running, the overrides firing, the memory anchoring, the ear doing the grading.' },
    { kind: 'para', text: 'The exam strategy is one sentence: lean first, exception second, nature always. The papers price the lesson in three shapes. Shape one, the classification item: "is X masculine or feminine?" — run the decision order and answer with the rule named (ज़रूरत — feminine by R5; सपना — masculine by R2). Shape two, the exception item: the paper deliberately sets पानी, माली, दवा, भाषा — the answer is the drilled row, never the lean, and the explain that earns the mark names the agreeing frame (पानी ठंडा है — masculine tag). Shape three, the agreement item: given a sentence with the tag removed, restore the agreeing adjective or verb (पक्षी उड़ता है — the masculine tag restored against the -ī shape). Every shape is the same method at different speeds, and the drill set below rehearses all three at exam pace, with the ten ledger words as the noun pool the papers draw from most.' },
    { kind: 'callout', tone: 'exam', title: 'Exam corner — how the papers price gender memory', text: 'The board and CUET/UGC-NET papers price this lesson in three shapes: (1) the classification item — name the gender AND the rule (R1-R6) in one breath; (2) the exception item — the six drilled counter-rows (पानी, पक्षी, माली, दवा, चिड़िया, भाषा) set as deliberate traps against the leans; (3) the agreement item — restore the agreeing tag in a sentence frame (उड़ता/उड़ती, ठंडा/ठंडी, अच्छा/अच्छी). The ledger\u2019s ten words are the papers\u2019 favourite noun pool precisely because every reader carries them — which is exactly why this drill set carries them too, priced row by row.' },
    { kind: 'list', items: [
      '(i) The six leans: R1 -ī feminine (लड़की, नदी, रोटी), R2 -ā masculine (कमरा, दरवाज़ा, लड़का), R3 -an/-ant masculine (गाँव, विद्वान), R4 loans -a masculine and -ī feminine (दरवाज़ा, ज़िंदगी), R5 -at/-iyat feminine (ज़रूरत, विलायत), R6 nature overrides (माली, पक्षी).',
      '(ii) The ledger, 5 + 5 = 10: घर, कमरा, दरवाज़ा, पेड़, देश (m); किताब, चाय, मेज़, दवा, बात (f) — the memory spine, carried cold.',
      '(iii) The exceptions, 3 + 3 = 6: पानी, पक्षी, माली — masculine against the -ī lean; दवा, चिड़िया, भाषा — feminine against the -ā lean; दवा echoed in the ledger with the SAME gender.',
      '(iv) The order: nature, lean, exception, ledger — one pass, no step overriding an earlier one, every noun, exam speed.',
      '(v) The habit: call aloud, listen for the agreeing tag (ठंडा/ठंडी, उड़ता/उड़ती), and let the grammar grade the guess while it is still fresh.',
    ] },
    { kind: 'para', text: 'One closing honesty line. The memory method is OUR OWN teaching compression — real speakers run richer statistics, dialects disagree at the edges, and the occasional dictionary argues with the street. The method\u2019s value is the CHECK it builds — nature, lean, exception, ledger — and its honesty is admitting that gender is partly history and only partly law: the six exceptions are the proof that the language keeps its own counter-examples close, and the remembered rows (किताब, चाय, मेज़, घर, पेड़, देश) are the proof that no shape system reaches everything. Chapter 5\u2019s four lessons now close their circle: the three-storey house (5.1), the modern floor\u2019s citizenship line (5.2), the idiom census (5.3), and the gender memory method (5.4) — four registers of one language, each drilled to exam speed, each honest about its own edges. The next time an unseen noun walks into a sentence, the reader has a method rather than a guess: walk the order, name the rule, and let the agreeing tag confirm the call.' },
    { kind: 'quiz', title: 'The gender memory method — five checks', items: [
      { q: 'पानी ends in the -ī shape. Which statement prices the -ī ending HONESTLY?', options: ['every -ī word is feminine; पानी is simply wrong', 'the -ī ending is a law; पानी must be re-gendered feminine in every sentence', 'the -ī ending LEANS feminine — लड़की, नदी, रोटी follow it, while पानी, पक्षी, माली are masculine exceptions', 'the -ī ending leans masculine, and पानी proves it', 'पानी has no gender, because water is not a living being'], answer: 2, explain: 'R1 is a lean, not a law: the feminine bias holds across the drilled rows (लड़की, नदी, रोटी, झील, कहानी, गाड़ी) and fails on exactly the three memorised masculines — पानी, पक्षी, माली. Option one invents an error where there is none; option two mistakes the lean for a law and re-genders a word the language keeps masculine (पानी ठंडा है); option four reverses the lean; option five misuses R6, which governs living beings, not weather.' },
      { q: 'माली (the gardener) ends in -ī. Which rule actually decides its gender, and what is the call?', options: ['R1 — the lean wins: माली is feminine', 'R4 — loans ending -ī are feminine: माली is a Persian loan', 'R5 — the -iyat route: माली is feminine by its shape family', 'no rule reaches it — the gender must be looked up every time', 'R6 — a living being takes natural gender: a gardener is a person, so masculine, and the -ī lean loses'], answer: 4, explain: 'R6 fires before any lean: a person\u2019s body decides, and माली is masculine (माली काम करता है). Option one applies the lean exactly where the override stands; option two invents a loan history the word does not have; option three misreads the shape — माली is not an -iyat word; option four surrenders the method at the very place R6 was built to complete it. माली and पक्षी are the -ī exceptions because they are living beings — nature\u2019s signatures, filed for drill.' },
      { q: 'One of these ledger rows is FEMININE. Which?', options: ['मेज़ — the table', 'दरवाज़ा — the door', 'पेड़ — the tree', 'देश — the country', 'घर — the house'], answer: 0, explain: 'मेज़ is one of the ledger\u2019s five feminine rows (किताब, चाय, मेज़, दवा, बात) — remembered feminine, its -ez shape offering no route at all. The other four are all rows of the masculine pan (घर, कमरा, दरवाज़ा, पेड़, देश): two ride the -ā lean and three are carried by memory, and none of them offers a feminine reading in any register. The question is the papers\u2019 favourite shape: the noun pool every reader carries, one mark, the ledger\u2019s balance tested.' },
      { q: 'दवा sits in the ledger AND in the -ā exception row. What does the echo teach?', options: ['the ledger row is a mistake that the exception row corrects', 'दवा changed gender between the two lists', 'the echo proves the -ā ending always wins', 'the exception row cancels the ledger row, so दवा needs no memorising', 'the echo is deliberate: दवा is feminine in BOTH rows — the -ā lean is a lean, and the drilled rows agree against it'], answer: 4, explain: 'The echo is priced design: the ledger drills recall (दवा अच्छी है — the feminine tag worn smooth), the exception row drills distrust of the shape, and both carry the SAME feminine call — the lists agree with each other and jointly against R2\u2019s lean. Options one, two and four invent a contradiction between lists that agree; option three is the exact trap the exception row exists to break. Memory of real words outranks the statistics of shapes — that is the echo\u2019s whole lesson.' },
      { q: 'A new word ज़रूरत (necessity) walks in from Persian. What does the memory method output?', options: ['masculine by R2 — the final shape ends in a vowel', 'masculine by R3 — the -at tail is read as -ant', 'unknowable — new words carry no gender until a dictionary rules', 'feminine by R5 — the -at/-iyat Persian route leans feminine, with no exception standing', 'masculine — all borrowed words arrive masculine'], answer: 3, explain: 'The order runs in full: not a living being (R6 silent); the tail is -at — R5\u2019s route leaning feminine, the shelf confirming (मोहब्बत, हकीकत, इबादत); no exception applies (all six are -ī or -ā words); the ledger\u2019s nearest row (बात) agrees. Option one misreads the tail; option two confuses -at with R3\u2019s -an/-ant shapes; option three surrenders to the dictionary exactly where the method works; option five invents a loan law R4 itself refutes (ज़िंदगी and हवेली arrived feminine).' },
    ] },
    { kind: 'exercises', title: 'The gender memory method — fifteen questions', sets: [
      { level: 'L1', questions: [
        { q: 'State R1 and R2 in one line each, then classify लड़की and कमरा with them.', solution: ['Sol. — R1: the -ī ending leans feminine (स्त्रीलिंग); R2: the -ā ending leans masculine (पुल्लिंग).', 'Now, — लड़की: the closing ी stroke is the feminine lean\u2019s shape — the lean fires: feminine.', 'Then, — कमरा: the closing ा stroke is the masculine lean\u2019s shape — the lean fires: masculine.', 'So, — no exception stands against either word (the six counter-rows are all other words), so both leans commit.', 'Hence, — लड़की feminine (the girl), कमरा masculine (the room): the two most productive leans read in one breath.'], answer: 'R1: -ī leans feminine — लड़की f; R2: -ā leans masculine — कमरा m' },
        { q: 'Recite the ten-word gender ledger in order — five masculine, then five feminine — with a one-word gloss for each row.', solution: ['Sol. — Ten rows, five and five: the ledger\u2019s balance.', 'Now, — the masculine pan: घर (house), कमरा (room), दरवाज़ा (door), पेड़ (tree), देश (country).', 'Then, — the feminine pan: किताब (book), चाय (tea), मेज़ (table), दवा (medicine), बात (matter).', 'So, — 5 + 5 = 10 rows: the beam level, the two classes drilled as equals.', 'Hence, — the ledger is the method\u2019s memory spine: carried cold, it anchors every call the leans cannot reach.'], answer: 'm: घर, कमरा, दरवाज़ा, पेड़, देश; f: किताब, चाय, मेज़, दवा, बात — five and five', figures: [{ caption: 'The ten-word ledger as a table-figure — the masculine pan and the feminine pan side by side, each row with its gloss and its pricing.', svg: hin5DLedgerTableSvg() }] },
      ] },
      { level: 'L2', questions: [
        { q: 'Run R1 on लड़की, झील and कहानी, then meet the -ī exceptions पानी, पक्षी and माली. Classify all six words.', solution: ['Sol. — The lean first, the exceptions after: R1\u2019s full drill row.', 'Now, — लड़की (girl), झील (lake), कहानी (story): the closing ी fires R1 — feminine, feminine, feminine.', 'Then, — पानी (water): the same ी shape, yet masculine — exception row one, drilled with its confirming frame पानी ठंडा है.', 'So, — पक्षी (bird) masculine — exception row two; माली (gardener) masculine — exception row three, where R6\u2019s nature does the overriding.', 'Hence, — three feminine follows and three masculine exceptions: the lean leans, the list corrects, and both live in one drill.'], answer: 'f by R1: लड़की, झील, कहानी; m exceptions: पानी, पक्षी, माली' },
        { q: 'Run R2 on कमरा, दरवाज़ा and सपना, then meet the -ā exceptions दवा, चिड़िया and भाषा. Classify all six words.', solution: ['Sol. — The same drill on the other ladder: R2\u2019s masculine lean and its three counter-rows.', 'Now, — कमरा (room), दरवाज़ा (door), सपना (dream): the closing ा fires R2 — masculine, masculine, masculine.', 'Then, — दवा (medicine): the same ा shape, yet feminine — exception row one, drilled with दवा अच्छी है.', 'So, — चिड़िया (the small bird) feminine — exception row two; भाषा (language) feminine — exception row three, भाषा सुंदर है.', 'Hence, — three masculine follows and three feminine exceptions: 3 + 3 = 6 drilled rows, the -ā ladder\u2019s honest shape.'], answer: 'm by R2: कमरा, दरवाज़ा, सपना; f exceptions: दवा, चिड़िया, भाषा' },
        { q: 'Price each of the ten ledger words with the rule or the memory that carries its call.', solution: ['Sol. — Ten rows, each priced: some by a lean, most by memory — the method\u2019s honest mix.', 'Now, — R2 carries कमरा and दरवाज़ा (the -ā lean); R5\u2019s route family covers बात (the -āt shape leaning feminine).', 'Then, — दवा is the priced exception: the -ā lean leans masculine and the drilled row answers feminine — the ledger\u2019s echo row.', 'So, — the rest ride memory alone: घर, पेड़, देश (masculine; their final consonants offer no route), किताब, चाय, मेज़ (feminine; the -āb, -āy and -ez shapes offer none either).', 'Hence, — three rows by lean, one by exception, six by memory: leans where the shape allows, memory where it does not.'], answer: 'कमरा, दरवाज़ा m (R2); बात f (the -āt lean); दवा f (the exception); घर, पेड़, देश m and किताब, चाय, मेज़ f (memory)' },
      ] },
      { level: 'L3', questions: [
        { q: 'Classify गाँव, कुआँ and विद्वान by R3, and इमारत, ज़रूरत and मोहब्बत by R5. State both leans and the grammar tag each class carries.', solution: ['Sol. — Two routes, two classes: the -an/-ant masculine lean and the -at/-iyat feminine route.', 'Now, — गाँव (village), कुआँ (well), विद्वान (scholar): the -an/-ant shapes fire R3 — masculine, with the confirming tag गाँव सुंदर है (the masculine adjective tail).', 'Then, — इमारत (building), ज़रूरत (necessity), मोहब्बत (love): the -at route fires R5 — feminine, with the tag मोहब्बत सच्ची है (the feminine adjective tag).', 'So, — the two routes rhyme and OPPOSE: -an leans masculine, -at leans feminine, and a learner who confuses the tails flips the class.', 'Hence, — R3: गाँव, कुआँ, विद्वान masculine; R5: इमारत, ज़रूरत, मोहब्बत feminine — the tails told apart, the classes stable.'], answer: 'R3 masculine: गाँव, कुआँ, विद्वान; R5 feminine: इमारत, ज़रूरत, मोहब्बत' },
        { q: 'Classify the loans दरवाज़ा, क़िस्सा, ज़िंदगी and हवेली by R4, naming the tail each arrival came in with.', solution: ['Sol. — R4 prices loans by their tail: -a arrives masculine, -ī arrives feminine.', 'Now, — दरवाज़ा (door, Persian) and क़िस्सा (tale, Arabic-Persian): the -a tails — masculine arrivals.', 'Then, — ज़िंदगी (life, Persian) and हवेली (mansion): the -ī tails — feminine arrivals.', 'So, — the agreement engine starts immediately: दरवाज़ा खुला है versus ज़िंदगी मुश्किल है — the tags confirming each loan\u2019s class from its first sentence.', 'Hence, — R4: दरवाज़ा and क़िस्सा masculine; ज़िंदगी and हवेली feminine — the tail read, the class granted.'], answer: 'm: दरवाज़ा, क़िस्सा (the -a tails); f: ज़िंदगी, हवेली (the -ī tails)', figures: [{ caption: 'The gender-decision flow — a word entering the four-station order and leaving through the lean gates, with R4\u2019s two tail-gates marked.', svg: hin5DDecisionFlowSvg() }] },
        { q: 'A student reads ज़रूरत as "it ends in -t, so masculine". Diagnose the error and re-derive the call with the method\u2019s order.', solution: ['Sol. — The error is a truncated route: the lean reads the -at tail, never a bare final consonant.', 'Now, — the shape: ज़रूरत closes in the Persian -at route — R5\u2019s feminine factory (मोहब्बत, हकीकत, इबादत) — not in R3\u2019s -an/-ant masculine shapes.', 'Then, — run the order: not a living being; the -at lean fires feminine; the exception list holds no -at word; the ledger\u2019s बात agrees.', 'So, — the call is feminine: ज़रूरत बड़ी है (a great necessity) — the tag confirming the route, not the student\u2019s truncated -t.', 'Hence, — read the WHOLE tail: -at is R5\u2019s feminine route; R3\u2019s masculine lean needs -an or -ant, and ज़रूरत offers neither.'], answer: 'the tail is -at (R5, feminine), not bare -t — ज़रूरत feminine, confirmed by the route shelf and the ledger\u2019s बात' },
      ] },
      { level: 'L4', questions: [
        { q: 'R1 and R6 compete on माली, पक्षी and लड़की. Say which rule wins for each word and why the competition exists at all.', solution: ['Sol. — The competition: the -ī lean says feminine, nature may say otherwise.', 'Now, — लड़की (the girl): nature (female) and the lean agree — feminine, no conflict, both rules pointing the same way.', 'Then, — माली (the gardener): a person — R6 fires first and the call is masculine; the lean is overridden before it is even consulted.', 'So, — पक्षी (the bird): a living being — R6\u2019s call stands masculine, the -ī lean overridden again.', 'Hence, — R6 wins wherever it fires: लड़की f (nature agrees), माली m and पक्षी m (nature overrules) — which is why two of the -ī exceptions are living beings.'], answer: 'लड़की f (R1 and nature agree); माली m and पक्षी m (R6\u2019s natural gender overrides the -ī lean)', figures: [{ caption: 'The exception sorter — the three -ī masculines and the three -ā feminines in their two trays, each row with its agreeing frame.', svg: hin5DSorterSvg() }] },
        { q: 'Price the दवा echo fully: why does the same word sit in the ledger (f) and the -ā exception row (f), and what should a learner DO with the doubling?', solution: ['Sol. — The echo is deliberate design, not an editing slip.', 'Now, — in the ledger, दवा is drilled as a feminine anchor: recall work — the word carried cold with its agreeing tag (दवा अच्छी है).', 'Then, — in the exception row, the same word teaches distrust: the -ā shape leans masculine and the drilled row answers feminine.', 'So, — the two rows carry the SAME gender, so they agree with each other and jointly against R2\u2019s lean — one word doing two jobs.', 'Hence, — use the doubling: meet दवा in the ledger until recall is instant, then let the exception row explain WHY the recall beats the shape.'], answer: 'दवा is feminine in both rows — the ledger trains recall, the exception row trains distrust of the -ā lean; carry it once, price it twice' },
        { q: 'Run the full decision order — nature, lean, exception, ledger — on three unseen words: सपना, कहानी and हकीकत.', solution: ['Sol. — Three walks of the same four-station order.', 'Now, — सपना (the dream): not a living being; the -ā lean (R2) fires masculine; no exception stands; commit — सपना m.', 'Then, — कहानी (the story): not living; the -ī lean (R1) fires feminine; no exception; commit — कहानी f.', 'So, — हकीकत (the truth): not living; the -at route (R5) leans feminine; no exception (all six are -ī or -ā words); commit — हकीकत f.', 'Hence, — सपना m (R2), कहानी f (R1), हकीकत f (R5): three unseen nouns, three reasoned calls, exam speed.'], answer: 'सपना m by R2; कहानी f by R1; हकीकत f by R5 — the order run three times' },
      ] },
      { level: 'L5', questions: [
        { q: 'A student claims: "the -ī ending MAKES feminine and the -ā ending MAKES masculine — no exceptions possible." Refute the claim with the exact drilled rows and state the honest version.', solution: ['Sol. — The claim mistakes leans for laws; the drill set holds six counter-rows.', 'Now, — against the -ī claim: पानी (water), पक्षी (bird), माली (gardener) — three masculine words in ी clothing.', 'Then, — against the -ā claim: दवा (medicine), चिड़िया (the small bird), भाषा (language) — three feminine words in ा clothing.', 'So, — 3 + 3 = 6 exceptions, a closed list, drilled with their agreeing frames (पानी ठंडा है; भाषा सुंदर है) so the counter-call is heard, not merely read.', 'Hence, — the honest version: the endings LEAN — R1 and R2 are strong first guesses, corrected by the six memorised rows and overridden by nature (R6) where a being\u2019s body decides.'], answer: 'refuted: पानी, पक्षी, माली are masculine -ī words; दवा, चिड़िया, भाषा are feminine -ā words; the endings lean, the list corrects, nature overrides' },
        { q: 'Design a five-item gender drill from one street market scene, naming the check used at each item and the agreeing tag that grades it.', solution: ['Sol. — Five items, one market walk, each item a check plus its grading tag.', 'Now, — item one: चाय की दुकान — चाय from the ledger (memory: feminine), graded by की, the feminine genitive.', 'Then, — item two: मेज़ पर किताबें — मेज़ f and किताब f (both ledger memory), graded by the feminine plurals riding the frame.', 'So, — item three: नया दरवाज़ा — R2\u2019s masculine lean, graded by the masculine tag नया.', 'Then, — item four: ठंडा पानी — the -ī exception, masculine, graded by ठंडा; and item five: अच्छी दवा — the -ā exception, feminine, graded by अच्छी.', 'Hence, — five real rows: two by memory, one by lean, two by exception — the market teaching the whole method in one lane.'], answer: 'चाय f, मेज़ f, किताब f (memory); दरवाज़ा m (R2); पानी m (the -ī exception); दवा f (the -ā exception) — five items, five graded checks' },
      ] },
      { level: 'L6', questions: [
        { q: 'Evaluate the claim: "the six rules determine the gender of every Hindi noun." Use the ledger\u2019s un-routed rows and the exception list to set the claim\u2019s honest limit.', solution: ['Sol. — Test the claim\u2019s strong word — EVERY — against the drill set.', 'Now, — the rules are leans: R1-R5 fire on shapes, and shapes cover only part of the lexicon (घर, पेड़, देश, किताब, चाय, मेज़ carry no routed tail at all).', 'Then, — the six exceptions (पानी, पक्षी, माली, दवा, चिड़िया, भाषा) show the leans LOSING on routed shapes — rules that lose are not determiners.', 'So, — and R6 adds a whole class the endings never govern first: living beings take natural gender before any lean is consulted (लड़की f, माली m).', 'Hence, — refuse the strong claim, price the weak half: the rules LEAN over a large and useful share of the lexicon; memory (the ledger) and nature (R6) finish the rest — the method is leans + exceptions + ledger, not a law.'], answer: 'refused as stated: un-routed rows (घर, किताब and their pan-mates), the six exceptions, and R6\u2019s override all stand outside the rules\u2019 reach — the method leans, it does not legislate', figures: [{ caption: 'The natural-gender override diagram — the lean arriving at the living-being gate and leaving overwritten where nature decides.', svg: hin5DOverrideSvg() }] },
        { q: 'Compose one bilingual paragraph on a kitchen scene using at least six ledger or exception words, labelling each noun\u2019s gender call in brackets with the rule or memory that priced it.', solution: ['Sol. — One scene, six calls, each labelled.', 'Now, — the frame: "चाय गरम है [f — ledger memory], दरवाज़ा खुला है [m — R2\u2019s -ā lean], मेज़ पर किताब है [f — memory]".', 'Then, — the exceptions enter: "पानी ठंडा है [m — the -ī exception], दवा मेज़ पर है [f — the -ā exception, the ledger\u2019s echo]".', 'So, — one living being closes the scene: "माली बाहर काम करता है [m — R6\u2019s nature call]".', 'Hence, — six labelled calls in four sentences: the kitchen\u2019s nouns walking the method\u2019s order — nature, lean, exception, ledger — with the agreeing tags grading every guess.'], answer: 'चाय f, दरवाज़ा m, मेज़ f, किताब f, पानी m (the -ī exception), दवा f (the -ā exception and echo), माली m (R6) — six calls, four sentences' },
      ] },
    ] },
  ],
}

export const chapter5: Chapter = {
  number: 5,
  slug: 'vocabulary-registers',
  title: 'The Vocabulary\u2019s Registers',
  summary: 'The three-storey house: the tadbhava floor (the inherited words’ natural speech — the deshaja and the tadbhava’s everyday register); the tatsama floor (the Sanskrit’s direct loans — the formal and the literary register, the government’s rajbhasha register’s core); the persianate-ara floor (the Urdu-line’s Khari Boli partner — the adab, the shauq, the dushman register priced as the shared Hindustani inheritance); the modern floor (the English loans’ Hindi citizenship — the naturalised vs the code-mix’s line priced honestly); the synonyms’ craft (the shabdarth’s fine pairs — the ghar-ghata, the dekhaa-darshan registers); the idioms and proverbs’ census (the muhaavare and the lokoktiyan’s frequency-ranked set); and the word’s gender memory method.',
  status: 'complete',
  lessons: [lessonHin501, lessonHin502, lessonHin503, lessonHin504],
}
