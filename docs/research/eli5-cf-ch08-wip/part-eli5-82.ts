import type { Lesson } from '../../src/data/library/types'


/**
 * part-cf82.ts - CS RUN 15 seat cf82 (the LIBRARY lesson).
 *
 * Lesson 8.2 'The Computer in Society: an Honest Look' of Computer
 * Fundamentals chapter 8 'The Synthesis and the Doorstep'. The machine is
 * set honestly into its world: the ITU digital divide (2024: 5.5 bn online
 * of 8.1 bn, 68%, 2.6 bn offline, 93% vs 27% internet use = a 66-point
 * connection gap; 2025: about 6 bn online of 8.2 bn, 2.2 bn offline, 5G
 * covers 55% of the world, 84% vs 4% 5G access = an 80-point speed gap,
 * about 8 times the mobile data per high-income user; the five
 * meaningful-connectivity axes: connection, speed, reliability,
 * affordability, skills); work and automation per the WEF Future of Jobs
 * Report 2025 (published 7-8 January 2025, 1,000+ employers, horizon
 * 2030: 170 million created = 14%, 92 million displaced = 8%, net +78
 * million, churn 262 million = 22%, ratio 170/92 = 1.85; nearly 40% of
 * skills change, 63% cite the skills gap, 77% plan upskilling, 41% expect
 * AI-driven reduction, 86% expect transformation; Big Data Specialists,
 * Fintech Engineers, AI/ML Specialists and Software Developers grow while
 * cashiers, administrative assistants and - newly - graphic designers
 * decline); AI named honestly on OUR OWN milestone ladder (1950 Turing
 * 'Computing Machinery and Intelligence' and the imitation game; 1956
 * Dartmouth coins 'artificial intelligence'; 1966 ELIZA the first chatbot
 * illusion; 1997 Deep Blue beats Kasparov; June 2017 'Attention Is All You
 * Need', eight authors at Google, the Transformer; 30 November 2022
 * ChatGPT, about 100 million users within two months as a labelled UBS
 * estimate; gaps 6, 10, 31, 20, 5 tiling the 72-year span; 2022 to 2026 =
 * 4 years of the public LLM era; an LLM predicts the next token, a
 * sub-word unit; the four-limit honesty census: hallucination,
 * training-data cutoff, bias, no guaranteed understanding); e-waste per
 * the Global E-waste Monitor 2024 of UNITAR/ITU (record 62 Mt in 2022,
 * 7.8 kg per person per year, 22.3% = 13.8 Mt formally collected and
 * recycled, 77.7% = 48.2 Mt uncollected, +82% from an implied 2010
 * baseline of 34.1 Mt, 82 Mt projected by 2030 = +32%, documented
 * recycling rising five times slower than generation; the 3-R ladder
 * reduce > reuse > recycle); and digital citizenship on the NCERT Class XI
 * 'Societal Impacts' ground (netiquette for net surfing and social media,
 * the active/passive digital footprint recap, assistive technology). The
 * lesson is the honest on-ramp to the shelf's AI family - Artificial
 * Intelligence, Machine Learning, Deep Learning, Natural Language
 * Processing, Computer Vision, Generative AI and LLMs; 'Operating
 * Systems', 'Computer Networks' and 'Cybersecurity' own their own ground
 * and are named, never re-taught.
 *
 * Every number printed here is pinned green by v-cf82.ts (92 engine
 * checks ran GREEN before this prose was written; the pin block closes
 * the ring). All figures are self-contained computed SVGs in the house
 * palette; every geometry constant is derived, never eyeballed.
 * Study-never-reproduce: every roster, witness, figure, Illustration,
 * quiz item and exercise is OUR OWN.
 */

/* palette (vivid set; never blue/indigo) - SPEC_CORE */
const c82 = {
  struct: '#2563eb', ink: '#1e293b', mid: '#64748b', teal: '#059669',
  tealInk: '#334155', conn: '#d97706', accent: '#7c3aed', warn: '#dc2626',
  panelA: '#e2e8f0', panelB: '#e2e8f0', faint: '#94a3b8', white: '#ffffff',
  paper: '#ffffff',
}
const f82 = 'ui-sans-serif, system-ui, sans-serif'

/* number formatter: 2-dp rounding with trailing zeros stripped
   (216.67 stays, 125.00 -> 125, 82.80 -> 82.8) */
function cf82N(v: number): string {
  return v.toFixed(2).replace(/0+$/, '').replace(/\.$/, '')
}

/* plain <text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round"> - always carries x, y and font-size so audits can parse it */
function cf82T(x: number, y: number, txt: string, size = 10, fill = c82.ink, anchor = 'start', bold = false): string {
  return `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${cf82N(x)}" y="${cf82N(y)}" font-family="${f82}" font-size="${cf82N(size)}" fill="${fill}"${anchor !== 'start' ? ` text-anchor="${anchor}"` : ''}${bold ? ' font-weight="bold"' : ''}>${txt}</text>`
}

/* horizontal gap bracket with end ticks */
function cf82Bracket(x1: number, x2: number, y: number, color: string): string {
  return `<line x1="${cf82N(x1)}" y1="${cf82N(y)}" x2="${cf82N(x2)}" y2="${cf82N(y)}" stroke="${color}" stroke-width="2"/>` +
    `<line x1="${cf82N(x1)}" y1="${cf82N(y)}" x2="${cf82N(x1)}" y2="${cf82N(y + 6)}" stroke="${color}" stroke-width="2"/>` +
    `<line x1="${cf82N(x2)}" y1="${cf82N(y)}" x2="${cf82N(x2)}" y2="${cf82N(y + 6)}" stroke="${color}" stroke-width="2"/>`
}

/* ================================================================== */
/* FIG A - THE TWO GAPS: paired bars, widths computed at 5 px per point */
/* ================================================================== */
const cf82ScaleA = 5
const cf82BarX = 170
const cf82UseHi = 93 * cf82ScaleA /* 465 px */
const cf82UseLo = 27 * cf82ScaleA /* 135 px */
const cf82F5GHi = 84 * cf82ScaleA /* 420 px */
const cf82F5GLo = 4 * cf82ScaleA /* 20 px */
const cf82SvgA = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 760 340" role="img" aria-label="Paired bar chart of the two digital-divide gaps: 2024 internet use 93 percent high income versus 27 percent low income, a 66-point gap; 2025 5G access 84 percent versus 4 percent, an 80-point gap">
<rect x="0" y="0" width="760" height="340" fill="${c82.paper}"/>
${cf82T(380, 22, 'THE TWO GAPS', 12, c82.ink, 'middle', true)}
${cf82T(380, 40, 'internet use 2024 and 5G access 2025, ITU Facts and Figures', 10, c82.tealInk, 'middle')}
${cf82T(16, 68, '2024: internet use', 11, c82.ink, 'start', true)}
<rect x="${cf82N(cf82BarX)}" y="76" width="${cf82N(cf82UseHi)}" height="24" fill="${c82.struct}" stroke="${c82.ink}" stroke-width="1"/>
${cf82T(16, 92, 'high income', 10.5)}
${cf82T(cf82BarX + cf82UseHi + 8, 92, '93%', 10.5, c82.ink, 'start', true)}
<rect x="${cf82N(cf82BarX)}" y="106" width="${cf82N(cf82UseLo)}" height="24" fill="${c82.mid}" stroke="${c82.ink}" stroke-width="1"/>
${cf82T(16, 122, 'low income', 10.5)}
${cf82T(cf82BarX + cf82UseLo + 8, 122, '27%', 10.5, c82.ink, 'start', true)}
${cf82Bracket(cf82BarX, cf82BarX + cf82UseHi, 142, c82.tealInk)}
${cf82T((2 * cf82BarX + cf82UseHi) / 2, 162, 'gap = 66 points', 10, c82.tealInk, 'middle', true)}
${cf82T(16, 196, '2025: 5G access', 11, c82.ink, 'start', true)}
<rect x="${cf82N(cf82BarX)}" y="204" width="${cf82N(cf82F5GHi)}" height="24" fill="${c82.teal}" stroke="${c82.tealInk}" stroke-width="1"/>
${cf82T(16, 220, 'high income', 10.5)}
${cf82T(cf82BarX + cf82F5GHi + 8, 220, '84%', 10.5, c82.ink, 'start', true)}
<rect x="${cf82N(cf82BarX)}" y="234" width="${cf82N(cf82F5GLo)}" height="24" fill="${c82.warn}" stroke="${c82.ink}" stroke-width="1"/>
${cf82T(16, 250, 'low income', 10.5)}
${cf82T(cf82BarX + cf82F5GLo + 8, 250, '4%', 10.5, c82.ink, 'start', true)}
${cf82Bracket(cf82BarX, cf82BarX + cf82F5GHi, 270, c82.conn)}
${cf82T((2 * cf82BarX + cf82F5GHi) / 2, 290, 'gap = 80 points', 10, c82.conn, 'middle', true)}
${cf82T(380, 320, 'the speed gap (80) exceeds the connection gap (66) by 14 points', 10, c82.accent, 'middle')}
</svg>`

/* ================================================================== */
/* FIG B - THE MILESTONE LADDER: six dots on a computed 1950-2022 axis  */
/* ================================================================== */
const cf82LadderYears = [1950, 1956, 1966, 1997, 2017, 2022]
const cf82LadderX = cf82LadderYears.map((y) => 70 + ((y - 1950) * 660) / 72)
const cf82LadderFills = [c82.struct, c82.teal, c82.mid, c82.conn, c82.accent, c82.warn]
const cf82LadderLabels: Array<[number, number, string, string]> = [
  [42, 124, 'Turing: the imitation game', 'start'],
  [125, 76, 'Dartmouth workshop coins AI', 'middle'],
  [216.67, 100, 'ELIZA, first chatbot', 'middle'],
  [500.83, 124, 'Deep Blue beats Kasparov', 'middle'],
  [748, 76, 'Attention Is All You Need', 'end'],
  [750, 100, 'ChatGPT launches', 'end'],
]
const cf82SvgB = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 760 252" role="img" aria-label="Timeline of six AI milestones from 1950 to 2022: Turing, the Dartmouth workshop, ELIZA, Deep Blue, the Transformer paper and ChatGPT, with the 6, 10, 31, 20 and 5-year gaps marked between them">
<rect x="0" y="0" width="760" height="252" fill="${c82.paper}"/>
${cf82T(380, 22, 'THE MILESTONE LADDER', 12, c82.ink, 'middle', true)}
${cf82T(380, 40, 'six pinned milestones on a computed 1950-2022 axis', 10, c82.tealInk, 'middle')}
<line x1="50" y1="150" x2="745" y2="150" stroke="${c82.ink}" stroke-width="2"/>
${cf82LadderX.map((x, i) => `<circle cx="${cf82N(x)}" cy="150" r="7" fill="${cf82LadderFills[i]}" stroke="${c82.ink}" stroke-width="1"/>`).join('\n')}
${cf82LadderX.map((x, i) => cf82T(x, 176, String(cf82LadderYears[i]), 10.5, c82.ink, 'middle', true)).join('\n')}
${cf82LadderLabels.map(([x, y, t, a], i) => cf82T(x, y, t, 9.5, cf82LadderFills[i], a, true)).join('\n')}
${cf82LadderX.slice(1).map((x, i) => cf82T((x + cf82LadderX[i]) / 2, 200, String(cf82LadderYears[i + 1] - cf82LadderYears[i]) + ' years', 10, c82.tealInk, 'middle')).join('\n')}
<line x1="70" y1="215" x2="730" y2="215" stroke="${c82.ink}" stroke-width="1"/>
${cf82T(380, 234, 'the gaps of 6, 10, 31, 20 and 5 years tile the 72-year span, 1950 to 2022', 10, c82.tealInk, 'middle')}
</svg>`

