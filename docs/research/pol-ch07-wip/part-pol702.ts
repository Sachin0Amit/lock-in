import type { Lesson } from '../../../src/data/library/types'

/**
 * political-science — chapter 7 — lesson 7.2 "The Federal Structure and Its
 * Challenges" (SEAT B of the pol-ch07 authoring swarm; exam-gap lane RUN 62,
 * task 4-B — direct-written by the orchestrator per the empty-death ladder:
 * two full swarm waves returned empty with nothing staged, so the banked
 * spec was ridden by the orchestrator itself, the run-56/57/58/61 shape).
 *
 * The lesson walks the Indian federation: Article 1's Union of States, the
 * Seventh Schedule's three lists, the money between the floors (Article 270,
 * the Finance Commission register 1951-2026, the Rs-100 divisible-pool walk),
 * the GST Council's weighted voting, the third stratum (73rd/74th), the
 * challenges (Article 356 and Bommai, the statehood demands), and the
 * talking machines (262, 263, the zonal councils, Sarkaria, Punchhi).
 *
 * Prefix law: every helper carries the pol7B prefix. Palette: BOOK_FORMAT
 * vivid warm hues only (no blue/indigo, no retired hexes).
 */

const pol7Bc = {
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

const pol7Bhalo = `paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"`

function pol7BListsSvg(): string {
  return `<svg viewBox="0 0 760 340" role="img" aria-label="The Seventh Schedule three lists side by side: the Union List grown from 97 to 100 entries, the State List shrunk from 66 to 61, the Concurrent List grown from 47 to 52, with the sum badges 210 original and 213 now">`
    + `<rect x="8" y="8" width="744" height="324" fill="${pol7Bc.white}" stroke="${pol7Bc.green}" stroke-width="2"/>`
    + `<text x="380" y="38" text-anchor="middle" font-size="18" font-weight="bold" fill="${pol7Bc.deep}" ${pol7Bhalo}>the three lists of the Seventh Schedule (Article 246)</text>`
    + `<text x="380" y="60" text-anchor="middle" font-size="13" fill="${pol7Bc.tealInk}" ${pol7Bhalo}>same rulebook, three shelves — the centre keeps the biggest shelf</text>`
    + `<rect x="40" y="84" width="210" height="180" fill="${pol7Bc.panel}" stroke="${pol7Bc.orange}" stroke-width="2.2" rx="8"/>`
    + `<text x="145" y="112" text-anchor="middle" font-size="15" font-weight="bold" fill="${pol7Bc.orange}" ${pol7Bhalo}>UNION LIST</text>`
    + `<text x="145" y="140" text-anchor="middle" font-size="26" font-weight="bold" fill="${pol7Bc.ink}" ${pol7Bhalo}>100</text>`
    + `<text x="145" y="166" text-anchor="middle" font-size="12" fill="${pol7Bc.tealInk}" ${pol7Bhalo}>was 97 at the start</text>`
    + `<text x="145" y="190" text-anchor="middle" font-size="12" fill="${pol7Bc.ink}" ${pol7Bhalo}>defence, foreign affairs,</text>`
    + `<text x="145" y="210" text-anchor="middle" font-size="12" fill="${pol7Bc.ink}" ${pol7Bhalo}>banking, railways, citizenship</text>`
    + `<rect x="275" y="84" width="210" height="180" fill="${pol7Bc.white}" stroke="${pol7Bc.green}" stroke-width="2.2" rx="8"/>`
    + `<text x="380" y="112" text-anchor="middle" font-size="15" font-weight="bold" fill="${pol7Bc.deep}" ${pol7Bhalo}>STATE LIST</text>`
    + `<text x="380" y="140" text-anchor="middle" font-size="26" font-weight="bold" fill="${pol7Bc.ink}" ${pol7Bhalo}>61</text>`
    + `<text x="380" y="166" text-anchor="middle" font-size="12" fill="${pol7Bc.tealInk}" ${pol7Bhalo}>was 66 at the start</text>`
    + `<text x="380" y="190" text-anchor="middle" font-size="12" fill="${pol7Bc.ink}" ${pol7Bhalo}>police, public health,</text>`
    + `<text x="380" y="210" text-anchor="middle" font-size="12" fill="${pol7Bc.ink}" ${pol7Bhalo}>agriculture, local government</text>`
    + `<rect x="510" y="84" width="210" height="180" fill="${pol7Bc.panel2}" stroke="${pol7Bc.amber}" stroke-width="2.2" rx="8"/>`
    + `<text x="615" y="112" text-anchor="middle" font-size="15" font-weight="bold" fill="${pol7Bc.amber}" ${pol7Bhalo}>CONCURRENT LIST</text>`
    + `<text x="615" y="140" text-anchor="middle" font-size="26" font-weight="bold" fill="${pol7Bc.ink}" ${pol7Bhalo}>52</text>`
    + `<text x="615" y="166" text-anchor="middle" font-size="12" fill="${pol7Bc.tealInk}" ${pol7Bhalo}>was 47 at the start</text>`
    + `<text x="615" y="190" text-anchor="middle" font-size="12" fill="${pol7Bc.ink}" ${pol7Bhalo}>education, forests,</text>`
    + `<text x="615" y="210" text-anchor="middle" font-size="12" fill="${pol7Bc.ink}" ${pol7Bhalo}>marriage, bankruptcy</text>`
    + `<rect x="40" y="284" width="340" height="36" fill="${pol7Bc.white}" stroke="${pol7Bc.teal}" stroke-width="2" rx="6"/>`
    + `<text x="210" y="307" text-anchor="middle" font-size="13" fill="${pol7Bc.tealInk}" ${pol7Bhalo}>at the start: 97 + 66 + 47 = 210 entries</text>`
    + `<rect x="410" y="284" width="310" height="36" fill="${pol7Bc.white}" stroke="${pol7Bc.teal}" stroke-width="2" rx="6"/>`
    + `<text x="565" y="307" text-anchor="middle" font-size="13" fill="${pol7Bc.tealInk}" ${pol7Bhalo}>today: 100 + 61 + 52 = 213 entries</text>`
    + `</svg>`
}

function pol7BMoneySvg(): string {
  return `<svg viewBox="0 0 760 320" role="img" aria-label="The Rs-100 divisible pool walk: gross central taxes of 100, minus cesses and surcharges that stay outside, leaving the divisible pool, then split 41 to the states and 59 retained by the Union">`
    + `<rect x="8" y="8" width="744" height="304" fill="${pol7Bc.white}" stroke="${pol7Bc.green}" stroke-width="2"/>`
    + `<text x="380" y="38" text-anchor="middle" font-size="18" font-weight="bold" fill="${pol7Bc.deep}" ${pol7Bhalo}>the Rs-100 walk: Article 270 and the divisible pool</text>`
    + `<rect x="40" y="66" width="300" height="54" fill="${pol7Bc.panel}" stroke="${pol7Bc.green}" stroke-width="2.2" rx="8"/>`
    + `<text x="190" y="90" text-anchor="middle" font-size="14" font-weight="bold" fill="${pol7Bc.deep}" ${pol7Bhalo}>gross central taxes: Rs 100</text>`
    + `<text x="190" y="110" text-anchor="middle" font-size="12" fill="${pol7Bc.ink}" ${pol7Bhalo}>every rupee the Union collects</text>`
    + `<defs><marker id="pol7Bar1" markerWidth="10" markerHeight="10" refX="8" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6" fill="none" stroke="${pol7Bc.green}" stroke-width="1.8"/></marker></defs>`
    + `<line x1="340" y1="93" x2="398" y2="93" stroke="${pol7Bc.green}" stroke-width="2.2" marker-end="url(#pol7Bar1)"/>`
    + `<text x="368" y="82" text-anchor="middle" font-size="11" fill="${pol7Bc.tealInk}" ${pol7Bhalo}>minus cesses</text>`
    + `<rect x="400" y="66" width="320" height="54" fill="${pol7Bc.white}" stroke="${pol7Bc.orange}" stroke-width="2.2" rx="8"/>`
    + `<text x="560" y="90" text-anchor="middle" font-size="14" font-weight="bold" fill="${pol7Bc.orange}" ${pol7Bhalo}>the DIVISIBLE POOL</text>`
    + `<text x="560" y="110" text-anchor="middle" font-size="12" fill="${pol7Bc.ink}" ${pol7Bhalo}>cesses and surcharges stay OUT</text>`
    + `<line x1="560" y1="120" x2="300" y2="180" stroke="${pol7Bc.amber}" stroke-width="2.4" marker-end="url(#pol7Bar1)"/>`
    + `<line x1="560" y1="120" x2="600" y2="180" stroke="${pol7Bc.amber}" stroke-width="2.4" marker-end="url(#pol7Bar1)"/>`
    + `<rect x="150" y="184" width="300" height="64" fill="${pol7Bc.panel2}" stroke="${pol7Bc.amber}" stroke-width="2.4" rx="8"/>`
    + `<text x="300" y="212" text-anchor="middle" font-size="15" font-weight="bold" fill="${pol7Bc.amber}" ${pol7Bhalo}>41 to the STATES</text>`
    + `<text x="300" y="234" text-anchor="middle" font-size="12" fill="${pol7Bc.ink}" ${pol7Bhalo}>the Finance Commission's share (Article 280)</text>`
    + `<rect x="470" y="184" width="250" height="64" fill="${pol7Bc.white}" stroke="${pol7Bc.deep}" stroke-width="2.4" rx="8"/>`
    + `<text x="595" y="212" text-anchor="middle" font-size="15" font-weight="bold" fill="${pol7Bc.deep}" ${pol7Bhalo}>59 the UNION keeps</text>`
    + `<text x="595" y="234" text-anchor="middle" font-size="12" fill="${pol7Bc.ink}" ${pol7Bhalo}>41 + 59 = 100, always</text>`
    + `<rect x="40" y="262" width="680" height="36" fill="${pol7Bc.panel}" stroke="${pol7Bc.teal}" stroke-width="2" rx="6"/>`
    + `<text x="380" y="285" text-anchor="middle" font-size="13" fill="${pol7Bc.tealInk}" ${pol7Bhalo}>the 16th Commission kept the state share at 41% for 2026-31, exactly as the 15th did</text>`
    + `</svg>`
}

function pol7BTierSvg(): string {
  return `<svg viewBox="0 0 760 360" role="img" aria-label="The three-tier panchayat ladder beside the urban ladder: the gram sabha at the base, then the village panchayat, the optional intermediate tier below twenty lakh population, then the district, and beside it the municipalities, with the 29 and 18 subject badges">`
    + `<rect x="8" y="8" width="744" height="344" fill="${pol7Bc.white}" stroke="${pol7Bc.green}" stroke-width="2"/>`
    + `<text x="380" y="38" text-anchor="middle" font-size="18" font-weight="bold" fill="${pol7Bc.deep}" ${pol7Bhalo}>the third stratum: 73rd and 74th Amendments (1993)</text>`
    + `<text x="380" y="60" text-anchor="middle" font-size="13" fill="${pol7Bc.tealInk}" ${pol7Bhalo}>villages on the left, towns on the right — both got a constitutional floor</text>`
    + `<rect x="40" y="270" width="340" height="54" fill="${pol7Bc.panel}" stroke="${pol7Bc.amber}" stroke-width="2.2" rx="8"/>`
    + `<text x="210" y="294" text-anchor="middle" font-size="14" font-weight="bold" fill="${pol7Bc.amber}" ${pol7Bhalo}>gram sabha (Article 243A)</text>`
    + `<text x="210" y="314" text-anchor="middle" font-size="12" fill="${pol7Bc.ink}" ${pol7Bhalo}>the whole village — the base of everything</text>`
    + `<rect x="40" y="200" width="340" height="54" fill="${pol7Bc.white}" stroke="${pol7Bc.green}" stroke-width="2.2" rx="8"/>`
    + `<text x="210" y="224" text-anchor="middle" font-size="14" font-weight="bold" fill="${pol7Bc.deep}" ${pol7Bhalo}>village panchayat</text>`
    + `<text x="210" y="244" text-anchor="middle" font-size="12" fill="${pol7Bc.ink}" ${pol7Bhalo}>five-year term, direct election</text>`
    + `<rect x="40" y="130" width="340" height="54" fill="${pol7Bc.white}" stroke="${pol7Bc.teal}" stroke-width="2.2" rx="8"/>`
    + `<text x="210" y="154" text-anchor="middle" font-size="14" font-weight="bold" fill="${pol7Bc.tealInk}" ${pol7Bhalo}>intermediate tier (243B)</text>`
    + `<text x="210" y="174" text-anchor="middle" font-size="12" fill="${pol7Bc.ink}" ${pol7Bhalo}>optional when the state has under 20 lakh people</text>`
    + `<rect x="40" y="72" width="340" height="52" fill="${pol7Bc.panel2}" stroke="${pol7Bc.orange}" stroke-width="2.2" rx="8"/>`
    + `<text x="210" y="94" text-anchor="middle" font-size="14" font-weight="bold" fill="${pol7Bc.orange}" ${pol7Bhalo}>zilla parishad — the district</text>`
    + `<text x="210" y="114" text-anchor="middle" font-size="12" fill="${pol7Bc.ink}" ${pol7Bhalo}>the top of the panchayat ladder</text>`
    + `<rect x="420" y="206" width="320" height="118" fill="${pol7Bc.panel}" stroke="${pol7Bc.amber}" stroke-width="2.2" rx="8"/>`
    + `<text x="580" y="234" text-anchor="middle" font-size="14" font-weight="bold" fill="${pol7Bc.amber}" ${pol7Bhalo}>municipalities (74th)</text>`
    + `<text x="580" y="258" text-anchor="middle" font-size="12" fill="${pol7Bc.ink}" ${pol7Bhalo}>nagar panchayats, councils,</text>`
    + `<text x="580" y="278" text-anchor="middle" font-size="12" fill="${pol7Bc.ink}" ${pol7Bhalo}>corporations — Part IXA,</text>`
    + `<text x="580" y="298" text-anchor="middle" font-size="12" fill="${pol7Bc.ink}" ${pol7Bhalo}>Articles 243P to 243ZG</text>`
    + `<rect x="420" y="72" width="320" height="124" fill="${pol7Bc.white}" stroke="${pol7Bc.teal}" stroke-width="2.2" rx="8"/>`
    + `<text x="580" y="100" text-anchor="middle" font-size="13" font-weight="bold" fill="${pol7Bc.tealInk}" ${pol7Bhalo}>the subject badges</text>`
    + `<text x="580" y="124" text-anchor="middle" font-size="12" fill="${pol7Bc.ink}" ${pol7Bhalo}>11th Schedule: 29 subjects for panchayats</text>`
    + `<text x="580" y="144" text-anchor="middle" font-size="12" fill="${pol7Bc.ink}" ${pol7Bhalo}>12th Schedule: 18 subjects for municipalities</text>`
    + `<text x="580" y="168" text-anchor="middle" font-size="12" fill="${pol7Bc.tealInk}" ${pol7Bhalo}>in force 24 April and 1 June 1993</text>`
    + `</svg>`
}

function pol7BTimelineSvg(): string {
  return `<svg viewBox="0 0 760 320" role="img" aria-label="The federal timeline from 1951 to 2026: the first Finance Commission and Punjab President's Rule, the zonal councils, the North-Eastern Council, Sarkaria, the Inter-State Council, the 73rd and 74th Amendments, Bommai, Punchhi, Telangana, GST, and the 16th Finance Commission">`
    + `<rect x="8" y="8" width="744" height="304" fill="${pol7Bc.white}" stroke="${pol7Bc.green}" stroke-width="2"/>`
    + `<text x="380" y="36" text-anchor="middle" font-size="18" font-weight="bold" fill="${pol7Bc.deep}" ${pol7Bhalo}>the federal timeline, 1951 to 2026</text>`
    + `<line x1="60" y1="70" x2="60" y2="286" stroke="${pol7Bc.sep}" stroke-width="5"/>`
    + `<circle cx="60" cy="84" r="6" fill="${pol7Bc.orange}"/>`
    + `<text x="80" y="82" font-size="12.5" font-weight="bold" fill="${pol7Bc.orange}" ${pol7Bhalo}>1951 — first Finance Commission (K.C. Neogy); Punjab, the first President's Rule</text>`
    + `<circle cx="60" cy="112" r="6" fill="${pol7Bc.green}"/>`
    + `<text x="80" y="110" font-size="12.5" fill="${pol7Bc.ink}" ${pol7Bhalo}>1956 — five zonal councils (States Reorganisation Act); 1971 — the North-Eastern Council</text>`
    + `<circle cx="60" cy="140" r="6" fill="${pol7Bc.amber}"/>`
    + `<text x="80" y="138" font-size="12.5" fill="${pol7Bc.ink}" ${pol7Bhalo}>1983 — the Sarkaria Commission appointed; its 1988 report carries 247 recommendations</text>`
    + `<circle cx="60" cy="168" r="6" fill="${pol7Bc.teal}"/>`
    + `<text x="80" y="166" font-size="12.5" fill="${pol7Bc.ink}" ${pol7Bhalo}>28 May 1990 — the Inter-State Council (Article 263, on Sarkaria's advice)</text>`
    + `<circle cx="60" cy="196" r="6" fill="${pol7Bc.orange}"/>`
    + `<text x="80" y="194" font-size="12.5" font-weight="bold" fill="${pol7Bc.deep}" ${pol7Bhalo}>24 April and 1 June 1993 — the 73rd and 74th Amendments in force</text>`
    + `<circle cx="60" cy="224" r="6" fill="${pol7Bc.red}"/>`
    + `<text x="80" y="222" font-size="12.5" fill="${pol7Bc.ink}" ${pol7Bhalo}>1994 — S.R. Bommai: President's Rule gets its judicial discipline</text>`
    + `<circle cx="60" cy="252" r="6" fill="${pol7Bc.green}"/>`
    + `<text x="80" y="250" font-size="12.5" fill="${pol7Bc.ink}" ${pol7Bhalo}>2007-10 — Punchhi; 2 June 2014 — Telangana, the 29th state; 2016 — GST (101st)</text>`
    + `<circle cx="60" cy="280" r="6" fill="${pol7Bc.amber}"/>`
    + `<text x="80" y="278" font-size="12.5" font-weight="bold" fill="${pol7Bc.amber}" ${pol7Bhalo}>31 Dec 2023 — the 16th Commission set up; 1 Feb 2026 — its report tabled</text>`
    + `</svg>`
}

function pol7BPoolWalkSvg(): string {
  return `<svg viewBox="0 0 760 240" role="img" aria-label="Solution ruler for a toy divisible pool: gross 90, cesses 10, pool 80, state share 41 percent gives 32.8 and the Union keeps 47.2">`
    + `<rect x="8" y="8" width="744" height="224" fill="${pol7Bc.white}" stroke="${pol7Bc.amber}" stroke-width="2"/>`
    + `<text x="380" y="36" text-anchor="middle" font-size="16" font-weight="bold" fill="${pol7Bc.deep}" ${pol7Bhalo}>the toy pool walk: gross 90, cesses 10, pool 80</text>`
    + `<line x1="80" y1="150" x2="680" y2="150" stroke="${pol7Bc.sep}" stroke-width="6"/>`
    + `<rect x="80" y="120" width="328" height="30" fill="${pol7Bc.panel2}" stroke="${pol7Bc.amber}" stroke-width="2"/>`
    + `<text x="244" y="140" text-anchor="middle" font-size="13" font-weight="bold" fill="${pol7Bc.amber}" ${pol7Bhalo}>states: 41% of 80 = 32.8</text>`
    + `<rect x="408" y="120" width="272" height="30" fill="${pol7Bc.panel}" stroke="${pol7Bc.green}" stroke-width="2"/>`
    + `<text x="544" y="140" text-anchor="middle" font-size="13" font-weight="bold" fill="${pol7Bc.deep}" ${pol7Bhalo}>Union: 59% of 80 = 47.2</text>`
    + `<text x="380" y="192" text-anchor="middle" font-size="13" fill="${pol7Bc.tealInk}" ${pol7Bhalo}>check: 32.8 + 47.2 = 80 — the whole pool, always</text>`
    + `</svg>`
}

function pol7BRepugnancySvg(): string {
  return `<svg viewBox="0 0 760 240" role="img" aria-label="Solution flow for Article 254 repugnancy: a clash between a Union law and a State law on the Concurrent List ends with the Union law winning, unless the state law took the President's assent door">`
    + `<rect x="8" y="8" width="744" height="224" fill="${pol7Bc.white}" stroke="${pol7Bc.teal}" stroke-width="2"/>`
    + `<text x="380" y="36" text-anchor="middle" font-size="16" font-weight="bold" fill="${pol7Bc.deep}" ${pol7Bhalo}>the repugnancy path (Article 254)</text>`
    + `<rect x="40" y="66" width="200" height="80" fill="${pol7Bc.panel}" stroke="${pol7Bc.amber}" stroke-width="2.2" rx="8"/>`
    + `<text x="140" y="98" text-anchor="middle" font-size="13" font-weight="bold" fill="${pol7Bc.amber}" ${pol7Bhalo}>Union law says A</text>`
    + `<text x="140" y="122" text-anchor="middle" font-size="12" fill="${pol7Bc.ink}" ${pol7Bhalo}>state law says B</text>`
    + `<text x="140" y="140" text-anchor="middle" font-size="12" fill="${pol7Bc.ink}" ${pol7Bhalo}>same Concurrent subject</text>`
    + `<defs><marker id="pol7Bar2" markerWidth="10" markerHeight="10" refX="8" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6" fill="none" stroke="${pol7Bc.teal}" stroke-width="1.8"/></marker></defs>`
    + `<line x1="240" y1="106" x2="300" y2="106" stroke="${pol7Bc.teal}" stroke-width="2.2" marker-end="url(#pol7Bar2)"/>`
    + `<rect x="304" y="46" width="420" height="56" fill="${pol7Bc.panel2}" stroke="${pol7Bc.orange}" stroke-width="2.2" rx="8"/>`
    + `<text x="514" y="70" text-anchor="middle" font-size="13" font-weight="bold" fill="${pol7Bc.orange}" ${pol7Bhalo}>no presidential assent: the Union law wins</text>`
    + `<text x="514" y="92" text-anchor="middle" font-size="12" fill="${pol7Bc.ink}" ${pol7Bhalo}>the state law is void to the extent of the clash</text>`
    + `<rect x="304" y="122" width="420" height="56" fill="${pol7Bc.white}" stroke="${pol7Bc.green}" stroke-width="2.2" rx="8"/>`
    + `<text x="514" y="146" text-anchor="middle" font-size="13" font-weight="bold" fill="${pol7Bc.deep}" ${pol7Bhalo}>presidential assent given: the state law lives</text>`
    + `<text x="514" y="168" text-anchor="middle" font-size="12" fill="${pol7Bc.ink}" ${pol7Bhalo}>but any later Union law can still override it</text>`
    + `</svg>`
}

function pol7BCouncilSvg(): string {
  return `<svg viewBox="0 0 760 240" role="img" aria-label="Solution board for the GST Council weighted vote: the Union holds one third, the states two thirds, and a decision needs three quarters of the weighted votes">`
    + `<rect x="8" y="8" width="744" height="224" fill="${pol7Bc.white}" stroke="${pol7Bc.amber}" stroke-width="2"/>`
    + `<text x="380" y="36" text-anchor="middle" font-size="16" font-weight="bold" fill="${pol7Bc.deep}" ${pol7Bhalo}>the GST Council's weighted vote (Article 279A)</text>`
    + `<rect x="60" y="70" width="240" height="110" fill="${pol7Bc.panel}" stroke="${pol7Bc.orange}" stroke-width="2.2" rx="8"/>`
    + `<text x="180" y="104" text-anchor="middle" font-size="26" font-weight="bold" fill="${pol7Bc.orange}" ${pol7Bhalo}>1/3</text>`
    + `<text x="180" y="132" text-anchor="middle" font-size="13" fill="${pol7Bc.ink}" ${pol7Bhalo}>the Union's weight</text>`
    + `<text x="180" y="154" text-anchor="middle" font-size="12" fill="${pol7Bc.tealInk}" ${pol7Bhalo}>the Finance Minister chairs</text>`
    + `<rect x="460" y="70" width="240" height="110" fill="${pol7Bc.panel2}" stroke="${pol7Bc.green}" stroke-width="2.2" rx="8"/>`
    + `<text x="580" y="104" text-anchor="middle" font-size="26" font-weight="bold" fill="${pol7Bc.deep}" ${pol7Bhalo}>2/3</text>`
    + `<text x="580" y="132" text-anchor="middle" font-size="13" fill="${pol7Bc.ink}" ${pol7Bhalo}>the states' weight, shared equally</text>`
    + `<text x="580" y="154" text-anchor="middle" font-size="12" fill="${pol7Bc.tealInk}" ${pol7Bhalo}>each state minister votes inside it</text>`
    + `<rect x="60" y="192" width="640" height="34" fill="${pol7Bc.white}" stroke="${pol7Bc.teal}" stroke-width="2" rx="6"/>`
    + `<text x="380" y="214" text-anchor="middle" font-size="13" fill="${pol7Bc.tealInk}" ${pol7Bhalo}>a decision needs 3/4 of the weighted votes — neither side can walk alone</text>`
    + `</svg>`
}

function pol7BBommaiSvg(): string {
  return `<svg viewBox="0 0 760 240" role="img" aria-label="Solution checklist for President's Rule after Bommai: the Governor's report is not gospel, the majority is tested on the house floor, the proclamation needs parliamentary approval in two months, and judicial review is open">`
    + `<rect x="8" y="8" width="744" height="224" fill="${pol7Bc.white}" stroke="${pol7Bc.red}" stroke-width="2"/>`
    + `<text x="380" y="36" text-anchor="middle" font-size="16" font-weight="bold" fill="${pol7Bc.deep}" ${pol7Bhalo}>President's Rule with the Bommai brakes (1994)</text>`
    + `<rect x="40" y="60" width="340" height="44" fill="${pol7Bc.panel}" stroke="${pol7Bc.orange}" stroke-width="2" rx="8"/>`
    + `<text x="210" y="87" text-anchor="middle" font-size="12.5" fill="${pol7Bc.ink}" ${pol7Bhalo}>the Governor's report is advice, not proof</text>`
    + `<rect x="400" y="60" width="320" height="44" fill="${pol7Bc.panel}" stroke="${pol7Bc.orange}" stroke-width="2" rx="8"/>`
    + `<text x="560" y="87" text-anchor="middle" font-size="12.5" fill="${pol7Bc.ink}" ${pol7Bhalo}>the majority test happens on the floor</text>`
    + `<rect x="40" y="120" width="340" height="44" fill="${pol7Bc.panel}" stroke="${pol7Bc.orange}" stroke-width="2" rx="8"/>`
    + `<text x="210" y="147" text-anchor="middle" font-size="12.5" fill="${pol7Bc.ink}" ${pol7Bhalo}>Parliament must approve within two months</text>`
    + `<rect x="400" y="120" width="320" height="44" fill="${pol7Bc.panel}" stroke="${pol7Bc.orange}" stroke-width="2" rx="8"/>`
    + `<text x="560" y="147" text-anchor="middle" font-size="12.5" fill="${pol7Bc.ink}" ${pol7Bhalo}>courts can review the proclamation</text>`
    + `<rect x="40" y="180" width="680" height="34" fill="${pol7Bc.white}" stroke="${pol7Bc.red}" stroke-width="2" rx="6"/>`
    + `<text x="380" y="202" text-anchor="middle" font-size="13" font-weight="bold" fill="${pol7Bc.red}" ${pol7Bhalo}>Article 356 is the last door, not the first one</text>`
    + `</svg>`
}

export const lessonPol702: Lesson = {
  id: 'pol-federal-structure-challenges',
  number: '7.2',
  title: 'The Federal Structure and Its Challenges',
  concepts: [
    'Article 1 the Union of States',
    'the three lists of the Seventh Schedule',
    'the divisible pool and the Finance Commission',
    'the GST Council 1/3 and 2/3',
    'the 73rd and 74th Amendments',
    'Article 356 and Bommai',
    'the Inter-State Council and the zonal councils',
  ],
  objectives: [
    'you can name the three lists and count their entries',
    'you can walk Rs 100 of central taxes through the divisible pool',
    'you can explain the GST Council\u2019s weighted vote',
    'you can draw the three-tier panchayat ladder from the 73rd Amendment',
    'you can state the Bommai discipline on President\u2019s Rule',
    'you can match each federal machine to its article and year',
  ],
  prerequisites: ['pol-theories-of-the-state'],
  sources: ['source:pol-ch7-ground', 'source:laxmikanth-scan', 'source:ncert-caw'],
  blocks: [
    { kind: 'para', text: 'One big house. Many floors. The family shares one kitchen, one front gate, one name plate. But each floor keeps its own cupboard, and the ground floor writes the rules for the gate. That is a federation in one picture. India copied that picture into its Constitution. This lesson reads the picture closely. It asks three things: who makes which rule, who sends which money, and what happens when the floors quarrel.' },
    { kind: 'heading', text: 'What a Federation Is' },
    { kind: 'para', text: 'A **federation** is a country made of two levels of government. Both levels are real. Both can act without asking the other first. Each has its own list of jobs, its own money and its own courts. The word sounds heavy. The idea is not. Think of a school fair. One committee handles the whole fair. Each class handles its own stall. The fair committee cannot run the stalls. The classes cannot change the fair\u2019s timing. Two levels, two lists of work, one shared name plate.' },
    { kind: 'callout', tone: 'definition', title: 'Federation and federalism', text: 'A federation is a state in which power is divided, by the constitution itself, between a central government and regional governments, and neither level can destroy the other. Federalism is the principle behind that division. In five-year-old words: the big house and its floors are both real homes, and the rulebook says so, so nobody can pretend a floor is only a rented room.' },
    { kind: 'terms', items: [
      { term: 'Federation', def: 'A union of states in which authority is divided between the centre and the units by a written constitution, and each level is protected in its own sphere.' },
      { term: 'Federalism', def: 'The division-of-work idea: the constitution itself fixes what the centre does, what the states do, and what they do together.' },
      { term: 'Divisible pool', def: 'The share of central taxes that is handed on to the states under Article 270, after cesses and surcharges are kept out.' },
      { term: 'President\u2019s Rule', def: 'Article 356\u2019s emergency brake: the Union takes over a state\u2019s government when its constitutional machinery fails.' },
    ] },
    { kind: 'heading', text: 'Article 1: the Union of States' },
    { kind: 'para', text: 'Open the Constitution at Article 1. It says: "India, that is Bharat, shall be a Union of States." Read the word **Union**. Not federation. Not confederation. Union. Why? The framers explained it in the Assembly. The country was not made by states that sat at a table and signed a deal. The states are parts of one whole. The whole came first. So the word federation appears nowhere in the text. The picture still behaves like a federation. But the name plate says Union, on purpose.' },
    { kind: 'para', text: 'That one word carries three consequences. First, no state can walk out. The Union is not a club you can quit. Second, the country\u2019s map and names can be changed by Parliament, under Articles 2 to 4, by a simple law. Third, the Union is permanent; the states\u2019 borders are not. A family picture again: the house cannot be un-built by one floor, but the walls between floors can be redrawn by the family\u2019s own rules.' },
    { kind: 'callout', tone: 'insight', title: 'Why the name plate matters', text: 'Examiners love the name-plate question because the answer is a design choice, not a vocabulary item. The framers wanted two things at once: a real division of work (the federal side) and an unbreakable country (the union side). Article 1 does the second job in one word. The Seventh Schedule, which this lesson walks next, does the first job in three lists. Hold both and the whole design snaps into focus.' },
    { kind: 'heading', text: 'The Three Lists' },
    { kind: 'para', text: 'The Seventh Schedule is the chore list. Article 246 points at it. Three lists divide every subject of government. The **Union List** holds what only the centre may legislate: defence, foreign affairs, banking, railways, citizenship. The **State List** holds what only states may legislate: police, public health, agriculture, local government. The **Concurrent List** holds what both may legislate: education, forests, marriage, bankruptcy. When both legislate and the laws clash, Article 254 breaks the tie: the Union law wins.' },
    { kind: 'figure', caption: 'The three shelves of the Seventh Schedule, with the entry counts at the start and today — 97 to 100, 66 to 61, 47 to 52, and the sums 210 to 213.', svg: pol7BListsSvg() },
    { kind: 'para', text: 'Count the shelves with the figure. At the start, the Union List carried 97 entries, the State List 66, the Concurrent List 47. Today the counts are 100, 61 and 52. Two shelves grew and one shrank. Five major subjects were moved from the State List into the Concurrent List over the years — education, forests, weights and measures among them — which is why the State List lost five entries while the other two gained. The sums are pinned in this lesson\u2019s derivation below.' },
    { kind: 'para', text: 'One more door sits in the design: the residuary door. Subjects nobody listed go to the centre. Article 248 says so, and Union List entry 97 spells it out — any other matter not named in any list, including taxes on such matters. The toy-box rule: if a new subject falls out of the sky, the centre keeps it until the lists are amended.' },
    { kind: 'para', text: 'How do you read a concurrent subject in an exam, then? With the ladder. Ask three questions in order. Question one: does only the centre legislate here? Then it is a Union List subject and you stop. Question two: only the state? Then it is a State List subject and you stop. Question three: both? Then it is concurrent, and you add the referee\u2019s name — Article 254, Union law wins on a clash. The ladder works in reverse too: given an article number, name the shelf. Given a shelf, name the referee. That habit answers a decade of prelims questions.' },
    { kind: 'para', text: 'And the lists were built to bend, not to break. Article 246\u2019s three shelves sit inside a Schedule, and Schedules can be amended by Parliament like any constitutional provision — that is how education and forests walked from the State shelf to the shared shelf. The tilt towards the centre is structural: the biggest shelf, the residuary door and the tie-break all face the same way. The framers wanted a working union for a newly joined country, and the design shows its birthday everywhere. Knowing the tilt\u2019s reason is what separates a topper\u2019s answer from a list-recital.' },
    { kind: 'callout', tone: 'warn', title: 'Do not read Article 254 as a tie', text: 'The commonest error is to say the Concurrent List is a "shared shelf" where laws simply coexist. Read Article 254 with its two clauses. If a Union law and a State law clash on a concurrent subject, the Union law prevails and the State law fails to the extent of the repugnancy. The only door out is paragraph (2): a State law reserved for the President\u2019s assent can survive — but any later Union law on the same subject still overrides it. The shelf is shared; the referee is not.' },
    { kind: 'derivation', title: 'Deriving the entry sums, 210 to 213', statement: 'Derive the Seventh Schedule\u2019s total entries at the start and today, and the net change.', steps: [
      { label: 'The start sum', explanation: 'Add the three original counts: Union 97, State 66, Concurrent 47.', formula: '97 + 66 + 47 = 210' },
      { label: 'The today sum', explanation: 'Add the current counts: Union 100, State 61, Concurrent 52.', formula: '100 + 61 + 52 = 213' },
      { label: 'The net change', explanation: 'Subtract: 213 minus 210 equals 3. The Union gained 3, the State lost 5, the Concurrent gained 5 — and 3 = 5 - 5 + 3 checks the shelf arithmetic line by line.', formula: '213 - 210 = 3' },
      { label: 'Read the shift', explanation: 'The State List\u2019s five lost entries moved to the Concurrent List; the Union List\u2019s three new entries are additions such as new taxes and security subjects. The chore book did not shrink; it was re-shelved.' },
    ], result: '213 - 210 = 3' },
    { kind: 'table', caption: 'The three lists in one view: the article that routes them, the entry counts at the start and today, and who wins a clash.', head: ['List', 'Entry counts (start to now)', 'Example subjects', 'Who wins a clash'], rows: [
      ['Union List', '97 to 100', 'defence, foreign affairs, banking, railways, citizenship', 'only the centre legislates'],
      ['State List', '66 to 61', 'police, public health, agriculture, local government', 'only the state legislates'],
      ['Concurrent List', '47 to 52', 'education, forests, marriage, bankruptcy', 'both may legislate; Article 254: the Union law wins'],
    ] },
    { kind: 'heading', text: 'Reading Federal Practice: Five Compact Cases' },
    { kind: 'para', text: 'Rules read better with small stories. Here are five, each one line of history and one line of design. Keep them as your own quick register. Every case lands on an article this lesson already pinned.' },
    { kind: 'para', text: 'Case one: education moved shelves. It sat on the State List until the 42nd Amendment (1976) carried it to the Concurrent List. So a school syllabus is now a shared subject — the centre sets a national frame, states run their own boards inside it. The move is one reason the State List lost five entries and the Concurrent List gained five, the shift this lesson\u2019s derivation counted.' },
    { kind: 'para', text: 'Case two: GST went live on 1 July 2017. The 101st Amendment had built the Council in 2016; the Council then negotiated the rate slabs — the see-saw of one third and two thirds at work, in the open. Every later rate meeting repeats the same arithmetic, which is why this lesson calls the design a lock, not a vote.' },
    { kind: 'para', text: 'Case three: Bommai\u2019s brakes became a working habit. After 1994, no ministry could be dismissed on a Governor\u2019s letter alone; the floor test became the standard evidence. The brake did not end President\u2019s Rule — it ended its free use. Exams ask the difference; now you can say it in one line.' },
    { kind: 'para', text: 'Case four: Telangana walked the ordinary door. The Andhra Pradesh Reorganisation Act, 2014, a simple Union law under Articles 2 to 4, created the state with effect from 2 June 2014. No constitutional amendment, no state veto — the courtesy hearings happened, then Parliament decided. The 29th name plate arrived by the same mechanism the framers wrote in 1950.' },
    { kind: 'para', text: 'Case five: the Cauvery tribunal shows Article 262 at work. Parliament\u2019s Inter-State Water Disputes Act, 1956 let a tribunal be constituted for the river quarrels (the Cauvery tribunal was set up in 1990 and gave its final award in 2007). The design point: rivers are Union-listed for regulation, but the disputes between states run on tribunals of their own — a deliberate bypass of the ordinary courts.' },
    { kind: 'callout', tone: 'insight', title: 'Five cases, one lesson each', text: 'Read the five cases as five answers to one question: how does a federation actually move? Education moved by amendment (case one). GST moved by amendment plus negotiation (case two). President\u2019s Rule moved by a judgment (case three). A new state moved by ordinary law (case four). A river quarrel moved to a tribunal (case five). Amendment, negotiation, judgment, ordinary law, tribunal — the five instruments of federal change, and this chapter\u2019s whole toolkit.' },
    { kind: 'heading', text: 'The Money Quarrels in Detail' },
    { kind: 'para', text: 'Why do the money quarrels repeat every year? Because the design has one soft spot, and it is deliberate. The Union collects most big taxes — income tax, corporate tax, the big indirect taxes. The states collect the smaller ones and the biggest workload: schools, hospitals, police, roads. So money must flow downhill, and Article 270 is the pipe. Any narrowing of the pipe — a new cess, a surcharge — is felt instantly in state budgets. The pipe\u2019s width is renegotiated every five years, and the referee between the renegotiations is the Finance Commission\u2019s award.' },
    { kind: 'para', text: 'The states\u2019 counterweight is the Council. After 2016 the two biggest indirect taxes merged under the GST, so the states gave up a tax base and got a chair at the rate-setting table. That is why the GST Council matters beyond tax: it is the one standing room where the Union and every state sit as equals in law — one minister, one seat each — with weights that stop either side from walking out. Federalism\u2019s money quarrel got a permanent negotiation table.' },
    { kind: 'para', text: 'And the borrowing lane completes the picture. Article 293 lets states borrow within India, but a state that already owes the centre needs the centre\u2019s consent for more. The design says: debts between the floors need both floors\u2019 eyes. Add Article 293 to Articles 270, 280 and 279A and you have the whole money map — pipe, referee, table, loan rule — pinned in four numbers.' },
    { kind: 'heading', text: 'Money Between the Floors' },
    { kind: 'para', text: 'Rules need money. In a family, one wallet and many pockets cause fights. The Constitution wrote a money rule in advance. Article 270 creates the **divisible pool**: a fixed slice of central taxes is handed to the states every year. Article 280 appoints the referee who fixes the slice\u2019s size: the **Finance Commission**, a constitutional body the President sets up every fifth year, or earlier if needed.' },
    { kind: 'para', text: 'The register of referees is short and worth memorising. The first Commission sat in 1951 under K.C. Neogy. The fourteenth, under Y.V. Reddy, handed the states 42 percent of the pool for 2015-20. The fifteenth, under N.K. Singh, set 41 percent for 2021-26. The sixteenth, under Dr. Arvind Panagariya, was set up on 31 December 2023, tabled its report on 1 February 2026, and kept the state share at 41 percent for 2026-31. One number moved once and then held.' },
    { kind: 'figure', caption: 'The Rs-100 walk: gross central taxes minus cesses and surcharges leave the divisible pool, split 41 to the states and 59 kept by the Union.', svg: pol7BMoneySvg() },
    { kind: 'para', text: 'Walk the figure slowly. Start with Rs 100 of gross central taxes. First, the cesses and surcharges step OFF the table — they never enter the pool. What remains is the divisible pool. The Finance Commission\u2019s percent applies to that pool only. At 41 percent, the states get Rs 41 and the Union keeps Rs 59. The walk is the whole of vertical devolution in one sum, and the exam asks it every few years in one disguise or another.' },
    { kind: 'formula', name: 'The divisible-pool walk', latex: `\\text{states' share} = 41\\% \\times \\text{pool},\\quad 41\\% + 59\\% = 100\\%`, note: 'the pool is gross central taxes MINUS cesses and surcharges; the percentages are the Finance Commission\u2019s award' },
    { kind: 'derivation', title: 'The Rs-100 walk, done on a toy pool', statement: 'Gross central taxes are Rs 90 and cesses and surcharges are Rs 10. The Commission\u2019s award is 41 percent. Derive the states\u2019 share and check it.', steps: [
      { label: 'Form the pool', explanation: 'Take the gross and step off the cesses: 90 minus 10.', formula: '90 - 10 = 80' },
      { label: 'Apply the award', explanation: 'Take 41 percent of the pool: 0.41 times 80.', formula: '0.41 \\times 80 = 32.8' },
      { label: 'The Union\u2019s residue', explanation: 'What the Union keeps is 59 percent of the pool: 0.59 times 80.', formula: '0.59 \\times 80 = 47.2' },
      { label: 'Check', explanation: 'Add the two shares: 32.8 plus 47.2 equals 80, the whole pool. Nothing leaked, and the cesses never entered.', formula: '32.8 + 47.2 = 80' },
    ], result: '32.8 + 47.2 = 80' },
    { kind: 'example', title: 'Read a Finance Commission row from a newspaper line', steps: [
      'Sol. — The line reads: "the sixteenth award keeps the states at 41 percent of the divisible pool for 2026-31".',
      'Now, — split the row into its four tokens: which Commission, which percent, which base, which years.',
      'Then, — the Commission token: the sixteenth, chaired by Dr. Arvind Panagariya.',
      'So, — the base token is the divisible pool — gross taxes minus cesses and surcharges — never the gross itself.',
      'Then, — the year token: 2026-31, the award window tabled on 1 February 2026.',
      'Hence, — the row decodes as: Panagariya\u2019s sixteenth award, 41 percent OF THE POOL, for 2026-31.',
    ], answer: 'the sixteenth award (Panagariya), 41 percent of the divisible pool, for 2026-31' },
    { kind: 'callout', tone: 'exam', title: 'The FC row in one breath', text: 'Exam-style, the Commission register is asked three ways. As a pair: which Commission set 42 percent (the fourteenth, Y.V. Reddy) and which held 41 (the fifteenth and the sixteenth). As a date pair: the sixteenth was set up 31 December 2023 and tabled 1 February 2026, for the 2026-31 window. As the trap: the percent applies to the POOL, not to gross taxes — cesses and surcharges are the escape hatch, and that is the clause questions love.' },
    { kind: 'heading', text: 'The GST Council' },
    { kind: 'para', text: 'One tax changed the money map in 2016. The 101st Amendment created the Goods and Services Tax. Two new articles arrived with it. Article 246A gives BOTH the centre and the states power to legislate on GST — a new concurrent space built just for this tax. Article 279A creates the **GST Council**: the Union Finance Minister chairs it, and the states\u2019 ministers sit in it. The Council decides the tax\u2019s rates together.' },
    { kind: 'para', text: 'The Council votes with weights. The Union holds one third of the weighted votes. The states together hold two thirds, divided equally among them. A decision needs three quarters of the weighted votes. The design is a see-saw with a lock: neither side can walk alone. The centre alone has a third — not enough. The states alone have two thirds — not enough either, because three quarters is needed. Every rate is a negotiated answer.' },
    { kind: 'formula', name: 'The Council\u2019s voting arithmetic', latex: `\\text{Union} = \\frac{1}{3},\\quad \\text{states} = \\frac{2}{3},\\quad \\text{decision threshold} = \\frac{3}{4}`, note: 'weighted votes under Article 279A(9); 1/3 + 2/3 = 1' },
    { kind: 'heading', text: 'The Third Stratum: Panchayats and Municipalities' },
    { kind: 'para', text: 'Until 1992 the Constitution had two floors: the Union and the states. Village government lived on the state floor by charity, not by right. Two amendments built the third floor. The **73rd Amendment** took effect on 24 April 1993. It added Part IX, Articles 243 to 243O, for the panchayats, and the Eleventh Schedule, which lists 29 subjects the panchayats may run. The **74th Amendment** took effect on 1 June 1993. It added Part IXA, Articles 243P to 243ZG, for the municipalities, and the Twelfth Schedule, which lists 18 subjects for them.' },
    { kind: 'figure', caption: 'The third stratum: the panchayat ladder from the gram sabha up to the district, the municipal ladder beside it, and the 29-and-18 subject badges.', svg: pol7BTierSvg() },
    { kind: 'para', text: 'Read the village ladder from its base. The **gram sabha** — Article 243A — is the whole village meeting: every registered voter is a member, and it is the base of everything above. Above it sits the village panchayat, elected directly for five years. Then the intermediate tier — Article 243B lets small states skip it: a state with a population under 20 lakh need not create it. At the top sits the district body, the zilla parishad. The urban side runs its own ladder of nagar panchayats, municipal councils and corporations.' },
    { kind: 'para', text: 'Two officers keep the floor honest. The **State Election Commission** — Article 243K — runs the panchayat and municipal elections, so the state government cannot pick its own voters\u2019 lists. The **State Finance Commission** — Article 243-I — must be set up every five years to share state money with the local bodies, the same rhythm the Finance Commission keeps at the top. The design repeats itself: election officer and money referee, one floor down.' },
    { kind: 'para', text: 'The ladder also carries a fairness rule. Article 243D reserves seats in the panchayats for the Scheduled Castes and the Scheduled Tribes in proportion to their population, and it reserves not less than one third of every tier\u2019s seats — including the chairperson posts — for women. Many states went further and made it half. The point to hold: the third stratum was born with fairness built in, not bolted on later. The urban side (Article 243T) repeats the same rule for the municipalities, and Article 243S asks the bigger municipal bodies to keep **ward committees** — small tables inside the city, so the third stratum stays close to the street.' },
    { kind: 'para', text: 'Read the gram sabha once more, because exams under-rate it. In a parliament you elect someone to speak for you. In a gram sabha, every registered voter of the village IS the assembly — no speaker between you and the budget. It is the one place in the constitutional design where direct democracy does the work. The five-year ladder above it exists to carry the sabha\u2019s decisions upward, not to replace them.' },
    { kind: 'callout', tone: 'insight', title: 'The design rhyme', text: 'Notice the rhyme and you will never misfile these articles. At the Union floor: the Finance Commission under Article 280. At the state floor: the State Finance Commission under Article 243-I. Both every five years. Both referee money between the floor above and the floor below. And at both floors an election commission stands apart — Article 324 at the top, Article 243K one floor down. Federalism, repeated downward, is the whole third stratum in one rhyme.' },
    { kind: 'heading', text: 'The Challenges' },
    { kind: 'para', text: 'Now the quarrels. Three kinds repeat. The legislative kind: the lists are tilted — the centre holds the biggest shelf, the residuary door and the tie-break of Article 254. The administrative kind: the **All-India Services** — Article 312 — place IAS and IPS officers in state jobs with Union rules, so the state\u2019s own staff answers partly to Delhi. The financial kind: cesses and surcharges stay outside the pool, so the centre can raise money the states never share; and states borrow under Article 293 with the centre\u2019s consent needed when they owe the centre already.' },
    { kind: 'para', text: 'Behind every one of those quarrels sits one officer: the Governor. The states\u2019 own head is not elected — Article 155 has the President appoint the Governor, and Article 156 keeps the Governor in office during the President\u2019s pleasure. So the same constitution that gives states real floors also places, on each floor, an officer of the centre. Bommai\u2019s brakes were written for exactly this officer: the Governor\u2019s report starts the Article 356 engine, so the report must carry evidence, and the floor must decide. Keep the three together — 155, 156, 356 — and the challenge chapter reads itself.' },
    { kind: 'para', text: 'The sharpest challenge is Article 356, **President\u2019s Rule**. When a state\u2019s constitutional machinery fails, the Union takes over. The brake was used more than 100 times after its first use in Punjab in 1951, and every use carried a political smell. The Supreme Court stopped the free ride in **S.R. Bommai v Union of India (1994)**. The Governor\u2019s report is advice, not proof. The majority test belongs on the floor of the house, not in a letter. Parliament must approve within two months. And the courts can review the whole proclamation. Article 365 adds the follow-through: defy Union directions and Article 356 becomes available.' },
    { kind: 'para', text: 'The map itself is a challenge, and its answer is procedure. New states are made by Parliament under Articles 2 to 4 — a simple law, no constitutional amendment. The newest name plate: **Telangana**, carved from Andhra Pradesh on 2 June 2014, the 29th state. Demands keep coming because language, development and identity rarely settle. The mechanism stays the same; only the map changes.' },
    { kind: 'callout', tone: 'warn', title: 'Two 356 errors that cost marks', text: 'Error one: "President\u2019s Rule needs Parliament\u2019s approval within six months." Wrong window — approval is due within two months, or the proclamation lapses. Error two: "the Governor\u2019s report is conclusive." Bommai says the opposite: the floor test is the real evidence. And keep the pair apart — Article 356 is the brake, Article 365 is the trigger tied to disobeyed Union directions. Examiners swap them on purpose.' },
    { kind: 'heading', text: 'The Talking Machines' },
    { kind: 'para', text: 'Federations need rooms where floors talk. The Constitution built several. Article 262 lets Parliament keep inter-state **water disputes** out of the ordinary courts: the Inter-State Water Disputes Act, 1956, sets up tribunals for river quarrels. Article 263 allows the President to establish an **Inter-State Council** — a room for centre-state questions — and it finally was established on 28 May 1990, on the Sarkaria Commission\u2019s advice. Five **zonal councils** — the northern, central, eastern, western and southern, from the States Reorganisation Act, 1956 — plus the North-Eastern Council of 1971 give the regions their own standing tables.' },
    { kind: 'para', text: 'Two commissions mapped the quarrels themselves. The **Sarkaria Commission** was appointed in 1983 and reported in 1988 with 247 recommendations on centre-state relations — the Inter-State Council is its most-cited child. The **Punchhi Commission** (2007, reported 2010) updated the map for the next generation, from Governor\u2019s conduct to local devolution. In exams, Sarkaria is the father of the ISC; Punchhi is the refresher.' },
    { kind: 'figure', caption: 'The federal timeline from the first Finance Commission to the sixteenth\u2019s tabled report, with the amendment and commission milestones in order.', svg: pol7BTimelineSvg() },
    { kind: 'heading', text: 'Where This Appears in Examinations' },
    { kind: 'para', text: 'A short answer skeleton, because Mains rewards shape as much as fact. Open with the design: Article 1\u2019s Union of States and Article 246\u2019s three lists, one line each. Then the money: Article 270\u2019s pool, the Finance Commission\u2019s award, the current 41 percent, and the cesses caveat. Then the third stratum: the 73rd and 74th, the ladders, the two officers. Then the challenges, one per kind: the legislative tilt, the All-India Services, the money pipe, Article 356 with Bommai. Close with the talking machines and a line on cooperative federalism. Ten marks live in that skeleton; this lesson is every bone in it.' },
    { kind: 'para', text: 'The comparative glance, because exams love one. Most federations are born from states agreeing to join — the United States, Australia. India\u2019s Union was born the other way: one country, holding itself, dividing work downwards. That is why no Indian state can secede, why the residuary power sits with the centre, and why the map can be redrawn by a simple law. If an answer ever needs to say why India is called a Union rather than a federation, this is the sentence: the parts did not make the whole; the whole divided itself into parts.' },
    { kind: 'callout', tone: 'exam', title: 'Reading this lesson as GS2', text: 'The UPSC GS2 line reads: "issues and challenges pertaining to the federal structure, devolution of powers and finances up to local levels and challenges therein" — this lesson is that line, walked. CUET political science asks the three lists and the 73rd/74th pair as straight recall. UGC-NET Political Science prices the Bommai discipline and the Finance Commission register in its Indian Government unit. The scoring habit: article + number + year, always together — 41 percent, the pool, 2026-31; 29 and 18 subjects; 24 April and 1 June 1993; 2 June 2014.' },
    { kind: 'quiz', title: 'Quiz: the federation in five questions', items: [
      { q: 'Which article of the Constitution declares that India "shall be a Union of States"?', options: ['Article 356', 'Article 280', 'Article 1', 'Article 246', 'Article 263'], answer: 2, explain: 'Article 1 carries the declaration, and deliberately says Union, not federation — the whole was not formed by an agreement among states. Article 246 routes legislation to the three lists; 280 is the Finance Commission; 263 is the Inter-State Council; 356 is President\u2019s Rule.' },
      { q: 'The 16th Finance Commission\u2019s award for 2026-31 keeps the states\u2019 share of the divisible pool at:', options: ['42 percent', '45 percent', '38 percent', '32 percent', '41 percent'], answer: 4, explain: 'The sixteenth award (set up 31 December 2023, tabled 1 February 2026) holds 41 percent, the same as the fifteenth. The 42 percent figure belongs to the fourteenth award for 2015-20; the others are pure distractors.' },
      { q: 'The 73rd Amendment gave the panchayats which Schedule and how many subjects?', options: ['the Tenth Schedule, 18 subjects', 'the Twelfth Schedule, 29 subjects', 'the Ninth Schedule, 14 subjects', 'the Eleventh Schedule, 29 subjects', 'the Seventh Schedule, 52 subjects'], answer: 3, explain: 'The Eleventh Schedule lists 29 subjects for the panchayats; the Twelfth\u2019s 18 subjects belong to the municipalities (74th Amendment). The Seventh is the three lists; the Ninth is the protection schedule; the Tenth is anti-defection.' },
      { q: 'A Union law and a State law clash on a Concurrent List subject, and the State law was NOT reserved for the President\u2019s assent. Under Article 254, what happens?', options: ['the Union law prevails and the State law fails to the extent of the clash', 'the State law prevails within that state', 'both laws stand side by side', 'the matter goes to a water-disputes tribunal', 'the Supreme Court must rewrite one of the two laws'], answer: 0, explain: 'Article 254(1) is explicit: when a Union law and a State law clash on a concurrent subject, the Union law prevails and the State law fails to the extent of the repugnancy. The State-law-prevails option describes the reserved-assent door of clause (2), which needs the President\u2019s assent — absent here. Coexistence ignores the clash; tribunals belong to Article 262 water disputes; no court rewrites laws.' },
      { q: 'Under Article 279A, a GST Council decision requires:', options: ['a simple majority of members present', 'unanimity of all members', 'two thirds of the weighted votes', 'the Union\u2019s consent alone', 'three fourths of the weighted votes, with the Union holding one third and the states two thirds'], answer: 4, explain: 'The threshold is 3/4 of the weighted votes; the Union\u2019s 1/3 and the states\u2019 2/3 make a walk-out impossible for either side. Unanimity and simple majority are not the rule, and the Union\u2019s consent alone would break the see-saw the article built.' },
    ] },
    { kind: 'exercises', title: 'Fifteen questions on the federal structure', sets: [
      { level: 'L1', questions: [
        { q: 'Name the three lists of the Seventh Schedule in order.', solution: [
          'Sol. — Take Article 246 and read the shelf labels.',
          'Now, — shelf one: the Union List — centre-only subjects.',
          'Then, — shelf two: the State List — state-only subjects.',
          'So, — shelf three: the Concurrent List — both may legislate.',
          'Hence, — Union, State, Concurrent — the three shelves in order.',
        ], answer: 'the Union List, the State List, the Concurrent List' },
        { q: 'Which amendment built the municipalities\u2019 constitutional floor, and when did it take effect?', solution: [
          'Sol. — Split the question: which amendment, which date.',
          'Now, — the municipalities sit in Part IXA, Articles 243P to 243ZG.',
          'Then, — Part IXA arrived with the 74th Amendment.',
          'So, — the 74th took effect on 1 June 1993.',
          'Hence, — the 74th Amendment, 1 June 1993.',
        ], answer: 'the 74th Amendment, in force 1 June 1993' },
      ] },
      { level: 'L2', questions: [
        { q: 'At the start the lists carried 97, 66 and 47 entries. Add them, and give the total.', solution: [
          'Sol. — Add shelf by shelf.',
          'Now, — 97 plus 66 is 163.',
          'Then, — 163 plus 47 is 210.',
          'Hence, — 210 entries at the start.',
        ], answer: '210' },
        { q: 'Today the lists carry 100, 61 and 52 entries. Give the total and the change from the start.', solution: [
          'Sol. — Add the current counts first.',
          'Now, — 100 plus 61 is 161; 161 plus 52 is 213.',
          'Then, — the change: 213 minus 210 equals 3.',
          'So, — the State List lost 5, the Concurrent gained 5, the Union gained 3.',
          'Hence, — 213 today, a net gain of 3.',
        ], answer: '213, a net gain of 3 entries' },
        { q: 'Match each machine to its article: the Finance Commission, President\u2019s Rule, the Inter-State Council, water-dispute tribunals.', solution: [
          'Sol. — Take the four machines one by one.',
          'Now, — money referee: Article 280, the Finance Commission.',
          'Then, — the emergency brake: Article 356, President\u2019s Rule.',
          'So, — the talking room: Article 263, the Inter-State Council; and the river room: Article 262\u2019s tribunals.',
          'Hence, — 280, 356, 263, 262 — in the question\u2019s order.',
        ], answer: 'Finance Commission 280; President\u2019s Rule 356; Inter-State Council 263; water tribunals under 262' },
      ] },
      { level: 'L3', questions: [
        { q: 'Gross central taxes are Rs 120; cesses and surcharges are Rs 20; the award is 41 percent. Compute the states\u2019 share.', solution: [
          'Sol. — Walk the pool first.',
          'Now, — the pool: 120 minus 20 equals 100.',
          'Then, — the states\u2019 share: 0.41 times 100.',
          'So, — 41.0 — the cesses never entered the pool.',
          'Hence, — Rs 41 to the states.',
        ], answer: 'Rs 41', figures: [{ caption: 'The walk on this row: gross 120, cesses 20, pool 100, the 41 percent slice shaded.', svg: pol7BPoolWalkSvg().replace('gross 90, cesses 10, pool 80', 'gross 120, cesses 20, pool 100').replace('gross 90, cesses 10, pool 80', 'gross 120, cesses 20, pool 100') }] },
        { q: 'A small state has a population of 12 lakh. Must it create the intermediate panchayat tier? Cite the article.', solution: [
          'Sol. — Find the threshold rule.',
          'Now, — Article 243B: the intermediate tier is optional below 20 lakh population.',
          'Then, — 12 lakh is under 20 lakh.',
          'So, — the state may skip the middle rung.',
          'Hence, — optional, by Article 243B.',
        ], answer: 'no — optional for states under 20 lakh (Article 243B)' },
        { q: 'Two state laws and one Union law cover the same Concurrent subject; the state laws took no presidential assent. Rank the laws.', solution: [
          'Sol. — Apply Article 254 clause by clause.',
          'Now, — no assent: the Union law prevails.',
          'Then, — both state laws fail to the extent of the clash.',
          'So, — the Union law stands alone on the overlap.',
          'Hence, — Union law first; the two state laws void on the clash.',
        ], answer: 'the Union law prevails; both state laws fail to the extent of repugnancy' },
      ] },
      { level: 'L4', questions: [
        { q: 'In a GST Council vote the Union weighs 1/3 and the states together 2/3. Can the Union pass a rate change against every state? Show the arithmetic.', solution: [
          'Sol. — Test the Union alone.',
          'Now, — the Union holds 1/3 of the weighted votes.',
          'Then, — the threshold is 3/4.',
          'So, — 1/3 is about 0.333, and 0.333 is less than 0.75.',
          'Hence, — no: the Union cannot walk alone.',
        ], answer: 'no — 1/3 < 3/4' },
        { q: 'The same Council: can the states pass a rate change against the Union? Show the arithmetic.', solution: [
          'Sol. — Test the states alone.',
          'Now, — the states hold 2/3 of the weighted votes.',
          'Then, — the threshold is 3/4.',
          'So, — 2/3 is about 0.667, and 0.667 is less than 0.75.',
          'Hence, — no: the states cannot walk alone either — the see-saw locks both sides in.',
        ], answer: 'no — 2/3 < 3/4; every rate is negotiated' },
        { q: 'A state\u2019s gross central-tax take in a toy year is Rs 500 crore; cesses are Rs 100 crore; the award is 41 percent. Give the states\u2019 devolution and the Union\u2019s residue.', solution: [
          'Sol. — Walk the pool.',
          'Now, — pool: 500 minus 100 equals 400.',
          'Then, — states: 0.41 times 400 equals 164.',
          'So, — Union residue: 400 minus 164 equals 236.',
          'Hence, — Rs 164 crore to the states; Rs 236 crore kept; 164 + 236 = 400 checks.',
        ], answer: 'Rs 164 crore and Rs 236 crore (of the Rs 400 crore pool)' },
      ] },
      { level: 'L5', questions: [
        { q: 'After Bommai, a Governor recommends President\u2019s Rule because the ministry "lost confidence" — no floor test was held. State the two Bommai brakes this recommendation trips.', solution: [
          'Sol. — Recall the Bommai checklist.',
          'Now, — brake one: the Governor\u2019s report is advice, not conclusive proof.',
          'Then, — brake two: the majority must be tested on the floor of the house.',
          'So, — a recommendation with no floor test is exactly the pattern Bommai outlawed.',
          'Hence, — both brakes trip: no proof, no floor test.',
        ], answer: 'the report is not proof; the majority test belongs on the floor (S.R. Bommai, 1994)' },
        { q: 'A state argues its cess-heavy Union budget starves the divisible pool. State the constitutional ground it stands on and the clause that works against it.', solution: [
          'Sol. — Split the argument into shield and sword.',
          'Now, — the shield: Article 270 devolves only the divisible pool, so cesses outside the pool shrink the states\u2019 base.',
          'Then, — the sword against it: the Constitution itself keeps cesses and surcharges outside Article 270\u2019s pool.',
          'So, — the state\u2019s complaint is real in money but lawful in text.',
          'Hence, — the grievance rides Article 270\u2019s own carve-out; the fix must be political or by amendment, not judicial.',
        ], answer: 'Article 270\u2019s pool excludes cesses and surcharges — the grievance is lawful text, so the remedy is political, not judicial', figures: [{ caption: 'The Bommai checklist walked: four brakes, the floor test central.', svg: pol7BBommaiSvg() }] },
      ] },
      { level: 'L6', questions: [
        { q: 'Design the constitutional path for a new state called "Vindhyanchal" carved from two states: name each door, the majority needed, and the one body that can refuse.', solution: [
          'Sol. — Walk Articles 2 to 4 in order.',
          'Now, — door one: Parliament makes a law under Articles 2 to 4 re-drawing the map.',
          'Then, — door two: a simple majority in both houses — no constitutional amendment is needed.',
          'So, — courtesy doors: the state legislatures\u2019 views on the boundary and the name are sought, but they do not bind.',
          'Then, — the one body that can refuse is Parliament itself; no state holds a veto.',
          'Hence, — a simple-majority Union law under Articles 2-4; only Parliament can refuse (the Telangana pattern, 2 June 2014).',
        ], answer: 'a simple-majority Union law under Articles 2-4; the states are heard but cannot veto' },
        { q: 'Synthesis with a figure: place Sarkaria, the Inter-State Council, the zonal councils and the Finance Commission on one map of "who talks to whom", and defend each placement in one line.', solution: [
          'Sol. — Build the map before the defence.',
          'Now, — Sarkaria (1983, report 1988, 247 recommendations) is the architect: it proposed the ISC.',
          'Then, — the Inter-State Council (Article 263, 28 May 1990) is the centre-state talking room Sarkaria asked for.',
          'So, — the zonal councils (1956 Act, five of them, plus the NEC 1971) are the regional tables — older, standing, zonal.',
          'Then, — the Finance Commission (Article 280, every fifth year) is not a talking room at all: it is the money referee between the floors.',
          'So, — the map has one architect, one centre-state room, five regional rooms, and one money referee.',
          'Hence, — placement defended: Sarkaria -> ISC (263); zonal councils (1956) regional; FC (280) the money lane.',
        ], answer: 'Sarkaria the architect; ISC (263) the centre-state room; five zonal councils the regional tables; the FC (280) the money referee', figures: [{ caption: 'Who talks to whom: the architect, the centre-state room, the five zonal tables, and the money referee.', svg: pol7BCouncilSvg() }] },
      ] },
    ] },
  ],
}
