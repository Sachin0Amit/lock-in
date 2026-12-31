import type { Lesson } from '../../../src/data/library/types'

/**
 * political-science — chapter 7 — lesson 7.3 "The Union Executive and the
 * Parliament" (SEAT C of the pol-ch07 authoring swarm; exam-gap lane RUN 62,
 * task 4-C — direct-written by the orchestrator per the empty-death ladder:
 * two full swarm waves returned empty with nothing staged, so the banked
 * spec was ridden by the orchestrator itself, the run-56/57/58/61 shape).
 *
 * The lesson walks the two hands of the republic: the President (Articles
 * 52-62, the 2022 electoral-college tally from the ECI result sheet, the
 * three vetoes, the pocket veto of 1986, the ordinance clock) and the two
 * houses (552/543, 250=238+12/245, the quorum, the money-bill track, the
 * three joint sittings, the Tenth Schedule, and the committee census
 * 22+30+22+24x31=744).
 *
 * Prefix law: every helper carries the pol7C prefix. Palette: BOOK_FORMAT
 * vivid warm hues only (no blue/indigo, no retired hexes).
 */

const pol7Cc = {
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

const pol7Chalo = `paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"`

function pol7CCollegeSvg(): string {
  return `<svg viewBox="0 0 760 330" role="img" aria-label="The presidential electoral college: elected members of Parliament and elected members of the state assemblies walk in through two doors, nominated members are kept out, and the 2022 badges read 4803 electors, 771 MPs and 4032 MLAs">`
    + `<rect x="8" y="8" width="744" height="314" fill="${pol7Cc.white}" stroke="${pol7Cc.green}" stroke-width="2"/>`
    + `<text x="380" y="38" text-anchor="middle" font-size="18" font-weight="bold" fill="${pol7Cc.deep}" ${pol7Chalo}>the electoral college (Article 55)</text>`
    + `<text x="380" y="60" text-anchor="middle" font-size="13" fill="${pol7Cc.tealInk}" ${pol7Chalo}>two doors in, one crowd kept out — the 2022 badges below</text>`
    + `<rect x="40" y="84" width="330" height="92" fill="${pol7Cc.panel}" stroke="${pol7Cc.orange}" stroke-width="2.2" rx="8"/>`
    + `<text x="205" y="116" text-anchor="middle" font-size="14" font-weight="bold" fill="${pol7Cc.orange}" ${pol7Chalo}>DOOR 1 — elected MPs</text>`
    + `<text x="205" y="140" text-anchor="middle" font-size="13" fill="${pol7Cc.ink}" ${pol7Chalo}>Lok Sabha + Rajya Sabha, elected only</text>`
    + `<text x="205" y="162" text-anchor="middle" font-size="12" fill="${pol7Cc.tealInk}" ${pol7Chalo}>2022: 771 such electors</text>`
    + `<rect x="390" y="84" width="330" height="92" fill="${pol7Cc.panel2}" stroke="${pol7Cc.green}" stroke-width="2.2" rx="8"/>`
    + `<text x="555" y="116" text-anchor="middle" font-size="14" font-weight="bold" fill="${pol7Cc.deep}" ${pol7Chalo}>DOOR 2 — elected MLAs</text>`
    + `<text x="555" y="140" text-anchor="middle" font-size="13" fill="${pol7Cc.ink}" ${pol7Chalo}>the states, plus Delhi and Puducherry</text>`
    + `<text x="555" y="162" text-anchor="middle" font-size="12" fill="${pol7Cc.tealInk}" ${pol7Chalo}>2022: 4,032 such electors</text>`
    + `<rect x="40" y="192" width="680" height="44" fill="${pol7Cc.panel}" stroke="${pol7Cc.red}" stroke-width="2" rx="8"/>`
    + `<text x="380" y="210" text-anchor="middle" font-size="13" font-weight="bold" fill="${pol7Cc.red}" ${pol7Chalo}>KEPT OUT: nominated members, and MLCs — only ELECTED votes count</text>`
    + `<text x="380" y="228" text-anchor="middle" font-size="12" fill="${pol7Cc.ink}" ${pol7Chalo}>single transferable vote, by secret ballot, proportional representation</text>`
    + `<rect x="40" y="252" width="680" height="52" fill="${pol7Cc.white}" stroke="${pol7Cc.amber}" stroke-width="2.2" rx="8"/>`
    + `<text x="380" y="274" text-anchor="middle" font-size="14" font-weight="bold" fill="${pol7Cc.amber}" ${pol7Chalo}>the 2022 badge: 4,803 electors = 771 + 4,032</text>`
    + `<text x="380" y="294" text-anchor="middle" font-size="12" fill="${pol7Cc.ink}" ${pol7Chalo}>Murmu 676,803 · Sinha 380,177 · total 1,056,980 · quota 528,491 · margin 296,626</text>`
    + `</svg>`
}

function pol7CVetoSvg(): string {
  return `<svg viewBox="0 0 760 340" role="img" aria-label="The veto decision tree: a bill reaches the President, who may assent, return a non-money bill once for reconsideration, sit on it indefinitely which is the pocket veto as Zail Singh did in 1986, or reserve a state bill; money bills face deemed assent after 14 days">`
    + `<rect x="8" y="8" width="744" height="324" fill="${pol7Cc.white}" stroke="${pol7Cc.green}" stroke-width="2"/>`
    + `<text x="380" y="38" text-anchor="middle" font-size="18" font-weight="bold" fill="${pol7Cc.deep}" ${pol7Chalo}>the President\u2019s three vetoes (Article 111)</text>`
    + `<rect x="290" y="56" width="180" height="44" fill="${pol7Cc.panel}" stroke="${pol7Cc.deep}" stroke-width="2.2" rx="8"/>`
    + `<text x="380" y="78" text-anchor="middle" font-size="13" font-weight="bold" fill="${pol7Cc.deep}" ${pol7Chalo}>a bill arrives</text>`
    + `<text x="380" y="94" text-anchor="middle" font-size="11" fill="${pol7Cc.ink}" ${pol7Chalo}>passed by both houses</text>`
    + `<defs><marker id="pol7Car1" markerWidth="10" markerHeight="10" refX="8" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6" fill="none" stroke="${pol7Cc.green}" stroke-width="1.8"/></marker></defs>`
    + `<line x1="380" y1="100" x2="120" y2="140" stroke="${pol7Cc.green}" stroke-width="2" marker-end="url(#pol7Car1)"/>`
    + `<line x1="380" y1="100" x2="380" y2="140" stroke="${pol7Cc.green}" stroke-width="2" marker-end="url(#pol7Car1)"/>`
    + `<line x1="380" y1="100" x2="640" y2="140" stroke="${pol7Cc.green}" stroke-width="2" marker-end="url(#pol7Car1)"/>`
    + `<rect x="30" y="144" width="200" height="72" fill="${pol7Cc.white}" stroke="${pol7Cc.green}" stroke-width="2.2" rx="8"/>`
    + `<text x="130" y="168" text-anchor="middle" font-size="13" font-weight="bold" fill="${pol7Cc.deep}" ${pol7Chalo}>ASSENT</text>`
    + `<text x="130" y="190" text-anchor="middle" font-size="11.5" fill="${pol7Cc.ink}" ${pol7Chalo}>the bill becomes law</text>`
    + `<rect x="270" y="144" width="220" height="72" fill="${pol7Cc.panel2}" stroke="${pol7Cc.amber}" stroke-width="2.2" rx="8"/>`
    + `<text x="380" y="166" text-anchor="middle" font-size="13" font-weight="bold" fill="${pol7Cc.amber}" ${pol7Chalo}>RETURN ONCE</text>`
    + `<text x="380" y="186" text-anchor="middle" font-size="11.5" fill="${pol7Cc.ink}" ${pol7Chalo}>the suspensive veto: one reconsideration</text>`
    + `<text x="380" y="204" text-anchor="middle" font-size="11.5" fill="${pol7Cc.tealInk}" ${pol7Chalo}>repassed? the President must assent</text>`
    + `<rect x="530" y="144" width="200" height="72" fill="${pol7Cc.panel}" stroke="${pol7Cc.orange}" stroke-width="2.2" rx="8"/>`
    + `<text x="630" y="166" text-anchor="middle" font-size="13" font-weight="bold" fill="${pol7Cc.orange}" ${pol7Chalo}>SIT ON IT</text>`
    + `<text x="630" y="186" text-anchor="middle" font-size="11.5" fill="${pol7Cc.ink}" ${pol7Chalo}>the POCKET veto — no time limit</text>`
    + `<text x="630" y="204" text-anchor="middle" font-size="11.5" fill="${pol7Cc.tealInk}" ${pol7Chalo}>Zail Singh, 1986, the Post Office Bill</text>`
    + `<rect x="30" y="240" width="700" height="52" fill="${pol7Cc.white}" stroke="${pol7Cc.teal}" stroke-width="2" rx="8"/>`
    + `<text x="380" y="262" text-anchor="middle" font-size="12.5" font-weight="bold" fill="${pol7Cc.tealInk}" ${pol7Chalo}>the money-bill branch (Article 108(4)): no return — deemed assent after 14 days</text>`
    + `<text x="380" y="282" text-anchor="middle" font-size="12.5" fill="${pol7Cc.ink}" ${pol7Chalo}>and state bills reserved under Article 201: the President\u2019s veto there is ABSOLUTE</text>`
    + `<rect x="30" y="300" width="700" height="26" fill="${pol7Cc.panel}" stroke="${pol7Cc.sep}" stroke-width="1.6" rx="6"/>`
    + `<text x="380" y="318" text-anchor="middle" font-size="11.5" fill="${pol7Cc.tealInk}" ${pol7Chalo}>absolute = reserve or keep · suspensive = return once · pocket = sit forever</text>`
    + `</svg>`
}

function pol7CBillSvg(): string {
  return `<svg viewBox="0 0 760 360" role="img" aria-label="The two-track bill journey: an ordinary bill travels both houses with a joint sitting after a deadlock, three joint sittings in history, while a money bill travels the Lok Sabha only with the Speaker certifying and the Rajya Sabha holding it 14 days with recommendations">`
    + `<rect x="8" y="8" width="744" height="344" fill="${pol7Cc.white}" stroke="${pol7Cc.green}" stroke-width="2"/>`
    + `<text x="380" y="38" text-anchor="middle" font-size="18" font-weight="bold" fill="${pol7Cc.deep}" ${pol7Chalo}>how a bill becomes law: the two tracks</text>`
    + `<rect x="40" y="66" width="320" height="64" fill="${pol7Cc.white}" stroke="${pol7Cc.green}" stroke-width="2.2" rx="8"/>`
    + `<text x="200" y="92" text-anchor="middle" font-size="14" font-weight="bold" fill="${pol7Cc.deep}" ${pol7Chalo}>TRACK A — ordinary bill</text>`
    + `<text x="200" y="114" text-anchor="middle" font-size="12" fill="${pol7Cc.ink}" ${pol7Chalo}>both houses, any house may start it</text>`
    + `<rect x="40" y="150" width="320" height="64" fill="${pol7Cc.panel}" stroke="${pol7Cc.amber}" stroke-width="2.2" rx="8"/>`
    + `<text x="200" y="176" text-anchor="middle" font-size="13" font-weight="bold" fill="${pol7Cc.amber}" ${pol7Chalo}>deadlock? the joint sitting (108)</text>`
    + `<text x="200" y="198" text-anchor="middle" font-size="12" fill="${pol7Cc.ink}" ${pol7Chalo}>EXACTLY 3 in history: Dowry 1961,</text>`
    + `<rect x="40" y="216" width="320" height="30" fill="${pol7Cc.panel}" stroke="${pol7Cc.amber}" stroke-width="1.8"/>`
    + `<text x="200" y="236" text-anchor="middle" font-size="12" fill="${pol7Cc.ink}" ${pol7Chalo}>Banking Repeal 1978, POTA 2002</text>`
    + `<rect x="40" y="266" width="320" height="56" fill="${pol7Cc.white}" stroke="${pol7Cc.deep}" stroke-width="2.2" rx="8"/>`
    + `<text x="200" y="290" text-anchor="middle" font-size="13" font-weight="bold" fill="${pol7Cc.deep}" ${pol7Chalo}>then the President\u2019s assent</text>`
    + `<text x="200" y="310" text-anchor="middle" font-size="12" fill="${pol7Cc.ink}" ${pol7Chalo}>absolute / suspensive / pocket apply</text>`
    + `<rect x="400" y="66" width="320" height="64" fill="${pol7Cc.panel2}" stroke="${pol7Cc.orange}" stroke-width="2.2" rx="8"/>`
    + `<text x="560" y="92" text-anchor="middle" font-size="14" font-weight="bold" fill="${pol7Cc.orange}" ${pol7Chalo}>TRACK B — money bill (110)</text>`
    + `<text x="560" y="114" text-anchor="middle" font-size="12" fill="${pol7Cc.ink}" ${pol7Chalo}>Lok Sabha ONLY — no upper-house start</text>`
    + `<rect x="400" y="150" width="320" height="64" fill="${pol7Cc.white}" stroke="${pol7Cc.orange}" stroke-width="2.2" rx="8"/>`
    + `<text x="560" y="176" text-anchor="middle" font-size="13" font-weight="bold" fill="${pol7Cc.orange}" ${pol7Chalo}>the SPEAKER certifies</text>`
    + `<text x="560" y="198" text-anchor="middle" font-size="12" fill="${pol7Cc.ink}" ${pol7Chalo}>the certificate is final — 110(3)</text>`
    + `<rect x="400" y="234" width="320" height="64" fill="${pol7Cc.white}" stroke="${pol7Cc.teal}" stroke-width="2.2" rx="8"/>`
    + `<text x="560" y="258" text-anchor="middle" font-size="13" font-weight="bold" fill="${pol7Cc.tealInk}" ${pol7Chalo}>the Rajya Sabha holds it 14 DAYS</text>`
    + `<text x="560" y="278" text-anchor="middle" font-size="12" fill="${pol7Cc.ink}" ${pol7Chalo}>recommendations only — the LS may reject</text>`
    + `<rect x="400" y="312" width="320" height="30" fill="${pol7Cc.panel2}" stroke="${pol7Cc.amber}" stroke-width="1.8"/>`
    + `<text x="560" y="332" text-anchor="middle" font-size="12" fill="${pol7Cc.ink}" ${pol7Chalo}>then deemed assent after 14 days (108(4))</text>`
    + `</svg>`
}

function pol7CCommitteeSvg(): string {
  return `<svg viewBox="0 0 760 330" role="img" aria-label="The committee census bar chart: Public Accounts 22 seats of 15 plus 7, Estimates 30 all Lok Sabha, Public Undertakings 22 of 15 plus 7, and 24 department related standing committees of 31 each, 744 seats in total">`
    + `<rect x="8" y="8" width="744" height="314" fill="${pol7Cc.white}" stroke="${pol7Cc.green}" stroke-width="2"/>`
    + `<text x="380" y="38" text-anchor="middle" font-size="18" font-weight="bold" fill="${pol7Cc.deep}" ${pol7Chalo}>the committee census — who audits, who estimates</text>`
    + `<text x="380" y="60" text-anchor="middle" font-size="13" fill="${pol7Cc.tealInk}" ${pol7Chalo}>seat bars: Lok Sabha share dark, Rajya Sabha share light</text>`
    + `<rect x="70" y="90" width="120" height="34" fill="${pol7Cc.deep}" stroke="${pol7Cc.deep}" stroke-width="1.5"/>`
    + `<text x="200" y="112" font-size="12.5" fill="${pol7Cc.ink}" ${pol7Chalo}>PAC — 22 (15 + 7), opposition chair, CAG reports</text>`
    + `<rect x="70" y="132" width="164" height="34" fill="${pol7Cc.deep}"/>`
    + `<text x="244" y="154" font-size="12.5" fill="${pol7Cc.ink}" ${pol7Chalo}>Estimates — 30, ALL Lok Sabha</text>`
    + `<rect x="70" y="174" width="120" height="34" fill="${pol7Cc.deep}"/>`
    + `<rect x="190" y="174" width="28" height="34" fill="${pol7Cc.sep}"/>`
    + `<text x="228" y="196" font-size="12.5" fill="${pol7Cc.ink}" ${pol7Chalo}>Committee on Public Undertakings — 22 (15 + 7)</text>`
    + `<rect x="70" y="216" width="128" height="34" fill="${pol7Cc.deep}"/>`
    + `<rect x="198" y="216" width="61" height="34" fill="${pol7Cc.sep}"/>`
    + `<text x="270" y="238" font-size="12.5" fill="${pol7Cc.ink}" ${pol7Chalo}>24 DRSCs x 31 (21 + 10), set up 1993</text>`
    + `<rect x="70" y="266" width="560" height="34" fill="${pol7Cc.panel}" stroke="${pol7Cc.amber}" stroke-width="2" rx="6"/>`
    + `<text x="350" y="288" text-anchor="middle" font-size="13" font-weight="bold" fill="${pol7Cc.amber}" ${pol7Chalo}>the DRSC arithmetic: 24 x 31 = 744 committee seats</text>`
    + `</svg>`
}

function pol7CQuotaSvg(): string {
  return `<svg viewBox="0 0 760 240" role="img" aria-label="Solution ruler for the 2022 quota arithmetic: total valid value 1056980, half is 528490, plus one gives the quota 528491, and Murmu with 676803 crosses it while Sinha with 380177 does not">`
    + `<rect x="8" y="8" width="744" height="224" fill="${pol7Cc.white}" stroke="${pol7Cc.amber}" stroke-width="2"/>`
    + `<text x="380" y="36" text-anchor="middle" font-size="16" font-weight="bold" fill="${pol7Cc.deep}" ${pol7Chalo}>the 2022 quota walk, one ruler</text>`
    + `<line x1="60" y1="150" x2="700" y2="150" stroke="${pol7Cc.sep}" stroke-width="6"/>`
    + `<circle cx="200" cy="150" r="7" fill="${pol7Cc.teal}"/>`
    + `<text x="200" y="132" text-anchor="middle" font-size="12.5" fill="${pol7Cc.tealInk}" ${pol7Chalo}>total 1,056,980</text>`
    + `<circle cx="380" cy="150" r="7" fill="${pol7Cc.green}"/>`
    + `<text x="380" y="132" text-anchor="middle" font-size="12.5" fill="${pol7Cc.deep}" ${pol7Chalo}>half = 528,490</text>`
    + `<circle cx="480" cy="150" r="7" fill="${pol7Cc.orange}"/>`
    + `<text x="490" y="132" text-anchor="middle" font-size="12.5" font-weight="bold" fill="${pol7Cc.orange}" ${pol7Chalo}>quota = +1 = 528,491</text>`
    + `<rect x="120" y="170" width="300" height="36" fill="${pol7Cc.panel2}" stroke="${pol7Cc.orange}" stroke-width="2"/>`
    + `<text x="270" y="193" text-anchor="middle" font-size="13" font-weight="bold" fill="${pol7Cc.orange}" ${pol7Chalo}>Murmu 676,803 — CROSSED, elected</text>`
    + `<rect x="440" y="170" width="240" height="36" fill="${pol7Cc.white}" stroke="${pol7Cc.teal}" stroke-width="2"/>`
    + `<text x="560" y="193" text-anchor="middle" font-size="13" fill="${pol7Cc.tealInk}" ${pol7Chalo}>Sinha 380,177 — below quota</text>`
    + `</svg>`
}

function pol7CClockSvg(): string {
  return `<svg viewBox="0 0 760 220" role="img" aria-label="Solution clock for an ordinance: promulgated while Parliament is not sitting, must be laid before both houses, and approved within six weeks of reassembly or it dies, with the 44th Amendment rule that advice must be written">`
    + `<rect x="8" y="8" width="744" height="204" fill="${pol7Cc.white}" stroke="${pol7Cc.teal}" stroke-width="2"/>`
    + `<text x="380" y="36" text-anchor="middle" font-size="16" font-weight="bold" fill="${pol7Cc.deep}" ${pol7Chalo}>the ordinance clock (Article 123 + the 44th Amendment)</text>`
    + `<rect x="40" y="60" width="200" height="70" fill="${pol7Cc.panel}" stroke="${pol7Cc.amber}" stroke-width="2.2" rx="8"/>`
    + `<text x="140" y="90" text-anchor="middle" font-size="13" font-weight="bold" fill="${pol7Cc.amber}" ${pol7Chalo}>1. house not sitting</text>`
    + `<text x="140" y="114" text-anchor="middle" font-size="11.5" fill="${pol7Cc.ink}" ${pol7Chalo}>advice must be WRITTEN (44th, 1978)</text>`
    + `<rect x="280" y="60" width="200" height="70" fill="${pol7Cc.white}" stroke="${pol7Cc.orange}" stroke-width="2.2" rx="8"/>`
    + `<text x="380" y="90" text-anchor="middle" font-size="13" font-weight="bold" fill="${pol7Cc.orange}" ${pol7Chalo}>2. ordinance promulgated</text>`
    + `<text x="380" y="114" text-anchor="middle" font-size="11.5" fill="${pol7Cc.ink}" ${pol7Chalo}>same force as an Act</text>`
    + `<rect x="520" y="60" width="200" height="70" fill="${pol7Cc.panel2}" stroke="${pol7Cc.red}" stroke-width="2.2" rx="8"/>`
    + `<text x="620" y="90" text-anchor="middle" font-size="13" font-weight="bold" fill="${pol7Cc.red}" ${pol7Chalo}>3. 6 weeks after reassembly</text>`
    + `<text x="620" y="114" text-anchor="middle" font-size="11.5" fill="${pol7Cc.ink}" ${pol7Chalo}>approved, or it DIES</text>`
    + `<defs><marker id="pol7Car2" markerWidth="10" markerHeight="10" refX="8" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6" fill="none" stroke="${pol7Cc.green}" stroke-width="1.8"/></marker></defs>`
    + `<line x1="240" y1="95" x2="276" y2="95" stroke="${pol7Cc.green}" stroke-width="2.2" marker-end="url(#pol7Car2)"/>`
    + `<line x1="480" y1="95" x2="516" y2="95" stroke="${pol7Cc.green}" stroke-width="2.2" marker-end="url(#pol7Car2)"/>`
    + `<rect x="40" y="150" width="680" height="34" fill="${pol7Cc.panel}" stroke="${pol7Cc.sep}" stroke-width="1.6" rx="6"/>`
    + `<text x="380" y="172" text-anchor="middle" font-size="12.5" fill="${pol7Cc.tealInk}" ${pol7Chalo}>the exam pair: 6 weeks (approval window) vs 14 days (RS money-bill window) vs 14 days (deemed assent)</text>`
    + `</svg>`
}

export const lessonPol703: Lesson = {
  id: 'pol-union-executive-parliament',
  number: '7.3',
  title: 'The Union Executive and the Parliament',
  concepts: [
    'the electoral college and the 2022 tally',
    'the three vetoes and the pocket veto',
    'Article 123 the ordinance clock',
    'the money bill and the Speaker\u2019s certificate',
    'the three joint sittings',
    'the Tenth Schedule and Kihoto Hollohan',
    'the committee census 744',
  ],
  objectives: [
    'you can compute the winning quota from the 2022 tally',
    'you can name the three vetoes and place the 1986 pocket veto',
    'you can walk an ordinary bill and a money bill on their two tracks',
    'you can size the Council of Ministers under the 15 percent cap',
    'you can count the committee census to 744 seats',
    'you can state the anti-defection timeline with its cases',
  ],
  prerequisites: ['pol-federal-structure-challenges'],
  sources: ['source:pol-ch7-ground', 'source:laxmikanth-scan', 'source:ncert-caw'],
  blocks: [
    { kind: 'para', text: 'Two hands run a house. One hand decides what to do. The other hand checks the decision book and pays the bills. A republic works the same way. The deciding hand is the **executive**. The checking hand is the **legislature** — here, the Parliament. This lesson walks both hands: how the head of the deciding hand is chosen (with a real tally from 2022), what the deciding hand may do alone, and how the checking hand turns words into law.' },
    { kind: 'heading', text: 'The President: How the Head Is Chosen' },
    { kind: 'para', text: 'Articles 52 to 62 build the President. The office is one person, the first citizen, and the Constitution is exact about how that person arrives. Article 55 writes the rule: an **electoral college** votes. Who sits in it? Every ELECTED member of Parliament, and every ELECTED member of the state legislative assemblies — the states\u2019 houses, plus Delhi and Puducherry\u2019s assemblies. Who sits out? Nominated members of both houses, and members of legislative councils. Only elected votes count.' },
    { kind: 'figure', caption: 'The electoral college\u2019s two doors and the 2022 badges: 4,803 electors made of 771 MPs and 4,032 MLAs, with the full tally line.', svg: pol7CCollegeSvg() },
    { kind: 'para', text: 'The vote is by **single transferable vote**, by secret ballot, on the proportional-representation principle. Every voter\u2019s vote carries a value. An MLA\u2019s vote value = the state\u2019s 1971-census population, divided by its elected MLAs, times one thousand. An MP\u2019s vote value = the total MLA vote value, divided by the number of elected MPs — it was 700 in the 2022 election. The formula keeps the states\u2019 and the Union\u2019s weights balanced by population, using the 1971 census as the frozen yardstick.' },
    { kind: 'formula', name: 'The vote-value formulas', latex: `\\text{MLA value} = \\frac{\\text{population}_{1971}}{\\text{elected MLAs} \\times 1000},\\quad \\text{MP value} = \\frac{\\text{total MLA value}}{\\text{elected MPs}}`, note: 'Article 55; the 1971 census is the frozen yardstick' },
    { kind: 'para', text: 'Now the real tally. In July 2022 the college had 4,803 electors — 771 MPs and 4,032 MLAs. The Election Commission\u2019s result sheet reads: Droupadi Murmu 676,803, Yashwant Sinha 380,177, total valid value 1,056,980. The winning line is a quota: total valid votes, halved, plus one. Derivation below. Murmu\u2019s margin: 296,626. Her share: 64.03 percent. One arithmetic, four exam numbers.' },
    { kind: 'derivation', title: 'Deriving the 2022 winning quota', statement: 'From the 2022 result sheet, derive the quota and show the winner crossed it.', steps: [
      { label: 'The total', explanation: 'Add the two candidates\u2019 vote values: 676,803 plus 380,177.', formula: '676803 + 380177 = 1056980' },
      { label: 'Halve it', explanation: 'The quota rule takes half the total valid votes: 1,056,980 divided by 2.', formula: '1056980 \\div 2 = 528490' },
      { label: 'Add one', explanation: 'The rule says plus one: 528,490 plus 1.', formula: '528490 + 1 = 528491' },
      { label: 'Cross the line', explanation: 'Murmu holds 676,803, which is above 528,491; Sinha holds 380,177, below. The margin is 676,803 minus 380,177.', formula: '676803 - 380177 = 296626' },
    ], result: '676803 - 380177 = 296626' },
    { kind: 'figure', caption: 'The quota ruler: total, half, plus one, and the two candidates placed on either side of the line.', svg: pol7CQuotaSvg() },
    { kind: 'example', title: 'Order the 2022 numbers under examination pressure', steps: [
      'Sol. — The question hands you four numbers and one blank: quota, total, margin, share.',
      'Now, — lay them smallest-first on a scratch line: 296,626; 528,491; 676,803; 1,056,980.',
      'Then, — identify each: the margin is the difference of the two candidates; the quota is half the total plus one; the winner\u2019s value crosses the quota; the total is the sum.',
      'So, — check one pair by subtraction: 676,803 minus 380,177 gives 296,626 — the margin\u2019s identity holds.',
      'Then, — check the other pair: 1,056,980 halved plus 1 gives 528,491 — the quota\u2019s identity holds.',
      'Hence, — under pressure: total first, quota second, winner third, margin last — the four numbers sort themselves.',
    ], answer: 'total 1,056,980 -> quota 528,491 -> Murmu 676,803 -> margin 296,626', figures: [{ caption: 'The scratch-line order of the four 2022 numbers, smallest first, each labelled with its identity.', svg: pol7CQuotaSvg() }] },
    { kind: 'para', text: 'The exit door: impeachment. Article 61 lets Parliament remove a President for violation of the Constitution. The bar is high — a charge with a 14-day notice, then a two-thirds majority of the TOTAL membership of BOTH houses. It has never once been used. The bar is meant to be heavy.' },
    { kind: 'heading', text: 'The President\u2019s Hands: Powers, Vetoes, Ordinances' },
    { kind: 'para', text: 'What may the President do? Appoint: the Prime Minister and, on the PM\u2019s advice, the other ministers (Article 75); the Attorney General (Article 76); governors, judges and constitutional officers. Convene: Articles 85 and 86 — summon the houses, prorogue them, dissolve the Lok Sabha, and address either house. And one dramatic lever: Article 108 lets the President call a **joint sitting** of both houses when an ordinary bill is deadlocked. How often? Exactly three times in the republic\u2019s history: the Dowry Prohibition Bill in 1961, the Banking Service Commission (Repeal) Bill in 1978, and POTA in 2002.' },
    { kind: 'figure', caption: 'The veto decision tree: assent, one return, the pocket, and the two special branches — the money bill\u2019s deemed assent and the reserved state bill\u2019s absolute veto.', svg: pol7CVetoSvg() },
    { kind: 'para', text: 'Every ordinary bill ends at the President\u2019s desk, and Article 111 gives three moves. Assent. Return it ONCE for reconsideration — the **suspensive veto**; if both houses pass it again, assent is compelled. Or sit on it — the **pocket veto**, no time limit at all. The pocket veto is real, and it has a real face: in 1986 President Zail Singh sat on the Indian Post Office (Amendment) Bill until the bill quietly died. Two special branches complete the tree: a money bill cannot be returned — Article 108(4) deems it assented after 14 days; and a state bill reserved under Article 201 meets an ABSOLUTE veto — the President may refuse for good.' },
    { kind: 'para', text: 'State bills travel one step further and meet a fourth kind of choice. A state bill — especially one touching the Concurrent List or the states\u2019 own shape — may be RESERVED by the Governor for the President (Article 201). The President then may assent, withhold, or (for a non-money bill) direct the state to reconsider once. Withholding here is FINAL — no house can pass the bill again over the President\u2019s refusal. That is why the tree\u2019s absolute-veto branch belongs to reserved state bills: the ordinary veto tree never carries a final no, but Article 201\u2019s branch does. The exam pair — Article 111\u2019s suspensive moves vs Article 201\u2019s final one — is a classic prelims split.' },
    { kind: 'para', text: 'One power looks like lawmaking: the **ordinance**. Article 123 lets the President promulgate an ordinance when neither house is sitting — law by emergency shortcut, with the same force as an Act. The 44th Amendment (1978) wrote two brakes into the design: the advice to promulgate must be in WRITING, and the ordinance must be laid before the houses and approved within SIX WEEKS of reassembly, or it dies. The clock is the exam question.' },
    { kind: 'figure', caption: 'The ordinance clock: written advice, promulgation, then the six-week approval window after reassembly.', svg: pol7CClockSvg() },
    { kind: 'para', text: 'The veto\u2019s history is short but instructive. The pocket veto of 1986 was never repeated — a President who sits on a bill forever invites a constitutional row, and every successor has preferred the visible moves. The suspensive veto has been exercised a handful of times; each return forced Parliament to pass the bill again in the open. The ordinary discipline, in practice, is assent: the President\u2019s regular power is the prompt one, and the vetoes are the emergency brakes. Exams ask for the TREE, not the frequency — draw all three branches, name the 1986 use, and move on.' },
    { kind: 'para', text: 'The ordinance\u2019s record is the more debated one. The device exists for emergencies — Parliament is simply not sitting. In practice, ordinances have sometimes been promulgated for convenience, re-promulgated when the six-week window closed, and only later converted into Acts. The Supreme Court has frowned on re-promulgation as fraud on the constitutional power (the D.C. Wadhwa line of cases, where a court warned against ruling by ordinance in a state where assemblies sat rarely). Hold the honest summary: lawful in design, debatable in practice, and judged by the same standard each time — was there a real emergency, and did the houses get their say within six weeks?' },

    { kind: 'callout', tone: 'warn', title: 'Three clocks that swap themselves in exams', text: 'Six weeks: the ordinance\u2019s approval window after reassembly. Fourteen days: the Rajya Sabha\u2019s window on a money bill. Fourteen days again: the deemed assent of Article 108(4). And the 14-day impeachment notice belongs to Article 61. Four clocks, three numbers — write each next to its article, or the options will read plausibly and grade zero.' },
    { kind: 'heading', text: 'The Prime Minister and the Council' },
    { kind: 'para', text: 'The President\u2019s advice comes from the **Council of Ministers**, and the Constitution wires the relation tight. Article 74: there SHALL be a Council with the Prime Minister at its head to aid and advise the President — the 42nd Amendment (1976) made the advice binding, and the 44th (1978) let the President send ONE reconsideration back, after which the advice binds. Article 75: the ministers are appointed by the President, hold office during the President\u2019s pleasure, and the Council is **collectively responsible** to the Lok Sabha — one vote of no confidence brings the whole team down.' },
    { kind: 'para', text: 'How big may the team be? The 91st Amendment (2003) fixed the cap: the Council\u2019s size shall not exceed FIFTEEN PERCENT of the Lok Sabha\u2019s strength. Walk it: 543 seats, times 0.15, is 81.45; the floor is 81. So the biggest cabinet India can carry is 81 ministers. The cap exists because the 1990s saw ministry lists swell; the amendment clipped them for good.' },
    { kind: 'formula', name: 'The 15 percent cap', latex: `\\lfloor 543 \\times 0.15 \\rfloor = \\lfloor 81.45 \\rfloor = 81`, note: 'the 91st Amendment (2003) cap on the Council of Ministers' },
    { kind: 'para', text: 'Inside the team, the **ministries and departments** do the daily work: a ministry is a minister\u2019s charge, a department is its civil-service engine, and the cabinet is the inner table where the big calls are made. This book touches the machinery here and stops — the administrative depth belongs to the Public Administration shelf, which this lesson cross-references. What the exam wants from THIS lesson is the constitutional frame: appointment (75), responsibility (75), the cap (91st), and the advice chain (74).' },
    { kind: 'terms', items: [
      { term: 'Executive', def: 'The hand of government that decides and applies the laws — the President, the Council of Ministers, and the civil service beneath them.' },
      { term: 'Electoral college', def: 'The body that elects the President: every elected member of Parliament plus every elected member of the state assemblies (including Delhi and Puducherry), voting by single transferable vote.' },
      { term: 'Ordinance', def: 'A temporary law the President promulgates under Article 123 while Parliament is not sitting; it must be approved within six weeks of reassembly or it dies.' },
      { term: 'Collective responsibility', def: 'Article 75\u2019s rule that the whole Council of Ministers stands or falls together before the Lok Sabha — one vote of no confidence dismisses every minister.' },
      { term: 'Money bill', def: 'A bill under Article 110 that deals only with taxes, borrowing or money from the Consolidated Fund; it starts in the Lok Sabha, and the Speaker\u2019s certificate that it is one is final.' },
      { term: 'Quorum', def: 'The minimum members needed to transact business: one tenth of a house\u2019s total membership under Article 100 — 55 in a 543-seat Lok Sabha, 25 in a 245-seat Rajya Sabha.' },
    ] },
    { kind: 'heading', text: 'The Sessions Clock and the Officers' },
    { kind: 'para', text: 'Parliament\u2019s year has a rhythm, and Article 85 writes it. The President summons each house from time to time, prorogues it when a sitting closes, and dissolves only the Lok Sabha when its term or its politics end. Six months is the longest legal gap between one sitting and the next — a house cannot be left silent for half a year. Three sessions give the rhythm its names: the budget session from late winter, the monsoon session from mid-year, the winter session from late autumn. The names are custom; the six-month ceiling is law.' },
    { kind: 'para', text: 'The officers of the two houses deserve one clean paragraph each. The Lok Sabha elects a Speaker and a Deputy Speaker (Article 93). The Speaker is the house\u2019s referee and the Constitution\u2019s one final voice on a money bill\u2019s identity; a Deputy stands by, and in the Speaker\u2019s absence the Deputy — or a member panel — takes the chair. The Rajya Sabha\u2019s chair is different in kind: the Vice-President of India presides over it EX officio (Article 64), and a Deputy Chairman elected from the house stands in. One chair is elected by the house it chairs; the other arrives with a constitutional office. The asymmetry is deliberate — the lower house picks its own referee; the upper house is chaired by the federal republic\u2019s second citizen.' },
    { kind: 'para', text: 'Inside each sitting, the day itself has a clock. The first hour is Question Hour — ministers answer the house face to face, and starred questions get oral answers with supplements. The hour after the Question Hour grew into the Zero Hour — Indian Parliament\u2019s own invention, no rulebook, no notice: members raise matters of urgent public importance straight away. Then the legislative business runs through its readings. Exams rarely go deeper than the two hours\u2019 names, but the names carry design: one hour is the government\u2019s answer time; the other is the opposition\u2019s raise-the-alarm time.' },
    { kind: 'callout', tone: 'definition', title: 'The money bill, defined once', text: 'A money bill is a bill that contains ONLY provisions dealing with all or any of Article 110\u2019s list — the imposition, abolition, remission, alteration or regulation of any tax; borrowing by the government; custody of the Consolidated Fund; appropriations; and the like. If a bill carries any clause beyond that list, it is not a money bill. In five-year-old words: a money bill is a bill that only moves, keeps or raises the republic\u2019s money — anything else riding along disqualifies it, and the Speaker\u2019s certificate is the last word on the question.' },
    { kind: 'heading', text: 'The Impeachment, the Oath and the Second Look' },
    { kind: 'para', text: 'Read Article 61 once slowly, because every word is a bar. The charge: violation of the Constitution — not misconduct in a ministry, not an unpopular decision. The move: the charge must sit for FOURTEEN DAYS before either house can take it up — cooling time, so a majority\u2019s anger cannot pass for impeachment. The vote: a two-thirds majority of the TOTAL membership of EACH house, present or absent — the heaviest ordinary vote the Constitution asks for. And the sequel: the President stops being President from the day the second house passes the charge. In seven decades, not one President has crossed that bar.' },
    { kind: 'para', text: 'The oath is the smaller ceremony with the bigger meaning. Article 60 has the President swear to preserve, protect and defend the Constitution and the law — before the Chief Justice of India. Read the verbs in order: preserve what exists, protect it when attacked, defend it when it matters most. The whole constitutional order fits in one sentence, and the sentence is spoken to the judiciary\u2019s head — a quiet design hint about who guards the referees.' },
    { kind: 'para', text: 'And a second look at the college\u2019s arithmetic, because two questions hide in it. First: why the 1971 census and not the latest count? Because the framers froze the yardstick so that states\u2019 populations moving apart would not change the President\u2019s election arithmetic every decade — the same freeze that governs delimitation, for the same reason. Second: why do the states outweigh the Union in the college — 4,032 MLAs to 771 MPs? Because the republic is a Union of states; its head is elected with the states\u2019 voice at its loudest. Both questions are one-line answers, and both have appeared in exams.' },
    { kind: 'para', text: 'Article 79 names the three parts of Parliament: the President and two houses. The **Lok Sabha** may hold 552 members; today it seats 543. The **Rajya Sabha** may hold 250 — 238 elected by the state assemblies plus 12 nominated for letters, art, science and social service; today it seats 245. The two houses are built differently on purpose. The Lok Sabha\u2019s term is five years, dissolvable. The Rajya Sabha never dissolves — it is the permanent house; one third of its members retire every two years, each serving six years. The states\u2019 voice sits in the second chair on purpose: the Rajya Sabha is the federal second chamber.' },
    { kind: 'table', caption: 'The two houses in one view: sizes, terms, and the special powers that mark the difference.', head: ['House', 'Max and current strength', 'Term', 'Special power'], rows: [
      ['Lok Sabha', '552 max; 543 now', '5 years, dissolvable', 'money bills start and finish here; it can unmake the government'],
      ['Rajya Sabha', '250 max (238 + 12); 245 now', 'permanent; 6-year terms, one third retiring every 2 years', 'the federal second chamber; it can let an ordinary bill pass over a LS refusal via Article 108\u2019s joint sitting'],
    ] },
    { kind: 'para', text: 'The officers and the floor rules. The Speaker and a Deputy Speaker — Article 93 — chair the Lok Sabha; the Vice-President chairs the Rajya Sabha (Article 64). Business needs a **quorum**: one tenth of each house\u2019s total membership (Article 100) — for 543 seats, 55 members make a house. Privileges live in Article 105: free speech inside, and no court process over anything said or any vote given. The houses meet in three sessions a year under Article 85 — the budget session, the monsoon session, the winter session — and the gaps between them may not exceed six months.' },
    { kind: 'callout', tone: 'insight', title: 'Why two houses at all?', text: 'One house could pass anything twice, fast. The second house exists to slow legislation down and to speak for the states. Its permanence is the design: when the Lok Sabha dissolves mid-crisis, the Rajya Sabha still sits — the republic never loses a legislative voice. And its 12 nominated seats give scholars and artists a vote without an election. Slow, federal, continuous: the Rajya Sabha\u2019s three reasons, one line each.' },
    { kind: 'heading', text: 'How a Bill Becomes Law' },
    { kind: 'para', text: 'Who may introduce a bill? Any member — a minister\u2019s bill (government business) or a private member\u2019s bill, moved by any MP who is not a minister. The distinction matters more than it sounds: the great majority of laws that pass are government bills, because the majority\u2019s votes decide; but private members\u2019 bills are the house\u2019s own idea-box — some landmark laws began there, and one private member\u2019s bill (the Muslim Women (Protection of Rights on Divorce) line of legislation aside) still gets asked in quizzes as the earliest private member\u2019s law. The exam-level summary: both kinds ride the SAME two tracks; only their introducers differ.' },
    { kind: 'para', text: 'And a word on the readings, because the vocabulary repeats in every paper. First reading: the bill is introduced, its title read, its outline printed — no vote on substance. Second reading: the heart — the general discussion, then a committee stage where clauses are walked and amendments moved, then the clause-by-clause consideration. Third reading: the house votes on the bill as a whole. The second house repeats the same three readings. A joint sitting, when it comes, hears the DEADLOCKED bill once more as a single body. Six readings, two houses, one possible joint sitting — that is the whole journey\u2019s skeleton.' },

    { kind: 'para', text: 'Two tracks, one destination. TRACK A — the ordinary bill: it may start in either house, must pass both in the same form, and a deadlock sends it to a joint sitting (Article 108) where the Lok Sabha\u2019s larger numbers usually decide. TRACK B — the money bill: Article 110 defines it (taxes, borrowing, the Consolidated Fund), it starts in the Lok Sabha only, the SPEAKER certifies it and the certificate is final, and the Rajya Sabha may only hold it 14 days and recommend — the lower house may accept or refuse. Track A protects deliberation; Track B protects the purse\u2019s accountability to the directly elected house.' },
    { kind: 'figure', caption: 'The two tracks side by side: the ordinary bill\u2019s joint-sitting door with its three uses, and the money bill\u2019s Speaker certificate and 14-day window.', svg: pol7CBillSvg() },
    { kind: 'para', text: 'One more law of the floor: the **Tenth Schedule** on defection. The 52nd Amendment (1985) wrote it: an MP or MLA who defects from the party\u2019s whip loses the seat, with the presiding officer deciding. The 91st Amendment (2003) closed the bulk-defection door: no splitting into a smaller group to keep seats. And Kihoto Hollohan (1992) placed a check: the presiding officer\u2019s decision is judicially reviewable. Recall, defect, review — the three beats exams ask.' },
    { kind: 'heading', text: 'The Committees: Where the Real Reading Happens' },
    { kind: 'para', text: 'Plenary sittings debate; committees read. The census: the **Public Accounts Committee** — 22 members, 15 from the Lok Sabha and 7 from the Rajya Sabha — walks the CAG\u2019s audit reports, and by convention an opposition member chairs it. The **Estimates Committee** — 30 members, ALL from the Lok Sabha — studies budget estimates before the money moves. The **Committee on Public Undertakings** — 22 again, 15 plus 7 — audits the government\u2019s companies. And the modern layer: 24 **department-related standing committees**, 31 members each (21 plus 10), set up in 1993, examining every ministry\u2019s demands year-round.' },
    { kind: 'figure', caption: 'The committee census as bars: PAC 22 (15+7), Estimates 30 (all LS), CPU 22 (15+7), and the 24 DRSCs of 31 each — 744 seats in total.', svg: pol7CCommitteeSvg() },
    { kind: 'para', text: 'Why did 1993 matter so much? Before the department-related standing committees, each ministry\u2019s spending plans were examined only during the thin budget window — weeks of loud sittings, no deep reading. The 17 DRSCs that began in 1993 (now 24) gave every ministry a PERMANENT room where its demands for grants are examined year-round, where experts and documents appear, and where members of both houses sit side by side. The committee layer quietly became the hardest-working part of Parliament: most of the scrutiny, almost none of the headlines. Exams price 1993 as a date; the design reason is the half that scores.' },
    { kind: 'para', text: 'One more custom rides the committee layer: the chair of the Public Accounts Committee goes to the opposition by CONVENTION, not by rule. No article says it; every House has honoured it for decades. The pair to remember: the CAG audits (constitutional), the PAC reads the audits (convention-led), and the Estimates Committee (all-Lok Sabha) works the other end of the same money — before it is spent, not after. Three committees, two ends of the money\u2019s journey, one opposition chair by custom.' },

    { kind: 'derivation', title: 'Deriving the DRSC seat total', statement: 'Derive the department-related standing committees\u2019 total seats and the Lok Sabha\u2019s share.', steps: [
      { label: 'One committee', explanation: 'Each DRSC seats 31: 21 from the Lok Sabha and 10 from the Rajya Sabha.', formula: '21 + 10 = 31' },
      { label: 'All 24', explanation: 'Multiply by the committee count.', formula: '24 \\times 31 = 744' },
      { label: 'The LS share', explanation: 'Lok Sabha members across the DRSCs: 24 times 21.', formula: '24 \\times 21 = 504' },
      { label: 'Read it', explanation: '504 of 744 seats — roughly two thirds — belong to the directly elected house, echoing the money track\u2019s tilt. The committee layer carries the same design logic as the plenary.', formula: '504 \\div 744 \\approx 0.677' },
    ], result: '504 \\div 744 \\approx 0.677' },
    { kind: 'heading', text: 'The Design Reading: Why These Two Hands Move Together' },
    { kind: 'para', text: 'Step back and look at the whole machine once. The President is chosen by an ELECTED college but is not answerable to any house; the Council is chosen from the majority\u2019s side and IS answerable to the Lok Sabha every single day. The two houses split the work by kind: money and confidence belong to the directly elected chamber; review, continuity and the states\u2019 voice belong to the permanent one. The committees carry the detailed reading away from the loud plenary floor. And the assent tree, the ordinance clock and the joint sitting sit at the joints, each with its own brake. Nothing in the frame is decorative; every piece answers one question: who may decide what, and who checks it.' },
    { kind: 'para', text: 'Now look at the seams for the favourite exam questions. The money-bill track concentrates power in the Speaker\u2019s certificate — a deliberate tie between the purse and the majority\u2019s house. The anti-defection law concentrates discipline in the presiding officer\u2019s chair — with Kihoto\u2019s judicial-review leash on it. The 15 percent cap concentrates the government\u2019s size into arithmetic — no discretion to appoint at will. Three seams, three reforms, one pattern: the republic keeps tightening its own screws where practice loosened them.' },
    { kind: 'para', text: 'Where does this lesson sit in the book? Chapter 6 built the Constitution\u2019s making and its rights. This lesson built the working machinery — the hands. The next lesson (7.4) walks the referee: the courts and judicial review. And the bodies that keep the machine honest — the auditors, the commissioners, the election machinery — get their own census in 7.5. If you can name every article this lesson pinned, you hold the middle chapter of the whole GS2 polity arc.' },
    { kind: 'para', text: 'One habit to carry into the exam hall: answer by article, then by number, then by year. Article 55 for the college; the 2022 tally for its arithmetic; Article 111 for the vetoes; 1986 for the pocket; Article 123 plus six weeks for the ordinance; Article 110 plus 14 days for the money track; the 91st Amendment plus 81 for the cap; the 52nd, the 91st and Kihoto for defection; 22, 30, 22 and 744 for the committees. Ten anchors, ten answers — and every one of them is a number you have now derived, not memorised.' },
    { kind: 'callout', tone: 'insight', title: 'The two hands in five-year-old words', text: 'One hand writes the plans and counts the money. The other hand says whether the plans follow the family\u2019s rulebook and whether the money was spent on what the plans said. The President is the family\u2019s eldest — chosen by the whole extended family, allowed to say not-yet, never allowed to rule alone. The Parliament is the big family meeting — the room where money questions are decided by the members everyone elected, and the older members (the states\u2019 house) keep meeting even when the younger ones go home to campaign. When the two hands work together, the house runs. When they quarrel, the rulebook says who wins. That rulebook is the next lesson.' },
    { kind: 'heading', text: 'Where This Appears in Examinations' },
    { kind: 'para', text: 'A Mains skeleton for the GS2 line \u201cParliament and State legislatures — structure, functioning, conduct of business, powers and privileges\u201d. Open with the two houses\u2019 design (sizes, terms, why permanent). Then the tracks: ordinary vs money, the three joint sittings, the Speaker\u2019s certificate. Then privileges (105) and the Tenth Schedule with its two amendments and one case. Then the committee census as the working answer: 22, 30, 22, and 24 x 31 = 744. Close on the executive\u2019s frame: 74\u2019s binding advice, 75\u2019s collective responsibility, the 15 percent cap.' },
    { kind: 'callout', tone: 'exam', title: 'The repeat questions, in one box', text: 'Prelims asks the tally (4,803 = 771 + 4,032; 676,803; 528,491; margin 296,626), the three joint sittings by name and year, the 1986 pocket veto, the two 14-day windows, the 15 percent cap, and the committee census. Mains asks the money-bill track\u2019s design defence and the Rajya Sabha\u2019s permanence. Every answer carries its article number — the numbers ARE the answer.' },
    { kind: 'quiz', title: 'Quiz: the two hands in five questions', items: [
      { q: 'In the 2022 presidential election, the winner\u2019s total vote value was:', options: ['380,177', '528,491', '1,056,980', '296,626', '676,803'], answer: 4, explain: 'Droupadi Murmu\u2019s final value was 676,803 of the 1,056,980 total valid value; 528,491 was the quota, 380,177 was Sinha\u2019s tally, and 296,626 was the margin. The ECI\u2019s result sheet is the pin.' },
      { q: 'Which President exercised the pocket veto, and on which bill?', options: ['R. Venkataraman on a finance bill, 1989', 'Fakhruddin Ali Ahmed on an ordinance bill, 1977', 'V.V. Giri on a states bill, 1969', 'Zail Singh on the Indian Post Office (Amendment) Bill, 1986', 'K.R. Narayanan on a patent bill, 1995'], answer: 3, explain: 'Zail Singh sat on the Indian Post Office (Amendment) Bill in 1986 with no time limit running — the pocket veto\u2019s one classic Indian use. The other pairings are invented; the exam tests the one real face.' },
      { q: 'On a money bill, the Rajya Sabha may:', options: ['reject it outright', 'amend it clause by clause', 'hold it 14 days and recommend; the Lok Sabha may refuse the recommendations', 'return it to the President for reconsideration', 'refer it to a joint sitting'], answer: 2, explain: 'Article 109\u2019s window: two weeks (14 days) with recommendations only, and the Lok Sabha is free to accept or refuse them. Rejection, amendment and the joint sitting belong to ordinary bills; the President\u2019s reconsideration is the veto tree\u2019s business.' },
      { q: 'The maximum size of the Council of Ministers, under the 91st Amendment, for a Lok Sabha of 543 is:', options: ['90', '81', '85', '79', '75'], answer: 1, explain: 'The cap is 15 percent: 543 x 0.15 = 81.45, floored to 81 — which sits at index 1 here. The other figures are round-number distractors; the exam wants the arithmetic, not a guess.' },
      { q: 'The Rajya Sabha\u2019s retirement rhythm is:', options: ['all members retire together every 5 years', 'one third every two years, each member serving six years', 'one quarter every year', 'one half every 3 years', 'it dissolves with the Lok Sabha'], answer: 1, explain: 'The second chamber is permanent: one third retires every two years and each member serves six years, so the house never dissolves. The 5-year rhythm belongs to the Lok Sabha; the other fractions are distractors.' },
    ] },
    { kind: 'exercises', title: 'Fifteen questions on the executive and the Parliament', sets: [
      { level: 'L1', questions: [
        { q: 'Name the two houses of Parliament and give each one\u2019s current strength.', solution: [
          'Sol. — Take the two houses in order.',
          'Now, — the Lok Sabha: 543 members today (552 is the ceiling).',
          'Then, — the Rajya Sabha: 245 today (250 is the ceiling, 238 elected + 12 nominated).',
          'Hence, — Lok Sabha 543; Rajya Sabha 245.',
        ], answer: 'Lok Sabha 543 of 552; Rajya Sabha 245 of 250' },
        { q: 'How many times has a joint sitting been called, and name the bills.', solution: [
          'Sol. — The joint sitting of Article 108, counted.',
          'Now, — exactly three times in the republic\u2019s history.',
          'Then, — the Dowry Prohibition Bill, 1961.',
          'So, — the Banking Service Commission (Repeal) Bill, 1978.',
          'Then, — POTA, 2002.',
          'Hence, — three: Dowry 1961, Banking Repeal 1978, POTA 2002.',
        ], answer: 'three — the Dowry Prohibition Bill (1961), the Banking Service Commission (Repeal) Bill (1978), POTA (2002)' },
      ] },
      { level: 'L2', questions: [
        { q: 'Compute the total valid value of the 2022 presidential election from its two candidates\u2019 tallies.', solution: [
          'Sol. — Add the two tallies.',
          'Now, — Murmu 676,803 plus Sinha 380,177.',
          'Then, — 676,803 + 380,177 = 1,056,980.',
          'Hence, — 1,056,980 total valid value.',
        ], answer: '1,056,980' },
        { q: 'State the 91st Amendment\u2019s cap and compute it for 543 seats.', solution: [
          'Sol. — State the rule, then the arithmetic.',
          'Now, — the Council shall not exceed 15 percent of the Lok Sabha\u2019s strength (2003).',
          'Then, — 543 x 0.15 = 81.45.',
          'So, — floor it: 81.',
          'Hence, — 81 ministers maximum.',
        ], answer: '81 ministers (15 percent of 543, floored)' },
        { q: 'Who certifies a money bill, and is the certificate challengeable in the house?', solution: [
          'Sol. — Find the certifier.',
          'Now, — Article 110(3): the Speaker of the Lok Sabha certifies a money bill.',
          'Then, — the certificate is final — the house does not re-vote it.',
          'So, — the RS\u2019s 14-day recommendations are the only upper-house room.',
          'Hence, — the Speaker certifies; the certificate is final.',
        ], answer: 'the Speaker of the Lok Sabha; the certificate is final under Article 110(3)' },
      ] },
      { level: 'L3', questions: [
        { q: 'A toy state has a 1971 population of 3,20,00,000 and 80 elected MLAs. Compute the MLA vote value.', solution: [
          'Sol. — Apply the MLA formula.',
          'Now, — denominator: 80 x 1,000 = 80,000.',
          'Then, — value: 3,20,00,000 divided by 80,000.',
          'So, — 400.',
          'Hence, — each MLA\u2019s vote carries value 400.',
        ], answer: '400' },
        { q: 'In the same toy election, the total MLA value is 80,000 across 400 elected MPs. Compute the MP value.', solution: [
          'Sol. — Apply the MP formula.',
          'Now, — total MLA value: 80,000.',
          'Then, — divide by the elected MPs: 400.',
          'So, — 80,000 / 400 = 200.',
          'Hence, — each MP\u2019s vote carries value 200 in the toy election.',
        ], answer: '200' },
        { q: 'An ordinance was promulgated on 1 March; Parliament reassembled on 10 March. By what date must it be approved?', solution: [
          'Sol. — Run the ordinance clock.',
          'Now, — the 44th Amendment\u2019s window: six weeks from reassembly.',
          'Then, — six weeks from 10 March is 21 April.',
          'So, — approval or death on that clock.',
          'Hence, — 21 April (six weeks after reassembly).',
        ], answer: 'six weeks after reassembly — 21 April in this case' },
      ] },
      { level: 'L4', questions: [
        { q: 'From the 2022 tally, verify Murmu\u2019s share to two decimal places.', solution: [
          'Sol. — Take the share ratio.',
          'Now, — 676,803 over 1,056,980.',
          'Then, — 676803 / 1056980 = 0.6403...',
          'So, — as a percentage: 64.03 (two decimal places).',
          'Hence, — 64.03 percent.',
        ], answer: '64.03 percent' },
        { q: 'Derive the quorum for the Lok Sabha of 543 and for a house of 245.', solution: [
          'Sol. — Quorum is one tenth (Article 100).',
          'Now, — 543 / 10 = 54.3; a sitting needs a whole member above it.',
          'Then, — 55 members for the Lok Sabha.',
          'So, — for the Rajya Sabha: 245 / 10 = 24.5, so 25.',
          'Hence, — 55 and 25.',
        ], answer: '55 in the Lok Sabha; 25 in the Rajya Sabha' },
        { q: 'A party holds 300 of 543 seats. What is the largest Council of Ministers it may appoint?', solution: [
          'Sol. — Apply the cap to the house, not the party.',
          'Now, — the cap reads on the Lok Sabha\u2019s strength: 543.',
          'Then, — 543 x 0.15 = 81.45, floored to 81.',
          'So, — the party\u2019s 300 seats do not raise the cap; they only guarantee the votes.',
          'Hence, — 81 — the cap rides the house size, not the majority\u2019s size.',
        ], answer: '81 — the cap reads on the Lok Sabha\u2019s strength, not the majority\u2019s' },
      ] },
      { level: 'L5', questions: [
        { q: 'A money bill is returned by the President. Is the return valid? Walk the branch and answer.', solution: [
          'Sol. — Find the money-bill branch of the veto tree.',
          'Now, — Article 111\u2019s suspensive veto belongs to ordinary bills.',
          'Then, — Article 108(4) closes the door: a money bill is deemed assented after 14 days if not assented earlier.',
          'So, — the return is NOT valid; the bill\u2019s only clock is the 14-day deemed assent.',
          'Hence, — invalid: money bills cannot be returned — deemed assent after 14 days.',
        ], answer: 'no — Article 108(4): deemed assent after 14 days; no return exists for a money bill', figures: [{ caption: 'The veto tree with the money-bill branch highlighted: no return, deemed assent after 14 days.', svg: pol7CVetoSvg() }] },
        { q: 'Defend or attack in one paragraph: the Speaker\u2019s final certification of money bills concentrates power in one office. Use the 14-day window and Kihoto\u2019s review principle in the defence.', solution: [
          'Sol. — State the charge, then test it.',
          'Now, — the charge: one office decides which track a bill rides, and Track B sidelines the upper house.',
          'Then, — the defence line one: the Constitution\u2019s design ties the purse to the directly elected house, so a fast track is deliberate.',
          'So, — the defence line two: the 14-day window is not silence — the RS may still recommend, and the LS votes on record.',
          'Then, — the defence line three: Kihoto\u2019s principle shows the house of review habit — decisions of presiding officers have been made judicially reviewable before, so the charge is a question for design, not for doctrine.',
          'Hence, — the certification is powerful but deliberate; the design question is real, the unconstitutionality charge is not.',
        ], answer: 'the design ties the purse to the elected house; the 14-day recommendations and the reviewability habit answer the charge' },
      ] },
      { level: 'L6', questions: [
        { q: 'Design, with a figure, the full journey of an ordinary bill that both houses pass in different forms — name every door from introduction to assent.', solution: [
          'Sol. — Walk the track door by door.',
          'Now, — door one: introduction in either house (a minister\u2019s bill or a private member\u2019s).',
          'Then, — door two: first reading, publication, second reading committee stage, third reading — in the first house.',
          'So, — door three: the second house passes it WITH amendments — the forms now differ.',
          'Then, — door four: the first house refuses the amendments — a deadlock on a non-money bill.',
          'So, — door five: the PRESIDENT may summon a joint sitting (Article 108) — both houses sit as one body.',
          'Then, — door six: the joint sitting decides by majority of members present and voting; the Lok Sabha\u2019s numbers usually carry it.',
          'So, — door seven: the President\u2019s assent tree — assent, one return, or the pocket.',
          'Hence, — seven doors, and the joint sitting has answered exactly three deadlocks in history.',
        ], answer: 'introduction, readings in house one, the second house\u2019s amendments, deadlock, the joint sitting, the vote, then the assent tree', figures: [{ caption: 'The ordinary bill\u2019s seven doors from introduction to assent, with the joint-sitting door fourth from the end.', svg: pol7CBillSvg() }] },
        { q: 'Synthesis: the 2022 college sat at 4,803 electors. Explain in four short lines why nominated members and MLCs are excluded, and compute what fraction of the college the MPs were.', solution: [
          'Sol. — Two exclusions, one fraction.',
          'Now, — line one: nominated members hold no mandate from any voter, so their votes would dilute the college\u2019s electoral character.',
          'Then, — line two: MLCs sit in legislative councils, not assemblies — Article 55 reads on the state\u2019s ELECTED assembly members.',
          'So, — line three: the design keeps the college purely elected, states plus Union.',
          'Then, — line four, the fraction: 771 / 4,803 = 0.1605, about 16 percent — the states\u2019 assemblies carry the college\u2019s weight.',
          'Hence, — exclusion defends the electoral principle; the MPs are about 16 percent of the 2022 college.',
        ], answer: 'nominated members and MLCs are excluded to keep the college purely elected; 771 / 4,803 is about 16 percent' },
      ] },
    ] },
  ],
}