/* ================================================================== */
/* FIG C - THE 62-MT FLOW: e-waste bars at 6 px per Mt                 */
/* ================================================================== */
const cf82ScaleC = 6
const cf82Mt10 = 34.1 * cf82ScaleC /* 204.6 px, implied 2010 baseline */
const cf82Mt22 = 62 * cf82ScaleC /* 372 px, 2022 total */
const cf82Coll = 13.8 * cf82ScaleC /* 82.8 px, collected share */
const cf82Unc = 48.2 * cf82ScaleC /* 289.2 px, uncollected share */
const cf82Mt30 = 82 * cf82ScaleC /* 492 px, 2030 projection */
const cf82SvgC = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 760 252" role="img" aria-label="Bar chart of global e-waste: an implied 34.1 Mt baseline for 2010, 62 Mt generated in 2022 split into 13.8 Mt collected and 48.2 Mt uncollected, and an 82 Mt projection for 2030">
<rect x="0" y="0" width="760" height="252" fill="${c82.paper}"/>
${cf82T(380, 22, 'THE 62-MT FLOW', 12, c82.ink, 'middle', true)}
${cf82T(380, 40, 'generation, collection and the 2030 projection, at 6 px per Mt', 10, c82.tealInk, 'middle')}
${cf82T(16, 76, '2010', 11, c82.ink, 'start', true)}
<rect x="${cf82N(cf82BarX)}" y="62" width="${cf82N(cf82Mt10)}" height="24" fill="${c82.panelB}" stroke="${c82.ink}" stroke-width="1"/>
${cf82T(cf82BarX + cf82Mt10 - 8, 76, '34.1 Mt implied baseline', 10, c82.ink, 'end')}
${cf82T(16, 112, '2022', 11, c82.ink, 'start', true)}
<rect x="${cf82N(cf82BarX)}" y="98" width="${cf82N(cf82Mt22)}" height="24" fill="${c82.panelA}" stroke="${c82.ink}" stroke-width="1"/>
<rect x="${cf82N(cf82BarX)}" y="101" width="${cf82N(cf82Coll)}" height="18" fill="${c82.struct}"/>
<rect x="${cf82N(cf82BarX + cf82Coll)}" y="101" width="${cf82N(cf82Unc)}" height="18" fill="${c82.warn}"/>
<line x1="${cf82N(cf82BarX + cf82Coll / 2)}" y1="122" x2="${cf82N(cf82BarX + cf82Coll / 2)}" y2="130" stroke="${c82.ink}" stroke-width="1"/>
<line x1="${cf82N(cf82BarX + cf82Coll + cf82Unc / 2)}" y1="122" x2="${cf82N(cf82BarX + cf82Coll + cf82Unc / 2)}" y2="130" stroke="${c82.ink}" stroke-width="1"/>
${cf82T(cf82BarX + cf82Coll / 2, 140, '13.8 Mt collected', 9.5, c82.ink, 'middle', true)}
${cf82T(cf82BarX + cf82Coll + cf82Unc / 2, 140, '48.2 Mt uncollected', 9.5, c82.warn, 'middle', true)}
${cf82T(16, 176, '2030', 11, c82.ink, 'start', true)}
<rect x="${cf82N(cf82BarX)}" y="162" width="${cf82N(cf82Mt30)}" height="24" fill="${c82.panelA}" stroke="${c82.conn}" stroke-width="1"/>
${cf82T(cf82BarX + cf82Mt30 - 8, 176, '82 Mt projected (+32%)', 10, c82.conn, 'end', true)}
${cf82T(380, 210, 'generation grew 82% from 2010 to 2022 and is projected +32% to 82 Mt by 2030', 10, c82.ink, 'middle')}
${cf82T(380, 232, 'documented recycling rises five times slower than generation', 10, c82.accent, 'middle')}
</svg>`

/* ================================================================== */
/* FIG D - THE JOBS BALANCE: 170 / 92 / 78 at 2.5 px per million jobs   */
/* ================================================================== */
const cf82ScaleD = 2.5
const cf82WCreated = 170 * cf82ScaleD /* 425 px */
const cf82WDisp = 92 * cf82ScaleD /* 230 px */
const cf82WNet = 78 * cf82ScaleD /* 195 px */
const cf82SvgD = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 760 272" role="img" aria-label="Bar chart of the WEF jobs outlook to 2030: 170 million jobs created, 92 million displaced, and a net gain of 78 million drawn true at one scale">
<rect x="0" y="0" width="760" height="272" fill="${c82.paper}"/>
${cf82T(380, 22, 'THE JOBS BALANCE', 12, c82.ink, 'middle', true)}
${cf82T(380, 40, 'WEF Future of Jobs Report 2025, outlook to 2030, at 2.5 px per million', 10, c82.tealInk, 'middle')}
${cf82T(16, 78, 'created', 11, c82.ink, 'start', true)}
<rect x="${cf82N(cf82BarX)}" y="64" width="${cf82N(cf82WCreated)}" height="24" fill="${c82.struct}" stroke="${c82.ink}" stroke-width="1"/>
${cf82T(cf82BarX + cf82WCreated + 8, 78, '170 million', 10.5, c82.ink, 'start', true)}
${cf82T(16, 114, 'displaced', 11, c82.ink, 'start', true)}
<rect x="${cf82N(cf82BarX)}" y="100" width="${cf82N(cf82WDisp)}" height="24" fill="${c82.warn}" stroke="${c82.ink}" stroke-width="1"/>
${cf82T(cf82BarX + cf82WDisp + 8, 114, '92 million', 10.5, c82.warn, 'start', true)}
${cf82T(16, 150, 'net change', 11, c82.ink, 'start', true)}
<rect x="${cf82N(cf82BarX)}" y="136" width="${cf82N(cf82WNet)}" height="24" fill="${c82.teal}" stroke="${c82.tealInk}" stroke-width="1"/>
${cf82T(cf82BarX + cf82WNet + 8, 150, 'net +78 million', 10.5, c82.tealInk, 'start', true)}
${cf82Bracket(cf82BarX + cf82WDisp, cf82BarX + cf82WCreated, 178, c82.tealInk)}
${cf82T((2 * cf82BarX + cf82WDisp + cf82WCreated) / 2, 196, 'created minus displaced = net', 10, c82.tealInk, 'middle')}
${cf82T(380, 228, 'churn: 170 + 92 = 262 million jobs touched = 22% of today jobs', 10, c82.ink, 'middle')}
${cf82T(380, 250, 'creation to displacement ratio 170 : 92 = 1.85', 10, c82.conn, 'middle')}
</svg>`

/* ================================================================== */
/* S1 - THE WEEKLY STRIP: 52 cells over 680 px (solution figure)       */
/* ================================================================== */
const cf82Weeks = 52
const cf82StripW = 680 / 52 /* 13.08 px per cell */
const cf82StripCells: string[] = []
for (let cf82I = 0; cf82I < cf82Weeks; cf82I++) {
  cf82StripCells.push(`<rect x="${cf82N(40 + cf82I * cf82StripW)}" y="56" width="${cf82N(cf82StripW - 0.9)}" height="28" fill="${cf82I === 0 ? c82.accent : c82.faint}"/>`)
}
const cf82SvgS1 = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 760 152" role="img" aria-label="A strip of 52 weekly cells representing one year of per-capita e-waste at 7.8 kg, with one highlighted week weighing about 0.15 kg">
<rect x="0" y="0" width="760" height="152" fill="${c82.paper}"/>
${cf82T(380, 22, 'THE WEEKLY STRIP', 12, c82.ink, 'middle', true)}
${cf82T(380, 40, '7.8 kg per person per year, spread over 52 weeks', 10, c82.tealInk, 'middle')}
${cf82StripCells.join('\n')}
<line x1="40" y1="92" x2="720" y2="92" stroke="${c82.tealInk}" stroke-width="2"/>
${cf82T(40, 108, 'one highlighted week = 0.15 kg', 10, c82.accent, 'start', true)}
${cf82T(720, 108, '52 weeks = 7.8 kg', 10, c82.tealInk, 'end', true)}
${cf82T(380, 134, '7.8 / 52 = 0.15 kg per person per week', 10, c82.ink, 'middle')}
</svg>`

/* ================================================================== */
/* S2 - PERCENT-POINT GAPS ON A LINE (solution figure)                 */
/* ================================================================== */
const cf82Scale2 = 5.6
const cf82MkUseLo = 60 + 27 * cf82Scale2 /* 211.2 */
const cf82MkUseHi = 60 + 93 * cf82Scale2 /* 580.8 */
const cf82Mk5GLo = 60 + 4 * cf82Scale2 /* 82.4 */
const cf82Mk5GHi = 60 + 84 * cf82Scale2 /* 530.4 */
const cf82SvgS2 = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 760 252" role="img" aria-label="Two number lines from 0 to 100 percent: 2024 internet use marked at 27 and 93 percent spanning 66 points, and 2025 5G access marked at 4 and 84 percent spanning 80 points">
<rect x="0" y="0" width="760" height="252" fill="${c82.paper}"/>
${cf82T(380, 22, 'PERCENT-POINT GAPS ON A LINE', 12, c82.ink, 'middle', true)}
${cf82T(380, 40, 'internet use 2024 and 5G access 2025, 0 to 100', 10, c82.tealInk, 'middle')}
${cf82T(60, 60, '2024 internet use', 10, c82.ink, 'start', true)}
<line x1="60" y1="80" x2="620" y2="80" stroke="${c82.ink}" stroke-width="2"/>
<circle cx="${cf82N(cf82MkUseLo)}" cy="80" r="6" fill="${c82.mid}" stroke="${c82.ink}" stroke-width="1"/>
<circle cx="${cf82N(cf82MkUseHi)}" cy="80" r="6" fill="${c82.struct}" stroke="${c82.ink}" stroke-width="1"/>
${cf82T(60, 104, '0', 10, c82.ink, 'middle')}
${cf82T(cf82MkUseLo, 104, '27%', 10, c82.ink, 'middle', true)}
${cf82T(cf82MkUseHi, 104, '93%', 10, c82.ink, 'middle', true)}
${cf82T(620, 104, '100', 10, c82.ink, 'end')}
${cf82Bracket(cf82MkUseLo, cf82MkUseHi, 118, c82.tealInk)}
${cf82T((cf82MkUseLo + cf82MkUseHi) / 2, 136, '66 points', 10, c82.tealInk, 'middle', true)}
${cf82T(60, 160, '2025 5G access', 10, c82.ink, 'start', true)}
<line x1="60" y1="180" x2="620" y2="180" stroke="${c82.ink}" stroke-width="2"/>
<circle cx="${cf82N(cf82Mk5GLo)}" cy="180" r="6" fill="${c82.warn}" stroke="${c82.ink}" stroke-width="1"/>
<circle cx="${cf82N(cf82Mk5GHi)}" cy="180" r="6" fill="${c82.teal}" stroke="${c82.ink}" stroke-width="1"/>
${cf82T(cf82Mk5GLo, 204, '4%', 10, c82.warn, 'middle', true)}
${cf82T(cf82Mk5GHi, 204, '84%', 10, c82.tealInk, 'middle', true)}
${cf82Bracket(cf82Mk5GLo, cf82Mk5GHi, 218, c82.conn)}
${cf82T((cf82Mk5GLo + cf82Mk5GHi) / 2, 236, '80 points', 10, c82.conn, 'middle', true)}
</svg>`

/* ================================================================== */
/* S3 - THE HONESTY CENSUS BOARD: 2 x 2 (solution figure)              */
/* ================================================================== */
const cf82SvgS3 = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 760 316" role="img" aria-label="A two-by-two checklist board of the four AI honesty limits: hallucination, training-data cutoff, bias, and no guaranteed understanding, each with its check question">
<rect x="0" y="0" width="760" height="316" fill="${c82.paper}"/>
${cf82T(380, 22, 'THE HONESTY CENSUS', 12, c82.ink, 'middle', true)}
${cf82T(380, 40, 'four limits to check before trusting an AI claim', 10, c82.tealInk, 'middle')}
<rect x="16" y="60" width="360" height="112" rx="8" fill="${c82.panelB}" stroke="${c82.ink}" stroke-width="1"/>
<rect x="384" y="60" width="360" height="112" rx="8" fill="${c82.panelA}" stroke="${c82.ink}" stroke-width="1"/>
<rect x="16" y="188" width="360" height="112" rx="8" fill="${c82.panelA}" stroke="${c82.ink}" stroke-width="1"/>
<rect x="384" y="188" width="360" height="112" rx="8" fill="${c82.panelB}" stroke="${c82.ink}" stroke-width="1"/>
<circle cx="348" cy="76" r="10" fill="${c82.accent}" stroke="${c82.ink}" stroke-width="1"/>
${cf82T(348, 80, '1', 10, c82.white, 'middle', true)}
<circle cx="716" cy="76" r="10" fill="${c82.accent}" stroke="${c82.ink}" stroke-width="1"/>
${cf82T(716, 80, '2', 10, c82.white, 'middle', true)}
<circle cx="348" cy="204" r="10" fill="${c82.accent}" stroke="${c82.ink}" stroke-width="1"/>
${cf82T(348, 208, '3', 10, c82.white, 'middle', true)}
<circle cx="716" cy="204" r="10" fill="${c82.accent}" stroke="${c82.ink}" stroke-width="1"/>
${cf82T(716, 208, '4', 10, c82.white, 'middle', true)}
${cf82T(32, 88, 'hallucination', 11, c82.warn, 'start', true)}
${cf82T(32, 108, 'fluent but false output,', 9.5)}
${cf82T(32, 124, 'delivered with full confidence', 9.5)}
${cf82T(32, 140, 'check: verify it elsewhere', 9.5, c82.tealInk)}
${cf82T(400, 88, 'training-data cutoff', 11, c82.conn, 'start', true)}
${cf82T(400, 108, 'the world moved on after', 9.5)}
${cf82T(400, 124, 'the training snapshot ended', 9.5)}
${cf82T(400, 140, 'check: ask for the date', 9.5, c82.tealInk)}
${cf82T(32, 216, 'bias', 11, c82.accent, 'start', true)}
${cf82T(32, 236, 'patterns inherited from the', 9.5)}
${cf82T(32, 252, 'data surface as skewed answers', 9.5)}
${cf82T(32, 268, 'check: ask who is missing', 9.5, c82.tealInk)}
${cf82T(400, 216, 'no guaranteed understanding', 11, c82.tealInk, 'start', true)}
${cf82T(400, 236, 'prediction is not truth -', 9.5)}
${cf82T(400, 252, 'the model scores words,', 9.5)}
${cf82T(400, 268, 'check: re-derive important facts', 9.5, c82.tealInk)}
</svg>`

/* ================================================================== */
/* S4 - THE SKILLS PIE: 40% / 60% (solution figure, 560 wide)          */
/* ================================================================== */
const cf82PieCx = 170
const cf82PieCy = 168
const cf82PieR = 92
const cf82PieAng = (54 * Math.PI) / 180
const cf82PieX = cf82PieCx + cf82PieR * Math.cos(cf82PieAng) /* 224.08 */
const cf82PieY = cf82PieCy + cf82PieR * Math.sin(cf82PieAng) /* 242.43 */
const cf82SvgS4 = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 560 320" role="img" aria-label="Pie chart of skills change by 2030: 40 percent of the skills set is expected to change and 60 percent to persist, per the WEF 2025 employer census">
<rect x="0" y="0" width="560" height="320" fill="${c82.paper}"/>
${cf82T(280, 22, 'THE SKILLS PIE', 12, c82.ink, 'middle', true)}
${cf82T(280, 38, 'WEF 2025: nearly 40% of skills set to change by 2030', 10, c82.tealInk, 'middle')}
<path d="M 170 168 L ${cf82N(cf82PieX)} ${cf82N(cf82PieY)} A 92 92 0 1 1 170 76 Z" fill="${c82.teal}" stroke="${c82.tealInk}" stroke-width="1"/>
<path d="M 170 168 L 170 76 A 92 92 0 0 1 ${cf82N(cf82PieX)} ${cf82N(cf82PieY)} Z" fill="${c82.accent}" stroke="${c82.ink}" stroke-width="1"/>
${cf82T(222, 155, '40%', 12, c82.white, 'middle', true)}
${cf82T(117, 189, '60%', 12, c82.white, 'middle', true)}
<rect x="316" y="96" width="16" height="16" fill="${c82.accent}" stroke="${c82.ink}" stroke-width="1"/>
${cf82T(340, 109, '40% set to change', 10.5, c82.ink, 'start', true)}
<rect x="316" y="150" width="16" height="16" fill="${c82.teal}" stroke="${c82.tealInk}" stroke-width="1"/>
${cf82T(340, 163, '60% expected to persist', 10.5, c82.ink, 'start', true)}
${cf82T(280, 304, 'the 60% that persists is why fundamentals still pay', 10, c82.tealInk, 'middle')}
</svg>`

