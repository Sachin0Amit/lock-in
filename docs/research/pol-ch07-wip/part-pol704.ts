import type { Lesson } from '../../../src/data/library/types'

/**
 * political-science — chapter 7 — lesson 7.4 "The Judiciary and Judicial
 * Review" (SEAT D of the pol-ch07 authoring swarm; exam-gap lane RUN 62,
 * task 4-D — direct-written by the orchestrator per the empty-death ladder:
 * two full swarm waves returned empty with nothing staged, so the banked
 * spec was ridden by the orchestrator itself, the run-56/57/58/61 shape).
 *
 * The lesson walks the republic's referee: the Supreme Court's bench and
 * collegium (1+33=34, the two Judges Cases, the NJAC strike of 16 October
 * 2015), the five jurisdiction doors plus the curative attic, the 25 High
 * Courts and Article 226's wider door, the tribunals with Chandra Kumar's
 * guard-rail, the PIL doorway, and the separation reading.
 *
 * Prefix law: every helper carries the pol7D prefix. Palette: BOOK_FORMAT
 * vivid warm hues only (no blue/indigo, no retired hexes).
 */

const pol7Dc = {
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

const pol7Dhalo = `paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"`

function pol7DPyramidSvg(): string {
  return `<svg viewBox="0 0 760 330" role="img" aria-label="The court pyramid: 25 High Courts at the base with their 62-year retirements, the Supreme Court of 34 judges at the top with its 65-year retirements, and the two writ doors 32 and 226 marked on the side">`
    + `<rect x="8" y="8" width="744" height="314" fill="${pol7Dc.white}" stroke="${pol7Dc.green}" stroke-width="2"/>`
    + `<text x="380" y="38" text-anchor="middle" font-size="18" font-weight="bold" fill="${pol7Dc.deep}" ${pol7Dhalo}>the court pyramid</text>`
    + `<rect x="230" y="70" width="300" height="72" fill="${pol7Dc.panel2}" stroke="${pol7Dc.orange}" stroke-width="2.4" rx="8"/>`
    + `<text x="380" y="100" text-anchor="middle" font-size="15" font-weight="bold" fill="${pol7Dc.orange}" ${pol7Dhalo}>SUPREME COURT (Articles 124-147)</text>`
    + `<text x="380" y="124" text-anchor="middle" font-size="13" fill="${pol7Dc.ink}" ${pol7Dhalo}>1 Chief Justice + 33 judges = 34</text>`
    + `<rect x="170" y="166" width="420" height="72" fill="${pol7Dc.white}" stroke="${pol7Dc.teal}" stroke-width="2.4" rx="8"/>`
    + `<text x="380" y="196" text-anchor="middle" font-size="15" font-weight="bold" fill="${pol7Dc.tealInk}" ${pol7Dhalo}>25 HIGH COURTS (Articles 214-231)</text>`
    + `<text x="380" y="220" text-anchor="middle" font-size="13" fill="${pol7Dc.ink}" ${pol7Dhalo}>Amaravati the 25th, 1 January 2019</text>`
    + `<rect x="110" y="262" width="540" height="44" fill="${pol7Dc.panel}" stroke="${pol7Dc.amber}" stroke-width="2.2" rx="8"/>`
    + `<text x="380" y="284" text-anchor="middle" font-size="13" font-weight="bold" fill="${pol7Dc.amber}" ${pol7Dhalo}>the writ doors: Article 32 (SC) and Article 226 (HC)</text>`
    + `<text x="380" y="298" text-anchor="middle" font-size="11.5" fill="${pol7Dc.ink}" ${pol7Dhalo}>retirements: 65 at the top, 62 in the middle</text>`
    + `</svg>`
}

function pol7DLadderSvg(): string {
  return `<svg viewBox="0 0 760 360" role="img" aria-label="The five jurisdiction doors of the Supreme Court as a ladder: original Article 131, writ Article 32, appellate Articles 132 to 136, advisory Article 143, review Article 137, and the curative attic from Rupa Ashok Hurra 2002 above the ladder">`
    + `<rect x="8" y="8" width="744" height="344" fill="${pol7Dc.white}" stroke="${pol7Dc.green}" stroke-width="2"/>`
    + `<text x="380" y="38" text-anchor="middle" font-size="18" font-weight="bold" fill="${pol7Dc.deep}" ${pol7Dhalo}>the five doors + one attic</text>`
    + `<rect x="60" y="240" width="400" height="56" fill="${pol7Dc.panel}" stroke="${pol7Dc.amber}" stroke-width="2.2" rx="8"/>`
    + `<text x="80" y="264" font-size="13.5" font-weight="bold" fill="${pol7Dc.amber}" ${pol7Dhalo}>DOOR 1 — ORIGINAL (Article 131)</text>`
    + `<text x="80" y="284" font-size="12" fill="${pol7Dc.ink}" ${pol7Dhalo}>centre vs state disputes start HERE</text>`
    + `<rect x="60" y="176" width="400" height="56" fill="${pol7Dc.white}" stroke="${pol7Dc.green}" stroke-width="2.2" rx="8"/>`
    + `<text x="80" y="200" font-size="13.5" font-weight="bold" fill="${pol7Dc.deep}" ${pol7Dhalo}>DOOR 2 — WRIT (Article 32)</text>`
    + `<text x="80" y="220" font-size="12" fill="${pol7Dc.ink}" ${pol7Dhalo}>fundamental rights go straight to the top</text>`
    + `<rect x="60" y="112" width="400" height="56" fill="${pol7Dc.panel2}" stroke="${pol7Dc.orange}" stroke-width="2.2" rx="8"/>`
    + `<text x="80" y="136" font-size="13.5" font-weight="bold" fill="${pol7Dc.orange}" ${pol7Dhalo}>DOOR 3 — APPELLATE (132-136)</text>`
    + `<text x="80" y="156" font-size="12" fill="${pol7Dc.ink}" ${pol7Dhalo}>constitutional 132 · civil 133 · criminal 134 · SLP 136</text>`
    + `<rect x="60" y="48" width="400" height="56" fill="${pol7Dc.white}" stroke="${pol7Dc.teal}" stroke-width="2.2" rx="8"/>`
    + `<text x="80" y="72" font-size="13.5" font-weight="bold" fill="${pol7Dc.tealInk}" ${pol7Dhalo}>DOOR 4 — ADVISORY (Article 143)</text>`
    + `<text x="80" y="92" font-size="12" fill="${pol7Dc.ink}" ${pol7Dhalo}>the President may ask; the court may answer</text>`
    + `<rect x="500" y="176" width="220" height="120" fill="${pol7Dc.white}" stroke="${pol7Dc.deep}" stroke-width="2.2" rx="8"/>`
    + `<text x="610" y="204" text-anchor="middle" font-size="13.5" font-weight="bold" fill="${pol7Dc.deep}" ${pol7Dhalo}>DOOR 5 — REVIEW (137)</text>`
    + `<text x="610" y="228" text-anchor="middle" font-size="12" fill="${pol7Dc.ink}" ${pol7Dhalo}>re-read its own judgment</text>`
    + `<text x="610" y="250" text-anchor="middle" font-size="12" fill="${pol7Dc.ink}" ${pol7Dhalo}>and the curative attic</text>`
    + `<text x="610" y="270" text-anchor="middle" font-size="12" fill="${pol7Dc.tealInk}" ${pol7Dhalo}>Rupa Ashok Hurra, 2002</text>`
    + `<rect x="60" y="312" width="660" height="32" fill="${pol7Dc.panel}" stroke="${pol7Dc.sep}" stroke-width="1.6" rx="6"/>`
    + `<text x="380" y="333" text-anchor="middle" font-size="12" fill="${pol7Dc.tealInk}" ${pol7Dhalo}>five doors to walk through, one attic for the rarest rehearing</text>`
    + `</svg>`
}

function pol7DCollegiumSvg(): string {
  return `<svg viewBox="0 0 760 300" role="img" aria-label="The appointment flow: the collegium of the Chief Justice and four senior judges recommends, the government may return names once, and the appointment lands with the President, with milestone badges 1993 Second Judges Case, 1998 Third Judges Case, and 16 October 2015 the NJAC struck down 4 to 1">`
    + `<rect x="8" y="8" width="744" height="284" fill="${pol7Dc.white}" stroke="${pol7Dc.green}" stroke-width="2"/>`
    + `<text x="380" y="38" text-anchor="middle" font-size="18" font-weight="bold" fill="${pol7Dc.deep}" ${pol7Dhalo}>how judges are appointed now</text>`
    + `<rect x="60" y="66" width="280" height="70" fill="${pol7Dc.panel2}" stroke="${pol7Dc.orange}" stroke-width="2.2" rx="8"/>`
    + `<text x="200" y="94" text-anchor="middle" font-size="14" font-weight="bold" fill="${pol7Dc.orange}" ${pol7Dhalo}>the COLLEGIUM</text>`
    + `<text x="200" y="118" text-anchor="middle" font-size="12" fill="${pol7Dc.ink}" ${pol7Dhalo}>CJI + 4 senior most judges (1998)</text>`
    + `<defs><marker id="pol7Dar1" markerWidth="10" markerHeight="10" refX="8" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6" fill="none" stroke="${pol7Dc.green}" stroke-width="1.8"/></marker></defs>`
    + `<line x1="340" y1="101" x2="430" y2="101" stroke="${pol7Dc.green}" stroke-width="2.2" marker-end="url(#pol7Dar1)"/>`
    + `<text x="385" y="88" text-anchor="middle" font-size="11" fill="${pol7Dc.tealInk}" ${pol7Dhalo}>recommends</text>`
    + `<rect x="434" y="66" width="270" height="70" fill="${pol7Dc.white}" stroke="${pol7Dc.amber}" stroke-width="2.2" rx="8"/>`
    + `<text x="569" y="94" text-anchor="middle" font-size="14" font-weight="bold" fill="${pol7Dc.amber}" ${pol7Dhalo}>the GOVERNMENT</text>`
    + `<text x="569" y="118" text-anchor="middle" font-size="12" fill="${pol7Dc.ink}" ${pol7Dhalo}>may return a name once; must accept on reiteration</text>`
    + `<line x1="569" y1="136" x2="380" y2="176" stroke="${pol7Dc.green}" stroke-width="2.2" marker-end="url(#pol7Dar1)"/>`
    + `<rect x="230" y="180" width="300" height="56" fill="${pol7Dc.panel}" stroke="${pol7Dc.deep}" stroke-width="2.2" rx="8"/>`
    + `<text x="380" y="204" text-anchor="middle" font-size="14" font-weight="bold" fill="${pol7Dc.deep}" ${pol7Dhalo}>the PRESIDENT appoints</text>`
    + `<text x="380" y="226" text-anchor="middle" font-size="12" fill="${pol7Dc.ink}" ${pol7Dhalo}>Article 124 — after the collegium route</text>`
    + `<rect x="60" y="246" width="660" height="34" fill="${pol7Dc.white}" stroke="${pol7Dc.red}" stroke-width="2" rx="6"/>`
    + `<text x="380" y="268" text-anchor="middle" font-size="12" font-weight="bold" fill="${pol7Dc.red}" ${pol7Dhalo}>milestones: 1993 the collegium born · 1998 sized at CJI + 4 · 16 Oct 2015 the NJAC struck down (4:1)</text>`
    + `</svg>`
}

function pol7DReviewSvg(): string {
  return `<svg viewBox="0 0 760 300" role="img" aria-label="The four-station review timeline: Shankari Prasad 1951, Golak Nath 1967, Kesavananda Bharati 1973, Minerva Mills 1980, with the pointer to lesson 6.3 where the basic structure story lives in full">`
    + `<rect x="8" y="8" width="744" height="284" fill="${pol7Dc.white}" stroke="${pol7Dc.green}" stroke-width="2"/>`
    + `<text x="380" y="38" text-anchor="middle" font-size="18" font-weight="bold" fill="${pol7Dc.deep}" ${pol7Dhalo}>judicial review in four stations</text>`
    + `<line x1="80" y1="150" x2="680" y2="150" stroke="${pol7Dc.sep}" stroke-width="6"/>`
    + `<circle cx="140" cy="150" r="8" fill="${pol7Dc.amber}"/>`
    + `<text x="140" y="120" text-anchor="middle" font-size="13" font-weight="bold" fill="${pol7Dc.amber}" ${pol7Dhalo}>1951</text>`
    + `<text x="140" y="184" text-anchor="middle" font-size="11.5" fill="${pol7Dc.ink}" ${pol7Dhalo}>Shankari Prasad</text>`
    + `<text x="140" y="202" text-anchor="middle" font-size="11.5" fill="${pol7Dc.ink}" ${pol7Dhalo}>amendments escape Part III review</text>`
    + `<circle cx="300" cy="150" r="8" fill="${pol7Dc.orange}"/>`
    + `<text x="300" y="120" text-anchor="middle" font-size="13" font-weight="bold" fill="${pol7Dc.orange}" ${pol7Dhalo}>1967</text>`
    + `<text x="300" y="184" text-anchor="middle" font-size="11.5" fill="${pol7Dc.ink}" ${pol7Dhalo}>Golak Nath</text>`
    + `<text x="300" y="202" text-anchor="middle" font-size="11.5" fill="${pol7Dc.ink}" ${pol7Dhalo}>amendments ARE reviewable</text>`
    + `<circle cx="460" cy="150" r="8" fill="${pol7Dc.red}"/>`
    + `<text x="460" y="120" text-anchor="middle" font-size="13" font-weight="bold" fill="${pol7Dc.red}" ${pol7Dhalo}>1973</text>`
    + `<text x="460" y="184" text-anchor="middle" font-size="11.5" fill="${pol7Dc.ink}" ${pol7Dhalo}>Kesavananda</text>`
    + `<text x="460" y="202" text-anchor="middle" font-size="11.5" fill="${pol7Dc.ink}" ${pol7Dhalo}>basic structure limits amending power</text>`
    + `<circle cx="620" cy="150" r="8" fill="${pol7Dc.deep}"/>`
    + `<text x="620" y="120" text-anchor="middle" font-size="13" font-weight="bold" fill="${pol7Dc.deep}" ${pol7Dhalo}>1980</text>`
    + `<text x="620" y="184" text-anchor="middle" font-size="11.5" fill="${pol7Dc.ink}" ${pol7Dhalo}>Minerva Mills</text>`
    + `<text x="620" y="202" text-anchor="middle" font-size="11.5" fill="${pol7Dc.ink}" ${pol7Dhalo}>the balance itself is basic</text>`
    + `<rect x="80" y="234" width="600" height="44" fill="${pol7Dc.panel}" stroke="${pol7Dc.teal}" stroke-width="2" rx="6"/>`
    + `<text x="380" y="252" text-anchor="middle" font-size="12.5" fill="${pol7Dc.tealInk}" ${pol7Dhalo}>the full basic-structure story lives in lesson 6.3 (pol-basic-structure-earned)</text>`
    + `<text x="380" y="270" text-anchor="middle" font-size="12.5" fill="${pol7Dc.ink}" ${pol7Dhalo}>this lesson owns the MACHINERY: which court, which door, which ladder</text>`
    + `</svg>`
}

function pol7DPilSvg(): string {
  return `<svg viewBox="0 0 760 220" role="img" aria-label="Solution sketch of the PIL doorway: an affected person or a public-spirited citizen writes to the court, the court relaxes locus standi, and the door opened through SP Gupta 1981 and Hussainara Khatoon 1979 on the Article 39A legal-aid floor">`
    + `<rect x="8" y="8" width="744" height="204" fill="${pol7Dc.white}" stroke="${pol7Dc.amber}" stroke-width="2"/>`
    + `<text x="380" y="36" text-anchor="middle" font-size="16" font-weight="bold" fill="${pol7Dc.deep}" ${pol7Dhalo}>the PIL doorway, drawn</text>`
    + `<rect x="50" y="66" width="230" height="86" fill="${pol7Dc.panel}" stroke="${pol7Dc.amber}" stroke-width="2.2" rx="8"/>`
    + `<text x="165" y="96" text-anchor="middle" font-size="13" font-weight="bold" fill="${pol7Dc.amber}" ${pol7Dhalo}>WHO may knock?</text>`
    + `<text x="165" y="120" text-anchor="middle" font-size="12" fill="${pol7Dc.ink}" ${pol7Dhalo}>the affected person,</text>`
    + `<text x="165" y="138" text-anchor="middle" font-size="12" fill="${pol7Dc.ink}" ${pol7Dhalo}>or any public-spirited citizen</text>`
    + `<rect x="330" y="66" width="180" height="86" fill="${pol7Dc.white}" stroke="${pol7Dc.orange}" stroke-width="2.2" rx="8"/>`
    + `<text x="420" y="96" text-anchor="middle" font-size="13" font-weight="bold" fill="${pol7Dc.orange}" ${pol7Dhalo}>the relaxation</text>`
    + `<text x="420" y="120" text-anchor="middle" font-size="12" fill="${pol7Dc.ink}" ${pol7Dhalo}>locus standi loosened</text>`
    + `<text x="420" y="138" text-anchor="middle" font-size="12" fill="${pol7Dc.tealInk}" ${pol7Dhalo}>S.P. Gupta 1981</text>`
    + `<rect x="560" y="66" width="170" height="86" fill="${pol7Dc.panel2}" stroke="${pol7Dc.red}" stroke-width="2.2" rx="8"/>`
    + `<text x="645" y="96" text-anchor="middle" font-size="13" font-weight="bold" fill="${pol7Dc.red}" ${pol7Dhalo}>the witness</text>`
    + `<text x="645" y="120" text-anchor="middle" font-size="12" fill="${pol7Dc.ink}" ${pol7Dhalo}>Hussainara Khatoon</text>`
    + `<text x="645" y="138" text-anchor="middle" font-size="12" fill="${pol7Dc.tealInk}" ${pol7Dhalo}>1979, the undertrials</text>`
    + `<defs><marker id="pol7Dar2" markerWidth="10" markerHeight="10" refX="8" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6" fill="none" stroke="${pol7Dc.green}" stroke-width="1.8"/></marker></defs>`
    + `<line x1="280" y1="109" x2="326" y2="109" stroke="${pol7Dc.green}" stroke-width="2" marker-end="url(#pol7Dar2)"/>`
    + `<line x1="510" y1="109" x2="556" y2="109" stroke="${pol7Dc.green}" stroke-width="2" marker-end="url(#pol7Dar2)"/>`
    + `<rect x="50" y="164" width="680" height="34" fill="${pol7Dc.panel}" stroke="${pol7Dc.sep}" stroke-width="1.6" rx="6"/>`
    + `<text x="380" y="186" text-anchor="middle" font-size="12.5" fill="${pol7Dc.tealInk}" ${pol7Dhalo}>the floor under the door: Article 39A legal aid (42nd Amendment) and the Lok Adalats (1987 Act)</text>`
    + `</svg>`
}

export const lessonPol704: Lesson = {
  id: 'pol-judiciary-judicial-review',
  number: '7.4',
  title: 'The Judiciary and Judicial Review',
  concepts: [
    'judicial review and the Constitution as the rulebook',
    'the Supreme Court bench 1 plus 33',
    'the collegium and the NJAC strike-down',
    'the five jurisdiction doors',
    'Article 226 the wider writ door',
    'tribunals and Chandra Kumar 1997',
    'the PIL doorway',
  ],
  objectives: [
    'you can draw the court pyramid and place both writ doors',
    'you can name the five jurisdiction doors with their articles',
    'you can walk the collegium timeline 1993, 1998, 2015',
    'you can route a dispute to its door and defend the routing',
    'you can state Chandra Kumar\u2019s guard-rail on tribunals',
    'you can explain the PIL doorway with its two witnesses',
  ],
  prerequisites: ['pol-union-executive-parliament'],
  sources: ['source:pol-ch7-ground', 'source:laxmikanth-scan', 'source:ncert-caw'],
  blocks: [
    { kind: 'para', text: 'Two players disagree. One says the rule means this. The other says it means that. They do not shout longer — they call the referee. The referee reads the rulebook and points. That is the whole idea in a playground. A republic does the same thing with bigger words: when any arm of government disagrees with any other — or with a citizen — the courts read the Constitution and point. This lesson names the referees, counts them, and walks every door a case can enter.' },
    { kind: 'heading', text: 'The Referee\u2019s Job: What Judicial Review Is' },
    { kind: 'para', text: '**Judicial review** is the courts\u2019 power to test any law or government act against the Constitution, and to strike down what fails. The rulebook sits above every player — including the players who wrote the rules. Parliament\u2019s laws, the executive\u2019s orders, even a constitutional amendment: all of them must answer to the text. That is the meaning of the phrase \u201cwe, the people\u201d — the referee\u2019s rulebook is the people\u2019s own, and no player may overrule it.' },
    { kind: 'terms', items: [
      { term: 'Judicial review', def: 'The constitutional courts\u2019 power to test any law or government act against the Constitution and declare void what fails.' },
      { term: 'Collegium', def: 'The judges\u2019 panel — the Chief Justice of India and the four senior-most colleagues for Supreme Court appointments — that recommends judicial appointments.' },
      { term: 'Special leave petition', def: 'Article 136\u2019s widest appellate gate: the Supreme Court may grant leave to appeal from any court or tribunal in any matter it deems fit.' },
      { term: 'Advisory jurisdiction', def: 'Article 143\u2019s consultation channel: the President may refer a question of law or public importance, and the Court may answer with advice, not a judgment.' },
      { term: 'Curative petition', def: 'The attic above review: after a review petition fails, the rarest chamber rehearing born from Rupa Ashok Hurra (2002).' },
      { term: 'Public interest litigation', def: 'Litigation moved by any public-spirited person for those who cannot approach the court themselves — standing relaxed, letters treated as petitions.' },
    ] },
    { kind: 'formula', name: 'The doors census', latex: `\\text{doors} = 131 + 32 + 132\\text{-}136 + 143 + 137 = 5,\\quad +1\\ \\text{curative attic (2002)}`, note: 'the jurisdiction ladder in one line — five doors to walk through, one attic above' },
    { kind: 'formula', name: 'The bench and the retirements', latex: `1 + 33 = 34\\ \\text{(SC bench)},\\quad \\text{retire} = 65\\ (\\text{SC})\\ /\\ 62\\ (\\text{HC})`, note: 'the 2019 amendment fixed the bench; the retirement pair sits three years apart' },
    { kind: 'callout', tone: 'definition', title: 'Judicial review', text: 'Judicial review is the power of the constitutional courts to examine the actions of the legislature, the executive and (where the text permits) the constitution-amending body itself, and to declare void anything that violates the Constitution. In five-year-old words: the referee may blow the whistle on ANY player — even the captain — when the player breaks the family rulebook. Lesson 6.3 already told the basic-structure story in full; this lesson owns the machinery: which court, which door, which ladder.' },
    { kind: 'para', text: 'Where does the power live in the text? In several rooms at once. Article 13 says laws inconsistent with fundamental rights are void. Article 32 gives the Supreme Court its rights-enforcement writ door. Articles 226 gives the High Courts a wider writ door. Articles 131 to 136 build the appellate ladder. Article 137 lets the Court re-read its own judgments. Article 254 keeps union-state clashes consistent. The power is not one clause; it is the whole joinery. The exam question is never \u201cis there review?\u201d — it is \u201cwhich door?\u201d.' },
    { kind: 'heading', text: 'The Supreme Court: The Bench and the Gatekeepers' },
    { kind: 'para', text: 'Articles 124 to 147 build the top court. The bench began small: one Chief Justice of India plus seven other judges — 1 + 7 = 8. Parliament grew it as the docket grew, and the current count is 1 + 33 = 34, fixed by the 2019 amendment to the Supreme Court (Number of Judges) Act. Thirty-four referees for a country of 1.4 billion — which is why the Court works in benches of two, three, five and more, and why the chief justice\u2019s roster matters.' },
    { kind: 'para', text: 'Who becomes a judge? Article 124\u2019s qualifications: a citizen who has been a High Court judge for FIVE years, or a High Court advocate for TEN years, or — the rarest gate — a distinguished jurist in the President\u2019s eyes. Retirement at 65 at the Supreme Court; 62 in the High Court below. Removal: Article 124(4) — proved misbehaviour or incapacity, by a SPECIAL majority of both houses. No judge has ever been removed; the one near-miss, the Justice V. Ramaswami motion of 1993, failed in the Lok Sabha. The exit door is real but heavy.' },
    { kind: 'para', text: 'Now the gate itself — who chooses? The Constitution said only \u201cafter consultation\u201d, and for decades the executive filled the bench. The Supreme Court rewrote the custom: the Second Judges Case (1993) created the **collegium** — the Chief Justice and the senior judges recommending names, with the judges\u2019 collective view given primacy. The Third Judges Case (1998) sized it: the CJI plus FOUR senior-most colleagues for Supreme Court appointments. In 2014 Parliament tried to replace the whole system: the 99th Amendment created the NJAC — a commission with politicians on it. The Court struck the amendment and the NJAC Act down on 16 October 2015, four judges to one: the collegium survived as the law of appointment.' },
    { kind: 'figure', caption: 'The appointment flow as it now stands: the CJI-plus-four collegium recommends, the government may return a name once, the President appoints — with the three milestone badges.', svg: pol7DCollegiumSvg() },
    { kind: 'callout', tone: 'warn', title: 'The collegium in five-year-old words — and its two neighbours', text: 'The collegium is the referees picking their own new teammates, with the government allowed one look but not the final call. Do not mix its three neighbours: the Second Judges Case (1993) BUILT it, the Third (1998) SIZED it at CJI + 4, and the 99th Amendment + NJAC Act tried to REPLACE it and died on 16 October 2015 by 4:1. Three dates, three verbs — born, sized, buried. That is the whole appointment story in one breath.' },
    { kind: 'para', text: 'Before the doors, a routing habit. Every dispute has three keys: WHO is fighting (a government against a government? a citizen against the state? two private parties?), WHAT is claimed (a fundamental right? an ordinary legal right? a service matter?), and WHERE the matter already sits (nowhere yet, or lost in a lower court?). Hold the three keys and the doors sort themselves: government-vs-government walks to 131; a rights claim walks to 32 or 226; an exhausted appeal climbs 132 to 136; an early heavy question rides the President\u2019s 143 reference; a delivered judgment returns through 137. The habit answers half the jurisdiction questions before you read the options.' },
    { kind: 'heading', text: 'The Five Doors: The Jurisdiction Ladder' },
    { kind: 'para', text: 'A case reaches the Supreme Court through a door, and there are five. DOOR ONE — the **original** jurisdiction (Article 131): the Court is the FIRST and only court for centre-versus-state disputes — one government suing another starts and ends at the top. DOOR TWO — the **writ** door (Article 32): any person whose fundamental right is violated may walk straight to the Supreme Court; Ambedkar called it the heart and soul of the Constitution, and lesson 6.2 already walked its five writs.' },
    { kind: 'para', text: 'DOOR THREE — the **appellate** doors (Articles 132 to 136): appeals climb from the High Courts — constitutional cases by Article 132, civil by 133, criminal by 134, and the widest of all, the **special leave petition** of Article 136, which lets the Court hear ANY substantial question of law it chooses to grant. DOOR FOUR — the **advisory** door (Article 143): the President may refer a question of law or public importance, and the Court MAY answer — advice, not a judgment. DOOR FIVE — the **review** door (Article 137): the Court may re-read its own judgment on petition. And above the ladder sits the curative ATTIC — Rupa Ashok Hurra (2002) let the Court, in the rarest cases after review fails, hear a curative petition in chamber. Five doors, one attic — the whole ladder.' },
    { kind: 'figure', caption: 'The jurisdiction ladder: original 131, writ 32, appellate 132-136, advisory 143, review 137 — and the curative attic of 2002 above.', svg: pol7DLadderSvg() },
    { kind: 'derivation', title: 'Deriving the doors census', statement: 'Derive the count of ordinary doors and their articles, and the place of the curative attic.', steps: [
      { label: 'The doors', explanation: 'Count the ordinary doors: original, writ, appellate, advisory, review.', formula: '5 \\text{ doors}' },
      { label: 'Their articles', explanation: 'Pair each door with its article: original 131, writ 32, appellate 132-136, advisory 143, review 137.', formula: '131, 32, 132\\text{-}136, 143, 137' },
      { label: 'The attic', explanation: 'The curative jurisdiction is not a door: it opens after the review door has failed, in chamber, from Rupa Ashok Hurra (2002).', formula: '5 + 1 \\text{ attic}' },
      { label: 'Read it', explanation: 'Five doors to walk through and one attic for the rarest rehearing — the census the exam asks is five, with 136 the widest appellate gate and 32 the rights\u2019 direct door.' },
    ], result: '5 + 1 \\text{ attic}' },
    { kind: 'heading', text: 'The High Courts: The Wider Door' },
    { kind: 'para', text: 'Articles 214 to 231 build the middle of the pyramid: the High Courts. There are 25 today — Amaravati, the Andhra Pradesh High Court, became the 25th on 1 January 2019. Judges qualify like their seniors (a decade in the bar or five on the bench, with ten years\u2019 judicial office counting below) and retire at 62. Two jobs make them special: they are the top of their states\u2019 court systems, and they hold the WIDER writ door — Article 226 lets them issue writs not only for fundamental rights but for ANY other purpose. Read that again: Article 32\u2019s door opens for fundamental rights only; Article 226\u2019s door opens for any legal right. The High Court door is wider; the Supreme Court door is higher.' },
    { kind: 'callout', tone: 'warn', title: 'The width-versus-height trap', text: 'Examiners swap the two writ doors constantly. The High Court door (Article 226) is WIDER — it opens for fundamental rights AND any other legal right. The Supreme Court door (Article 32) is HIGHER — it opens only for fundamental rights, but it sits directly in the Constitution and cannot be suspended lightly. So: wider at 226, higher at 32. And remember the filing habit that follows: for an ordinary legal right you go to the High Court first; for a fundamental right you may choose either, and only Article 32 can take you straight to the top.' },
    { kind: 'heading', text: 'The Tribunals: The Side Doors with a Guard-Rail' },
    { kind: 'para', text: 'Not every dispute needs the full pyramid. The 42nd Amendment (1976) added two articles for specialised courts. Article 323A lets Parliament create administrative tribunals for service matters — the Central Administrative Tribunal, born from the Act of 1985. Article 323B lets legislatures create tribunals for other subjects — tax, land reforms, industrial disputes. The idea: experts deciding technical disputes, faster than the pyramid. Then the guard-rail: L. Chandra Kumar (1997) held that judicial review over tribunal decisions SURVIVES — the High Courts and the Supreme Court keep their supervisory say, because review is part of the basic structure. Side doors, then — but each one still opens toward the referee.' },
    { kind: 'para', text: 'The High Courts also carry the daily weight of the appellate world: every district court\u2019s civil and criminal work can climb to them, every state\u2019s writ traffic passes their doors, and their supervisory eye (Articles 227 and 235) keeps the district judiciary aligned. Superintendence is the middle court\u2019s quiet job: rules for the subordinate courts, calls on their records, discipline over their registry — the pyramid\u2019s middle rung is also its manager. One line in an answer, but the line explains why a state\u2019s judicial life truly runs through its High Court.' },
    { kind: 'heading', text: 'The People\u2019s Door: Public Interest Litigation' },
    { kind: 'para', text: 'For most of legal history, only the injured person could knock on the court\u2019s door. India loosened that in the 1980s. **S.P. Gupta (1981)** relaxed the standing rule: a public-spirited person may move the court for another who cannot. **Hussainara Khatoon (1979)** showed the power: a letter about undertrial prisoners languishing past their sentences opened nationwide hearings and freed thousands. The **PIL** doorway was built — litigation in the public interest, where the court treats a letter, even a newspaper clipping, as a petition. Article 39A (the 42nd Amendment\u2019s legal-aid directive) funds the idea, and the Legal Services Authorities Act, 1987 gives it a parallel settlement bench: the Lok Adalats, where disputes end in compromise, and the result binds like a decree.' },
    { kind: 'figure', caption: 'The PIL doorway: who may knock, the relaxation of standing, and its two witnesses — with the Article 39A floor beneath.', svg: pol7DPilSvg() },
    { kind: 'para', text: 'Walk one real route to make the doors muscular. A factory pollutes a river that feeds a village. Step one: the villagers, or any public-spirited citizen on their behalf, may knock through the PIL doorway — a letter will do. Step two: the High Court\u2019s wider writ door (Article 226) takes the case, because the right invoked (a healthy environment, read inside Article 21) is a fundamental right, and 226\u2019s width covers it. Step three: if the question outgrows the state — an inter-state river, a Union law\u2019s validity — the matter climbs the appellate doors, and Article 136\u2019s special leave takes any substantial question the Court grants. Step four: if the judgment needs re-reading after a later statute, Article 137\u2019s review door opens. One village\u2019s grievance, four doors in sequence — the ladder is not decoration; it is the route.' },
    { kind: 'callout', tone: 'insight', title: 'Why an advisory door exists at all', text: 'Courts decide cases; why would the President ever ask for an opinion? Because some questions are too heavy to wait for a dispute. A treaty\u2019s meaning, a boundary\u2019s effect, a law\u2019s validity before a storm breaks — Article 143 lets the republic ask early. The Court MAY refuse — and has, sparingly. The answer is advice, not a binding judgment; but in practice the republic follows it. A referee consulted before the game, not only during it — that is the advisory door\u2019s quiet design.' },
    { kind: 'para', text: 'The tribunals\u2019 side rooms deserve their fuller map, because exams walk it clause by clause. Article 323A is narrow: ONLY Parliament may create administrative tribunals, and ONLY for service matters — recruitment and conditions of service in public employment. Article 323B is wide: Parliament AND the state legislatures may create tribunals for a named shelf of subjects — land reforms, tax, industrial relations, elections, food, and the like. The differences repeat as exam pairs: one article, one legislature, one subject-family (323A); several legislatures, a shelf of subjects (323B). The CAT is 323A\u2019s child (the 1985 Act); the tax and consumer panels are 323B\u2019s children. And the guard-rail rides above both: Chandra Kumar (1997) kept judicial review alive over every room, because review belongs to the basic structure.' },
    { kind: 'heading', text: 'The Separation Reading' },
    { kind: 'para', text: 'The referee\u2019s independence needs walls. Article 50 — a directive principle — tells the state to separate the judiciary from the executive in the public services, so the same officer never prosecutes and judges. Ram Jawaya Kapur (1955) drew the executive\u2019s wall: the government may not trespass the legislature\u2019s function, and the courts policed the line. The judges\u2019 own walls are the heavy ones: fixed salaries charged on the Consolidated Fund, removal only by the special majority of Article 124(4), and conduct that cannot be questioned in Parliament outside the impeachment frame. Independence is not a mood; it is a set of walls, each with its article.' },
    { kind: 'para', text: 'And the review chain itself, in one line with the pointer: Shankari Prasad (1951) let amendments escape Part III review; Golak Nath (1967) reversed that; Kesavananda Bharati (1973) planted the basic structure; Minerva Mills (1980) protected the balance itself. Lesson 6.3 tells that story whole. Here the line matters for one reason: it shows the referee\u2019s rulebook authority growing over twenty-nine years — from reading the text to guarding the text\u2019s own identity.' },
    { kind: 'figure', caption: 'The four review stations 1951, 1967, 1973, 1980, with the pointer to lesson 6.3 for the full story.', svg: pol7DReviewSvg() },
    { kind: 'example', title: 'Route three fact-patterns to their doors', steps: [
      'Sol. — Three disputes, three doors. Pattern one: Karnataka and Telangana quarrel over river water and file against each other.',
      'Now, — pattern one is centre-versus-state in substance: two governments disputing — the ORIGINAL door, Article 131, and its tribunals under Article 262 beside it.',
      'Then, — pattern two: a citizen\u2019s right to move freely is violated by a state order — a fundamental right, so the WRIT door: Article 32 to the Supreme Court, or the wider Article 226 at the High Court.',
      'So, — pattern three: a civil appeal fails in the High Court and the party seeks the top court\u2019s leave without a named constitutional ground — the appellate door, by the special leave petition of Article 136.',
      'Hence, — 131 for government-vs-government, 32/226 for rights, 136 for the widest climb — three patterns, three doors.',
    ], answer: 'river dispute: 131 (with the 262 tribunals); rights violation: 32 or 226; appeal without ground: 136 SLP', figures: [{ caption: 'The three fact-patterns routed on the ladder: government disputes to 131, rights to 32/226, appeals to 136.', svg: pol7DLadderSvg() }] },
    { kind: 'table', caption: 'The jurisdiction ladder in one view: each door, its article, what walks through it, and the case or fact that pins it.', head: ['Door', 'Article', 'Who walks through', 'Pinned by'], rows: [
      ['Original', '131', 'centre vs state disputes', 'one government suing another starts at the top'],
      ['Writ', '32', 'fundamental-rights violations', 'Ambedkar: the heart and soul (lesson 6.2\u2019s five writs)'],
      ['Appellate', '132-136', 'appeals from the High Courts', '136 the special leave petition — the widest gate'],
      ['Advisory', '143', 'the President\u2019s references', 'the Court MAY answer — advice, not a judgment'],
      ['Review', '137', 'the Court re-reading itself', 'plus the curative attic, Rupa Ashok Hurra (2002)'],
    ] },
    { kind: 'para', text: 'One more machine inside the top court deserves a paragraph: the escalation ladder among benches. When a two-judge bench meets a holding of a larger bench it must follow it; when two benches of equal size disagree, the matter is placed before a larger bench — three becomes five, five becomes nine. That is how Kesavananda grew to thirteen judges: the question was too big for the table it reached. The ladder is the system\u2019s own humility — no small table may overturn a big one, and no disagreement dies unresolved. In one line: disagreements grow upward until a big enough table settles them.' },
    { kind: 'heading', text: 'Inside the Court: Benches, the Roster and the Registry' },
    { kind: 'para', text: 'Thirty-four judges cannot sit as one body — the country\u2019s docket would drown them all. So the Court works in panels called benches. A bench of TWO or THREE judges hears most everyday matters. A bench of FIVE judges — called a Constitution Bench — hears the big questions: the meaning of a constitutional clause, the validity of an amendment, anything Article 145(3) says must go to five. Larger benches still — nine, eleven, thirteen — sit for the rarest questions; Kesavananda was heard by thirteen. The chief justice assigns matters by the ROSTER — a public list of which bench hears which kind of case — and the registry screens every filing before it reaches a bench. The pyramid inside the pyramid: benches, roster, registry, three words that explain how thirty-four judges hear lakhs of cases a year.' },
    { kind: 'para', text: 'Two words ride every bench decision. Binding precedent: a larger bench\u2019s holding binds smaller ones, so the thirteen-judge answer stands over the three-judge draft until a bench at least as large revisits it. And the curative-attic discipline you already met: even after review and curative petitions, the door closes — finality is itself a value, or no dispute would ever end. The design tension of the whole court system is exactly this pair: openness to correction, closure to endlessness. Every procedural rule you met today — leave, admission, review limits, the attic\u2019s rarity — walks that line.' },
    { kind: 'para', text: 'Now widen the lens to the whole system\u2019s load. Beneath the top court sit the 25 High Courts, their district courts, and the tribunals\u2019 side rooms. Pendency — the mountain of undecided cases — is the system\u2019s standing exam question: tens of lakhs of cases wait across the country, and the vacancy seats in the benches make it worse. The answers discussed in public life — more judges, more tribunals, faster procedures, the Lok Adalat settlement benches — all touch this lesson\u2019s machinery somewhere. When a Mains paper asks \u201cjudicial reforms\u201d, it is asking you to walk today\u2019s ladder again and say where each rung could widen.' },
    { kind: 'callout', tone: 'insight', title: 'The pyramid in five-year-old words', text: 'The Supreme Court is the school\u2019s head referee — chosen carefully, thirty-four of them, each reading the same rulebook. Most days the referees sit in small tables of two or three; when the question is really big about the rulebook itself, five or more sit together. Under them, the section referees (the High Courts) handle the whole school\u2019s daily games, with doors even wider than the head referees\u2019. The side rooms (tribunals) handle one sport each, but any player can still walk to a referee afterwards. And anyone the rules forget — the child who cannot speak for himself — may send a letter (PIL) that the referees will read. That is the whole system a five-year-old can hold.' },
    { kind: 'heading', text: 'The Independence Walls, Itemised' },
    { kind: 'para', text: 'Count the walls once, item by item, because the Mains answer is a checklist. Wall one — appointment: the collegium route, insulated from the executive\u2019s hand since 1993 and defended against the NJAC in 2015. Wall two — tenure: a judge holds office until 65 (Supreme Court) or 62 (High Court) and cannot be moved about at the government\u2019s pleasure; transfer of a High Court judge needs the collegium\u2019s say, not a ministry\u2019s note. Wall three — salary: charged on the Consolidated Fund, so the purse cannot squeeze the bench. Wall four — removal: only proved misbehaviour or incapacity, only by the special majority of Article 124(4), never yet used in seven decades. Wall five — conduct protection: no discussion in a state legislature of a judge\u2019s conduct (Article 211), and in Parliament only within the impeachment frame (Article 121). Five walls, five articles, one purpose: the referee must be free to blow the whistle on the strongest player.' },
    { kind: 'para', text: 'And one honest footnote the examiners reward: independence is not isolation. The collegium debate, the tribunals\u2019 supervision, the pendency pressure, and the PIL\u2019s own overreach criticism all show a living system being argued about in the open. A referee the republic can discuss — but not direct — is the design\u2019s sweet spot. Hold both halves: the walls are real, and the arguments about them are part of the design working, not failing.' },
    { kind: 'heading', text: 'Where This Appears in Examinations' },
    { kind: 'para', text: 'A Mains skeleton for the GS2 line \u201cStructure, organization and functioning of the Judiciary\u201d. Open with the referee\u2019s job: review against the Constitution, one line. Then the bench: 1 + 33 = 34, the qualifications, the 65/62 retirements, the never-used removal. Then the appointment story: collegium born 1993, sized 1998, the NJAC struck 16 October 2015 by 4:1. Then the five doors with their articles and the curative attic. Then the High Courts\u2019 wider door (226) and the tribunals with Chandra Kumar\u2019s guard-rail. Close on the PIL doorway and the walls of independence. Ten marks live in that walk.' },
    { kind: 'callout', tone: 'exam', title: 'The repeat questions, in one box', text: 'Prelims asks: the bench count 34 and its 2019 amendment; the collegium\u2019s two cases and the NJAC strike-down (date and margin); Article 136\u2019s special leave petition; the advisory door\u2019s article and its \u201cmay\u201d; the 25th High Court (Amaravati, 1 January 2019); Chandra Kumar 1997; the two PIL witnesses (1981 and 1979). Mains asks the appointment debate and the tribunals\u2019 constitutional plumbing. Every answer carries its article or its year — this lesson\u2019s numbers are the answer.' },
    { kind: 'para', text: 'The comparative glance, one line deep. Many constitutions let their legislatures name judges; the United States Senate confirms the President\u2019s nominees in open hearings. India\u2019s design chose the opposite wall: judges recommend judges, and the government gets one look. Neither wall is perfect — the American route politicises confirmation; the collegium route trades transparency for independence. The exam answer is the DESIGN, not a verdict: Article 124\u2019s original text said consultation; 1993 gave it primacy; 2015 defended it. Say the three beats and you have answered the comparative question too.' },
    { kind: 'para', text: 'And the humble arithmetic of access, because reforms are measured in it. One Article 32 writ or one Article 136 petition costs the state its arguments; thousands arrive every month. The system\u2019s answer has been tiers: the SLP\u2019s discretionary filter (the Court refuses most), the PIL\u2019s public-interest filter (the door opens for causes, not for personal quarrels), the Lok Adalat\u2019s settlement filter (disputes end before they climb), and the tribunals\u2019 expertise filter (technical matters decided in side rooms). Four filters between a quarrel and the Constitution\u2019s highest bench — and every filter exists so that what reaches the top is what the top alone can decide.' },
    { kind: 'para', text: 'The closing habit, as always in this book: name the machine, then trust the count. The bench is 34. The doors are five, with one attic. The High Courts are 25, with the wider door. The tribunals are two articles with one guard-rail. The people\u2019s door is one relaxation with two witnesses. The walls are five, each with its article. Nine numbers, one pyramid — and every one of them is an exam answer you can now derive, not just recite.' },
    { kind: 'quiz', title: 'Quiz: the referee in five questions', items: [
      { q: 'The current sanctioned strength of the Supreme Court of India is:', options: ['1 + 30 = 31 judges', '1 + 32 = 33 judges', '1 + 34 = 35 judges', '1 + 33 = 34 judges', '1 + 7 = 8 judges'], answer: 3, explain: 'The 2019 amendment fixed the bench at one Chief Justice plus 33 others — 34. The 8-judge figure was the ORIGINAL 1950 bench; the rest are distractors one step off the real count.' },
      { q: 'The special leave petition, the widest appellate gate, sits in:', options: ['Article 132', 'Article 133', 'Article 134', 'Article 136', 'Article 137'], answer: 3, explain: 'Article 136 lets the Court grant special leave to appeal from any court or tribunal — the widest appellate door. 132, 133 and 134 are the named constitutional, civil and criminal appeal routes; 137 is the review door.' },
      { q: 'The NJAC amendment and Act were struck down on:', options: ['9 November 1993', '16 October 2015', '31 July 1998', '1 January 2019', '10 July 2013'], answer: 1, explain: 'The 99th Amendment and the NJAC Act fell on 16 October 2015, four judges to one. 1993 and 1998 are the collegium\u2019s birth and sizing dates; 1 January 2019 is Amaravati High Court\u2019s opening; 10 July 2013 is Lily Thomas.' },
      { q: 'The High Court\u2019s writ door under Article 226 differs from Article 32 because it opens:', options: ['only for fundamental rights, like Article 32', 'only against the Union government', 'only in revenue matters', 'only when the Supreme Court certifies the case', 'for fundamental rights AND any other legal right'], answer: 4, explain: 'Article 226 is the WIDER door — writs for fundamental rights and for any other purpose. Article 32 opens only for fundamental rights but sits higher in the pyramid. The width-versus-height pair is the exam\u2019s favourite swap.' },
      { q: 'The advisory jurisdiction of the Supreme Court means:', options: ['the President may refer a question of law or public importance and the Court MAY answer it', 'the Court must answer any question Parliament puts', 'the Court may advise the states on their bills', 'the Attorney General must advise the Court', 'the Court advises the Election Commission during polls'], answer: 0, explain: 'Article 143: the President MAY refer, the Court MAY answer — advice, not a judgment, and the Court has refused sparingly. No clause compels the Court, no state-advice channel exists, and the AG advises the government, not the Court.' },
    ] },
    { kind: 'exercises', title: 'Fifteen questions on the judiciary and judicial review', sets: [
      { level: 'L1', questions: [
        { q: 'Name the two constitutional courts that can issue writs, with their articles.', solution: [
          'Sol. — Take the pyramid\u2019s two writ doors.',
          'Now, — the Supreme Court: Article 32.',
          'Then, — the High Courts: Article 226.',
          'Hence, — Article 32 at the top; Article 226 in the middle.',
        ], answer: 'Article 32 (Supreme Court) and Article 226 (High Courts)' },
        { q: 'How many High Courts exist today, and which is the newest?', solution: [
          'Sol. — Count the middle of the pyramid.',
          'Now, — 25 High Courts today.',
          'Then, — the newest: Amaravati, for Andhra Pradesh, opened 1 January 2019.',
          'Hence, — 25 High Courts; Amaravati the 25th (1 January 2019).',
        ], answer: '25; Amaravati (1 January 2019)' },
      ] },
      { level: 'L2', questions: [
        { q: 'Give the Supreme Court\u2019s bench arithmetic and the act that set it.', solution: [
          'Sol. — Walk the bench count.',
          'Now, — one Chief Justice plus 33 other judges.',
          'Then, — 1 + 33 = 34.',
          'So, — the 2019 amendment to the Supreme Court (Number of Judges) Act fixed it.',
          'Hence, — 34 judges, by the 2019 amendment.',
        ], answer: '1 + 33 = 34, set by the 2019 amendment' },
        { q: 'Match each case to its year: the collegium\u2019s birth, its sizing, the NJAC strike.', solution: [
          'Sol. — Take the three milestones in order.',
          'Now, — the Second Judges Case, 1993: the collegium born.',
          'Then, — the Third Judges Case, 1998: sized at CJI + 4.',
          'So, — the NJAC strike-down, 16 October 2015: the replacement buried, 4:1.',
          'Hence, — 1993 born, 1998 sized, 2015 buried.',
        ], answer: 'Second (1993) born; Third (1998) sized; NJAC struck 16 October 2015' },
        { q: 'State the two qualifications routes most judges take, with the year counts.', solution: [
          'Sol. — Read Article 124\u2019s two common gates.',
          'Now, — five years as a High Court JUDGE.',
          'Then, — ten years as a High Court ADVOCATE.',
          'So, — the third gate (distinguished jurist) is the rare exception.',
          'Hence, — 5 years on the bench or 10 years at the bar.',
        ], answer: '5 years as a High Court judge, or 10 years as a High Court advocate' },
      ] },
      { level: 'L3', questions: [
        { q: 'A service dispute between a government employee and a department goes to a tribunal. Name the articles that make the tribunal possible and the case that keeps review alive above it.', solution: [
          'Sol. — Find the tribunal\u2019s plumbing.',
          'Now, — Article 323A lets Parliament create administrative tribunals; the CAT came from the 1985 Act.',
          'Then, — the guard-rail: L. Chandra Kumar (1997).',
          'So, — judicial review survives above the tribunal — the High Courts and the Supreme Court keep supervisory say.',
          'Hence, — 323A (and 323B) build it; Chandra Kumar 1997 keeps review above it.',
        ], answer: 'Articles 323A/323B build the tribunals; L. Chandra Kumar (1997) keeps judicial review alive above them' },
        { q: 'Two states fight over a boundary\u2019s river arrangement. Which door opens, and which parallel machinery might also run?', solution: [
          'Sol. — Identify the parties first.',
          'Now, — state versus state: an inter-governmental dispute.',
          'Then, — the ORIGINAL jurisdiction: Article 131.',
          'So, — and for RIVER waters specifically, Article 262\u2019s tribunal machinery runs parallel.',
          'Hence, — Article 131 at the Court; the Article 262 tribunal beside it.',
        ], answer: 'Article 131 (original jurisdiction); the Article 262 water-disputes tribunal may run in parallel' },
        { q: 'The President wants the Court\u2019s view on a treaty question before any dispute exists. Can the Court be made to answer?', solution: [
          'Sol. — Find the early-consultation door.',
          'Now, — Article 143: the President MAY refer a question of law or public importance.',
          'Then, — the Court MAY answer — it is not compelled.',
          'So, — a refusal is lawful; an answer is advisory, not a binding judgment.',
          'Hence, — the advisory door: referral possible, answer optional.',
        ], answer: 'the President may refer under Article 143; the Court may answer — advice, not compulsion' },
      ] },
      { level: 'L4', questions: [
        { q: 'A party\u2019s civil appeal has failed in the High Court and no constitutional ground is pleaded. Can the Supreme Court still hear it? Name the gate and its width.', solution: [
          'Sol. — Look for the residual gate.',
          'Now, — Articles 132 to 134 need named grounds (constitutional, civil, criminal).',
          'Then, — Article 136: the special leave petition — the Court MAY grant leave in any case the Court deems fit.',
          'So, — no named ground needed; discretion alone, and the gate is the widest.',
          'Hence, — yes: by special leave under Article 136.',
        ], answer: 'yes — the Article 136 special leave petition, the widest appellate gate' },
        { q: 'A citizen\u2019s contractual claim against a state firm (not a fundamental right) is refused. Which writ door opens for the claim, and why not the other?', solution: [
          'Sol. — Test both doors for width.',
          'Now, — the claim is an ordinary legal right, not a fundamental right.',
          'Then, — Article 32 opens ONLY for fundamental rights — closed here.',
          'So, — Article 226 opens for any legal right — the High Court door.',
          'Hence, — the High Court under Article 226; Article 32 is the wrong width for this claim.',
        ], answer: 'the High Court\u2019s Article 226 door — Article 32 opens for fundamental rights only' },
        { q: 'Derive the retirement pair and the bench count as one arithmetic line.', solution: [
          'Sol. — Take the three numbers together.',
          'Now, — bench: 1 + 33 = 34 at the top court.',
          'Then, — retirements: 65 at the Supreme Court, 62 in the High Courts.',
          'So, — the gap between the two retirements is 3 years, and the bench\u2019s arithmetic is a simple sum.',
          'Hence, — 34 judges; retire 65 (SC) and 62 (HC) — three years apart.',
        ], answer: '1 + 33 = 34; retire at 65 (SC) and 62 (HC) — a 3-year gap' },
      ] },
      { level: 'L5', questions: [
        { q: 'After a review petition fails, a party seeks a further hearing. Name the attic, its case, and the chamber in which it is heard.', solution: [
          'Sol. — Climb above the review door.',
          'Now, — the attic: the curative petition.',
          'Then, — its case: Rupa Ashok Hurra (2002).',
          'So, — heard in CHAMBER by a small bench, only where review failed and a grave error remains.',
          'Hence, — the curative petition, Rupa Ashok Hurra 2002, in chamber.', 
        ], answer: 'the curative petition (Rupa Ashok Hurra, 2002), heard in chamber after review fails', figures: [{ caption: 'The ladder with the curative attic above door five: review 137, then the 2002 chamber rehearing.', svg: pol7DLadderSvg() }] },
        { q: 'Defend or attack: \u201cThe collegium lets judges appoint judges — a closed shop.\u201d One paragraph, using the 1993/1998/2015 record and Chandra Kumar\u2019s principle.', solution: [
          'Sol. — State the charge, then test it against the record.',
          'Now, — the charge: no outsider sits in the appointment room, so the bench is self-replicating.',
          'Then, — the defence: 1993 and 1998 built and sized the system to keep the executive\u2019s hand off appointments; 2015\u2019s 4:1 NJAC strike showed the Court will defend that wall even against a unanimous Parliament.',
          'So, — the attack line: the wall exists to guard independence, the very value Article 50 and Ram Jawaya Kapur protect.',
          'Then, — the honest cost: transparency and accountability concerns are real — which is why the debate returns every few years.',
          'Hence, — the closed shop charge confuses the design\u2019s purpose (independence) with its cost (opacity); the record 1993-1998-2015 supports the design.', 
        ], answer: 'the collegium\u2019s wall guards judicial independence (1993, 1998, NJAC struck 2015); the honest cost is transparency, not constitutional defect', figures: [{ caption: 'The appointment flow with the three milestones that define the debate: born 1993, sized 1998, defended 2015.', svg: pol7DCollegiumSvg() }] },
      ] },
      { level: 'L6', questions: [
        { q: 'Design the constitutional plumbing for a new national tax tribunal: articles, guard-rail, and the review path above it. Walk every joint.', solution: [
          'Sol. — Build from the tribunals\u2019 text.',
          'Now, — a tax tribunal is subject-matter legislation, so it sits under Article 323B (legislatures may create tribunals for tax and other matters), not 323A (service matters).',
          'Then, — the parent Act fixes qualifications, procedure and the appeal\u2019s shape.',
          'So, — the guard-rail: L. Chandra Kumar (1997) — the tribunal\u2019s decisions remain reviewable; review is basic structure.',
          'Then, — the review path above: writs and supervision at the High Court (Article 226), and appeals/SLP to the Supreme Court (Article 136).',
          'So, — the plumbing: 323B statute -> expert bench -> 226 supervision -> 136 climb.',
          'Hence, — a new tribunal is lawful plumbing, provided the Chandra Kumar review path stays open.', 
        ], answer: 'Article 323B legislation; qualifications and procedure by Act; Article 226 supervision above; Article 136 climb to the top — Chandra Kumar\u2019s review path is the guard-rail', figures: [{ caption: 'The tribunal\u2019s plumbing: the 323B statute, the expert bench, the 226 supervision, and the 136 climb — with Chandra Kumar at every joint.', svg: pol7DPilSvg() }] },
        { q: 'Synthesis with a figure: place S.P. Gupta, Hussainara Khatoon, Article 39A and the Lok Adalats on one map of the people\u2019s door, and defend each placement in one line.', solution: [
          'Sol. — Build the map before the defence.',
          'Now, — Hussainara Khatoon (1979) is the WITNESS: the undertrial letters that showed the door was needed.',
          'Then, — S.P. Gupta (1981) is the ARCHITECT: the standing rule relaxed so a citizen may knock for another.',
          'So, — Article 39A is the FLOOR: the 42nd Amendment\u2019s legal-aid directive that funds access.',
          'Then, — the Lok Adalats (1987 Act) are the SIDE BENCH: settlement outside the adversarial door, binding like a decree.',
          'So, — witness 1979, architect 1981, floor 39A, side bench 1987 — the people\u2019s door in four placements.',
          'Hence, — each placement defended: the door\u2019s story is a need, a rule change, a floor, and a parallel path.', 
        ], answer: 'Hussainara Khatoon the witness (1979); S.P. Gupta the architect (1981); Article 39A the floor; the Lok Adalats (1987) the side bench', figures: [{ caption: 'The people\u2019s door: the 1979 witness, the 1981 architect, the Article 39A floor, and the 1987 Lok Adalat side bench.', svg: pol7DPilSvg() }] },
      ] },
    ] },
  ],
}
