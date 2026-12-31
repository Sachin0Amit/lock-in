import type { Lesson } from '../../../src/data/library/types'

/**
 * political-science — chapter 7 — lesson 7.5 "The Bodies' Census and the
 * RPA" (SEAT E of the pol-ch07 authoring swarm; exam-gap lane RUN 62,
 * task 4-E — direct-written by the orchestrator per the empty-death ladder:
 * two full swarm waves returned empty with nothing staged, so the banked
 * spec was ridden by the orchestrator itself, the run-56/57/58/61 shape).
 *
 * The lesson walks the republic's helpers in three drawers — constitutional,
 * statutory, executive — with the ECI's appointment story (1991, 1993,
 * Anoop Baranwal March 2023, the 2023 Act), the ECI's toolkit (delimitation
 * freeze, MCC, NOTA, VVPAT), the RPA's two acts and its Section 8 arithmetic
 * (Lily Thomas 10 July 2013), and the counting, recruiting and lawyering
 * helpers (CAG, UPSC, AG) plus the commissions shelf and the statutory
 * census.
 *
 * Prefix law: every helper carries the pol7E prefix. Palette: BOOK_FORMAT
 * vivid warm hues only (no blue/indigo, no retired hexes).
 */

const pol7Ec = {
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

const pol7Ehalo = `paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"`

function pol7EDrawersSvg(): string {
  return `<svg viewBox="0 0 760 340" role="img" aria-label="The three drawers of public bodies: constitutional bodies created by an article such as the CAG and the Election Commission, statutory bodies created by an act such as SEBI and the NHRC, and executive bodies created by a resolution such as NITI Aayog and the early CVC, each drawer with its defining question">`
    + `<rect x="8" y="8" width="744" height="324" fill="${pol7Ec.white}" stroke="${pol7Ec.green}" stroke-width="2"/>`
    + `<text x="380" y="38" text-anchor="middle" font-size="18" font-weight="bold" fill="${pol7Ec.deep}" ${pol7Ehalo}>the three drawers of public bodies</text>`
    + `<rect x="30" y="70" width="228" height="200" fill="${pol7Ec.panel2}" stroke="${pol7Ec.orange}" stroke-width="2.2" rx="8"/>`
    + `<text x="144" y="98" text-anchor="middle" font-size="14" font-weight="bold" fill="${pol7Ec.orange}" ${pol7Ehalo}>CONSTITUTIONAL</text>`
    + `<text x="144" y="120" text-anchor="middle" font-size="12" fill="${pol7Ec.tealInk}" ${pol7Ehalo}>which article creates it?</text>`
    + `<text x="144" y="150" text-anchor="middle" font-size="12" fill="${pol7Ec.ink}" ${pol7Ehalo}>CAG (148) · ECI (324)</text>`
    + `<text x="144" y="172" text-anchor="middle" font-size="12" fill="${pol7Ec.ink}" ${pol7Ehalo}>UPSC (315-323)</text>`
    + `<text x="144" y="194" text-anchor="middle" font-size="12" fill="${pol7Ec.ink}" ${pol7Ehalo}>Finance Commission (280)</text>`
    + `<text x="144" y="216" text-anchor="middle" font-size="12" fill="${pol7Ec.ink}" ${pol7Ehalo}>AG (76) · NCSC/NCST/NCBC (338)</text>`
    + `<text x="144" y="244" text-anchor="middle" font-size="11.5" fill="${pol7Ec.ink}" ${pol7Ehalo}>born with the Constitution itself</text>`
    + `<rect x="266" y="70" width="228" height="200" fill="${pol7Ec.white}" stroke="${pol7Ec.green}" stroke-width="2.2" rx="8"/>`
    + `<text x="380" y="98" text-anchor="middle" font-size="14" font-weight="bold" fill="${pol7Ec.deep}" ${pol7Ehalo}>STATUTORY</text>`
    + `<text x="380" y="120" text-anchor="middle" font-size="12" fill="${pol7Ec.tealInk}" ${pol7Ehalo}>which act creates it?</text>`
    + `<text x="380" y="150" text-anchor="middle" font-size="12" fill="${pol7Ec.ink}" ${pol7Ehalo}>SEBI (1992) · TRAI (1997)</text>`
    + `<text x="380" y="172" text-anchor="middle" font-size="12" fill="${pol7Ec.ink}" ${pol7Ehalo}>NHRC (1993) · CVC (2003)</text>`
    + `<text x="380" y="194" text-anchor="middle" font-size="12" fill="${pol7Ec.ink}" ${pol7Ehalo}>CIC (RTI 2005) · NGT (2010)</text>`
    + `<text x="380" y="216" text-anchor="middle" font-size="12" fill="${pol7Ec.ink}" ${pol7Ehalo}>Lokpal (2013)</text>`
    + `<text x="380" y="244" text-anchor="middle" font-size="11.5" fill="${pol7Ec.ink}" ${pol7Ehalo}>born from a law Parliament passed</text>`
    + `<rect x="502" y="70" width="228" height="200" fill="${pol7Ec.panel}" stroke="${pol7Ec.amber}" stroke-width="2.2" rx="8"/>`
    + `<text x="616" y="98" text-anchor="middle" font-size="14" font-weight="bold" fill="${pol7Ec.amber}" ${pol7Ehalo}>EXECUTIVE</text>`
    + `<text x="616" y="120" text-anchor="middle" font-size="12" fill="${pol7Ec.tealInk}" ${pol7Ehalo}>which resolution creates it?</text>`
    + `<text x="616" y="150" text-anchor="middle" font-size="12" fill="${pol7Ec.ink}" ${pol7Ehalo}>NITI Aayog (1 Jan 2015)</text>`
    + `<text x="616" y="172" text-anchor="middle" font-size="12" fill="${pol7Ec.ink}" ${pol7Ehalo}>the CBI (1963 resolution)</text>`
    + `<text x="616" y="194" text-anchor="middle" font-size="12" fill="${pol7Ec.ink}" ${pol7Ehalo}>early CVC (February 1964)</text>`
    + `<text x="616" y="216" text-anchor="middle" font-size="12" fill="${pol7Ec.ink}" ${pol7Ehalo}>early SEBI (1988)</text>`
    + `<text x="616" y="244" text-anchor="middle" font-size="11.5" fill="${pol7Ec.ink}" ${pol7Ehalo}>born from a government decision</text>`
    + `<rect x="30" y="286" width="700" height="34" fill="${pol7Ec.white}" stroke="${pol7Ec.teal}" stroke-width="2" rx="6"/>`
    + `<text x="380" y="308" text-anchor="middle" font-size="12.5" fill="${pol7Ec.tealInk}" ${pol7Ehalo}>the sorter question: which instrument created it — an article, an act, or a resolution?</text>`
    + `</svg>`
}

function pol7EEciSvg(): string {
  return `<svg viewBox="0 0 760 310" role="img" aria-label="The ECI appointment timeline: the 1991 Act with salaries of a Supreme Court judge, the three-member Commission from 1 October 1993, the Anoop Baranwal interim committee of March 2023 with the Chief Justice, and the 2023 Act of December with a Cabinet Minister in the CJI's place, the swap highlighted">`
    + `<rect x="8" y="8" width="744" height="294" fill="${pol7Ec.white}" stroke="${pol7Ec.green}" stroke-width="2"/>`
    + `<text x="380" y="38" text-anchor="middle" font-size="18" font-weight="bold" fill="${pol7Ec.deep}" ${pol7Ehalo}>who picks the referees of elections?</text>`
    + `<line x1="80" y1="230" x2="680" y2="230" stroke="${pol7Ec.sep}" stroke-width="6"/>`
    + `<circle cx="150" cy="230" r="8" fill="${pol7Ec.teal}"/>`
    + `<text x="150" y="196" text-anchor="middle" font-size="12.5" font-weight="bold" fill="${pol7Ec.tealInk}" ${pol7Ehalo}>1991</text>`
    + `<text x="150" y="258" text-anchor="middle" font-size="11.5" fill="${pol7Ec.ink}" ${pol7Ehalo}>the 1991 Act: pay</text>`
    + `<text x="150" y="274" text-anchor="middle" font-size="11.5" fill="${pol7Ec.ink}" ${pol7Ehalo}>= a Supreme Court judge</text>`
    + `<circle cx="310" cy="230" r="8" fill="${pol7Ec.green}"/>`
    + `<text x="310" y="196" text-anchor="middle" font-size="12.5" font-weight="bold" fill="${pol7Ec.deep}" ${pol7Ehalo}>1 Oct 1993</text>`
    + `<text x="310" y="258" text-anchor="middle" font-size="11.5" fill="${pol7Ec.ink}" ${pol7Ehalo}>the three-member</text>`
    + `<text x="310" y="274" text-anchor="middle" font-size="11.5" fill="${pol7Ec.ink}" ${pol7Ehalo}>Commission (CEC + 2)</text>`
    + `<circle cx="470" cy="230" r="8" fill="${pol7Ec.amber}"/>`
    + `<text x="470" y="196" text-anchor="middle" font-size="12.5" font-weight="bold" fill="${pol7Ec.amber}" ${pol7Ehalo}>1 Mar 2023</text>`
    + `<text x="470" y="258" text-anchor="middle" font-size="11.5" fill="${pol7Ec.ink}" ${pol7Ehalo}>Anoop Baranwal interim:</text>`
    + `<text x="470" y="274" text-anchor="middle" font-size="11.5" fill="${pol7Ec.ink}" ${pol7Ehalo}>PM + CJI + LoP</text>`
    + `<circle cx="630" cy="230" r="8" fill="${pol7Ec.red}"/>`
    + `<text x="630" y="196" text-anchor="middle" font-size="12.5" font-weight="bold" fill="${pol7Ec.red}" ${pol7Ehalo}>28 Dec 2023</text>`
    + `<text x="630" y="258" text-anchor="middle" font-size="11.5" fill="${pol7Ec.ink}" ${pol7Ehalo}>the 2023 Act:</text>`
    + `<text x="630" y="274" text-anchor="middle" font-size="11.5" fill="${pol7Ec.ink}" ${pol7Ehalo}>PM + LoP + a Minister</text>`
    + `<rect x="470" y="80" width="240" height="76" fill="${pol7Ec.panel}" stroke="${pol7Ec.red}" stroke-width="2.2" rx="8"/>`
    + `<text x="590" y="106" text-anchor="middle" font-size="12.5" font-weight="bold" fill="${pol7Ec.red}" ${pol7Ehalo}>THE SWAP: the CJI out,</text>`
    + `<text x="590" y="128" text-anchor="middle" font-size="12.5" font-weight="bold" fill="${pol7Ec.red}" ${pol7Ehalo}>a PM-nominated Cabinet</text>`
    + `<text x="590" y="150" text-anchor="middle" font-size="12.5" font-weight="bold" fill="${pol7Ec.red}" ${pol7Ehalo}>Minister in</text>`
    + `<rect x="50" y="80" width="380" height="76" fill="${pol7Ec.white}" stroke="${pol7Ec.orange}" stroke-width="2.2" rx="8"/>`
    + `<text x="240" y="106" text-anchor="middle" font-size="12.5" font-weight="bold" fill="${pol7Ec.orange}" ${pol7Ehalo}>the 2023 Act's other terms: 6 years or 65,</text>`
    + `<text x="240" y="128" text-anchor="middle" font-size="12.5" fill="${pol7Ec.ink}" ${pol7Ehalo}>no re-appointment · pay = Cabinet Secretary ·</text>`
    + `<text x="240" y="150" text-anchor="middle" font-size="12.5" fill="${pol7Ec.ink}" ${pol7Ehalo}>CEC removed like a judge; ECs on the CEC's say</text>`
    + `</svg>`
}

function pol7EDisqualifySvg(): string {
  return `<svg viewBox="0 0 760 250" role="img" aria-label="Solution ruler for the Section 8 arithmetic: a sentence of two years or more disqualifies from the conviction day and for six more years after release, with the Lily Thomas badge of 10 July 2013 removing the old Section 8(4) shelter for sitting members">`
    + `<rect x="8" y="8" width="744" height="234" fill="${pol7Ec.white}" stroke="${pol7Ec.amber}" stroke-width="2"/>`
    + `<text x="380" y="36" text-anchor="middle" font-size="16" font-weight="bold" fill="${pol7Ec.deep}" ${pol7Ehalo}>the Section 8 ruler (RPA 1951)</text>`
    + `<line x1="70" y1="140" x2="690" y2="140" stroke="${pol7Ec.sep}" stroke-width="6"/>`
    + `<circle cx="160" cy="140" r="8" fill="${pol7Ec.red}"/>`
    + `<text x="160" y="112" text-anchor="middle" font-size="12.5" font-weight="bold" fill="${pol7Ec.red}" ${pol7Ehalo}>CONVICTION</text>`
    + `<text x="160" y="172" text-anchor="middle" font-size="11.5" fill="${pol7Ec.ink}" ${pol7Ehalo}>sentence of 2 years or more</text>`
    + `<rect x="220" y="120" width="180" height="40" fill="${pol7Ec.panel}" stroke="${pol7Ec.orange}" stroke-width="2"/>`
    + `<text x="310" y="145" text-anchor="middle" font-size="12" fill="${pol7Ec.ink}" ${pol7Ehalo}>disqualified from day one</text>`
    + `<circle cx="480" cy="140" r="8" fill="${pol7Ec.amber}"/>`
    + `<text x="480" y="112" text-anchor="middle" font-size="12.5" font-weight="bold" fill="${pol7Ec.amber}" ${pol7Ehalo}>RELEASE</text>`
    + `<rect x="530" y="120" width="180" height="40" fill="${pol7Ec.panel2}" stroke="${pol7Ec.amber}" stroke-width="2"/>`
    + `<text x="620" y="145" text-anchor="middle" font-size="12" fill="${pol7Ec.ink}" ${pol7Ehalo}>+ 6 MORE years</text>`
    + `<rect x="70" y="196" width="660" height="34" fill="${pol7Ec.white}" stroke="${pol7Ec.red}" stroke-width="2" rx="6"/>`
    + `<text x="380" y="218" text-anchor="middle" font-size="12.5" font-weight="bold" fill="${pol7Ec.red}" ${pol7Ehalo}>Lily Thomas, 10 July 2013: the old 8(4) shelter for sitting members is GONE</text>`
    + `</svg>`
}

function pol7ECensusSvg(): string {
  return `<svg viewBox="0 0 760 320" role="img" aria-label="The commissions and statutory census board: the constitutional column with the commissions and their articles, the statutory column with the regulators and their acts, and the executive footnote with NITI Aayog">`
    + `<rect x="8" y="8" width="744" height="304" fill="${pol7Ec.white}" stroke="${pol7Ec.green}" stroke-width="2"/>`
    + `<text x="380" y="38" text-anchor="middle" font-size="18" font-weight="bold" fill="${pol7Ec.deep}" ${pol7Ehalo}>the census board: articles on the left, acts on the right</text>`
    + `<rect x="40" y="64" width="330" height="206" fill="${pol7Ec.panel2}" stroke="${pol7Ec.orange}" stroke-width="2.2" rx="8"/>`
    + `<text x="205" y="90" text-anchor="middle" font-size="13.5" font-weight="bold" fill="${pol7Ec.orange}" ${pol7Ehalo}>CONSTITUTIONAL SHELF</text>`
    + `<text x="205" y="116" text-anchor="middle" font-size="12" fill="${pol7Ec.ink}" ${pol7Ehalo}>CAG — Article 148 — 6 years or 65</text>`
    + `<text x="205" y="138" text-anchor="middle" font-size="12" fill="${pol7Ec.ink}" ${pol7Ehalo}>UPSC — Articles 315-323 — 6 or 65</text>`
    + `<text x="205" y="160" text-anchor="middle" font-size="12" fill="${pol7Ec.ink}" ${pol7Ehalo}>AG — Article 76 — speaks, never votes</text>`
    + `<text x="205" y="182" text-anchor="middle" font-size="12" fill="${pol7Ec.ink}" ${pol7Ehalo}>NCSC 338 · NCST 338A (89th, 2003)</text>`
    + `<text x="205" y="204" text-anchor="middle" font-size="12" fill="${pol7Ec.ink}" ${pol7Ehalo}>NCBC 338B (102nd, 2018; 105th, 2021)</text>`
    + `<text x="205" y="226" text-anchor="middle" font-size="12" fill="${pol7Ec.ink}" ${pol7Ehalo}>linguistic minorities 350B · language 344</text>`
    + `<text x="205" y="252" text-anchor="middle" font-size="11.5" fill="${pol7Ec.tealInk}" ${pol7Ehalo}>each born by article; terms mostly 6 or 65</text>`
    + `<rect x="390" y="64" width="330" height="206" fill="${pol7Ec.white}" stroke="${pol7Ec.green}" stroke-width="2.2" rx="8"/>`
    + `<text x="555" y="90" text-anchor="middle" font-size="13.5" font-weight="bold" fill="${pol7Ec.deep}" ${pol7Ehalo}>STATUTORY SHELF</text>`
    + `<text x="555" y="116" text-anchor="middle" font-size="12" fill="${pol7Ec.ink}" ${pol7Ehalo}>SEBI — Act 1992 (body from 1988)</text>`
    + `<text x="555" y="138" text-anchor="middle" font-size="12" fill="${pol7Ec.ink}" ${pol7Ehalo}>TRAI — Act 1997 (TDSAT 2000)</text>`
    + `<text x="555" y="160" text-anchor="middle" font-size="12" fill="${pol7Ec.ink}" ${pol7Ehalo}>CIC — RTI Act 2005 (12 Oct 2005)</text>`
    + `<text x="555" y="182" text-anchor="middle" font-size="12" fill="${pol7Ec.ink}" ${pol7Ehalo}>NHRC — PHRA 1993 (12 Oct 1993)</text>`
    + `<text x="555" y="204" text-anchor="middle" font-size="12" fill="${pol7Ec.ink}" ${pol7Ehalo}>Lokpal — Act 2013 (16 Jan 2014)</text>`
    + `<text x="555" y="226" text-anchor="middle" font-size="12" fill="${pol7Ec.ink}" ${pol7Ehalo}>NGT — Act 2010 (18 Oct 2010)</text>`
    + `<text x="555" y="252" text-anchor="middle" font-size="11.5" fill="${pol7Ec.tealInk}" ${pol7Ehalo}>each born by act; some grew from executive seeds</text>`
    + `<rect x="40" y="278" width="680" height="30" fill="${pol7Ec.panel}" stroke="${pol7Ec.amber}" stroke-width="2" rx="6"/>`
    + `<text x="380" y="298" text-anchor="middle" font-size="12" fill="${pol7Ec.tealInk}" ${pol7Ehalo}>executive footnote: NITI Aayog (1 Jan 2015) — the Planning Commission's successor, no act, no article</text>`
    + `</svg>`
}

function pol7EAuditLoopSvg(): string {
  return `<svg viewBox="0 0 760 230" role="img" aria-label="Solution sketch of the audit loop: the CAG audits accounts, reports to the President under Article 151, the report is tabled in Parliament, and the Public Accounts Committee examines it, closing the loop with the 7.3 committee census">`
    + `<rect x="8" y="8" width="744" height="214" fill="${pol7Ec.white}" stroke="${pol7Ec.teal}" stroke-width="2"/>`
    + `<text x="380" y="36" text-anchor="middle" font-size="16" font-weight="bold" fill="${pol7Ec.deep}" ${pol7Ehalo}>the audit loop, drawn closed</text>`
    + `<rect x="50" y="66" width="170" height="76" fill="${pol7Ec.panel2}" stroke="${pol7Ec.orange}" stroke-width="2.2" rx="8"/>`
    + `<text x="135" y="96" text-anchor="middle" font-size="12.5" font-weight="bold" fill="${pol7Ec.orange}" ${pol7Ehalo}>the CAG audits</text>`
    + `<text x="135" y="120" text-anchor="middle" font-size="11.5" fill="${pol7Ec.ink}" ${pol7Ehalo}>every account of</text>`
    + `<text x="135" y="136" text-anchor="middle" font-size="11.5" fill="${pol7Ec.ink}" ${pol7Ehalo}>the Union and states</text>`
    + `<rect x="290" y="66" width="170" height="76" fill="${pol7Ec.white}" stroke="${pol7Ec.deep}" stroke-width="2.2" rx="8"/>`
    + `<text x="375" y="96" text-anchor="middle" font-size="12.5" font-weight="bold" fill="${pol7Ec.deep}" ${pol7Ehalo}>reports to the President</text>`
    + `<text x="375" y="120" text-anchor="middle" font-size="11.5" fill="${pol7Ec.ink}" ${pol7Ehalo}>Article 151</text>`
    + `<text x="375" y="136" text-anchor="middle" font-size="11.5" fill="${pol7Ec.ink}" ${pol7Ehalo}>then tabled in Parliament</text>`
    + `<rect x="530" y="66" width="180" height="76" fill="${pol7Ec.panel}" stroke="${pol7Ec.amber}" stroke-width="2.2" rx="8"/>`
    + `<text x="620" y="96" text-anchor="middle" font-size="12.5" font-weight="bold" fill="${pol7Ec.amber}" ${pol7Ehalo}>the PAC examines</text>`
    + `<text x="620" y="120" text-anchor="middle" font-size="11.5" fill="${pol7Ec.ink}" ${pol7Ehalo}>22 members, opposition</text>`
    + `<text x="620" y="136" text-anchor="middle" font-size="11.5" fill="${pol7Ec.ink}" ${pol7Ehalo}>chair (lesson 7.3)</text>`
    + `<defs><marker id="pol7Ear1" markerWidth="10" markerHeight="10" refX="8" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6" fill="none" stroke="${pol7Ec.green}" stroke-width="1.8"/></marker></defs>`
    + `<line x1="220" y1="104" x2="286" y2="104" stroke="${pol7Ec.green}" stroke-width="2" marker-end="url(#pol7Ear1)"/>`
    + `<line x1="460" y1="104" x2="526" y2="104" stroke="${pol7Ec.green}" stroke-width="2" marker-end="url(#pol7Ear1)"/>`
    + `<rect x="50" y="164" width="680" height="34" fill="${pol7Ec.panel}" stroke="${pol7Ec.sep}" stroke-width="1.6" rx="6"/>`
    + `<text x="380" y="186" text-anchor="middle" font-size="12.5" fill="${pol7Ec.tealInk}" ${pol7Ehalo}>the loop closes: the DPC Act 1971 gives the CAG its audit duties; the PAC gives the report its follow-up</text>`
    + `</svg>`
}

export const lessonPol705: Lesson = {
  id: 'pol-bodies-census-rpa',
  number: '7.5',
  title: 'The Bodies\u2019 Census and the RPA',
  concepts: [
    'constitutional vs statutory vs executive bodies',
    'the ECI and the 2023 appointment act',
    'the RPA 1950 and 1951',
    'Section 8 and Lily Thomas 2013',
    'the CAG audit loop',
    'the commissions shelf 338, 338A, 338B',
    'NOTA and the model code of conduct',
  ],
  objectives: [
    'you can sort any body into its drawer with the sorter question',
    'you can walk the ECI appointment timeline 1991 to 2023',
    'you can compute a Section 8 disqualification window',
    'you can name each commission with its article and amendment',
    'you can draw the CAG audit loop closed',
    'you can place NOTA, MCC and the delimitation freeze in the ECI toolkit',
  ],
  prerequisites: ['pol-judiciary-judicial-review'],
  sources: ['source:pol-ch7-ground', 'source:laxmikanth-scan', 'source:ncert-caw'],
  blocks: [
    { kind: 'para', text: 'A school runs on helpers. The accountant counts the fees. The invigilator keeps the test fair. The office clerk keeps the records. Nobody would let one person do all three jobs, and nobody would let any helper write their own job description. A republic needs the same helpers — and the same rule: each helper\u2019s job, term and boss must be fixed in writing BEFORE the helper starts. This lesson counts the republic\u2019s helpers and reads their job descriptions.' },
    { kind: 'heading', text: 'The Three Drawers' },
    { kind: 'para', text: 'Every public body answers one sorter question: which instrument created it? If an ARTICLE of the Constitution created it, the body is **constitutional** — it was born with the republic itself, and only amendment can remake it. If an ACT of Parliament created it, the body is **statutory** — born from a law, remakable by law. If a government RESOLUTION created it, the body is **executive** — born from a decision, changeable by decision. Three drawers, one question, and every body in this lesson slides into exactly one.' },
    { kind: 'figure', caption: 'The three drawers with their defining questions and example bodies — constitutional by article, statutory by act, executive by resolution.', svg: pol7EDrawersSvg() },
    { kind: 'terms', items: [
      { term: 'Constitutional body', def: 'A public body created directly by a Constitution article — armoured by amendment-level protection (CAG, ECI, UPSC, AG, the 338 commissions).' },
      { term: 'Statutory body', def: 'A public body created by an Act of Parliament — remakable by ordinary law (SEBI, TRAI, CIC, NHRC, Lokpal, NGT).' },
      { term: 'Executive body', def: 'A public body created by a government resolution — instant, flexible, and dissolvable by the same hand (NITI Aayog, the CBI, the early CVC and SEBI).' },
      { term: 'Model Code of Conduct', def: 'The ECI\u2019s conduct rulebook for parties and governments once polls are announced — 1960\u2019s Kerala start, nationwide since 1991.' },
      { term: 'NOTA', def: 'None of the above — the ballot\u2019s public frown, seated by PUCL (27 September 2013); it counts but changes no result.' },
      { term: 'VVPAT', def: 'The voter-verified paper audit trail — a printed slip beside the electronic vote, universal since 2019.' },
    ] },
    { kind: 'formula', name: 'The Section 8 ruler', latex: `\\text{sentence} \\geq 2\\ \\text{years} \\Rightarrow \\text{bar from conviction} + 6\\ \\text{years post-release}`, note: 'RPA 1951, Section 8 as Lily Thomas (10 July 2013) left it — no shelter for sitting members' },
    { kind: 'formula', name: 'The service-tenure pair', latex: `6\\ \\text{years or } 65\\ \\text{years of age}`, note: 'the shared tenure of the CAG, UPSC members and the election commissioners — the census\u2019s common clock' },
    { kind: 'callout', tone: 'definition', title: 'Constitutional body', text: 'A constitutional body is a public body created directly by a provision of the Constitution, so its existence, membership and removal carry the Constitution\u2019s own protection and only a constitutional amendment can change its frame. In five-year-old words: a constitutional body\u2019s job description is written in the family rulebook itself — no ordinary hand can rewrite it. Statutory bodies live one drawer down (an act), executive bodies two drawers down (a resolution).' },
    { kind: 'para', text: 'Why do drawers matter? Because protection is the point. A constitutional body\u2019s term, salary and removal route are armoured; a statutory body\u2019s can be re-written by a simple majority; an executive body\u2019s can be dissolved by a cabinet note. When an exam asks \u201cwhich body can Parliament restructure by ordinary law?\u201d, it is asking for the drawer. The sorter question is the answer machine.' },
    { kind: 'para', text: 'Why does the fair test matter so much? Because every other helper\u2019s boss is chosen BY it. The ECI runs the elections that pick the parliament that makes the acts that create the statutory bodies. Fairness at the fair test flows downstream to every drawer: a tilted election tilts the parliament, tilts the acts, tilts the regulators. That is why the Constitution armours the ECI\u2019s referee more heavily than any regulator\u2019s, and why the selection-committee debate of 2023 is not a technicality — the referee\u2019s own referees decide the shape of every drawer below. Hold that chain once and the whole census reads as one connected machine, not fifty separate offices.' },
    { kind: 'heading', text: 'The Fair-Test Helper: The Election Commission' },
    { kind: 'para', text: 'Article 324 creates the supervisor of the republic\u2019s biggest test: the **Election Commission of India**, with superintendence, direction and control of elections (324(1)) — every parliamentary and state assembly election, and the offices of President and Vice-President. Since 1 October 1993 the Commission has been a three-member body: the Chief Election Commissioner and two Election Commissioners. Before that date it had run single-member (with one famous two-month exception). The 1991 Act had fixed the commissioners\u2019 pay at a Supreme Court judge\u2019s level and left appointments to the executive.' },
    { kind: 'para', text: 'The appointment story has four stations, and the last one is the exam\u2019s favourite. Station one: the 1991 Act — pay as a judge, appointment by executive choice. Station two: 1 October 1993 — the three-member Commission takes its modern shape. Station three: **Anoop Baranwal (1 March 2023)** — the Supreme Court, weighing a 2015 petition about executive-only selection, orders an interim committee: the Prime Minister, the Chief Justice of India and the Leader of the Opposition, to serve until Parliament makes a law. Station four: the law arrived — the **CEC and Other Election Commissioners Act, 2023**, gazetted 28 December 2023: the selection committee sits as the Prime Minister (chair), the Leader of the Opposition in the Lok Sabha, and one Union Cabinet Minister nominated by the Prime Minister; a search committee under the Cabinet Secretary suggests five names; the term is six years or age 65, whichever first, with no re-appointment; pay moves to Cabinet-Secretary level; the CEC is removable like a Supreme Court judge, and the other commissioners only on the CEC\u2019s recommendation.' },
    { kind: 'figure', caption: 'The four-station appointment timeline — 1991, 1 October 1993, March 2023, December 2023 — with the CJI-to-Minister swap highlighted.', svg: pol7EEciSvg() },
    { kind: 'callout', tone: 'warn', title: 'The swap that exams test', text: 'March 2023\u2019s interim committee read: PM + CJI + LoP. December 2023\u2019s Act reads: PM + LoP + a Cabinet Minister. The Chief Justice left the chair; a government-nominated minister took the seat. Every question on the 2023 Act turns on that swap — and its honest gloss: critics said the government now holds a two-of-three majority in its own referees\u2019 selection; the Act\u2019s defenders said Parliament\u2019s power under Article 324(2) lets it legislate the procedure. Name the swap, name both readings, and the answer scores.' },
    { kind: 'heading', text: 'The ECI\u2019s Toolkit' },
    { kind: 'para', text: 'Four tools make the fair test work. Tool one — the **delimitation freeze**: the boundaries of constituencies were last redrawn by the 2002 Delimitation Commission, and the 84th Amendment (2001) froze readjustment until the FIRST census after 2026 — so seat shares do not chase population between states while family-planning progress is honoured. Tool two — the **Model Code of Conduct**: a conduct rulebook for parties and governments once elections are announced, first used in 1960 for the Kerala assembly, and applied nationwide since 1991. It is the ECI\u2019s own code — no statute — yet governments obey it, because the ECI can defer or reschedule polls.' },
    { kind: 'para', text: 'Tool three — **NOTA**: none of the above, seated on the ballot by the Supreme Court\u2019s PUCL judgment of 27 September 2013; the vote counts but changes no result — it is the electorate\u2019s public frown. Tool four — **VVPAT**: the voter-verified paper audit trail, printed slip by slip beside the electronic vote, universal since 2019 after Supreme Court prodding — a receipt the voter can see, an audit trail the recount can hold. Freeze, code, frown, receipt: four tools, and each answers one fear — old maps, hot campaigns, wasted votes, silent machines.' },
    { kind: 'para', text: 'Two more RPA sections complete the conduct walk. Section 29A is the parties\u2019 door: every political party that wants the common symbol\u2019s benefits must REGISTER with the ECI, and the registration carries the Constitution\u2019s own loyalty rider — no party may secede from India or merely promise to. The Symbols Order of 1968 then runs the symbol registry: reserved symbols for recognised parties, free symbols for the rest, and the famous disputes when a party splits and two factions claim one arrow or one lamp. And Section 123 lists the corrupt practices — bribery, undue influence, appeals on religion — the ground on which an elected member\u2019s election petition can unseat the win itself. Register (29A), symbol (1968), corrupt practice (123): three doors of the RPA\u2019s conduct side, each with its own trap.' },
    { kind: 'heading', text: 'The Rulebook: The RPA Pair' },
    { kind: 'para', text: 'The Constitution names the machinery; two ordinary acts run it. The **Representation of the People Act, 1950** builds the voter side: allocation of seats, electoral rolls, the machinery of who votes where. The **Representation of the People Act, 1951** builds the conduct side: how elections are conducted, how disputes are decided, what counts as a corrupt practice, and — the part exams price — who is DISQUALIFIED from standing. Office of profit, the disqualifier that sits in the Constitution itself, lives in Articles 102(1)(a) and 191.' },
    { kind: 'para', text: 'Section 8 of the 1951 Act is the disqualification ruler. A person convicted of an offence with a sentence of TWO YEARS OR MORE is disqualified from the conviction day, and then for six MORE years after release. For smaller sentences, the bar runs six years from conviction. The old rule gave sitting legislators a shelter — Section 8(4) let them keep seats for three months while appealing. The Supreme Court struck that shelter in **Lily Thomas (10 July 2013)**: an MP or MLA convicted of a qualifying offence loses the seat AT ONCE. Two other sections complete the walk: Section 62(5) — a person in lawful custody (pre-trial detention aside) cannot vote; Section 126 — the 48-hour silence period before polls close, when no campaigning may run.' },
    { kind: 'figure', caption: 'The Section 8 ruler: conviction, the immediate disqualification, release, then six more years — with the Lily Thomas badge ending the sitting-member shelter.', svg: pol7EDisqualifySvg() },
    { kind: 'derivation', title: 'Deriving a Section 8 window on a toy case', statement: 'A candidate is convicted on 1 March 2026 with a 3-year sentence, released on 1 March 2029. Derive the disqualification window.', steps: [
      { label: 'The trigger', explanation: 'The sentence is 3 years — above the Section 8 threshold of 2 years, so the ruler runs.', formula: '3 \\geq 2' },
      { label: 'From conviction', explanation: 'Disqualification begins at once, on 1 March 2026 — no shelter for a candidate who is not a sitting member.', formula: '\\text{from } 2026' },
      { label: 'After release', explanation: 'The ruler adds six years from release: 1 March 2029 plus 6 years.', formula: '2029 + 6 = 2035' },
      { label: 'The window', explanation: 'Disqualified from 1 March 2026 to 1 March 2035 — the whole span the courts will hold against any nomination paper in that window.', formula: '2026 \\to 2035' },
    ], result: '2026 \\to 2035' },
    { kind: 'heading', text: 'The Counting and Recruiting Helpers' },
    { kind: 'para', text: 'Two constitutional helpers keep the republic\u2019s accounts and its appointments. The **CAG** — the Comptroller and Auditor General, Article 148 — audits every account of the Union and the states; six years or 65; the Duties, Powers and Conditions of Service Act, 1971, is its toolkit statute; its reports go to the President (Article 151), are tabled in Parliament, and then the Public Accounts Committee (lesson 7.3\u2019s 22-member committee, opposition-chaired) walks them line by line. The **UPSC** — Articles 315 to 323 — recruits the civil services; its members serve six years or 65. One body counts what was spent; the other picks who may spend it.' },
    { kind: 'para', text: 'The **Attorney General** is the republic\u2019s lawyer: appointed under Article 76, qualified like a Supreme Court judge, with the RIGHT to speak and take part in either house (Article 88) — but NO vote. The pair to remember: the AG speaks in Parliament without being a member, and votes nowhere. Below the AG, the Solicitor General and additional solicitors general carry the courtroom load — but they are NOT constitutional; the AG alone has the article.' },
    { kind: 'figure', caption: 'The audit loop closed: CAG audits, reports under Article 151, Parliament tables, the PAC examines — with the 1971 DPC Act as the toolkit.', svg: pol7EAuditLoopSvg() },
    { kind: 'para', text: 'The AG\u2019s odd seat deserves its second look. Article 76\u2019s lawyer is not a member of either house, yet Article 88 gives the right to SPEAK and take part in both. Why? Because the republic\u2019s hardest legal questions often break inside Parliament — a bill\u2019s constitutionality, a privilege dispute — and the house should hear the republic\u2019s chief lawyer while it argues. The safety valve is the missing right to VOTE: the lawyer informs the debate without becoming part of the majority. Speak, never vote — the AG\u2019s two-clause design, and a favourite prelims pair.' },
    { kind: 'callout', tone: 'insight', title: 'Why the CAG is called the auditor of democracy', text: 'Money enters the republic through Parliament\u2019s vote and leaves through ministries\u2019 hands. The CAG stands between the two: every rupee\u2019s journey is checked, reported and tabled. The CAG does not spend, does not collect, does not punish — it TELLS. The PAC reads the telling; Parliament owns the consequence. An auditor that only tells, whose telling no house can silence, is the design\u2019s quiet genius — and the reason the phrase auditor of democracy sticks.' },
    { kind: 'para', text: 'Before the shelf, one paragraph on how the helpers are protected while serving, because the pattern repeats. Almost every constitutional helper in this lesson carries the same service armour: a fixed term of six years or age 65 (the CAG, the UPSC\u2019s members, the election commissioners), removal only through a heavyweight route (the CEC like a Supreme Court judge; the CAG and the UPSC chairman like one too — by Parliament on proved misbehaviour), and salaries charged on the Consolidated Fund so the purse cannot squeeze the work. When a new commission is proposed anywhere in the papers, check its term, its removal route and its purse against this armour — three checks, and you know its drawer before anyone names it.' },
    { kind: 'heading', text: 'The Commissions Shelf' },
    { kind: 'para', text: 'Article 338 began as one commission for the Scheduled Castes and Scheduled Tribes. Two amendments split and added. The 89th Amendment (2003) split the office: NCSC stays in Article 338; the new **NCST** took Article 338A. The 102nd Amendment (2018) added **NCBC** — the backward classes commission — in Article 338B, and the 105th Amendment (2021) handed the identification of state backward classes back to the STATES after the 102nd had centralised it. Three commissions, three articles, three amendment years: 338, 338A (2003), 338B (2018), with 2021 restoring the states\u2019 lists. Beside them: the Special Officer for linguistic minorities (Article 350B) and the Official Language Commission (Article 344) — the language shelf.' },
    { kind: 'table', caption: 'The commissions shelf in one view: each commission, its article, its amendment year, and its one-line job.', head: ['Commission', 'Article', 'Constitutional moment', 'Job in one line'], rows: [
      ['NCSC', '338', 'the original text', 'safeguards for Scheduled Castes (and, since 2003\u2019s split, others the law names)'],
      ['NCST', '338A', '89th Amendment, 2003', 'safeguards for Scheduled Tribes'],
      ['NCBC', '338B', '102nd Amendment, 2018', 'safeguards for backward classes; the 105th (2021) restored the states\u2019 identification lists'],
      ['Special Officer (linguistic minorities)', '350B', 'the original text', 'investigating safeguards for language minorities'],
      ['Official Language Commission', '344', 'the original text', 'the language policy\u2019s review commission'],
    ] },
    { kind: 'para', text: 'The election machinery deserves one more walk-through before the toolkit, because exams love its census. Under the ECI sit the Chief Electoral Officers of the states (one per state, appointed by the Commission in consultation), the district election officers, the returning officers for every constituency, and the presiding officers for every polling station. The Commission also keeps the electoral rolls — the 1950 Act\u2019s side of the work — through an intensive revision cycle every year, and it enforces the RPA\u2019s conduct rules on polling day. One commission at the top, four layers beneath it, and every layer borrows staff from the ordinary administration: elections in India are run by the republic\u2019s regular officers wearing their ECI hats. That is why Article 324(1)\u2019s three verbs — superintendence, direction, control — are written so wide.' },
    { kind: 'heading', text: 'The Statutory and Executive Drawer' },
    { kind: 'para', text: 'The statutory drawer holds the regulators. **SEBI** — the securities market\u2019s referee — began as an executive body in 1988 and became statutory by the Act of 1992. **TRAI** — the telecom referee — came by the Act of 1997, with the TDSAT tribunal added in 2000 to hear its disputes. The **CIC** — the information referee — came with the Right to Information Act, 2005, in force 12 October 2005: every citizen\u2019s question about government paper, answered in thirty days. The **CVC** — the integrity referee — began in February 1964 on the Santhanam committee\u2019s advice as an executive body and became statutory by the CVC Act, 2003. The **NHRC** — the rights referee — arrived 12 October 1993 under the Protection of Human Rights Act, 1993. **Lokpal** — the anti-corruption referee at the Union level — took the Act of 2013, in force 16 January 2014, with its first chair P.C. Ghose in 2014.' },
    { kind: 'para', text: 'The quasi-judicial and executive footnotes complete the census. The **NGT** — the green referee — came by the Act of 2010, in force 18 October 2010, deciding environmental disputes with expertise and speed. The **CAT** — the service referee — came from the Act of 1985, set up 1 November 1985 (lesson 7.4 walked its Chandra Kumar guard-rail). The **CBI** is the census\u2019s favourite trap: its parent statute is the Delhi Special Police Establishment Act, 1946, but the CBI itself was CREATED by a government resolution of 1963 — an executive body on a statutory base. And **NITI Aayog** — 1 January 2015 — replaced the Planning Commission as a pure executive body: no article, no act, only a cabinet resolution, which is exactly why a later cabinet could reshape it.' },
    { kind: 'figure', caption: 'The census board: the constitutional shelf with articles and terms, the statutory shelf with acts and dates, and the executive footnote — NITI Aayog.', svg: pol7ECensusSvg() },
    { kind: 'example', title: 'Sort six bodies into their drawers in one pass', steps: [
      'Sol. — Six bodies, one sorter question each.',
      'Now, — the Finance Commission: born of Article 280 — constitutional drawer.',
      'Then, — SEBI: born of the Act of 1992 — statutory drawer (its 1988 seed was executive, the 1992 act is the frame).',
      'So, — the CBI: created by the 1963 resolution on the 1946 Act\u2019s base — executive drawer, the classic trap.',
      'Then, — the NHRC: born of the 1993 Act — statutory drawer.',
      'So, — the NCST: born of Article 338A (89th, 2003) — constitutional drawer.',
      'Then, — NITI Aayog: born of the 1 January 2015 resolution — executive drawer.',
      'Hence, — three constitutional, two statutory, one executive — sorted by one question each.',
    ], answer: 'FC constitutional; SEBI statutory; CBI executive; NHRC statutory; NCST constitutional; NITI executive' },
    { kind: 'para', text: 'The bodies also fail in known ways, and the failures are themselves syllabus. Overreach: a regulator reading powers into its act that the act never wrote — courts have pruned such readings. Vacancy: a constitutional body left short-handed so its full bench cannot act — the pendency question wearing a uniform. Delay: the Lokpal\u2019s own start took years after the Act, and every delayed appointment is a weaker referee. Capture: an executive body used against the very opposition it should serve — the CBI\u2019s federalism debates live here. Name the failure modes once — overreach, vacancy, delay, capture — and every news story about a body becomes an exam answer with a label.' },
    { kind: 'heading', text: 'The Delimitation Story, Told Whole' },
    { kind: 'para', text: 'Seat lines need to follow people, but seat lines also carry politics — redraw them carelessly and states lose voice. The republic has walked four delimitation laws (1952, 1962, 1972, 2002) and one constitutional brake. The first three commissions redrew lines after each census, and each round frightened the small states: fast-growing states gained seats, steady ones lost. So the 84th Amendment (2001) wrote a pause: the CURRENT boundaries — the 2002 Commission\u2019s lines — stay frozen until the FIRST census after 2026. Within states, the freeze is partial: constituencies INSIDE a state were readjusted to population, but the share of seats BETWEEN states was not touched. The design rhyme with lesson 7.3 is exact: the 1971 census freeze governs the President\u2019s college; the 2026-after freeze governs the parliamentary map. Two freezes, one family-planning logic — no state is punished for fewer babies.' },
    { kind: 'para', text: 'The freeze has an honest shadow, and exams ask it: between-states shares are now far from proportional — a fast-growing northern state is under-represented relative to a slower southern one — and the post-2026 readjustment will be one of the republic\u2019s heaviest federal negotiations. Hold the design and the shadow together: the freeze bought stability for two decades, and the bill arrives after the next census. That is the level of answer a Mains question wants — instrument, date, reason, shadow.' },
    { kind: 'heading', text: 'NOTA and the Ballot\u2019s Honest Line' },
    { kind: 'para', text: 'NOTA deserves its second paragraph, because its design is subtle. The PUCL judgment (27 September 2013) said the voter\u2019s secrecy and the voter\u2019s right to reject must both exist — so the button sits at the ballot\u2019s end. But the Court also left the first-past-the-post arithmetic untouched: NOTA votes are COUNTED and REPORTED, yet they never affect who wins. The winning candidate needs only the largest tally among the contesting candidates, not a majority including NOTA. States and parties have from time to time asked for more teeth — fresh elections when NOTA leads — and the ECI and the Court have kept the line where the judgment drew it: a frown, recorded publicly, that unseats no one. The exam pair: NOTA counts, but the arithmetic it does not touch.' },
    { kind: 'para', text: 'The drawers also read as a politics-vs-administration map, and the statutory drawer\u2019s regulators show why. A regulator\u2019s strength is independence WITH expertise: SEBI\u2019s members read markets, TRAI\u2019s read networks, the NGT\u2019s judges and scientists read pollution. Their weakness is the appointment tap: whoever picks the members picks the referee\u2019s temper. That is why every regulator\u2019s act writes the same three clauses — a selection committee, a fixed term, a removal route — and why the strongest Mains answers about regulators are always term-and-removal answers, not power answers. The pattern generalises: in this whole census, the durability of a body is written in its tenure clause more than in its powers clause.' },
    { kind: 'heading', text: 'The Accountability Reading' },
    { kind: 'para', text: 'Now set the three drawers side by side and read them as protection levels. A constitutional body answers to the amendment procedure — the hardest protection, and the slowest to change. A statutory body answers to Parliament\u2019s ordinary majority — the working protection: a regulator\u2019s frame can be tightened or loosened as markets move. An executive body answers to the cabinet of the day — the lightest protection, justified only where speed or confidentiality matter more than independence. Every independence debate in this chapter\u2019s bodies — the ECI\u2019s selection committee, the CBI\u2019s Director\u2019s selection, the Lokpal\u2019s delay, NITI\u2019s reshaping — is at bottom one question: which drawer does this body sit in, and should it move?' },
    { kind: 'para', text: 'The honest pattern across the census: bodies GROW upward through drawers. SEBI walked from executive (1988) to statutory (1992). The CVC walked from executive (1964) to statutory (2003). The election commissioners\u2019 selection walked from pure executive to a legislated committee (2023) — a step sideways in protection, whichever way one reads it. Growth through drawers is the republic\u2019s own habit: start fast, armour later. When a new body appears in the news, the first exam question is always the same — which drawer today, and which drawer should it reach?' },
    { kind: 'para', text: 'The closing habit, as every lesson in this chapter ends: the numbers, one line each. Three drawers, one sorter question. The ECI\u2019s four stations: 1991, 1 October 1993, 1 March 2023, 28 December 2023. The toolkit\u2019s four dates: 2002 freeze lines, the 84th\u2019s 2001, NOTA\u2019s 27 September 2013, VVPAT\u2019s 2019. The RPA pair: 1950 the rolls, 1951 the conduct. Section 8\u2019s arithmetic: two years, then six. Lily Thomas: 10 July 2013. The 338 family: 338, 338A (2003), 338B (2018), the 105th (2021). The audit loop: DPC 1971, Article 151, the PAC\u2019s 22. The tenure clock: 6-or-65. Sixteen numbers, one census — and every one of them is an answer you can now sort, walk and defend.' },
    { kind: 'heading', text: 'Where This Appears in Examinations' },
    { kind: 'para', text: 'A Mains skeleton for the GS2 lines on bodies and the RPA. Open with the three drawers and the sorter question. Then the ECI: 324(1), the 1993 three-member shape, the 2023 Act\u2019s committee and its honest gloss. Then the toolkit: the delimitation freeze, the MCC\u2019s 1960-1991 arc, NOTA 2013, VVPAT 2019. Then the RPA pair with the Section 8 arithmetic and Lily Thomas. Then the census: CAG and the loop, UPSC, the AG\u2019s speak-without-vote, the commissions\u2019 338 family, the regulators with their acts and dates, and the CBI-NITI executive traps. Close on the design line: every drawer is a different level of protection, and the exam question is always which level a body holds.' },
    { kind: 'callout', tone: 'exam', title: 'The repeat questions, in one box', text: 'Prelims asks the drawers (CBI by resolution, NITI by resolution, SEBI by act, ECI by article); the 2023 Act\u2019s committee and term (six years or 65, no re-appointment); NOTA\u2019s date (27 September 2013); the MCC\u2019s arc (1960 Kerala, pan-India 1991); the Section 8 arithmetic and Lily Thomas (10 July 2013); the 338 family\u2019s amendment years; the CAG\u2019s 6-or-65 and Article 151. Mains asks the ECI independence debate and the delimitation freeze\u2019s design. Every answer is a drawer plus a date.' },
    { kind: 'quiz', title: 'Quiz: the helpers in five questions', items: [
      { q: 'The Election Commission of India is created by:', options: ['Article 324', 'Article 280', 'Article 76', 'Article 148', 'Article 315'], answer: 0, explain: 'Article 324 is the ECI\u2019s article — with 324(1) carrying superintendence, direction and control. 280 is the Finance Commission, 76 the Attorney General, 148 the CAG, 315 the UPSC. The drawers begin with the article.' },
      { q: 'Under the CEC and Other Election Commissioners Act, 2023, the selection committee consists of:', options: ['the PM, the CJI and the LoP', 'the CJI, the LoP and a Cabinet Minister', 'the President, the PM and the CJI', 'the PM and two senior-most Election Commissioners', 'the PM, the LoP and a PM-nominated Union Cabinet Minister'], answer: 4, explain: 'The Act\u2019s committee: the Prime Minister chairs, the Leader of the Opposition sits, and one Union Cabinet Minister nominated by the PM completes it — the CJI of the March 2023 interim order did NOT survive into the Act. The other options mix the interim committee\u2019s members with invented panels.' },
      { q: 'Which provision did Lily Thomas (10 July 2013) strike down?', options: ['Section 126 of the RPA 1951', 'Section 62(5) of the RPA 1951', 'Section 8(4) of the RPA 1951', 'Article 102(1)(a) of the Constitution', 'Section 29A of the RPA 1951'], answer: 2, explain: 'Lily Thomas ended Section 8(4) — the three-month appeal shelter that let sitting MPs and MLAs keep seats after conviction. Section 62(5) (custody bars voting) and Section 126 (the 48-hour silence) stand; Article 102(1)(a) is the Constitution\u2019s own office-of-profit clause; 29A is party registration.' },
      { q: 'The Comptroller and Auditor General serves for:', options: ['five years, renewable once', 'six years or age 62, whichever earlier', 'six years or age 65, whichever earlier', 'until the President\u2019s pleasure', 'ten years or age 70'], answer: 2, explain: 'The CAG\u2019s term is six years or 65 — the same pair as UPSC members and election commissioners. The 62 figure belongs to High Court judges; pleasure-tenure belongs to ministers and governors, not the auditor.' },
      { q: 'NITI Aayog, created 1 January 2015, is best classified as:', options: ['a constitutional body under Article 280', 'a statutory body under the NITI Act, 2014', 'a quasi-judicial body', 'an executive body created by a government resolution', 'a constitutional body under Article 338B'], answer: 3, explain: 'NITI Aayog has no article and no act — a cabinet resolution created it as the Planning Commission\u2019s successor, which is precisely why a later resolution could reshape it. The distractors borrow real articles (280, 338B) that belong to other bodies.' },
    ] },
    { kind: 'exercises', title: 'Fifteen questions on the bodies and the RPA', sets: [
      { level: 'L1', questions: [
        { q: 'Name the three drawers and the instrument that fills each.', solution: [
          'Sol. — The sorter question asks one thing: which instrument created the body?',
          'Now, — an article of the Constitution: the constitutional drawer.',
          'Then, — an act of Parliament: the statutory drawer.',
          'So, — a government resolution: the executive drawer.',
          'Hence, — article, act, resolution — the three drawers in order.',
        ], answer: 'constitutional (article), statutory (act), executive (resolution)' },
        { q: 'Since which date has the Election Commission been a three-member body?', solution: [
          'Sol. — Find the modern shape\u2019s date.',
          'Now, — the Commission ran single-member for decades after 1950.',
          'Then, — 1 October 1993: the three-member form (CEC + two ECs).',
          'Hence, — 1 October 1993.',
        ], answer: '1 October 1993' },
      ] },
      { level: 'L2', questions: [
        { q: 'Give the 2023 Act\u2019s term and pay provisions in one line each.', solution: [
          'Sol. — Take the Act\u2019s two service conditions.',
          'Now, — term: six years or age 65, whichever earlier, with no re-appointment.',
          'Then, — pay: at Cabinet Secretary level — down from the 1991 Act\u2019s Supreme Court judge level.',
          'Hence, — 6-or-65 no re-appointment; Cabinet Secretary pay.',
        ], answer: 'six years or 65 (no re-appointment); pay at Cabinet Secretary level' },
        { q: 'State the two houses of the RPA pair in one line each.', solution: [
          'Sol. — Split the pair by its side of the work.',
          'Now, — the 1950 Act: seats and electoral rolls — who votes where.',
          'Then, — the 1951 Act: conduct, disputes, corrupt practices, disqualifications — how the contest runs.',
          'Hence, — 1950 the voter side; 1951 the conduct side.',
        ], answer: 'RPA 1950 rolls and seats; RPA 1951 conduct, disputes and disqualifications' },
        { q: 'Who audits the CAG\u2019s reports after tabling, and how many sit there?', solution: [
          'Sol. — Follow the report after Article 151.',
          'Now, — tabled in Parliament, the report goes to the Public Accounts Committee.',
          'Then, — the PAC seats 22: 15 from the Lok Sabha, 7 from the Rajya Sabha.',
          'So, — an opposition member chairs it by convention (lesson 7.3).',
          'Hence, — the PAC, 22 members, opposition chair.',
        ], answer: 'the Public Accounts Committee — 22 members (15 + 7), opposition-chaired' },
      ] },
      { level: 'L3', questions: [
        { q: 'A candidate is convicted on 1 May 2027 with a 4-year sentence and released 1 May 2031. Compute the disqualification window.', solution: [
          'Sol. — Run the Section 8 ruler.',
          'Now, — 4 years is at least 2: the ruler runs.',
          'Then, — disqualified from 1 May 2027 (conviction day).',
          'So, — plus six years after release: 1 May 2031 + 6 = 1 May 2037.',
          'Hence, — disqualified 1 May 2027 to 1 May 2037.',
        ], answer: '1 May 2027 to 1 May 2037', figures: [{ caption: 'The ruler walked on this case: conviction 2027, release 2031, the bar running to 2037.', svg: pol7EDisqualifySvg() }] },
        { q: 'Match each commission to its article and amendment: NCSC, NCST, NCBC.', solution: [
          'Sol. — Take the 338 family one at a time.',
          'Now, — NCSC: Article 338, the original text.',
          'Then, — NCST: Article 338A, born by the 89th Amendment (2003).',
          'So, — NCBC: Article 338B, born by the 102nd (2018), with the 105th (2021) returning the state lists.',
          'Hence, — 338, 338A (2003), 338B (2018) — with 2021 the restoration.',
        ], answer: 'NCSC 338; NCST 338A (89th, 2003); NCBC 338B (102nd, 2018; 105th, 2021)' },
        { q: 'Why does the CBI sit in the executive drawer despite a parent act? Name both instruments.', solution: [
          'Sol. — Separate the base from the body.',
          'Now, — the base: the Delhi Special Police Establishment Act, 1946.',
          'Then, — the body: the CBI itself was created by a government RESOLUTION of 1963.',
          'So, — the instrument that created the CBI as we know it is a resolution — the executive drawer.',
          'Hence, — 1946 Act the base; 1963 resolution the body — executive.',
        ], answer: 'the 1946 DSPE Act is the base; the 1963 resolution created the CBI — executive' },
      ] },
      { level: 'L4', questions: [
        { q: 'A sitting MLA is convicted in a graft case with a 3-year sentence on 10 June 2026. Can the seat be kept pending appeal? Walk Lily Thomas.', solution: [
          'Sol. — Apply the post-2013 rule.',
          'Now, — before 10 July 2013, Section 8(4) gave sitting members a three-month appeal shelter.',
          'Then, — Lily Thomas struck the shelter: conviction ends the seat AT ONCE.',
          'So, — no shelter; the seat is vacated on conviction.',
          'Hence, — the seat cannot be kept pending appeal (Lily Thomas, 2013).',
        ], answer: 'no — since Lily Thomas (10 July 2013) conviction of a qualifying offence vacates the seat at once' },
        { q: 'The delimitation freeze runs until the first census after 2026. Which amendment froze it, which commission drew the current lines, and why was it frozen?', solution: [
          'Sol. — Name instrument, drawer, reason.',
          'Now, — the 84th Amendment (2001) froze the readjustment.',
          'Then, — the current boundaries: the 2002 Delimitation Commission\u2019s lines.',
          'So, — the reason: seat shares should not chase population between states — the freeze honours family-planning progress and keeps federal balance.',
          'Hence, — 84th (2001) froze; 2002 Commission drew; the reason is balance plus planning.',
        ], answer: 'the 84th Amendment (2001); the 2002 Delimitation Commission; frozen to keep federal balance while population stabilises' },
        { q: 'Sort in one pass: the Finance Commission, the NGT, the early SEBI of 1988, and the Attorney General.', solution: [
          'Sol. — The sorter question, four times.',
          'Now, — Finance Commission: Article 280 — constitutional.',
          'Then, — NGT: the Act of 2010 — statutory.',
          'So, — the 1988 SEBI: an executive body (its 1992 Act later made the modern SEBI statutory).',
          'Then, — the AG: Article 76 — constitutional.',
          'Hence, — constitutional, statutory, executive, constitutional.',
        ], answer: 'FC constitutional; NGT statutory; SEBI-1988 executive; AG constitutional' },
      ] },
      { level: 'L5', questions: [
        { q: 'Defend or attack: \u201cThe 2023 Act made the ECI\u2019s referees the government\u2019s own picks.\u201d One paragraph, using the committee arithmetic and the Article 324(2) defence.', solution: [
          'Sol. — State the charge, then test it.',
          'Now, — the charge: the committee is PM + LoP + a PM-nominated minister — the government\u2019s side holds two of three seats.',
          'Then, — the defence: Article 324(2) lets Parliament legislate the appointment procedure, and the Act is that legislation.',
          'So, — the design reading: lawful by text, contested by structure — the interim committee\u2019s CJI seat would have balanced the panel differently.',
          'Then, — the honest close: name both readings; the debate is about independence design, not validity.',
          'Hence, — the charge is structurally fair, the Act is textually lawful — say both and score.', 
        ], answer: 'two-of-three government-side seats is structurally fair to note; Article 324(2) makes the Act textually lawful — the honest answer holds both', figures: [{ caption: 'The swap at the heart of the debate: the March 2023 interim committee vs the December 2023 Act\u2019s panel.', svg: pol7EEciSvg() }] },
        { q: 'Walk the full audit loop for a ministry\u2019s spending year, naming every instrument from the DPC Act to the PAC.', solution: [
          'Sol. — Walk the rupee\u2019s audit journey.',
          'Now, — instrument one: the DPC Act 1971 gives the CAG its audit duties; the CAG audits the ministry\u2019s accounts.',
          'Then, — instrument two: Article 151 — reports to the President.',
          'So, — instrument three: tabling in Parliament — the report becomes public.',
          'Then, — instrument four: the PAC (22, opposition chair) examines and reports.',
          'So, — the ministry answers; Parliament owns the consequence.',
          'Hence, — CAG (DPC 1971) -> President (151) -> Parliament -> PAC -> accountability.', 
        ], answer: 'the DPC Act 1971 audit -> Article 151 report -> tabling -> the PAC\u2019s examination -> accountability', figures: [{ caption: 'The loop closed on one ministry\u2019s year: audit, report, tabling, PAC examination.', svg: pol7EAuditLoopSvg() }] },
      ] },
      { level: 'L6', questions: [
        { q: 'Design a new federal referee for groundwater disputes: choose its drawer with reasons, name its term and removal route, and defend the choice against the two rival drawers.', solution: [
          'Sol. — Build the body, then defend the drawer.',
          'Now, — the job: quasi-judicial dispute resolution between states — expertise plus speed.',
          'Then, — drawer choice: statutory — an Act of Parliament under the constitutional water machinery (Article 262\u2019s space) gives it law-backed powers and procedure while staying flexible enough to amend.',
          'So, — term and removal: six years or 65, removal like a judge on proved misbehaviour — borrowing the constitutional bodies\u2019 service armour through statute.',
          'Then, — rival drawer one: constitutional (a new article) — maximum armour, but amendment-heavy for a specialised body and crowded shelf.',
          'So, — rival drawer two: executive (resolution) — instant to create, but no independence: a referee that the quarrelling governments can dissolve is no referee.',
          'Hence, — statutory drawer, 6-or-65 term, judge-like removal — armour where it matters, flexibility where it helps.', 
        ], answer: 'statutory by Act (Article 262\u2019s space), term 6-or-65, removal judge-like; constitutional is amendment-heavy, executive is dissolvable — statutory wins', figures: [{ caption: 'The design walk: job, drawer, term, rivals — the groundwater referee\u2019s plumbing on one board.', svg: pol7EDrawersSvg() }] },
        { q: 'Synthesis with a figure: place the 2023 Act, NOTA, the MCC and the delimitation freeze on one map of the ECI\u2019s toolkit, with one fear each tool answers.', solution: [
          'Sol. — Four tools, four fears.',
          'Now, — the 2023 Act answers the WHO fear: who picks the referees.',
          'Then, — NOTA (27 September 2013) answers the SILENT-VOTER fear: a public frown on the ballot.',
          'So, — the MCC (1960 Kerala, pan-India 1991) answers the DIRTY-CAMPAIGN fear: conduct rules when polls are announced.',
          'Then, — the delimitation freeze (84th, 2001; until the first census after 2026) answers the MOVING-MAP fear: seats chasing population between states.',
          'So, — who picks, silent voter, dirty campaign, moving map — four fears, four tools.',
          'Hence, — the toolkit mapped: the Act, NOTA, the MCC, the freeze — each pinned to its year and its fear.', 
        ], answer: 'the 2023 Act (who picks), NOTA 2013 (silent voter), the MCC 1960/1991 (dirty campaign), the freeze 2001 (moving map)', figures: [{ caption: 'The ECI toolkit mapped to its four fears: referees, silent votes, hot campaigns, moving maps.', svg: pol7ECensusSvg() }] },
      ] },
    ] },
  ],
}