/* ================================================================== */
/* S5 - THE 170-92-78 TRIANGLE at 2.2 px per million (solution figure) */
/* ================================================================== */
const cf82Scale5 = 2.2
const cf82T5Created = 170 * cf82Scale5 /* 374 px */
const cf82T5Disp = 92 * cf82Scale5 /* 202.4 px */
const cf82T5Net = 78 * cf82Scale5 /* 171.6 px */
const cf82SvgS5 = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 560 190" role="img" aria-label="Bar chart of the 170-92-78 jobs triangle to 2030: 170 million jobs created, 92 million displaced and a net of 78 million, drawn at one scale">
<rect x="0" y="0" width="560" height="190" fill="${c82.paper}"/>
${cf82T(280, 22, 'THE 170-92-78 TRIANGLE', 12, c82.ink, 'middle', true)}
${cf82T(280, 38, 'jobs by 2030, WEF 2025 (millions)', 10, c82.tealInk, 'middle')}
${cf82T(16, 74, 'created', 10, c82.ink, 'start', true)}
<rect x="90" y="62" width="${cf82N(cf82T5Created)}" height="20" fill="${c82.struct}" stroke="${c82.ink}" stroke-width="1"/>
${cf82T(90 + cf82T5Created + 8, 74, '170', 10, c82.ink, 'start', true)}
${cf82T(16, 104, 'displaced', 10, c82.ink, 'start', true)}
<rect x="90" y="92" width="${cf82N(cf82T5Disp)}" height="20" fill="${c82.warn}" stroke="${c82.ink}" stroke-width="1"/>
${cf82T(90 + cf82T5Disp + 8, 104, '92', 10, c82.warn, 'start', true)}
${cf82T(16, 134, 'net', 10, c82.ink, 'start', true)}
<rect x="90" y="122" width="${cf82N(cf82T5Net)}" height="20" fill="${c82.teal}" stroke="${c82.tealInk}" stroke-width="1"/>
${cf82T(90 + cf82T5Net + 8, 134, '78', 10, c82.tealInk, 'start', true)}
${cf82T(280, 170, '170 - 92 = 78 million net jobs by 2030', 10, c82.ink, 'middle')}
</svg>`

/* ================================================================== */
/* SECTION 0 - THE OPENING FRAME                                       */
/* ================================================================== */
const cf82SecOpen: Lesson['blocks'] = [
  { kind: 'para', text: "Seven chapters ago you met the machine as a switched-off box. Do you remember it? Since then you have switched it on. You read its number systems. You met its processor and its memory. You wrote for it, networked it, secured it and organised its files. And the machine has changed how you work, learn, shop, speak and remember. It has done the same to everyone else too. This lesson steps back and reads the bill honestly. Who gets to be part of the digital world, and who is left out? What happens to work when machines learn? What is artificial intelligence really - and what is it not? And what does the machine leave behind when it dies? None of these questions is sentimental. Each one answers to numbers, and this lesson carries the numbers." },
  { kind: 'callout', tone: 'insight', title: 'How to read this lesson', text: "Here is a promise before we start. Every figure in this lesson was verified this run against a named source. The ITU's Facts and Figures 2024 and 2025 gave us the divide numbers. The WEF Future of Jobs Report 2025 gave us the work numbers. The Global E-waste Monitor 2024 (UNITAR and ITU) gave us the numbers for the afterlife of hardware. And the NCERT Class XI Informatics Practices chapter 'Societal Impacts' gave us the citizenship ground. Where a number is only an estimate - the famous 100 million users - it is labelled as an estimate. Where a story is only a legend, it is told as a legend. The honesty is the method." },
  { kind: 'para', text: "This lesson is the second stop of chapter 8, 'The Synthesis and the Doorstep'. Lesson 8.1 assembled the whole machine one last time. This lesson sets the machine into the world. Then the review hands you the chapter. Bring the instincts you built in Security Basics for Every User - the password habits, the update reflex, the healthy suspicion of strange links. You will need them, because society's questions about the machine are asked of users, not of circuits. Keep your arithmetic hand warm too. The honest study of society is full of subtraction. Can you guess why? Because the subtraction is the argument." },
]

/* ================================================================== */
/* SECTION 1 - WHO IS ONLINE: THE DIGITAL DIVIDE                      */
/* ================================================================== */
const cf82Sec1: Lesson['blocks'] = [
  { kind: 'heading', text: 'Who Is Online, and Who Is Not: The Digital Divide' },
  { kind: 'para', text: "Start with the plainest count of all. In 2025, about 6 billion people use the internet. That is roughly three-quarters of everyone alive. And 2.2 billion people do not use it at all. Hold those two numbers together. The online crowd is now the big majority of humanity. Yet the offline crowd is still bigger than the population of any single country you can name. Who counted this? The **International Telecommunication Union (ITU)** - the United Nations agency that publishes the Facts and Figures report every year. Both counts come from there. An enormous yes, and an enormous not-yet. Both are true at once." },
  { kind: 'callout', tone: 'definition', title: 'The digital divide', text: "*The digital divide* is said to be the gap between the people who have effective access to digital technology and the people who do not, if the gap tracks circumstances - income, geography, age, ability - rather than choice. In five-year-old words: picture a town where some houses have water pipes and some do not. The houses without pipes are not dry because they chose to be. No pipe ever reached them. The same happens with computers and the internet. A hermit who declines the internet is not on the wrong side of a divide. A village with no cable is." },
  { kind: 'para', text: "Now say it with symbols, because symbols keep the arithmetic honest. Let $W$ be the whole world population. Let $U$ be the set of internet users. The divide is the difference $W - U$. But read it as a question, not just a count. Who is in $W$? Why are they not in $U$? What would move them in? In 2025 the count is $8.2 - 6 = 2.2$ billion people, because the implied world of that report is 8.2 billion. In 2024 it was $8.1 - 5.5 = 2.6$ billion, with 5.5 billion online - that is, 68% of an implied 8.1 billion. Between the two reports the offline count fell by $2.6 - 2.2 = 0.4$ billion. That is real progress. It is also still a very large number." },
  { kind: 'para', text: "For example, read the two reports side by side:" },
  { kind: 'list', marker: 'roman', items: [
    "in 2025, about 6 billion people are online of an implied 8.2 billion - so 2.2 billion are offline, about one person in four;",
    "in 2024, 5.5 billion were online (68%) of an implied 8.1 billion - so 2.6 billion were offline, nearly one person in three;",
    "and between the two reports the offline count fell by 0.4 billion people, while the online share rose from 68% to about three-quarters.",
  ] },
  { kind: 'example', title: "Illustration 1. The ITU 2024 figures put internet use at 93% in high-income countries and 27% in low-income countries. Find the connection gap in percentage points. Also find the offline share of each group.", steps: [
    "Take the two shares as given: $93\\%$ of high-income and $27\\%$ of low-income people use the internet.",
    "Subtract point for point: $93 - 27 = 66$, so the connection gap is 66 percentage points.",
    "Now, read the other side of each share: $100 - 93 = 7$ and $100 - 27 = 73$.",
    "Hence the connection gap is 66 percentage points, and 7% of the high-income world and 73% of the low-income world are still offline. The same gap, seen from the far side.",
  ], answer: '66 percentage points; 7% and 73% offline' },
  { kind: 'callout', tone: 'warn', title: 'Percent versus percentage point', text: "The 2024 shares are 93% and 27%. Their difference is 66 percentage points, not '66 percent'. A percentage is a share of a whole. A **percentage point** is the plain difference between two shares - what you get when you subtract one share from the other. The unit matters. It matters in every exam answer. It matters in every news headline you will ever check." },
  { kind: 'para', text: "Where does the 66 come from? The ITU's 2024 report compared internet use across country-income groups. In high-income countries, 93% of people use the internet. In low-income countries, only 27% do. Subtract point for point: the connection gap is $93 - 27 = 66$ percentage points. Now read the complements too. 7% of the high-income world is offline. 73% of the low-income world is offline. One subtraction, two honest readings. A two-thirds-ish gap in who is included. A mirror-image gap in who is left out." },
  { kind: 'table', caption: 'The two ITU Facts and Figures reports, read side by side. Mind the measures: internet use in 2024, 5G access in 2025 - so the two gaps answer two different questions.', head: ['Quantity', '2024 report', '2025 report'], rows: [
    ['People online', '5.5 billion (68%)', 'about 6 billion (about three-quarters)'],
    ['People offline', '2.6 billion', '2.2 billion'],
    ['Implied world population', '8.1 billion', '8.2 billion'],
    ['Measure compared', 'internet use', '5G access'],
    ['High-income share', '93%', '84%'],
    ['Low-income share', '27%', '4%'],
    ['The gap', '66 points', '80 points'],
  ] },
  { kind: 'para', text: "Now for the newer report, and the sharper number. In 2025 the ITU said that 5G networks cover 55% of the world population. But careful - coverage is not the same as use. Access to 5G stands at 84% in high-income countries. In low-income ones it stands at just 4%. That is an 80-point gap - the widest the pair of reports shows on any measure. And even when people share a network, they do not share it fairly. A typical high-income user generates about 8 times the mobile data of a low-income user. Speed, like connection before it, is now something you can be shut out of." },
  { kind: 'figure', caption: 'Figure 1. The two gaps, drawn to one scale: 5 pixels for every percentage point. The 2024 connection gap in internet use is 66 points. The 2025 gap in 5G access is 80 points. The measures differ, so label them honestly - neither pair of bars is "the" divide on its own.', svg: cf82SvgA },
  { kind: 'para', text: "Read Figure 1 from top to bottom. The upper panel is the 2024 connection gap in internet use: 93 against 27, a 66-point spread. The lower panel is the 2025 gap in 5G access: 84 against 4, an 80-point spread. Both panels share one scale, so your eyes may compare them honestly. The speed gap beats the connection gap by $80 - 66 = 14$ points. And mind the labels. The two gaps measure different things - internet use in one year, 5G access in another. A careless headline that mixes them is not reporting. It is collage." },
  { kind: 'example', title: "Illustration 2. The 2024 report counts 5.5 billion people online of an implied 8.1 billion. The 2025 report counts about 6 billion of 8.2 billion. Find the offline counts in both years, and the fall between them.", steps: [
    "Take the 2024 implied world: $5.5 + 2.6 = 8.1$ billion, and 5.5 billion of them are online.",
    "Subtract: $8.1 - 5.5 = 2.6$ billion offline in 2024.",
    "Now, repeat for 2025: $6 + 2.2 = 8.2$ billion in all, so $8.2 - 6 = 2.2$ billion offline.",
    "Compare the two: $2.6 - 2.2 = 0.4$ billion fewer people offline.",
    "Hence the offline count fell from 2.6 billion to 2.2 billion between the reports - a fall of 0.4 billion.",
  ], answer: '2.6 billion offline in 2024, 2.2 billion in 2025, a fall of 0.4 billion' },
  { kind: 'para', text: "This is why the ITU itself has moved on. It no longer just counts connections. It judges them. The frame is called **meaningful connectivity** - a connection only counts when it truly works for you. It insists that five axes hold together: the connection itself, speed, reliability, affordability and skills. Picture the difference. A shared handset with two bars of signal is connected. Is it meaningfully connected? No. A data plan that costs a tenth of the household income is connected. Is it affordable? No. A user who cannot read the language of the screen has a connection without skills. So the divide is no longer only about whether the cable reaches you. It is about what the connection can do for you once it arrives." },
  { kind: 'para', text: "The stakes are ordinary and enormous at the same time. Homework is set online. Job vacancies are posted online. Government schemes, banking and telemedicine increasingly live online. To be offline in 2026 is to start a hundred small races one step behind. One more axis belongs on the list: ability. The input-output census you met in chapter 2 named your keyboard, mouse and screen. It also named the assistive devices. The screen reader that reads the screen aloud. And the switch that turns one reliable motion into full control. The divide includes ability, and good design answers it. Section 6 returns to this ground with both hands." },
  { kind: 'callout', tone: 'insight', title: 'The divide has moved', text: "A generation ago the digital divide was mostly a yes-or-no question: does the cable reach you? Today the question has steps. How fast? How reliably? At what price? With what skills? And for the newest networks - at all? The 80-point 5G gap sitting on top of the 66-point connection gap is the arithmetic of that shift. The frontier moves faster than the base. And every new technology re-runs the old exclusion one level up." },
  { kind: 'para', text: "We name the divide here, but we do not build its machinery. How does a signal actually travel? The switching, the routing, the cloud it rides - that is the ground of the 'Computer Networks' book on this shelf. That book owns the transport story end to end. This lesson only counts who is on the network, and what their connection is worth. Cross the doorstep in either order. The counting will be waiting here. The cables will be waiting there." },
]

/* ================================================================== */
/* SECTION 2 - WHAT WORK BECOMES: THE 170-92-78 TRIANGLE             */
/* ================================================================== */
const cf82Sec2: Lesson['blocks'] = [
  { kind: 'heading', text: 'What Happens to Work: The 170-92-78 Triangle' },
  { kind: 'para', text: "Now for the oldest fear in the world of machines: the machines will take the jobs. The fear is older than computers. It greeted the power loom. It greeted the tractor. But it has never been easier to feel. So we go to the newest careful evidence, not the loudest opinion. That evidence is the World Economic Forum's Future of Jobs Report 2025. It was published on 7-8 January 2025. It was built from a survey of more than 1,000 employers worldwide, and it projects to 2030. Read its headline as a triangle of three numbers. Why a triangle? Because the three numbers together are the story - and any one of them alone is a weapon for a bad headline." },
  { kind: 'para', text: "By 2030 the report expects 170 million new jobs to be created - about 14% of today's employment. It expects 92 million jobs to be displaced - about 8%. Subtract, and the net change is +78 million jobs. That is growth, not shrinkage. Add, and you meet the **churn** mass: 262 million jobs - 22% of today's jobs touched by the reorganisation, one way or the other. Churn means all the movement together: every job shaken, not only every job lost. Hold all three numbers at once: 170 million gains, 92 million losses, 78 million net. Each number is honest. Only the trio is the truth." },
  { kind: 'equation', latex: '170 - 92 = 78 \\text{ million} \\tag{1}', note: 'The net identity of the WEF Future of Jobs Report 2025: creation minus displacement, in millions of jobs, with the horizon set at 2030.' },
  { kind: 'callout', tone: 'definition', title: 'Automation', text: "*Automation* is said to be the replacement of human effort in a task by machine action, if the machine performs the task without a human in the loop - whether the machine is mechanical, like a loom; programmatic, like a script; or learned, like a model. In five-year-old words: think of a class helper robot. If it sweeps the floor all by itself, with nobody steering it, that is automation. The machine can be mechanical, like a loom. It can be a set of written instructions, like a script. It can be a learned model. Displacement is what automation gets blamed for. Churn is what it measurably does." },
  { kind: 'para', text: "The definition deserves its symbolic restatement, because the report's arithmetic lives inside it. Write $C$ for jobs created. Write $D$ for jobs displaced over the same window. Then the net change is $N = C - D$, and the churn mass is $K = C + D$. For the WEF window the values are $C = 170$ million and $D = 92$ million. So $N = 78$ and $K = 262$. Notice what churn adds to the picture. It counts every job touched, not every job lost. That is why the honest share for 'jobs affected' is the 22% of the churn. That number is far larger than the 8% displaced - and far more useful for planning a career." },
  { kind: 'figure', caption: 'Figure 2. The jobs balance, drawn at one scale: 2.5 pixels for every million jobs. The net bar is truly the difference of the first two bars - drawn, not just claimed - and the bracket marks created minus displaced = net.', svg: cf82SvgD },
  { kind: 'para', text: "Read Figure 2 from top to bottom. The green bar is creation at 170 million. The red bar is displacement at 92 million. The teal bar is the net +78 million. All three share one scale, so your eyes can check the subtraction: the net bar ends exactly where the difference of the first two ends. The shares re-sum as neatly as the masses: $14\% + 8\% = 22\%$ of today's jobs touched. One more ratio belongs beside the triangle. Creation outpaces displacement by $170 : 92$. That is about 1.85 to 1 - nearly two jobs born for every one retired." },
  { kind: 'derivation', title: 'The Jobs Balance Identity', statement: 'From the WEF triangle, derive the net change and the churn mass, and verify both against the reported shares of today\u2019s employment.', steps: [
    { label: 'Take the report lines', formula: 'C = 170,\\quad D = 92', explanation: 'Creation and displacement, in millions of jobs, projected to 2030.' },
    { label: 'Subtract for the net', formula: 'N = C - D = 170 - 92 = 78', explanation: 'The net change in employment is creation minus displacement.' },
    { label: 'Add for the churn', formula: 'K = C + D = 170 + 92 = 262', explanation: 'The churn mass counts every job touched, created or displaced.' },
    { label: 'Check against the shares', formula: '14\\% + 8\\% = 22\\%', explanation: 'The shares of today\u2019s employment re-sum to the churn share. That closes the identity.' },
  ], result: 'The net is $+78$ million jobs and the churn is $262$ million - which is $22\\%$ of today\u2019s employment.' },
  { kind: 'callout', tone: 'theorem', title: 'The jobs balance identity', text: "Take any automation report, over any window. Creation minus displacement equals the net change. Creation plus displacement equals the churn mass. The WEF 2025 instance reads $170 - 92 = 78$ and $170 + 92 = 262$ (millions of jobs, horizon 2030). A headline that quotes any one of the three without the others is not yet a fact. It is a choice." },
  { kind: 'example', title: "Illustration 3. The WEF report expects 170 million jobs created and 92 million displaced by 2030. Work out the creation-to-displacement ratio, to two decimal places.", steps: [
    "Take the pair from the triangle: $C = 170$ million, $D = 92$ million.",
    "Divide creation by displacement: $170 / 92 = 1.8478\\ldots$",
    "Round to two decimal places: $1.85$.",
    "Hence creation outpaces displacement by a ratio of about 1.85 to 1 - roughly two jobs born for every one displaced.",
  ], answer: 'about 1.85 to 1' },
  { kind: 'para', text: "The report's deepest layer is not about jobs. It is about the people holding them. Nearly 40% of the skills that make up a job today will change by 2030. The employer census behind that is a set of five percentages worth carrying. 40% of skills are set to change. 63% of employers cite the skills gap as the top barrier to transformation. 77% plan to upskill their workforce. 41% expect a workforce reduction on account of AI. And 86% expect AI and information processing technologies to transform their business. Read the orderings as carefully as the values. More employers plan upskilling (77%) than cite the barrier (63%). The majority answer to the skills gap is to train, not to despair. And reduction (41%) is a minority view beside transformation (86%): most employers expect AI to change how they work, not to shrink the payroll." },
  { kind: 'table', caption: 'The employer census of the WEF Future of Jobs Report 2025 (published 7-8 January 2025; more than 1,000 employers surveyed), with the horizon set at 2030.', head: ['Employers saying...', 'Share', 'How to read it'], rows: [
    ['Key skills will change', '40%', 'nearly half the toolkit turns over by 2030'],
    ['The skills gap is the top barrier', '63%', 'the complaint most cited - and not the majority'],
    ['Plan to upskill their workforce', '77%', 'more plan training than cite the barrier'],
    ['Expect AI-driven workforce reduction', '41%', 'real, but a minority view'],
    ['Expect AI to transform their business', '86%', 'transformation is the majority view; reduction is not'],
  ] },
  { kind: 'para', text: "Which jobs? The report names its fastest-growing roles, and the top of the list is worth a long look. Big Data Specialists. Fintech Engineers. AI and Machine Learning Specialists - written AI/ML Specialists in the report's own shorthand. And Software Developers. The declining list holds the mirror. Cashiers fall. Administrative assistants fall. And - a genuinely new entry this cycle - graphic designers newly join the declining list. That is a quiet signal that generative tools have reached creative work itself. Neither list is a prophecy about you personally. Both are weather reports for the decade. Read the forecast, and pack accordingly." },
  { kind: 'example', title: 'Illustration 4. The report calls the 92 million displaced jobs 8% of today\u2019s employment, and the 170 million created jobs 14%. Recover both implied bases, then read the rounding story.', steps: [
    "Set up the proportion: amount = share x base. So base = amount / share.",
    "Recover the displacement base: $92 / 0.08 = 1150$ million jobs.",
    "Now, the creation base: $170 / 0.14 = 1214$ million (nearest whole).",
    "Check with the churn: $262 / 0.22 = 1191$ million, sitting between the two.",
    "Hence the implied bases bracket today's employment - 1150 to 1214 million. That is an honest rounding story hiding in the reported percentages, not a contradiction in the report.",
  ], answer: '1150 million from displacement, 1214 million from creation' },
  { kind: 'para', text: "So here is the honest headline, in one line: the jobs move more than they vanish. For the whole economy together, the 170-92-78 triangle is a growth story. The net is positive, and the ratio is 1.85. But for the one cashier, administrator or designer on the declining list, the displacement is not a statistic. It is a career. The honest response to that tension is the churn's other face. 22% of jobs touched means 22% of chances to move early rather than late. The individual risk is real. The aggregate is growth. A truthful account of automation holds both sentences at once - and so will you, in every argument you ever have about it." },
  { kind: 'callout', tone: 'warn', title: 'Reading the 92 million alone', text: "A headline that says 'automation will destroy 92 million jobs' has quoted a real number and told half a truth. Same report. Same page. Same projection: 170 million created, net +78 million. When you check any claim about automation, ask for the triangle - created, displaced, net. Treat any one-number answer as incomplete, whatever its politics." },
  { kind: 'para', text: "What does the triangle ask of a student? Exactly what the census says employers plan: upskilling, done deliberately and started early. Upskilling just means learning new skills on purpose, before you need them. The machinery of this book is the vocabulary that every growing role on that list assumes. How data is represented. How programs run. How networks move. How systems are secured. You do not need to become a Big Data Specialist this year. You need to not be surprised by one. The next section names the technology at the centre of all five census numbers. 'AI' deserves better than to stay a three-letter fog." },
]

/* ================================================================== */
/* SECTION 3 - WHAT AI ACTUALLY IS: THE MILESTONE LADDER              */
/* ================================================================== */
const cf82Sec3: Lesson['blocks'] = [
  { kind: 'heading', text: 'What AI Really Is: The Milestone Ladder' },
  { kind: 'para', text: "The newest number in the jobs census - 86% of employers expecting AI to transform their business - forces the question this section answers honestly: what is AI? Not the film version. Not the fear version. Not the marketing version. The quickest honest answer is a ladder of six dated milestones, retold in our own words, with every date pinned. The ladder ends exactly where your shelf's AI family begins. That is why this lesson is called the doorstep." },
  { kind: 'callout', tone: 'historical', title: 'The ladder, 1950 to 2022 - our own retelling', text: "Climb it slowly. In 1950 Alan Turing published 'Computing Machinery and Intelligence' and asked whether a machine could think. His test was the imitation game: not 'can it think?' but 'can it pass as a thinker?'. In 1956 a summer workshop at Dartmouth College gave the young field its name: **artificial intelligence**. In 1966 Joseph Weizenbaum's ELIZA played a therapist by rearranging your own words back at you. People reportedly confided in it. But that story is a legend of the field - often repeated, thinly sourced - so we tell it only as a legend. In 1997 IBM's Deep Blue beat the reigning world champion Garry Kasparov at chess. In June 2017 eight authors at Google published 'Attention Is All You Need' - the paper that introduced the **Transformer** architecture. And on 30 November 2022 OpenAI launched ChatGPT: the public's first mass conversation with a **large language model**." },
  { kind: 'para', text: "Walk up the ladder and mind the gaps, because the gaps are the lesson. Turing's paper to the Dartmouth workshop: $1956 - 1950 = 6$ years, from a question to a name. Dartmouth to ELIZA: $1966 - 1956 = 10$ years, from a name to a first illusion. ELIZA to Deep Blue: $1997 - 1966 = 31$ years - the longest quiet stretch on the ladder, decades in which the field's promise outran its machines. Deep Blue to the Transformer: $2017 - 1997 = 20$ years. And the Transformer to ChatGPT: $2022 - 2017 = 5$ years, the shortest big gap of all. See the pattern? The rungs are getting closer together. Whatever else that means, it means the habit of checking dates is now a life skill." },
  { kind: 'figure', caption: 'Figure 3. The milestone ladder on a straight 1950-2022 axis: 660 pixels for 72 years. Each label wears the colour of its dot, and the gaps of 6, 10, 31, 20 and 5 years sit between the years they measure.', svg: cf82SvgB },
  { kind: 'table', caption: 'The milestone ladder - our own retelling, with the dates pinned. The gaps are worked out from the years, not quoted.', head: ['Year', 'Milestone', 'Gap from previous'], rows: [
    ['1950', 'Turing publishes Computing Machinery and Intelligence - the imitation game', '-'],
    ['1956', 'the Dartmouth workshop coins artificial intelligence', '6 years'],
    ['1966', 'ELIZA, the first chatbot illusion', '10 years'],
    ['1997', 'Deep Blue beats Garry Kasparov', '31 years'],
    ['2017', 'Attention Is All You Need - the Transformer, eight authors at Google', '20 years'],
    ['2022', 'ChatGPT launches on 30 November 2022', '5 years'],
  ] },
  { kind: 'example', title: 'Illustration 5. The ladder\u2019s milestones fall in 1950, 1956, 1966, 1997, 2017 and 2022. Work out each gap, then the full span.', steps: [
    "List the years in order: 1950, 1956, 1966, 1997, 2017, 2022.",
    "Subtract consecutive pairs: $1956-1950=6$, $1966-1956=10$, $1997-1966=31$, $2017-1997=20$, $2022-2017=5$.",
    "Sum the gaps: $6+10+31+20+5 = 72$.",
    "Check against the span: $2022 - 1950 = 72$ - the gaps tile it exactly.",
    "Hence the gaps are 6, 10, 31, 20 and 5 years across a 72-year span - no years unaccounted for.",
  ], answer: 'gaps of 6, 10, 31, 20 and 5 years across a 72-year span' },
  { kind: 'para', text: "Add the rungs and you measure an era. The five gaps tile the span exactly - $6 + 10 + 31 + 20 + 5 = 72 = 2022 - 1950$. And the era you actually live in is shorter than you think. From 30 November 2022 to 2026 is 4 years of the public large-language-model era. That is long enough to reorganise homework and hiring. It is short enough that most adults remember the before. ChatGPT reached a reported 100 million users within two months of launch. That figure is a UBS estimate - widely reported, and never a census. We label it as what it is. Estimates are not censuses, and honest numbers say which they are." },
  { kind: 'callout', tone: 'definition', title: 'Token', text: "*A token* is said to be a sub-word unit of text - a word, a piece of a word, or a punctuation mark - if it is one of the units a language model reads and emits. In five-year-old words: a model does not read words the way you do. It chops them into small pieces, like cutting a sandwich into bites. One bite is one token. And every prediction the model makes is a guess about the next bite." },
  { kind: 'para', text: "Now say the mechanism in symbols. A text is a row of tokens $x_1, x_2, \\ldots, x_n$. At every step the model's job is to score the next token $x_{n+1}$. It gives a probability to every candidate in its vocabulary. One is chosen. Then the process repeats. For example," },
  { kind: 'equation', latex: 'P(x_{n+1} \\mid x_1, x_2, \\ldots, x_n) \\tag{2}', note: 'The whole engine of a large language model in one line: the conditional distribution of the next token given the tokens so far - nothing more, and nothing less.' },
  { kind: 'list', marker: 'roman', items: [
    "the phrase 'The cat sat on the' may continue with 'mat' - the model scores the candidates and picks by probability, not by belief;",
    "a rare word such as 'unfriendliness' splits into sub-word pieces - tokens need not be whole words, and that is how the vocabulary stays finite;",
    "and the same little contest runs token after token, so a long answer is a chain of small predictions, not one grand plan.",
  ] },
  { kind: 'example', title: 'Illustration 6. After the words \u2018The cat sat on the\u2019, a toy model scores the next token like this: mat 0.62, rug 0.21, floor 0.09, roof 0.05, moon 0.03. Check the contest, then declare the winner.', steps: [
    "Check the scores sum to one: $0.62 + 0.21 + 0.09 + 0.05 + 0.03 = 1.00$.",
    "Find the maximum: $0.62$, sitting on the token 'mat'.",
    "So, the model's next token is 'mat', completing 'the mat'.",
    "Hence the model predicts 'mat' with probability 0.62 - a probability contest, not a fact lookup.",
  ], answer: 'mat, with probability 0.62' },
  { kind: 'para', text: "Say it plainly, because the plain version is the honest one. A large language model predicts the next token. That is the whole of it. No mysticism. No little person inside. No ghost reached down the wire. Everything you have watched it do - draft an essay, explain a theorem, write a poem - is a chain of next-token predictions. Each one is guided by patterns absorbed from training text. The wonder is real. So is the limit: nothing in the mechanism checks the output against the world. A model can be fluent and wrong in the same sentence. Fluency is what it practises. Truth is not something it can check." },
  { kind: 'callout', tone: 'insight', title: 'Prediction is not truth', text: "An LLM is a probability engine over tokens. When it is right, it is right the way a well-read friend is right - pattern-matching that lands. When it is wrong, it is wrong fluently, because nothing in the machinery enforces truth. Keep this sentence in your pocket: prediction is not truth. The next section turns it into a checklist." },
  { kind: 'algorithm', title: 'The honest AI-claim check', lines: [
    { code: 'READ the claim in full before reacting.', note: 'Fluency rushes you; reading slowly is the first defence.' },
    { code: 'ASK who produced it and when.', note: 'A source and a date anchor everything that follows.' },
    { code: 'DATE-CHECK it against the training-data cutoff.', note: 'Claims about anything recent may come from an old snapshot.' },
    { code: 'TRACE every number to a named source.', note: 'A number without a home is a rumour wearing digits.' },
    { code: 'TEST for hallucination: verify it elsewhere.', note: 'One independent source outside the model, minimum.' },
    { code: 'NAME the limit that applies, then decide.', note: 'Hallucination, cutoff, bias, or understanding - say which.' },
    { code: 'RECORD what you verified, and move on.', note: 'A saved source beats a remembered one, every time.' },
  ], note: 'Runs in under a minute on any claim that matters; the four limits of Section 4 are its vocabulary.' },
  { kind: 'para', text: "This lesson is the doorstep of the AI family on this shelf, so end the section with the map. Climb the family in order. Artificial Intelligence: the big umbrella the Dartmouth workshop named in 1956. Machine Learning: the art of learning patterns from data instead of being told them. Deep Learning: the many-layered method that made it powerful. Natural Language Processing: the language face, the one you just met as tokens. Computer Vision: the seeing face. Generative AI: the creating face. And large language models - LLMs - the token predictors you can now describe exactly. Seven rungs, and each owns a book one page-turn away. What attacks these systems, and what defends them, is the ground of the 'Cybersecurity' book on this shelf. This chapter hands you the citizen's share. The sentry's share waits in that book." },
]

/* ================================================================== */
/* SECTION 4 - THE HONESTY CENSUS: FOUR LIMITS OF AN LLM             */
/* ================================================================== */
const cf82Sec4: Lesson['blocks'] = [
  { kind: 'heading', text: 'The Honesty Census: Four Limits of an LLM' },
  { kind: 'para', text: "Every honest technology lesson ends with the limits, because the limits are part of the definition. Our own census of a large language model's limits has exactly four entries. Each one earns its place with a failure you can check yourself - no inside knowledge needed, no permission asked. Learn them as a checklist. Run the checklist on every claim an AI makes to you. Do that, and you will be safer than most professionals were in the first year of the public era." },
  { kind: 'callout', tone: 'definition', title: 'Hallucination', text: "*Hallucination* is said to be the output of a language model that is fluent, confident and false - a citation that does not exist, a date that never happened, a statute misquoted - if the falsity is not a bug in the machinery but a direct consequence of prediction: the model completes the pattern, and the pattern has no obligation to be true. In five-year-old words: the model tells a wrong thing in a very sure voice. It is like a friend who never says 'I don't know'. He invents an answer, and it sounds lovely. He is not lying on purpose. He is guessing in perfect grammar." },
  { kind: 'para', text: "Hallucination is neither rare nor subtle once you look. Ask a model for a reading list. You may get three real books and one invented one, with a plausible author and a plausible year. Ask for a source. You may get a citation whose every word sounds right, and whose page does not exist. The fluent packaging is exactly why this limit is dangerous. The wrong answer arrives dressed like the right one - same grammar, same confidence. The remedy never changes: verify against a source that lives outside the model. And the remedy is cheap whenever the stakes are real." },
  { kind: 'callout', tone: 'definition', title: 'Training-data cutoff', text: "*Training-data cutoff* is said to be the date after which a model's training snapshot stops, if answers about later events are predictions from an old world however confident they sound. In five-year-old words: the model read every book it owns, and then stopped reading on one particular day. It answers questions about the world after that day using old news. The world moved on. The model did not." },
  { kind: 'para', text: "The cutoff explains a whole family of quiet failures. The model recommends a restaurant that closed. It quotes a fee that changed. It follows a syllabus that was revised. Nothing is 'wrong' inside the machinery - the model faithfully reports the patterns of its snapshot - but the answer is stale. And stale can cost as much as false. The remedy is to date the claim. Ask any AI tool when its knowledge ends. Then treat everything time-sensitive through that lens, exactly as you would check the edition of a printed book." },
  { kind: 'callout', tone: 'definition', title: 'Bias', text: "*Bias* is said to be a systematic skew in a model's output, inherited from the training data, if the skew picks out a group - a gender, a language, a region - and answers about or for that group less well than for the rest. In five-year-old words: the model learned from books, and the books did not treat everyone fairly. So the model repeats the unfairness without meaning to. It does not hold opinions. It amplifies patterns - and the patterns were partial." },
  { kind: 'para', text: "Bias shows up quietly. A name that never gets the job in made-up profiles. A language answered less well than English. A default person who is always the same kind of person. The mechanism is not malice. It is inheritance. The data was skewed, the model learned the skew, and the skew ships at scale. The remedy is to ask who is missing from the answer. And whenever the stakes are human rather than mechanical, sample more than one source." },
  { kind: 'callout', tone: 'definition', title: 'No guaranteed understanding', text: "An LLM is said to have *no guaranteed understanding* because nothing in the mechanism checks its output against the world: it scores continuations. In five-year-old words: the model plays a game of 'what word comes next?' very well. It never checks its answer against the real world. Understanding would mean it could stand behind its answer when you ask 'why?'. Prediction only means the answer is the statistically likely one." },
  { kind: 'para', text: "Run the four together and you have the checklist board. For any AI claim, ask four tiny questions. Is it verifiable? That is the hallucination check. Is it current? That is the cutoff check. Is it fair? That is the bias check. Does it survive re-derivation? That is the understanding check. Exercise 9 draws the board, and the algorithm of Section 3 is its procedure. Note what the census is not. It is not a case against these tools. Used with checks, they are the best drafting and explanation assistants ever shipped - patient, tireless and widely read. The census is the user manual for trusting them safely, and it fits in four lines." },
  { kind: 'callout', tone: 'warn', title: 'Fluent is not true', text: "The single most expensive mistake of the LLM era is believing a sentence because it reads well. Fluency is the product. Truth is a bonus. When the claim matters - money, health, exams, law - verify it outside the model. Every time. And name the limit that applied while you did it." },
  { kind: 'table', caption: 'Our own honesty census: the four limits of an LLM, each with its plain meaning and its working remedy.', head: ['Limit', 'What it means', 'What to do'], rows: [
    ['Hallucination', 'fluent but false output', 'verify against a named source'],
    ['Training-data cutoff', 'the world moved on after the snapshot', 'check dates; ask for sources'],
    ['Bias', 'patterns inherited from data', 'ask who is missing; sample widely'],
    ['No guaranteed understanding', 'prediction is not truth', 're-derive anything that matters'],
  ] },
  { kind: 'para', text: "One more habit completes the census, and it is the smallest. Say which limit applied. 'The model hallucinated the fee' is a sentence you can check. 'AI is bad' is not. Precision about failure is a courtesy to the next reader, and a discipline for yourself. It is also exactly the register an examiner rewards when a question asks about the limitations of artificial intelligence." },
]

/* ================================================================== */
/* SECTION 5 - WHAT THE MACHINE LEAVES BEHIND: E-WASTE                */
/* ================================================================== */
const cf82Sec5: Lesson['blocks'] = [
  { kind: 'heading', text: 'What the Machine Leaves Behind: E-Waste' },
  { kind: 'para', text: "Every question so far was about people using the machine. This one is about the machine after its useful life. Where do old machines go? The Global E-waste Monitor 2024 - published by UNITAR and the ITU together - counts the world's thrown-away electrical and electronic equipment. Its headline is a record: 62 Mt of e-waste generated in 2022. That is sixty-two million tonnes. Dead phones. Retired laptops. Fridges, cables, screens, toys. The physical bill of the digital world, weighed. Behind the total sits a trend just as important. Generation is rising while documented collection crawls. The Monitor says it in one line: documented recycling rises five times slower than generation." },
  { kind: 'callout', tone: 'definition', title: 'E-waste', text: "*E-waste* is said to be any discarded item with a plug or a battery, if its route out of use is disposal rather than reuse or recycling. In five-year-old words: if it has a plug or a battery and you threw it away, it is e-waste. A broken battery toy counts. So does a dead fridge. The 2022 global total is 62 Mt. Of that, only 22.3% was formally collected and recycled." },
  { kind: 'para', text: "Now make the number human. Spread 62 Mt over the whole world. The Monitor's per-capita figure is 7.8 kg per person per year. Every person. Every year. New-born to elder. Run the arithmetic backwards and it implies a 2022 population of about 7.95 billion - sixty-two billion kilograms divided by 7.8 kilograms each. Now run it small. 7.8 kg a year is about 0.15 kg a week. That is roughly the weight of a small phone, thrown away on your behalf, every single week. Totals numb the mind. Per-person figures do not. That is why honest reporting carries both." },
  { kind: 'example', title: 'Illustration 7. Per-capita e-waste generation is 7.8 kg per person per year. Say it per week, per person.', steps: [
    "Take the yearly figure: $7.8$ kg per person.",
    "Divide by the weeks in a year: $7.8 / 52 = 0.15$ kg (2 dp).",
    "Sense-check the size: about 150 grams a week, per person, every week - a small phone's worth.",
    "Hence each person's share is about 0.15 kg per week.",
  ], answer: 'about 0.15 kg per person per week' },
  { kind: 'para', text: "Now the uncomfortable share. Of the 62 Mt, only 22.3% - 13.8 Mt - was formally collected and recycled. The rest, 77.7% - 48.2 Mt - was not. It was landfilled, burned, hoarded in drawers, or taken apart informally. Under a quarter of the mountain is handled. Over three-quarters is loose. Say the shape plainly, without scare prose. The collection system exists. It reaches less than a quarter of what flows through it. And the flow itself grows faster than the system that should catch it." },
  { kind: 'equation', latex: '13.8 + 48.2 = 62 \\text{ Mt} \\tag{3}', note: 'The 2022 partition: the 13.8 Mt formally collected plus the 48.2 Mt uncollected adds back up to the 62 Mt total.' },
  { kind: 'figure', caption: 'Figure 4. The 62-Mt flow at one scale: 6 pixels for every Mt. The 2022 bar splits into 13.8 Mt collected (green) and 48.2 Mt uncollected (red). The 34.1 Mt 2010 baseline and the 82 Mt 2030 projection are drawn on the same ruler, so all three totals can be compared by eye.', svg: cf82SvgC },
  { kind: 'para', text: "Read Figure 4 from top to bottom. The middle bar is 2022, split green for the 13.8 Mt collected and red for the 48.2 Mt uncollected. Below it sits the implied 2010 baseline of 34.1 Mt. Why 'implied'? Because the Monitor reports growth of 82% since 2010, and $62 / 1.82 = 34.1$ recovers the base instead of quoting it. Above it sits the projection: 82 Mt by 2030, a further 32% rise on the current trend. Check it: $62 \\times 1.32 = 81.84$, which rounds to 82. Every arrow on the figure points up. The recycling share, meanwhile, stays flat. That is the arithmetic of a system being outrun." },
  { kind: 'derivation', title: 'The E-Waste Partition', statement: 'From the 2022 total of 62 Mt and the collected share of 22.3%, work out both masses, then verify the partition.', steps: [
    { label: 'Take the total', formula: 'T = 62 \\text{ Mt}', explanation: 'The record 2022 generation figure of the Global E-waste Monitor 2024.' },
    { label: 'Apply the collected share', formula: '0.223 \\times 62 = 13.8', explanation: 'The formally collected and recycled mass, to one decimal place.' },
    { label: 'Apply the complement', formula: '0.777 \\times 62 = 48.2', explanation: 'The uncollected mass, since $22.3\\% + 77.7\\% = 100\\%$.' },
    { label: 'Re-sum as a check', formula: '13.8 + 48.2 = 62', explanation: 'The two masses add back up to the total, closing the partition.' },
  ], result: 'Of the $62$ Mt generated in 2022, $13.8$ Mt was formally collected and $48.2$ Mt was not.' },
  { kind: 'derivation', title: 'The Implied 2010 Baseline', statement: 'Generation is up 82% from 2010. Find the 2010 total from the 62 Mt of 2022, then check that the growth closes.', steps: [
    { label: 'Read the growth as a factor', formula: '62 = 1.82 \\times T_{2010}', explanation: 'Up 82% means 2022 stands at 182% of 2010.' },
    { label: 'Divide to recover the base', formula: 'T_{2010} = 62 / 1.82 = 34.1', explanation: 'The implied 2010 baseline, to one decimal place.' },
    { label: 'Verify the growth', formula: '(62/34.1 - 1) \\times 100 = 82\\%', explanation: 'Rounded to the nearest whole percent, the growth closes exactly.' },
  ], result: 'The implied 2010 baseline is $34.1$ Mt, and the growth to 2022 rounds to $82\\%$.' },
  { kind: 'example', title: 'Illustration 8. The Global E-waste Monitor 2024 records 62 Mt of e-waste in 2022. Of that, 22.3% was formally collected and recycled. Find both masses.', steps: [
    "Take the total: $62$ Mt.",
    "Collected: $0.223 \\times 62 = 13.8$ Mt (1 dp).",
    "Now, uncollected: $0.777 \\times 62 = 48.2$ Mt (1 dp).",
    "Re-sum as a check: $13.8 + 48.2 = 62$ Mt.",
    "Hence 13.8 Mt was collected and 48.2 Mt was not.",
  ], answer: '13.8 Mt collected, 48.2 Mt uncollected' },
  { kind: 'example', title: 'Illustration 9. Generation is up 82% from 2010. Find the implied 2010 baseline from the 62 Mt of 2022, and check that the growth closes.', steps: [
    "Read the growth: 2022 is $182\\%$ of 2010, a factor of $1.82$.",
    "Divide: $62 / 1.82 = 34.1$ Mt (1 dp).",
    "Verify: $(62 / 34.1 - 1) \\times 100 = 82\\%$ (nearest whole).",
    "Hence the implied 2010 baseline is about 34.1 Mt, and the 82% growth closes exactly.",
  ], answer: 'about 34.1 Mt in 2010' },
  { kind: 'example', title: 'Illustration 10. The Monitor projects 82 Mt of e-waste by 2030 - a 32% rise from 2022. Verify the arithmetic, then stretch it: at the 2022 uncollected share of 77.7%, how much would be uncollected in 2030?', steps: [
    "Grow the total: $62 \\times 1.32 = 81.84$, which rounds to 82 Mt.",
    "Check the percent the other way: $(82 / 62 - 1) \\times 100 = 32\\%$ (nearest whole).",
    "Now, apply the uncollected share: $0.777 \\times 82 = 63.7$ Mt (1 dp).",
    "Hence 2030 points to 82 Mt in all, with 63.7 Mt uncollected at the 2022 rate - our own extension, labelled as such.",
  ], answer: '82 Mt total, 63.7 Mt uncollected' },
  { kind: 'table', caption: 'The 2022 ledger of the Global E-waste Monitor 2024 (UNITAR and ITU), with the recovered 2010 baseline and the 2030 projection - every row a pinned figure.', head: ['Quantity', 'Value', 'Note'], rows: [
    ['Generation in 2022', '62 Mt', 'a record'],
    ['Per capita', '7.8 kg per person per year', 'implied population about 7.95 billion'],
    ['Formally collected and recycled', '22.3% = 13.8 Mt', 'under a quarter'],
    ['Uncollected', '77.7% = 48.2 Mt', 'the larger share'],
    ['Implied 2010 baseline', '34.1 Mt', 'recovered as 62 / 1.82'],
    ['Growth 2010 to 2022', '+82%', 'sharp, and steady'],
    ['Projection for 2030', '82 Mt (+32%)', 'on the current trend'],
    ['Documented recycling', 'rises five times slower than generation', 'the core problem'],
  ] },
  { kind: 'para', text: "What is inside the mountain? Both halves of one honest sentence: metals worth recovering, and toxins worth containing. The metals include copper, gold and silver. A discarded circuit board is richer in gold, tonne for tonne, than most ore dug from the ground. That is why **urban mining** - digging old gadgets for metal instead of digging rock - is a serious phrase. The toxins include lead and mercury. They are safe enough while the device is whole. They turn hazardous when it is burned or broken apart informally, as too much of the uncollected 77.7% is. Neither half licenses panic, and neither licenses shrugging. The same object is an urban mine and a hazard. The difference between the two outcomes is the collection system - the one that currently reaches less than a quarter of the flow." },
  { kind: 'para', text: "The remedy has a pinned order, and the order is the lesson. Reduce. Then reuse. Then recycle. Reduce - not buying, or buying less machine - comes first. Why? Because what is never made never needs processing. Reuse - repairing, passing on, repurposing - comes second. Think of a toy-mending circle: a mended toy skips both the bin and the factory. Reuse extends the embedded life without re-smelting it. Recycle - recovering the material - comes third, because it is the honest last resort. Better than landfill, yes. But still an industrial process with its own bill. The ladder is written reduce > reuse > recycle. Every rung you climb leaves less work for the rungs below." },
  { kind: 'para', text: "For example, take one dying phone and walk it down the ladder:" },
  { kind: 'list', marker: 'roman', items: [
    "reduce: ask whether the new model changes anything you actually do. If not, keep the old one - and the 62 Mt grows a little less;",
    "reuse: pass the working phone on, or mend the cracked screen and keep it serving - its copper and gold stay out of the mountain for years more;",
    "recycle: hand the truly dead phone to a certified collector, so its metals and its toxins part ways properly, not informally.",
  ] },
  { kind: 'para', text: "The last word belongs to design, because the ladder is easier to climb when products are built for it. Repairability. Long software support. Standard chargers. Modular batteries. Each one is reduce and reuse, engineered into the object before you ever touch it. Even software matters here. A device that keeps receiving updates stays useful. The update and file-system machinery that keeps a platform alive is the ground of the 'Operating Systems' book on this shelf. And the industry's own slogan squeezes the whole ladder into one line: the greenest device is the one you already own." },
  { kind: 'callout', tone: 'insight', title: 'The greenest device', text: "The 3-R ladder is not a slogan. It is an ordering with arithmetic behind it. Making a new device costs far more material and energy than years of charging one. So reduce dominates recycle the way 170 dominates 92 in the jobs triangle. Order your habits the way the ladder orders its rungs. Let recycling catch only what cannot be avoided." },
]

/* ================================================================== */
/* SECTION 6 - DIGITAL CITIZENSHIP: NETIQUETTE, FOOTPRINTS AND ACCESS  */
/* ================================================================== */
const cf82Sec6: Lesson['blocks'] = [
  { kind: 'heading', text: 'Digital Citizenship: Netiquette, Footprints and Access' },
  { kind: 'para', text: "The divide, the jobs triangle, the milestone ladder and the waste mountain are all questions about the machine's place in society. This closing subject turns the lens around. Now we ask about society's place in the machine. **Digital citizenship** is the name for the habits of using the networked machine well - towards other people, towards their data, and towards your own future self. The ground here is the NCERT Class XI Informatics Practices chapter 'Societal Impacts'. It organises exactly this territory: **netiquette** for net surfing and social media, the **digital footprint**, and the data-protection instincts that keep both manageable. You built the security machinery in Lesson 8.1. This section is the conduct that runs on top of it. It leans on the footprint arithmetic you met in Lesson 7.3, when you learned to manage and protect your digital space." },
  { kind: 'callout', tone: 'definition', title: 'Netiquette', text: "*Netiquette* is said to be the etiquette of online conduct - the conventions of courtesy for net surfing and for social media - if it carries over the manners of a face-to-face conversation into a medium that strips away tone, face and consequence. In five-year-old words: it is good manners, but for the internet. The word is a portmanteau - a suitcase word - made of net and etiquette. And the whole rule is easy to hold: write as though the reader is standing in front of you. One day they will be." },
  { kind: 'para', text: "Netiquette for net surfing is mostly reading discipline. Lurk before you post - that means read quietly first. Read the thread. Read the FAQ. Read the room. Only then add your voice. Quote only the part you answer, so the reader can follow without endless scrolling. Credit what you did not write - a link is cheaper than an apology. And argue with the claim, never the person. Attacking the person is as rude online as it is in a classroom, and it persuades nobody in either place." },
  { kind: 'para', text: "Netiquette for social media adds the audience problem. A post written for friends is read by strangers, screenshots and algorithms. The internet has no tone of voice. That is why irony travels badly and anger travels fast. The working rules are old ones wearing new clothes. Do not type in capitals - it reads as shouting. Do not forward a private message without permission. Do not tag people in photographs they would not choose. And never post about someone else what you would not want posted about you. None of this is law. All of it is the difference between a community and a crowd." },
  { kind: 'list', marker: 'roman', items: [
    "read the whole thread before replying - the answer may already be there, and the correction may be yours to receive;",
    "quote only what you answer, and credit what you did not write;",
    "argue with the claim, not the person - and say plainly when you were wrong;",
    "keep private things private: one screenshot outlives a thousand deletions;",
    "and write as though the reader is standing in front of you, because the medium strips everything but your words.",
  ] },
  { kind: 'para', text: "Now the footprint, which Lesson 7.3 introduced and this lesson sets in society. Your digital footprint is the trail you leave behind in the networked world. It has two halves, and they must never be confused. The active footprint is what you post: your photographs, your reviews, your comments, your profile. Everything you typed or uploaded on purpose. The passive footprint is what is collected about you. The location log your phone keeps. The list of apps you install. The browsing history your browser records. The advertising profile assembled from all of it. Everything that piles up whether or not you posted a single word." },
  { kind: 'equation', latex: 'F = F_{\\text{active}} + F_{\\text{passive}} \\tag{4}', note: 'A footprint splits cleanly: the active half is what you post, and the passive half is what is collected about you. Neither deletes the other. The passive half needs no posting at all.' },
  { kind: 'callout', tone: 'definition', title: 'Digital footprint', text: "*A digital footprint* is said to be the total trail of data a person leaves in networked systems, if it is read as the sum of an active part - what you post deliberately - and a passive part - what is collected about you as a by-product of using the systems. In five-year-old words: it is like footprints in wet cement. What you press in on purpose is the active part. What the cement records about you anyway - your shoe, your weight, your path - is the passive part. You control the active part at the keyboard. The passive part piles up by default, and shrinks only through deliberate settings." },
  { kind: 'example', title: 'Illustration 11. Sort each artefact into active or passive footprint: (i) a restaurant review you wrote; (ii) the list of apps on your phone held by an app store; (iii) a caption you typed under a photograph; (iv) the location log kept by a maps service; (v) the advertising profile built from your browsing.', steps: [
    "Recall the split: active is what you post, passive is what is collected about you.",
    "The review and the caption were typed by you, on purpose, for an audience - both are active.",
    "The app list, the location log and the advertising profile are compiled as by-products, without your typing - all three are passive.",
    "Hence (i) and (iii) are active; (ii), (iv) and (v) are passive - five artefacts, two kinds, one habit of asking who did the typing.",
  ], answer: 'active: the review and the caption; passive: the app list, the location log and the ad profile' },
  { kind: 'para', text: "The passive half is where the data-protection instincts of Lesson 8.1 earn their keep. Grant the least data that makes the app work. Revoke what you no longer use. Read permission requests as questions, not clicks. A torch app has no business knowing your location. Prefer services that let you export and delete your data. Check the settings you can find. Accept that some collection is the price of the service - but make that trade on purpose, not by default. Because the default is always to collect." },
  { kind: 'example', title: 'Illustration 12. A student posts 3 times a week on social media and keeps the account through 4 years of school. Roughly how many posts build the active footprint - and why does the passive footprint need no such count?', steps: [
    "Take the weekly rate: $3$ posts a week.",
    "Scale to a year: $3 \\times 52 = 156$ posts.",
    "Now, over 4 years: $156 \\times 4 = 624$ posts.",
    "Hence about 624 posts - while the passive footprint needs no count, because it accrues whether or not you post at all.",
  ], answer: 'about 624 posts; the passive half needs no count' },
  { kind: 'para', text: "One more axis of citizenship is easy to forget, because it is about other people's access rather than your own. The input-output census of chapter 2 named your keyboard, mouse and screen. It also named the assistive devices. The screen reader that speaks the screen aloud for a blind user. And the switch that turns one reliable motion into full control for a user who cannot use a keyboard. Accessibility is the divide's quietest face, and design answers it. Captions on video. Alt text on images. Enough colour contrast. Pages that work from the keyboard alone. Writing alt text on a photograph is netiquette's cousin - a small courtesy that includes someone the default would have left out." },
  { kind: 'table', caption: 'Six habits of digital citizenship, each with the harm it quietly prevents. Learn them once, and they run on their own.', head: ['Habit', 'In practice', 'What it prevents'], rows: [
    ['Read before posting', 'check the thread, the facts and the tone', 'repetition, pile-ons and public error'],
    ['Quote and credit', 'cite what you did not write', 'plagiarism and stolen arguments'],
    ['Argue with claims', 'attack the reasoning, never the person', 'flame wars and drowned discussions'],
    ['Guard the passive half', 'least data, revoked permissions', 'profiles you never approved'],
    ['Write accessibly', 'alt text, captions, contrast', 'readers the default excludes'],
    ['Post for your future self', 'assume permanence before sending', 'the delete-key that arrives too late'],
  ] },
  { kind: 'callout', tone: 'insight', title: 'Citizenship is the cheapest security', text: "Every habit in the table above doubles as a security control. Reading before clicking blunts phishing. Guarding permissions blunts data harvest. Assuming permanence blunts the impulsive post that an attacker quotes back at you. The security book on this shelf teaches the machinery. Citizenship is the free layer that runs on attention alone." },
]

/* ================================================================== */
/* SECTION 7 - THE DOORSTEP: WHERE THE SHELF GOES NEXT                 */
/* ================================================================== */
const cf82Sec7: Lesson['blocks'] = [
  { kind: 'heading', text: 'The Doorstep: Where the Shelf Goes Next' },
  { kind: 'para', text: "Chapter 8 is called 'The Synthesis and the Doorstep', and this lesson is the doorstep itself. Lesson 8.1 assembled the whole machine one last time - input, processing, storage, output, network, security. This lesson set the machine into its world. What remains is to point at the door. The AI family waits on the other side: seven books on this shelf. The words you have just collected are the ticket: divide, churn, token, prediction, the four limits, the 3-R ladder. Walk in with those words, and the first chapter of any of them will read like revision, not revelation." },
  { kind: 'list', marker: 'roman', items: [
    "Artificial Intelligence - the big umbrella the Dartmouth workshop named in 1956: making machines do things that need intelligence when we do them;",
    "Machine Learning - the art of learning patterns from data instead of being told them outright;",
    "Deep Learning - the many-layered method that made machine learning powerful enough to matter;",
    "Natural Language Processing - the language face, the discipline of tokens that you met as a next-token contest;",
    "Computer Vision - the seeing face, images where NLP has words;",
    "Generative AI - the creating face: tools that produce text, images and code rather than only judging them;",
    "and large language models - LLMs - the token predictors you can now describe exactly, limits and all.",
  ] },
  { kind: 'para', text: "Read that ladder from the bottom up. Can you see how each rung inherits the one below it? An LLM is generative AI applied to language. Generative AI is built on deep learning. Deep learning is a species of machine learning. And machine learning is one way - the currently fashionable way - of pursuing artificial intelligence. The names are nested, not competing. Knowing the nesting is half of technological literacy. The other half you already own: the habit of asking what the system actually does, on what data, checked against which source." },
  { kind: 'para', text: "The doorstep also points backwards, and that is the synthesis half of the chapter title. Every book on the AI shelf assumes the machine you now understand. Numbers in binary. Programs as stored instructions. Memory and its hierarchies. Files and their formats. Networks and their delays. The threat model that makes security non-optional. 'Operating Systems' owns the file-system machinery that keeps platforms alive long enough to matter. 'Computer Networks' owns the cloud transport that carries every modern model's traffic. 'Cybersecurity' owns the full threat theory that our one-lesson census could only sample. You have earned the prerequisites. The doors open outward from here." },
  { kind: 'callout', tone: 'insight', title: 'The doorstep is not the door', text: "This lesson taught you to say exactly what an LLM is, to date the milestones, and to check the claims. It did not teach you to build, train or tune one. That is the shelf's work, seven books deep. Stand on the doorstep as long as you like. The vocabulary is the ticket, and the ticket does not expire." },
]

/* ================================================================== */
/* SECTION 8 - THE HONEST TOOLKIT: TERMS, FORMULAS AND EXAMS           */
/* ================================================================== */
const cf82Sec8: Lesson['blocks'] = [
  { kind: 'heading', text: 'The Honest Toolkit: Terms, Formulas and Exams' },
  { kind: 'para', text: "Gather the lesson into one place before the exercises test you. The terms below are the bank an examiner can ask about, and the bank a citizen should own. The formula cards are the four computations this lesson has drilled: a gap, a balance, a partition, and a per-capita conversion. The exam note at the end maps the ground honestly to the examinations that really ask it. Nothing new is introduced here. This is the toolkit, closed and checked." },
  { kind: 'terms', items: [
    { term: 'digital divide', def: 'The gap between people with effective access to digital technology and people without, where the gap tracks circumstances - income, geography, age, ability - rather than choice.' },
    { term: 'meaningful connectivity', def: 'The ITU frame that counts a connection only when five axes hold: the connection itself, speed, reliability, affordability and skills.' },
    { term: 'automation', def: 'The replacement of human effort in a task by machine action - mechanical, programmatic or learned - without a human in the loop for that task.' },
    { term: 'churn', def: 'The whole mass of jobs touched by reorganisation over a window: creation plus displacement. It counts every job moved, not only every job lost.' },
    { term: 'percentage point', def: 'The arithmetic difference between two percentages; a 93% share minus a 27% share is 66 points, not 66 percent.' },
    { term: 'token', def: 'A sub-word unit of text - a word, a piece of a word, or punctuation - that a language model reads and emits; the unit of every next-token prediction.' },
    { term: 'hallucination', def: 'Output of a language model that is fluent, confident and false, arising because prediction completes patterns and patterns have no obligation to be true.' },
    { term: 'training-data cutoff', def: 'The date after which a model\u2019s training snapshot stops, making answers about later events stale however confident they sound.' },
    { term: 'bias', def: 'A systematic skew in a model\u2019s output inherited from skewed training data, answering less well for the groups the data under-served.' },
    { term: 'e-waste', def: 'Discarded electrical and electronic equipment - anything with a plug or a battery leaving use by disposal rather than reuse or recycling.' },
    { term: 'netiquette', def: 'The etiquette of online conduct for net surfing and social media: reading before replying, quoting and crediting, arguing with claims rather than people.' },
    { term: 'digital footprint', def: 'The total data trail a person leaves in networked systems: the active part you post on purpose, and the passive part collected about you as a by-product.' },
  ] },
  { kind: 'formula', name: 'Percentage-point gap', latex: '\\text{gap} = p_{\\mathrm{high}} - p_{\\mathrm{low}}', note: 'The arithmetic difference of two shares, in points. The ITU instances: 93 - 27 = 66 points of internet use (2024), and 84 - 4 = 80 points of 5G access (2025).' },
  { kind: 'formula', name: 'The jobs balance', latex: 'N = C - D', note: 'Net change equals creation minus displacement. The WEF 2025 instance to 2030: 170 - 92 = +78 million jobs.' },
  { kind: 'formula', name: 'The churn mass', latex: 'K = C + D', note: 'Churn equals creation plus displacement - every job touched. The WEF instance: 170 + 92 = 262 million, which is 22% of today\u2019s employment.' },
  { kind: 'formula', name: 'The e-waste partition', latex: 'T = T_{\\mathrm{coll}} + T_{\\mathrm{unc}}', note: 'The collected and uncollected masses re-sum to the total. The 2022 instance: 13.8 + 48.2 = 62 Mt, with shares 22.3% and 77.7%.' },
  { kind: 'formula', name: 'Per-capita conversion', latex: 'q = Q / P', note: 'A total becomes personal when divided by population and period. Instances: 62 Mt over about 7.95 billion people is 7.8 kg each per year, and 7.8 over 52 weeks is 0.15 kg per week.' },
  { kind: 'callout', tone: 'exam', title: 'Where this lesson is examined', text: "The societal-impacts ground is examined honestly in several places, and the register differs in each. School boards: the NCERT Class XI Informatics Practices chapter 'Societal Impacts' asks directly about e-waste, the digital footprint and netiquette - usually as short two-to-four-mark answers. Define, classify, give one example. The CBSE IX-X Information Technology curriculum touches the same ground at a lighter depth. Competitive examinations: banking and SSC computer-awareness sections ask one-to-two-mark recall items. Which of these is a component of e-waste? What is the digital footprint? Match the netiquette rule to the conduct. The wrong options are usually near-miss definitions. Cambridge-style: a 9618-flavoured ask would give you a scenario - a claim about AI or automation - and expect you to judge it against limitations and evidence, in prose. All of these are exam-style phrasings of real question types, not quotations from any actual paper. The honest preparation is the same for all: own the terms bank, run the four computations without notes, and label every estimate as an estimate." },
  { kind: 'para', text: "One last habit closes the toolkit, and it is the lesson's own method, stated as a rule. When a number moves you, ask four tiny questions. Who counted it? When? Of what? How? The ITU counts connections. The WEF surveys employers. The Global E-waste Monitor weighs the dead hardware. UBS estimated a user count that everyone else repeated. Each number is honest inside its frame, and dishonest quoted outside it - and the frame is always one question away. Carry the numbers of this lesson exactly as they were given. Label the estimates. Name the measures. Do that, and you will read every technology headline more carefully for the rest of your life." },
]

/* ================================================================== */
/* THE QUIZ - five items, key [0, 4, 3, 2, 1]                          */
/* ================================================================== */
const cf82Quiz: Lesson['blocks'] = [
  { kind: 'quiz', items: [
    { q: 'ITU Facts and Figures 2024 reports internet use at 93% in high-income countries and 27% in low-income countries. What is the connection gap - and in which unit?',
      options: ['66 points', '66 percent', '64 points', '120 points'],
      answer: 0,
      explain: 'Subtract the shares point for point: 93 - 27 = 66. The unit for the difference of two percentages is the percentage point. Option B names the wrong unit. A percentage is a share of a whole, and "66 percent" would mean roughly two-thirds of something - and nothing here is two-thirds of anything. Option C is an arithmetic slip: 93 - 27 is 66, not 64. Option D adds the shares (93 + 27 = 120), but a gap is always a difference.' },
    { q: 'The WEF Future of Jobs Report 2025 expects 170 million jobs created and 92 million displaced by 2030. What is the net change in employment?',
      options: ['262 million jobs lost', '92 million jobs lost', '78 million jobs lost', '170 million jobs gained', '+78 million jobs'],
      answer: 4,
      explain: 'The net is creation minus displacement: 170 - 92 = +78 million. A gain. Option A quotes the churn mass (170 + 92 = 262), which counts every job touched - and calls it a loss besides. Option B quotes the displaced column alone, the classic dishonest headline. Option C has the right size with the wrong sign - the whole argument inverted. Option D quotes the created column alone, the mirror-image half-truth. Only the full triangle is the truth.' },
    { q: 'Of the record 62 Mt of e-waste generated in 2022, what share did the Global E-waste Monitor 2024 record as formally collected and recycled?',
      options: ['77.7%', '7.8%', '82%', '22.3%'],
      answer: 3,
      explain: 'The Monitor records 22.3% - 13.8 Mt - as formally collected and recycled. That is under a quarter of the flow. Option A is the uncollected complement (100 - 22.3 = 77.7%), the larger and darker share. Option B is the per-capita mass in kilograms (7.8 kg per person per year) wearing a percent sign - a unit error. Option C is the growth in generation since 2010 (up 82%) - a trend figure, not a share of the 2022 total.' },
    { q: 'On the AI milestone ladder, Deep Blue beat Kasparov in 1997 and the Transformer paper appeared in June 2017. How long was the stretch between them?',
      options: ['31 years', '10 years', '20 years', '5 years'],
      answer: 2,
      explain: 'Subtract the years: 2017 - 1997 = 20 years. That is the rung from the chess machine to the architecture behind modern language models. Option A (31 years) is the previous gap, ELIZA 1966 to Deep Blue 1997 - the longest quiet stretch on the ladder. Option B (10 years) is the Dartmouth-to-ELIZA gap, 1956 to 1966. Option D (5 years) is the shortest big gap, the Transformer 2017 to ChatGPT 2022. Each wrong option is a real gap from the ladder - which is why dates must be computed, never guessed.' },
    { q: 'Which ordering does the 3-R ladder pin for handling equipment at the end of its life?',
      options: ['recycle > reduce > reuse', 'reduce > reuse > recycle', 'reuse > recycle > reduce', 'recycle > reuse > reduce'],
      answer: 1,
      explain: 'The pinned order is reduce > reuse > recycle. What is never made never needs processing. What is repaired or passed on keeps its embedded life. Recycling is the honest last resort - better than landfill, but still an industrial process with its own bill. Option A promotes the last resort to the first reflex. Option C puts reuse first - closer, but still wrong: not buying the replacement beats repairing it. Option D inverts the ladder entirely, treating disposal-as-material-recovery as the main habit. The order is the lesson.' },
  ] },
]

/* ================================================================== */
/* THE EXERCISES - 15 questions across L1 / L2 / L3                    */
/* ================================================================== */
const cf82Exercises: Lesson['blocks'] = [
  { kind: 'exercises', title: 'Exercise Set 8.2', sets: [
    {
      level: 'L1',
      questions: [
        {
          q: 'ITU Facts and Figures 2024 puts internet use at 93% in high-income countries and 27% in low-income countries. Find the connection gap in percentage points, and the offline share of each group.',
          solution: [
            'Take the two shares as given: $93\\%$ and $27\\%$.',
            'Subtract point for point: $93 - 27 = 66$ percentage points.',
            'Now, read the other side of each share: $100 - 93 = 7$ and $100 - 27 = 73$.',
            'Hence the gap is 66 percentage points, with 7% of the high-income and 73% of the low-income world offline.',
          ],
          answer: '66 percentage points; 7% and 73% offline',
          figures: [{ caption: 'The two divides on one number line: internet use in 2024 spans 66 points between 27% and 93%. 5G access in 2025 spans 80 points between 4% and 84%. The brackets are drawn to one scale.', svg: cf82SvgS2 }],
        },
        {
          q: 'The 2025 ITU report counts about 6 billion people online of an implied 8.2 billion world. How many people are offline, and roughly what share is that?',
          solution: [
            'Take the implied world: $6 + 2.2 = 8.2$ billion, so the offline count is the difference.',
            'Subtract: $8.2 - 6 = 2.2$ billion offline.',
            'Check the share: $2.2 / 8.2 \\approx 0.27$, about one person in four.',
            'Hence 2.2 billion people are offline in 2025 - about 6 billion online of an implied 8.2 billion.',
          ],
          answer: '2.2 billion offline (about 6 billion of 8.2 billion online)',
        },
        {
          q: 'The Global E-waste Monitor 2024 records 62 Mt of e-waste in 2022. Of that, 22.3% was formally collected and recycled. Find both masses.',
          solution: [
            'Take the total: $62$ Mt.',
            'Collected: $0.223 \\times 62 = 13.8$ Mt (1 dp).',
            'Now, uncollected: $0.777 \\times 62 = 48.2$ Mt (1 dp).',
            'Re-sum as a check: $13.8 + 48.2 = 62$ Mt.',
            'Hence 13.8 Mt was collected and 48.2 Mt was not.',
          ],
          answer: '13.8 Mt collected, 48.2 Mt uncollected',
        },
        {
          q: 'Per-capita e-waste generation is 7.8 kg per person per year. Express the figure per week, per person.',
          solution: [
            'Take the yearly figure: $7.8$ kg per person.',
            'Divide by the weeks in a year: $7.8 / 52 = 0.15$ kg (2 dp).',
            'Sense-check the size: about 150 grams a week, roughly a small phone\u2019s worth discarded on your behalf.',
            'Hence each person\u2019s share is about 0.15 kg per week.',
          ],
          answer: 'about 0.15 kg per person per week',
          figures: [{ caption: 'One year of per-capita e-waste as 52 weekly cells: 7.8 kg in all, with the one highlighted week carrying about 0.15 kg.', svg: cf82SvgS1 }],
        },
        {
          q: 'State the 3-R ladder for end-of-life equipment in its pinned order, and say why the first rung outranks the last.',
          solution: [
            'Recall the ladder: reduce, then reuse, then recycle.',
            'Reduce comes first because what is never made never needs processing - no freight, no smelting, no toxins moved.',
            'Reuse comes second because repair and passing on extend the embedded life without re-smelting it.',
            'Hence the order is reduce > reuse > recycle, with recycling the honest last resort rather than the first reflex.',
          ],
          answer: 'reduce > reuse > recycle',
        },
      ],
    },
    {
      level: 'L2',
      questions: [
        {
          q: 'The WEF Future of Jobs Report 2025 expects 170 million jobs created and 92 million displaced by 2030. Find the net change and the churn mass, and check them against the reported shares.',
          solution: [
            'Take the triangle: $C = 170$ million created, $D = 92$ million displaced.',
            'Subtract for the net: $N = C - D = 170 - 92 = 78$ million.',
            'Now, add for the churn: $K = C + D = 170 + 92 = 262$ million.',
            'Check against the shares: $14\\% + 8\\% = 22\\%$ of today\u2019s jobs touched.',
            'Hence the net change is +78 million jobs and the churn mass is 262 million.',
          ],
          answer: 'net +78 million; churn 262 million',
          figures: [{ caption: 'The 170-92-78 triangle at one scale: the net bar is the drawn difference of the created and displaced bars, and the churn is their sum.', svg: cf82SvgS5 }],
        },
        {
          q: 'The AI milestone ladder falls in 1950, 1956, 1966, 1997, 2017 and 2022. Compute the gap from Deep Blue to the Transformer, the gap from ELIZA to Deep Blue, and the full span.',
          solution: [
            'List the years in order: 1950, 1956, 1966, 1997, 2017, 2022.',
            'Deep Blue to the Transformer: $2017 - 1997 = 20$ years.',
            'Now, ELIZA to Deep Blue: $1997 - 1966 = 31$ years.',
            'Check the span: $2022 - 1950 = 72$ years, which the five gaps of 6, 10, 31, 20 and 5 tile exactly.',
            'Hence the gaps are 20 and 31 years, across a 72-year span.',
          ],
          answer: '20 years and 31 years; span 72 years',
        },
        {
          q: 'The ITU reports that a typical high-income user generates about 8 times the mobile data of a low-income user. If the low-income user generates 2 GB in a month, what does the typical high-income user generate?',
          solution: [
            'Take the ratio as given: $8$ times.',
            'Multiply the base: $8 \\times 2 = 16$ GB a month.',
            'Sense-check the direction: the high-income side is the multiplied one, so the answer is the larger figure.',
            'Hence the typical high-income user generates about 16 GB a month - eight times the 2 GB.',
          ],
          answer: 'about 16 GB a month',
        },
        {
          q: 'E-waste generation is up 82% since 2010 and stood at 62 Mt in 2022. Find the implied 2010 baseline, and check that the growth closes.',
          solution: [
            'Read the growth as a factor: up $82\\%$ means 2022 stands at $182\\%$ of 2010, a factor of $1.82$.',
            'Divide to recover the base: $62 / 1.82 = 34.1$ Mt (1 dp).',
            'Verify the growth: $(62 / 34.1 - 1) \\times 100 = 82\\%$ (nearest whole).',
            'Hence the implied 2010 baseline is about 34.1 Mt.',
          ],
          answer: 'about 34.1 Mt in 2010',
        },
        {
          q: 'Classify each artefact as active or passive digital footprint: (i) a restaurant review you wrote; (ii) the list of apps on your phone held by an app store; (iii) a photo caption you typed; (iv) your location log kept by a maps service; (v) the advertising profile built from your browsing.',
          solution: [
            'Recall the split: the active footprint is what you post; the passive footprint is what is collected about you.',
            'The review and the caption were typed by you, on purpose, for an audience - both are active.',
            'Now, the app list, the location log and the advertising profile are compiled as by-products, without your typing - all three are passive.',
            'Hence the review and the caption are active; the app list, the location log and the ad profile are passive.',
          ],
          answer: 'active: the review and the caption; passive: the app list, the location log and the ad profile',
        },
      ],
    },
    {
      level: 'L3',
      questions: [
        {
          q: 'A syllabus lists 25 core skills for a role. The WEF census expects nearly 40% of skills to change by 2030. How many of the 25 change, how many persist - and which census percentage says most employers answer with training?',
          solution: [
            'Take the share: $40\\%$ of the $25$ skills.',
            'Multiply: $0.40 \\times 25 = 10$ skills set to change, so $25 - 10 = 15$ persist.',
            'Now, read the census: $77\\%$ of employers plan upskilling, against $63\\%$ citing the skills gap - the majority answer is training.',
            'Hence 15 of the 25 skills persist, 10 change, and 77% of employers plan upskilling.',
          ],
          answer: '10 change and 15 persist; 77% plan upskilling',
          figures: [{ caption: 'The skills pie: nearly 40% of the skills set is expected to change by 2030 and 60% to persist, per the WEF 2025 employer census - drawn as honest shares.', svg: cf82SvgS4 }],
        },
        {
          q: 'A chatbot confidently quotes a bus fare that changed eight months ago; the fare it quotes was correct when its training data ended. Which of the four limits applies, and what is the working remedy?',
          solution: [
            'Run the checklist: the output is fluent, and it is false - but the falsity has a cause.',
            'The model is not inventing from nothing. It reports its snapshot faithfully - and the snapshot is out of date.',
            'So, name the limit: the training-data cutoff - the world moved on and the model did not.',
            'Apply the remedy: date the claim, then check a current source before acting on it.',
            'Hence the limit is the training-data cutoff, and the remedy is to verify the fare against a current timetable.',
          ],
          answer: 'the training-data cutoff; remedy: check a current source',
          figures: [{ caption: 'The honesty census board: four limits - hallucination, training-data cutoff, bias and no guaranteed understanding - each with the check question that exposes it.', svg: cf82SvgS3 }],
        },
        {
          q: 'The Global E-waste Monitor projects 82 Mt of e-waste by 2030, a 32% rise from 2022. Verify the projection from the 62 Mt base, then extend it: at the 2022 uncollected share of 77.7%, how much would be uncollected in 2030?',
          solution: [
            'Grow the total: $62 \\times 1.32 = 81.84$, which rounds to 82 Mt.',
            'Check the percent the other way: $(82 / 62 - 1) \\times 100 = 32\\%$ (nearest whole).',
            'Now, apply the uncollected share: $0.777 \\times 82 = 63.7$ Mt (1 dp).',
            'Hence the 2030 projection closes at 82 Mt, of which 63.7 Mt would be uncollected at the 2022 rate.',
          ],
          answer: '82 Mt total, 63.7 Mt uncollected',
        },
        {
          q: 'The 2024 ITU report shows a 66-point gap in internet use between high-income and low-income countries; the 2025 report shows an 80-point gap in 5G access. By how many points does the speed gap exceed the connection gap, and why must each gap be labelled with its measure?',
          solution: [
            'Take both gaps as computed: $66$ points and $80$ points.',
            'Subtract: $80 - 66 = 14$ percentage points.',
            'Now, the labels: the 2024 gap measures internet use, the 2025 gap measures 5G access - different questions, asked in different years. Name the measure, or the comparison means nothing.',
            'Hence the speed gap exceeds the connection gap by 14 percentage points. And the measures must be named, because a gap without its measure is a collage, not a comparison.',
          ],
          answer: 'by 14 percentage points',
        },
        {
          q: 'Exam-style. A headline reads: "AI will destroy 92 million jobs by 2030." Using the WEF Future of Jobs Report 2025, rewrite the headline honestly, quoting every number the triangle needs.',
          solution: [
            'Recall the triangle: $C = 170$ million created, $D = 92$ million displaced, horizon 2030.',
            'Compute the net: $170 - 92 = 78$ million, so the net change is positive.',
            'Add the ratio and the churn: $170 / 92 \\approx 1.85$, and $14\\% + 8\\% = 22\\%$ of today\u2019s jobs touched.',
            'Hence the honest line reads: 170 million created, 92 million displaced, net +78 million, ratio about 1.85, churn 22% - quote the trio or quote nothing.',
          ],
          answer: '170 created, 92 displaced, net +78 million, ratio about 1.85, churn 22%',
        },
      ],
    },
  ] },
]

/* CF82-TAIL */

export const lesson82: Lesson = {
  id: 'cf-the-computer-in-society-an-honest-look',
  number: '8.2',
  title: 'The Computer in Society: an Honest Look',
  concepts: [
    'digital divide',
    'meaningful connectivity',
    'automation and the jobs balance',
    'the AI milestone ladder',
    'the four limits of an LLM',
    'e-waste and the 3-R ladder',
    'digital citizenship and netiquette',
  ],
  objectives: [
    'By the end of this lesson you can compute and interpret percentage-point gaps from the ITU divide reports of 2024 and 2025.',
    'By the end of this lesson you can read the WEF 170-92-78 triangle and correct dishonest automation headlines.',
    'By the end of this lesson you can date the AI milestone ladder, compute its gaps and state what an LLM actually predicts.',
    'By the end of this lesson you can name the four limits of an LLM and apply them to real claims.',
    'By the end of this lesson you can do the e-waste arithmetic - totals, shares, per-capita figures and projections.',
    'By the end of this lesson you can practise netiquette and manage your active and passive digital footprints.',
  ],
  prerequisites: ['cf-security-basics-for-every-user'],
  sources: ['cs-cf-web-ground-ch08'],
  blocks: [
    ...cf82SecOpen,
    ...cf82Sec1,
    ...cf82Sec2,
    ...cf82Sec3,
    ...cf82Sec4,
    ...cf82Sec5,
    ...cf82Sec6,
    ...cf82Sec7,
    ...cf82Sec8,
    ...cf82Quiz,
    ...cf82Exercises,
  ],
}

