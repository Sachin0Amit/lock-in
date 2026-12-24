import type { Lesson } from '../../../src/data/library/types'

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