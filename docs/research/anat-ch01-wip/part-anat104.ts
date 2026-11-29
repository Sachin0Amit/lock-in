import type { Lesson } from '../../../src/data/library/types';

/* =====================================================================
 * anat104 · lesson 1.4 · The Surgical-Safety Honesty
 * Palette c1D (house allow-list only) + font f1D + anat1D svg helpers.
 * All svg text is plain: no $, no TeX, no minus hyphens, arrows as "to".
 * ===================================================================== */

const c1D = {
  green: '#16a34a',
  pine: '#166534',
  lime: '#65a30d',
  teal: '#0d9488',
  deep: '#0f766e',
  amber: '#d97706',
  orange: '#ea580c',
  red: '#dc2626',
  cream: '#fef3c7',
  peach: '#ffedd5',
  gold: '#fcd34d',
  mint: '#5eead4',
  white: '#ffffff',
  ink: '#1c1917',
  paper: '#fffdf5',
};

const f1D = 'Georgia, serif';

interface Fig1DProps {
  aria: string;
}

function anat1DSvg(w: number, h: number, aria: string, body: string): string {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${aria}">${body}</svg>`;
}

function anat1DTxt(x: number, y: number, s: string, size = 13, fill = c1D.ink, weight = 400, anchor = 'start'): string {
  return `<text x="${x}" y="${y}" font-family="${f1D}" font-size="${size}" font-weight="${weight}" fill="${fill}" text-anchor="${anchor}">${s}</text>`;
}

function anat1DLine(x1: number, y1: number, x2: number, y2: number, stroke = c1D.ink, w = 1.6, dash = ''): string {
  return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${stroke}" stroke-width="${w}"${dash ? ` stroke-dasharray="${dash}"` : ''} stroke-linecap="round"/>`;
}

function anat1DDot(cx: number, cy: number, r: number, fill: string): string {
  return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"/>`;
}

function anat1DBox(x: number, y: number, w: number, h: number, fill: string, stroke: string, rx = 10): string {
  return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`;
}

function anat1DArrow(x: number, y: number, len: number, stroke: string): string {
  return anat1DLine(x, y, x + len, y, stroke, 2) + `<polygon points="${x + len},${y} ${x + len - 9},${y - 5} ${x + len - 9},${y + 5}" fill="${stroke}"/>`;
}

/* F1: the three phase checklist timeline, 7 + 7 + 5 = 19 */
function anat1DFig1({ aria }: Fig1DProps): string {
  const b: string[] = [];
  b.push(anat1DTxt(380, 30, 'One page, three phases, nineteen items (WHO, 2009)', 16, c1D.pine, 700, 'middle'));
  const boxes: [number, string, string, string, string, string][] = [
    [32, c1D.cream, 'Phase 1', 'Sign In', 'before anaesthesia', '7 items'],
    [280, c1D.peach, 'Phase 2', 'Time Out', 'before skin incision', '7 items'],
    [528, c1D.cream, 'Phase 3', 'Sign Out', 'before leaving the OR', '5 items'],
  ];
  for (const [bx, fill, small, big, when, count] of boxes) {
    b.push(anat1DBox(bx, 58, 200, 130, fill, c1D.pine));
    b.push(anat1DTxt(bx + 100, 84, small, 12, c1D.deep, 700, 'middle'));
    b.push(anat1DTxt(bx + 100, 116, big, 21, c1D.ink, 700, 'middle'));
    b.push(anat1DTxt(bx + 100, 144, when, 13, c1D.ink, 400, 'middle'));
    b.push(anat1DTxt(bx + 100, 172, count, 15, c1D.orange, 700, 'middle'));
  }
  b.push(anat1DArrow(238, 123, 34, c1D.deep));
  b.push(anat1DArrow(486, 123, 34, c1D.deep));
  b.push(anat1DTxt(258, 112, 'then', 12, c1D.deep, 400, 'middle'));
  b.push(anat1DTxt(506, 112, 'then', 12, c1D.deep, 400, 'middle'));
  b.push(anat1DLine(32, 226, 728, 226, c1D.mint, 1.4));
  b.push(anat1DTxt(380, 258, '7 + 7 + 5 = 19 items, read aloud, not silently checked', 16, c1D.deep, 700, 'middle'));
  return anat1DSvg(760, 280, aria, b.join(''));
}

/* F2: Haynes NEJM 2009 before and after bars */
function anat1DFig2({ aria }: Fig1DProps): string {
  const b: string[] = [];
  const k = 190 / 11.0;
  const hB = (v: number) => Math.round(v * k * 10) / 10;
  b.push(anat1DTxt(380, 28, 'Haynes, NEJM 2009: 7,688 patients, 8 hospitals, 8 cities', 15, c1D.pine, 700, 'middle'));
  b.push(anat1DTxt(380, 50, 'window October 2007 to September 2008', 12.5, c1D.ink, 400, 'middle'));
  b.push(anat1DLine(32, 270, 728, 270, c1D.ink, 1.8));
  b.push(anat1DBox(90, 270 - hB(1.5), 70, hB(1.5), c1D.amber, c1D.pine, 4));
  b.push(anat1DBox(180, 270 - hB(0.8), 70, hB(0.8), c1D.green, c1D.pine, 4));
  b.push(anat1DBox(430, 270 - hB(11.0), 70, hB(11.0), c1D.orange, c1D.pine, 4));
  b.push(anat1DBox(520, 270 - hB(7.0), 70, hB(7.0), c1D.green, c1D.pine, 4));
  b.push(anat1DTxt(125, 270 - hB(1.5) - 10, '1.5%', 15, c1D.ink, 700, 'middle'));
  b.push(anat1DTxt(215, 270 - hB(0.8) - 10, '0.8%', 15, c1D.ink, 700, 'middle'));
  b.push(anat1DTxt(465, 270 - hB(11.0) - 10, '11.0%', 15, c1D.ink, 700, 'middle'));
  b.push(anat1DTxt(555, 270 - hB(7.0) - 10, '7.0%', 15, c1D.ink, 700, 'middle'));
  b.push(anat1DTxt(170, 292, 'Deaths', 14, c1D.ink, 700, 'middle'));
  b.push(anat1DTxt(510, 292, 'Complications', 14, c1D.ink, 700, 'middle'));
  b.push(anat1DTxt(170, 310, 'P = 0.003', 12.5, c1D.red, 700, 'middle'));
  b.push(anat1DTxt(510, 310, 'P < 0.001', 12.5, c1D.red, 700, 'middle'));
  b.push(anat1DBox(32, 96, 16, 16, c1D.amber, c1D.pine, 3));
  b.push(anat1DTxt(56, 109, 'before checklist', 12.5, c1D.ink, 400));
  b.push(anat1DBox(32, 120, 16, 16, c1D.green, c1D.pine, 3));
  b.push(anat1DTxt(56, 133, 'after checklist', 12.5, c1D.ink, 400));
  b.push(anat1DTxt(300, 109, 'deaths: 1.5% to 0.8%, down 0.7 points', 12.5, c1D.red, 700));
  b.push(anat1DTxt(300, 133, 'complications: 11.0% to 7.0%, down 4.0 points', 12.5, c1D.red, 700));
  return anat1DSvg(760, 320, aria, b.join(''));
}

/* F3: the Universal Protocol, three components */
function anat1DFig3({ aria }: Fig1DProps): string {
  const b: string[] = [];
  b.push(anat1DTxt(380, 30, 'The Universal Protocol, effective July 1, 2004', 16, c1D.pine, 700, 'middle'));
  const boxes: [number, string, string, string[]][] = [
    [32, c1D.cream, '1. Preoperative verification', ['correct patient,', 'correct procedure,', 'correct site, all documents']],
    [280, c1D.peach, '2. Site marking', ['the operator personally', 'marks the site;', 'laterality words: left, right']],
    [528, c1D.cream, '3. Time Out', ['immediately before incision,', 'the whole team speaks;', 'any doubt stops the knife']],
  ];
  for (const [bx, fill, head, lines] of boxes) {
    b.push(anat1DBox(bx, 54, 200, 140, fill, c1D.pine));
    b.push(anat1DTxt(bx + 100, 84, head, 14.5, c1D.deep, 700, 'middle'));
    b.push(anat1DLine(bx + 30, 98, bx + 170, 98, c1D.mint, 1.4));
    let yy = 122;
    for (const ln of lines) {
      b.push(anat1DTxt(bx + 100, yy, ln, 12.5, c1D.ink, 400, 'middle'));
      yy += 22;
    }
  }
  b.push(anat1DArrow(238, 124, 34, c1D.deep));
  b.push(anat1DArrow(486, 124, 34, c1D.deep));
  b.push(anat1DTxt(380, 232, 'consent, imaging, skin mark and spoken check must all agree', 14, c1D.orange, 700, 'middle'));
  return anat1DSvg(760, 252, aria, b.join(''));
}

/* F4: the anatomy of a time out script */
function anat1DFig4({ aria }: Fig1DProps): string {
  const b: string[] = [];
  b.push(anat1DBox(60, 36, 640, 262, c1D.paper, c1D.deep, 12));
  b.push(anat1DBox(60, 36, 640, 44, c1D.deep, c1D.deep, 12));
  b.push(anat1DBox(60, 58, 640, 22, c1D.deep, c1D.deep, 0));
  b.push(anat1DTxt(380, 64, 'Time Out script: appendicectomy', 18, c1D.white, 700, 'middle'));
  const rows: [string, string][] = [
    ['Patient', 'name and hospital number, spoken against the wristband'],
    ['Procedure', 'appendicectomy, consent read back in full'],
    ['Site', 'left lower quadrant, mark visible after draping'],
    ['Imaging', 'named, on the room display, matches the consent'],
    ['Antibiotics', 'confirmed within the last 60 minutes'],
    ['Team', 'each voice names itself; concerns invited'],
  ];
  let yy = 104;
  for (const [lab, val] of rows) {
    b.push(anat1DTxt(92, yy, lab, 14, c1D.amber, 700));
    b.push(anat1DTxt(230, yy, val, 13, c1D.ink, 400));
    if (yy < 220) b.push(anat1DLine(92, yy + 12, 668, yy + 12, c1D.mint, 1.2, '3 5'));
    yy += 32;
  }
  b.push(anat1DTxt(380, 306, 'the incision waits until every line has a voice attached to it', 13.5, c1D.red, 700, 'middle'));
  return anat1DSvg(760, 324, aria, b.join(''));
}

/* SF1: the spoken chain of a time out */
function anat1DSF1({ aria }: Fig1DProps): string {
  const b: string[] = [];
  b.push(anat1DLine(40, 48, 480, 48, c1D.deep, 2));
  b.push(anat1DDot(70, 48, 9, c1D.green));
  b.push(anat1DDot(260, 48, 9, c1D.orange));
  b.push(anat1DDot(450, 48, 9, c1D.teal));
  b.push(anat1DTxt(70, 78, 'Sign In', 13, c1D.ink, 700, 'middle'));
  b.push(anat1DTxt(260, 78, 'Time Out', 13, c1D.ink, 700, 'middle'));
  b.push(anat1DTxt(450, 78, 'Sign Out', 13, c1D.ink, 700, 'middle'));
  return anat1DSvg(520, 96, aria, b.join(''));
}

/* SF2: consent versus marking mismatch */
function anat1DSF2({ aria }: Fig1DProps): string {
  const b: string[] = [];
  b.push(anat1DBox(24, 20, 240, 66, c1D.cream, c1D.pine));
  b.push(anat1DTxt(144, 46, 'Consent form', 13, c1D.ink, 700, 'middle'));
  b.push(anat1DTxt(144, 70, 'cyst, left forearm', 13, c1D.ink, 400, 'middle'));
  b.push(anat1DBox(296, 20, 240, 66, c1D.peach, c1D.pine));
  b.push(anat1DTxt(416, 46, 'Skin marking', 13, c1D.ink, 700, 'middle'));
  b.push(anat1DTxt(416, 70, 'arrow on left forearm', 13, c1D.ink, 400, 'middle'));
  b.push(anat1DDot(280, 53, 8, c1D.red));
  b.push(anat1DTxt(280, 110, 'words disagree in detail: stop and recheck before incision', 13, c1D.red, 700, 'middle'));
  return anat1DSvg(560, 124, aria, b.join(''));
}

/* SF3: relative reduction mini bars */
function anat1DSF3({ aria }: Fig1DProps): string {
  const b: string[] = [];
  const k = 60 / 1.5;
  b.push(anat1DLine(30, 100, 390, 100, c1D.ink, 1.8));
  b.push(anat1DBox(60, 100 - 1.5 * k, 60, 1.5 * k, c1D.amber, c1D.pine, 3));
  b.push(anat1DBox(170, 100 - 0.8 * k, 60, 0.8 * k, c1D.green, c1D.pine, 3));
  b.push(anat1DTxt(90, 30, '1.5%', 13, c1D.ink, 700, 'middle'));
  b.push(anat1DTxt(200, 100 - 0.8 * k - 10, '0.8%', 13, c1D.ink, 700, 'middle'));
  b.push(anat1DTxt(300, 66, 'drop of 0.7 points', 13, c1D.red, 700));
  b.push(anat1DTxt(300, 88, '= 46.7% smaller', 13, c1D.red, 700));
  return anat1DSvg(420, 116, aria, b.join(''));
}

export const lessonAnat104: Lesson = {
  id: 'anat-the-surgical-safety-honesty',
  number: '1.4',
  title: 'The Surgical-Safety Honesty',
  concepts: [
    'wrong site surgery as a never event',
    'the Universal Protocol of 2004',
    'the WHO Surgical Safety Checklist 2009',
    'Sign In, Time Out and Sign Out phases',
    'the Haynes NEJM 2009 mortality evidence',
    'laterality as the marking grammar',
    'checklists as a floor, not a cure',
  ],
  objectives: [
    'Recount the never event register for wrong site surgery with its honest denominators',
    'Name the three components of the Universal Protocol and the three phases of the WHO checklist with their item counts',
    'Recompute the Haynes 2009 absolute and relative reductions from the raw rates',
    'Run a complete Time Out script for an appendicectomy using exact laterality and region language',
    'State, without flinching, what a checklist can and cannot fix',
  ],
  prerequisites: ['anat-the-three-planes-with-the-imaging-correlate', 'anat-the-nine-region-map-held'],
  blocks: [
      { kind: 'heading', text: '1.4.1 Where description becomes a vital sign' },
      {
        kind: 'para',
        text: "Every lesson in this chapter has made the same quiet claim: anatomical language is not decoration, it is a coordinate system, and a coordinate system is only as good as the disasters it prevents. This closing lesson makes the claim explicit and puts a price tag on it. When a surgeon says \"left\" and means the patient's left, when a chart says \"above\" and the imaging says \"below\", when a region term is used loosely enough that two competent professionals picture two different patches of skin, the failure is not an examination problem. It is a knife problem. Wrong patient, wrong procedure and wrong site surgery are the terminal events of description failure, and medicine has been forced, over two decades, to build machinery that audits its own descriptions out loud.",
      },
      {
        kind: 'callout',
        tone: 'definition',
        title: 'Never event',
        text: "A never event is a serious adverse event that is unambiguously preventable, that the healthcare system has declared should never occur when existing safeguards are followed, and whose occurrence signals that the safeguards themselves failed. Wrong site surgery, wrong procedure surgery and wrong patient surgery are the canonical surgical never events. The word \"never\" is not a statistical claim; it is a standard. That is precisely why every confirmed case is counted, investigated and published.",
      },
      {
        kind: 'para',
        text: "The vocabulary of this chapter — the three planes, the nine regions, the sagittal and coronal axes, the unambiguous word \"bilateral\" — now stops being exam material and becomes load bearing. A checklist item that says \"surgeon, state the site\" is an empty ritual unless the surgeon possesses, and the team shares, a language precise enough that the statement can be checked against a consent form, a skin mark and an image. The safety instruments you will meet in this lesson are, at bottom, description audits performed at fixed moments with the whole team listening.",
      },
      { kind: 'heading', text: '1.4.2 The register: counting the unthinkable' },
      {
        kind: 'para',
        text: "How often does wrong site surgery actually happen? The honest answer is that nobody has a perfect census, and the two most cited numbers come from different kinds of counting and should never be blurred into one. The first is a denominator estimate. A register of reported wrong site and wrong procedure events covering 1985 to 2004, analysed with support from the Agency for Healthcare Research and Quality (AHRQ), yielded an estimated rate of roughly 1 such event per 113,000 operations. Written as a bare decimal that is 0.0000088 of all operations, or about 8.8 per million operations. The second is a numerator-oriented count: the Joint Commission, the United States accreditation body, has estimated that wrong site surgery occurs in US hospitals and clinics about 40 times each week, which multiplies out to about 2,080 events per year (40 × 52 = 2,080).",
      },
      {
        kind: 'para',
        text: "These two figures look inconsistent and are not: they count different things. The register rate is anchored to the total volume of operations, including millions of minor procedures where reporting is sparse; the weekly count reflects confirmed reports reaching an accreditation system. Both numbers are, if anything, floors, because reporting of a self-exposing embarrassment is never complete. What matters for this lesson is the shape of the conclusion, which both agree on: the events are rare per operation, common per year, and essentially all of them trace back to a description that was ambiguous, uncheckable, or never spoken aloud at the moment it could still be corrected.",
      },
      {
        kind: 'callout',
        tone: 'historical',
        title: 'July 1, 2004: the Universal Protocol takes effect',
        text: "Sparked by a rising tally of wrong site cases and by surgical societies admitting that vigilance alone had not fixed the problem, the Joint Commission worked with surgical specialty boards to issue the Universal Protocol, mandatory for accredited US hospitals from July 1, 2004. Its genius is stubbornness: it refused to trust any single document, any single person, or any silent check, and it made the surgical team's shared description of the operation a formal event in the record.",
      },
      { kind: 'heading', text: '1.4.3 The Universal Protocol: three components' },
      {
        kind: 'para',
        text: "The Universal Protocol rests on exactly three components, and each one attacks a different way a description can fail. The first component is preoperative verification: before the patient ever reaches the operating room, the correct person, the correct procedure and the correct site are confirmed against the consent form, the operating list, the imaging and the patient's own stated understanding. Verification deliberately uses two independent identifiers — typically the full name and a hospital or medical record number — because one identifier alone can collide. It also requires that discrepancies found anywhere in the paper trail are resolved before anaesthesia, not during it, while everyone who can help is still awake and reachable.",
      },
      {
        kind: 'para',
        text: "The second component is unambiguous site marking, and the protocol is strict about who does it: the operator who will hold the knife marks the site personally, with the patient involved whenever possible, using a mark that remains visible after the skin is prepped and draped. Marking matters most exactly where the laterality hazards live — left or right limbs, digits, breast, eye, hernia, kidney, vertebral level. The mark is a physical assertion written in the grammar of this chapter: \"left\", \"right\", the named region, sometimes an arrow pointing at the exact structure. A mark made by someone who will not operate converts a safety instrument into a rumour.",
      },
      {
        kind: 'para',
        text: "The third component is the Time Out: a final, spoken, whole team check performed immediately before the skin incision, after draping and just at the moment when the patient is asleep, the room is busy, and habit is most likely to carry everyone forward on momentum. During the Time Out the surgeon, anaesthesia professional and nurse actively confirm identity, procedure and site aloud; the site mark is visualised; imaging, if required, is confirmed as present and matching. \"Immediately before incision\" is the whole design: it is the last point at which any description failure is still cheap to fix.",
      },
      {
        kind: 'figure',
        caption: 'Figure 3. The Universal Protocol as three interlocking description audits: verification of documents before the patient reaches the room, physical marking of the site by the operating surgeon, and a spoken Time Out immediately before incision. A discrepancy at any node halts the chain.',
        svg: anat1DFig3({ aria: 'The Universal Protocol of July 1 2004 as three boxes: preoperative verification of patient, procedure and site; unambiguous site marking by the operating surgeon using laterality words; and the Time Out spoken by the whole team immediately before incision' }),
      },
      {
        kind: 'para',
        text: "Notice what the marking component really is: the laterality vocabulary of Lesson 1.1 turned into ink on skin. \"Left\" and \"right\" are sagittal-plane words; \"upper\" and \"lower\" are the vertical axis of the nine region map; \"medial\" and \"lateral\" resolve anything near the midline. When a surgeon draws an arrow on the left forearm and says \"left forearm, volar aspect\", the sentence silently encodes plane, side and region in six words, and every other person in the room is now equipped to catch a contradiction. Laterality words are the marking grammar because they are the only words in medicine whose single purpose is to prevent a mirror image error.",
      },
      { kind: 'heading', text: '1.4.4 The WHO Surgical Safety Checklist: one page, nineteen items' },
      {
        kind: 'para',
        text: "Five years after the Universal Protocol, the World Health Organization took the idea global. Its \"Safe Surgery Saves Lives\" initiative, published in 2009, distilled surgical safety into a single sheet of paper: the WHO Surgical Safety Checklist. The design constraints were ruthless. It had to fit on one page, cost essentially nothing, and be usable in a district hospital in Tanzania as readily as in a university centre in Toronto. The result is nineteen items arranged in three phases that mirror the natural rhythm of an operation. Sign In, with 7 items, happens before the induction of anaesthesia and covers identity, site, consent and anaesthetic safety. Time Out, again with 7 items, happens before the skin incision and covers the whole team introductions, the surgeon's statement of the critical or non routine steps, the expected duration, anticipated blood loss, anaesthetic concerns, antibiotic prophylaxis and imaging. Sign Out, with 5 items, happens before the patient leaves the operating room and covers the name of the procedure as actually performed, counts of instruments and swabs, specimen labelling, equipment problems, and the concerns for recovery and management.",
      },
      {
        kind: 'para',
        text: "The arithmetic is worth memorising as a unit because examinations and ward rounds both test it: 7 + 7 + 5 = 19. Each phase sits at a boundary where the patient changes hands — awake to anaesthetised, intact to incised, operating room to recovery ward — and each boundary is exactly where a description error, if it has slipped through, is about to become irreversible or untraceable. The checklist converts each boundary into a spoken audit. Nothing on the page is new knowledge; every item was already standard practice somewhere. The innovation is that the descriptions must now be voiced and witnessed.",
      },
      {
        kind: 'para',
        text: "It is worth reading the nineteen items the way an auditor would, because their anatomy is precise. Sign In's seven items ask: is this the right patient by two identifiers; is the site, procedure and consent confirmed; is the site marked and is the mark visible; is anaesthesia safe — machine and medication checked, pulse oximeter functioning, airway and aspiration risk assessed, blood loss risk and access covered. Time Out's seven items then turn to the room itself: all members introduced by name and role, surgeon and anaesthesia professional voicing what will be difficult, expected duration and critical steps stated, anticipated blood loss declared, antibiotic prophylaxis confirmed within 60 minutes, essential imaging displayed, and any team member invited to speak a concern. Sign Out's five items close the loop: the procedure as actually performed is named (including any change of side or plan), instrument, sponge and needle counts are confirmed, specimens are labelled read aloud including the laterality on the label, equipment problems are recorded, and recovery concerns are stated. Notice that specimens carry laterality into the pathology laboratory: a correctly excised lesion with a wrongly labelled side creates the next never event downstream.",
      },
      {
        kind: 'figure',
        caption: 'Figure 1. The WHO Surgical Safety Checklist (2009) as a three phase timeline: Sign In before anaesthesia (7 items), Time Out before skin incision (7 items), Sign Out before leaving the operating room (5 items). The phases total 19 items on one page, each spoken aloud at a hand over boundary.',
        svg: anat1DFig1({ aria: 'Timeline of the WHO Surgical Safety Checklist with three phases: Sign In before anaesthesia with 7 items, Time Out before skin incision with 7 items, Sign Out before leaving the operating room with 5 items, totalling 19 items on one page' }),
      },
      {
        kind: 'table',
        caption: 'The three phases of the WHO Surgical Safety Checklist, their timing, item counts, and where the anatomy language of this chapter is actually spoken.',
        head: ['Phase', 'When it happens', 'Items', 'Where the anatomical language does its work'],
        rows: [
          ['Sign In', 'before induction of anaesthesia', '7', 'identity, confirmed site and procedure and consent read against the conscious patient; laterality checked while the patient can still object'],
          ['Time Out', 'before skin incision', '7', 'surgeon states the incision site and side aloud; team confirms against the skin mark; imaging and side agreed on screen'],
          ['Sign Out', 'before the patient leaves the OR', '5', 'the procedure actually performed is named, including side and level, so the record matches the body'],
          ['All phases', 'admission to discharge from theatre', '19', 'every item voiced and witnessed; silent nods do not count'],
        ],
      },
      { kind: 'heading', text: '1.4.5 The evidence: Haynes, NEJM, 2009' },
      {
        kind: 'para',
        text: "A checklist is cheap, plausible and therefore easy to believe — which is exactly why it needed a hard test. The test came from a pilot study led by Atul Gawande's Safe Surgery Saves Lives group and published in the New England Journal of Medicine in 2009 (Haynes and colleagues). The design: 8 hospitals in 8 cities across 6 continents — Seattle, Toronto, London, Auckland, Amman, New Delhi, Manila and Ifakara — each contributing a before and after cohort within a study window from October 2007 to September 2008. In the after phase, the WHO checklist was introduced with training and local adaptation. The enrolled population was 7,688 patients aged 16 or over undergoing non cardiac surgery: 3,733 in the before phase and 3,955 in the after phase (3,733 + 3,955 = 7,688).",
      },
      {
        kind: 'para',
        text: "The outcomes were stark. Death of an inpatient within 30 days fell from 1.5% of patients before the checklist to 0.8% after — a drop of 0.7 percentage points, statistically significant at P = 0.003. Any complication among inpatients fell from 11.0% to 7.0% — a drop of 4.0 percentage points, significant at P < 0.001. Surgical site infection rates fell by more than half in the hospitals where follow up was complete. Expressed in relative terms, deaths fell by about 47% (0.7 divided by 1.5 is 46.7%) and complications by about 36% (4.0 divided by 11.0 is 36.4%). For a one page intervention that costs almost nothing, those are among the largest effect sizes in modern health services research.",
      },
      {
        kind: 'figure',
        caption: 'Figure 2. The Haynes 2009 results on a single honest scale: deaths fell from 1.5% to 0.8% of 7,688 enrolled patients (P = 0.003) and complications fell from 11.0% to 7.0% (P < 0.001). Amber and orange bars are the before phase; green bars are the after phase with the WHO checklist.',
        svg: anat1DFig2({ aria: 'Grouped bar chart of Haynes NEJM 2009 outcomes: deaths fell from 1.5 percent before to 0.8 percent after with P = 0.003; complications fell from 11.0 percent before to 7.0 percent after with P less than 0.001; before bars amber and orange, after bars green' }),
      },
      {
        kind: 'derivation',
        title: 'From raw rates to relative reductions',
        statement: 'The published percentages are raw rates per phase. Two honest numbers follow from each pair: the absolute drop in percentage points, and the relative reduction — the drop measured against the before rate, times 100.',
        steps: [
          {
            label: 'Deaths: take the absolute drop',
            formula: '1.5\\% - 0.8\\% = 0.7 \\text{ percentage points} \\tag{1}',
            explanation: 'Subtracting the after rate from the before rate gives the risk that was actually removed for each patient entering the operating room.',
          },
          {
            label: 'Deaths: divide by the before rate',
            formula: '\\frac{0.7}{1.5} \\times 100 = 46.7\\% \\tag{2}',
            explanation: 'The before rate is the denominator because it is the risk that each before phase patient actually carried. The result is the often quoted \"about 47%\".',
          },
          {
            label: 'Complications: take the absolute drop',
            formula: '11.0\\% - 7.0\\% = 4.0 \\text{ percentage points} \\tag{3}',
            explanation: 'The same subtraction for complications; this is the number that moves the most patients in absolute terms.',
          },
          {
            label: 'Complications: divide by the before rate',
            formula: '\\frac{4.0}{11.0} \\times 100 = 36.4\\% \\tag{4}',
            explanation: 'The relative reduction for complications is smaller than for deaths even though its absolute drop is larger — a standing lesson in reading percentages.',
          },
        ],
        result: 'Deaths fell 0.7 points absolutely and about 46.7% relatively; complications fell 4.0 points absolutely and about 36.4% relatively. Quote both forms or you will exaggerate or dismiss the study.',
      },
      {
        kind: 'para',
        text: "Keep the two readings separate in your head and your scripts. Absolute reduction answers a patient's question: of every 1,000 people operated on, roughly 7 fewer die and 40 fewer suffer a complication. Relative reduction answers a systems question: the remaining risk was cut by roughly a third to a half. Neither reading lets you say the checklist \"saves 47% of patients\" — that would be the base rate fallacy dressed in surgical greens. And the honest caveat travels with the numbers: this was a before and after design at 8 sites, not a randomised trial. Teams knew they were being studied and were audited on compliance, so part of the effect is attention and part is genuinely the spoken audit of descriptions; the authors said as much, and replications since have shown the effect tracks compliance closely.",
      },
      {
        kind: 'formula',
        name: 'Relative reduction in an adverse event rate',
        latex: '\\text{relative reduction} = \\frac{\\text{before} - \\text{after}}{\\text{before}} \\times 100\\% \\tag{5}',
        note: 'The before rate is always the denominator. Applied to Haynes 2009: deaths (1.5 to 0.8) give 46.7%; complications (11.0 to 7.0) give 36.4%.',
      },
      {
        kind: 'formula',
        name: 'Weekly event count to annual burden',
        latex: 'N_{\\text{year}} = N_{\\text{week}} \\times 52 = 40 \\times 52 = 2{,}080 \\tag{6}',
        note: 'The Joint Commission weekly estimate of wrong surgical events, converted to the roughly 2,080 wrong events per year that safety curricula quote.',
      },
      { kind: 'heading', text: '1.4.6 The language payoff: a load bearing wall' },
      {
        kind: 'para',
        text: "Now assemble the machine and see where this chapter's vocabulary actually carries weight. The checklist's site related items are its load bearing wall: \"name the procedure\", \"confirm the site\", \"is the site marked\", \"does imaging agree\". Every one of those items is a request for a sentence built from laterality, plane and region words. If the surgeon answers \"the usual spot\" or \"the bad side\", the wall carries nothing. If the surgeon answers \"left inguinal region, indirect sac, marked in orange, arrow pointing to the cord\", the sentence can be cross checked against the consent, the mark, the imaging and the patient's own words, and a contradiction becomes visible to every ear in the room. Precision here is not pedantry; it is what makes the audit mechanically possible.",
      },
      {
        kind: 'para',
        text: 'The nine region map from the previous lesson becomes the shared dictionary of the Time Out. "Right iliac fossa" is auditable; "the usual appendix spot" is not. "Left hypochondrium, below the costal margin" pins a location in three directions at once; "the spleen area" pins nothing. When the surgeon states a site in the script, the statement should survive three independent translations: into the consent’s words, into the imaging slice, and into the skin mark’s position. If any translation drifts — because a region name was approximated, a side was implied rather than spoken, or a level was described with an ordinal that no image confirms — the Time Out stalls by design. Practice the drill both directions: hear "right upper quadrant" and picture the exact box on the region map; see a mark in the left flank and produce the sentence that names it. Fluency here is not examination decoration; it is what lets a surgeon state a site in under four seconds without losing an atom of precision.',
      },
      {
        kind: 'figure',
        caption: 'Figure 4. The anatomy of a Time Out script for an appendicectomy: six spoken lines, each attaching a voice to a description. The incision waits until every line has been voiced and no line has been contradicted.',
        svg: anat1DFig4({ aria: 'A Time Out script card for an appendicectomy listing six spoken checks: patient identity against the wristband, procedure from the consent, site as left lower quadrant with mark visible after draping, imaging named on the room display, antibiotics confirmed within 60 minutes, and each team member speaking and inviting concerns' }),
      },
      {
        kind: 'example',
        title: 'Example 1. A complete Time Out script for an appendicectomy',
        steps: [
          'Call the room: the circulating nurse says \"Time Out\" and all activity stops; music off, conversation off, every face away from the wound and toward the board.',
          'Identity: the surgeon, the anaesthetist and the scrub nurse each state the full name and hospital number aloud against the wristband; two identifiers, spoken, not nodded.',
          'Procedure: the consented operation is named as appendicectomy, with the planned approach stated as laparoscopic and the possibility of open conversion declared in advance.',
          'Site: the surgeon states the side and region in exact words — \"right lower quadrant, transverse suprapubic incision planned\" — and shows the skin mark that will survive draping.',
          'Coverage: antibiotic prophylaxis is confirmed as given within the last 60 minutes; the anaesthetist states allergies and airway concerns; expected blood loss is stated aloud.',
          'Hence the incision proceeds only when every line has a voice attached and no line has been contradicted; any unresolved mismatch returns the team to the consent and the imaging before the knife moves.',
        ],
        figures: [
          {
            caption: 'The three phases of the spoken audit; the script of Example 1 lives entirely in the middle node.',
            svg: anat1DSF1({ aria: 'A horizontal line with three dots labelled Sign In, Time Out and Sign Out showing where the spoken script of Example 1 sits' }),
          },
        ],
        answer: 'A Time Out that names identity, procedure, site with laterality, antibiotic coverage and team concerns, entirely in spoken words.',
      },
      {
        kind: 'example',
        title: 'Example 2. Catching a laterality mismatch before it reaches the knife',
        steps: [
          'Preoperative verification: the consent reads \"excision of sebaceous cyst, left forearm\", while the operating list entry reads only \"forearm cyst\" — the laterality word has been lost between documents.',
          'Site marking: the operating surgeon examines the awake patient, asks the patient to point to the lump, confirms the finding is in the left forearm, and draws an arrow mark designed to survive prepping and draping.',
          'Time Out: the nurse reads the list entry aloud, the surgeon reads the mark and the consent aloud, and the wording discrepancy surfaces while the patient is still reachable.',
          'Resolution: the team checks the mark against the consent and the imaging, corrects the list entry to \"left forearm\", and records that the discrepancy was found at Time Out.',
          'Hence a mismatch that cost four minutes and a rewritten line never becomes a wrong forearm: the grammar did its job because both documents were finally speaking the same language.',
        ],
        figures: [
          {
            caption: 'Two documents that disagree in detail, not in side: the exact situation a Time Out exists to trap.',
            svg: anat1DSF2({ aria: 'Two boxes, one labelled Consent form reading cyst left forearm and one labelled Skin marking reading arrow on left forearm, with a red dot between them and a caption saying words disagree in detail, stop and recheck before incision' }),
          },
        ],
        answer: 'The discrepancy is resolved before incision; the lesson is that partial descriptions ("forearm cyst") are where side errors incubate.',
      },
      {
        kind: 'callout',
        tone: 'warn',
        title: 'A checklist is a floor, not a cure',
        text: "Three honest limits must travel with every quotation of Haynes 2009. First, the design was before and after at 8 hospitals, not randomised, so teams knew they were observed and audited for compliance; some of the effect is performance under watch. Second, the effect tracks compliance: in hospitals where the checklist was performed perfunctorily, outcomes barely moved — the paper is an intervention in speaking, not in printing. Third, a checklist cannot rescue a team that lacks the underlying knowledge; if the surgeon cannot state the correct region, or the team cannot read an image, nineteen boxes ticked in silence will tick equally well in error. The floor prevents description failures; nothing on the page replaces anatomical competence.",
      },
      {
        kind: 'callout',
        tone: 'insight',
        title: 'Why speaking aloud works',
        text: "The deep mechanism is social, not clerical. Silent checking keeps knowledge private, and private errors stay private until they surface in the patient. Speaking converts each description into a public, checkable event with a witness: the moment a surgeon must say \"left\" aloud while a nurse looks at a consent that says \"right\", the error has an audience and a cost of zero to fix. Language had to become ritual for it to become safe.",
      },
      { kind: 'heading', text: '1.4.7 Exam corner' },
      {
        kind: 'callout',
        tone: 'exam',
        title: 'How this lesson is examined',
        text: "NEET PG, FMGE and NEXT style papers put patient safety items inside surgery and hospital based blocks, and the reliably examinable facts are the ones this lesson pinned: the three Universal Protocol components in order; the three WHO checklist phases matched to their timings and item counts (Sign In 7 before anaesthesia, Time Out 7 before skin incision, Sign Out 5 before leaving the OR, total 19 on one page); who must mark the site (the operating surgeon); and the year 2004 for the Universal Protocol versus 2009 for Safe Surgery Saves Lives. USMLE Step 1 frames the same material inside the quality and safety domain, favouring interpretation questions: identify the next best action when consent and mark disagree (stop before incision and recheck), compute or rank absolute versus relative risk reduction (0.7 points and 46.7% for deaths; 4.0 points and 36.4% for complications), and recognise that a before and after study cannot fully exclude observation bias. Wrong options in these items are built from swapped phases, swapped years, swapped denominators (113,000 versus 2,080) and misplaced P values — exactly the confusions this lesson forces you to separate.",
      },
      {
        kind: 'terms',
        items: [
          { term: 'Never event', def: 'A serious, unambiguously preventable adverse event whose occurrence signals that the system of safeguards failed; wrong site, wrong procedure and wrong patient surgery are the canonical surgical examples.' },
          { term: 'Universal Protocol', def: 'The Joint Commission mandated preoperative safety protocol, effective July 1, 2004, with three components: preoperative verification, unambiguous site marking by the operating surgeon, and a Time Out immediately before incision.' },
          { term: 'Sign In', def: 'The first of the three WHO checklist phases, performed before induction of anaesthesia, carrying 7 items covering identity, site, consent and anaesthetic safety.' },
          { term: 'Time Out', def: 'The second WHO checklist phase, performed immediately before skin incision, carrying 7 items; the whole team actively confirms patient, procedure, site, mark, antibiotics and imaging aloud.' },
          { term: 'Sign Out', def: 'The final WHO checklist phase, performed before the patient leaves the operating room, carrying 5 items covering the procedure as performed, counts, specimen labelling and recovery concerns.' },
          { term: 'Laterality', def: 'The left versus right component of an anatomical description; the load bearing words of site marking, because a mirror image error in laterality is invisible to any check that never speaks the side aloud.' },
        ],
      },
      {
        kind: 'quiz',
        title: 'Checkpoint: the safety numbers, exactly',
        items: [
          {
            q: 'According to the WHO "Safe Surgery Saves Lives" checklist published in 2009, how many items sit on the checklist and how are they arranged?',
            options: [
              'four items, one per phase',
              'nineteen items on one page, arranged 7, 7 and 5 across three phases',
              'twelve items, four in each phase',
              'twenty four items spread over two pages',
              'thirty items compiled from five safety domains',
            ],
            answer: 1,
            explain: 'The one page checklist carries nineteen items because Sign In has 7, Time Out has 7 and Sign Out has 5, and 7 + 7 + 5 = 19. Four items cannot cover a design with three phases; twelve fits only a two phase arrangement; twenty four spread over two pages contradicts the one page constraint; and thirty items across five domains is an invented structure with no published counterpart.',
          },
          {
            q: 'Which triple correctly states the three components of the Universal Protocol?',
            options: [
              'a signed consent form alone, filed before the day of surgery',
              'a mandatory ten minute pause funded by the hospital',
              'a video recording of every operation for later review',
              'a second surgeon observing and countersigning every case',
              'preoperative verification, site marking by the operator, and a Time Out immediately before incision',
            ],
            answer: 4,
            explain: 'The protocol is exactly verification, marking and Time Out. A consent form alone is a single document, and documents disagree with each other — which is why verification cross checks several sources plus the awake patient. A funded pause or a recording adds time or film but audits no description; a second surgeon observing is not required by the protocol; and the site mark must come from the operator personally, not from a colleague.',
          },
          {
            q: 'In the Haynes 2009 NEJM study of 7,688 patients, which pair of death rates is reported for before and after checklist introduction?',
            options: [
              '1.5% before and 0.8% after',
              '0.8% before and 1.5% after',
              '11.0% before and 7.0% after',
              '7.0% before and 11.0% after',
              '3.0% before and 1.6% after',
            ],
            answer: 0,
            explain: 'Deaths fell from 1.5% to 0.8% (P = 0.003). The pair 11.0% to 7.0% is the complication result, not deaths; 3.0% and 1.6% are doubled numbers no arm of the study produced; and the reversed pair confuses before with after — a swap that turns a safety success into a safety catastrophe and is the classic distractor in this item family.',
          },
          {
            q: 'Which checklist phase happens immediately before skin incision, and how many items does it carry?',
            options: [
              'Sign In, with 5 items',
              'Sign In, with 7 items',
              'Time Out, with 7 items',
              'Sign Out, with 5 items',
              'Time Out, with 5 items',
            ],
            answer: 2,
            explain: 'Time Out sits immediately before skin incision and carries 7 items; Sign In, also with 7 items, happens earlier, before anaesthesia; Sign Out carries the 5 remaining items and happens before the patient leaves the operating room. Counting 5 items in a Time Out swaps the phase boundaries — the favourite way of examinations to break 7 + 7 + 5 = 19.',
          },
          {
            q: 'If wrong site surgery occurs about 40 times per week in US hospitals and clinics, the implied annual count is about:',
            options: [
              'about 400 events per year',
              'about 1,040 events per year',
              'about 1,500 events per year',
              'about 2,080 events per year',
              'about 4,160 events per year',
            ],
            answer: 3,
            explain: '40 events per week times 52 weeks is 2,080 events per year. The figure 400 forgets most of the year; 1,040 is a half year (40 × 26); 1,500 is a rounding artifact with no multiplier; and 4,160 double counts by using 104 weeks, twice the calendar. The multiplication is trivial, which is why examinations use it to test whether you know which frequency is being quoted.',
          },
        ],
      },
      {
        kind: 'exercises',
        title: 'Exercises: drill the safety arithmetic and the script',
        sets: [
          {
            level: 'L1',
            questions: [
              {
                q: 'State the three phases of the WHO Surgical Safety Checklist in order, with the moment each happens and its item count.',
                solution: [
                  'Recall that the checklist is one page and has three phases, one at each hand over boundary of an operation.',
                  'Phase 1 is Sign In: it happens before induction of anaesthesia and carries 7 items.',
                  'Phase 2 is Time Out: it happens immediately before skin incision and carries 7 items.',
                  'Phase 3 is Sign Out: it happens before the patient leaves the operating room and carries 5 items.',
                  'Hence the distribution is 7 + 7 + 5 = 19 items on one page.',
                ],
                answer: 'Sign In before anaesthesia (7 items), Time Out before skin incision (7 items), Sign Out before leaving the OR (5 items); total 19.',
              },
              {
                q: 'The Joint Commission estimates about 40 wrong site surgical events per week in US hospitals and clinics. Convert this to an approximate annual count.',
                solution: [
                  'Setup: one year contains 52 weeks, and the weekly rate is assumed constant.',
                  'Multiply the weekly count by the number of weeks: 40 × 52.',
                  'Compute: 40 × 52 = 2,080.',
                  'Hence the estimate is about 2,080 wrong events per year — the figure safety reports quote.',
                ],
                answer: 'About 2,080 wrong surgical events per year.',
              },
            ],
          },
          {
            level: 'L2',
            questions: [
              {
                q: 'The Haynes 2009 study enrolled 3,733 patients before checklist introduction and 3,955 after. Verify the total and find what percentage of the enrolled patients were in the after phase.',
                solution: [
                  'Setup: total = before cohort + after cohort = 3,733 + 3,955.',
                  'Add: 3,733 + 3,955 = 7,688 patients enrolled in total.',
                  'After phase share = 3,955 ÷ 7,688 ≈ 0.5145, that is about 51.4%.',
                  'Hence the study pooled 7,688 patients, of whom roughly 51.4% (3,955) were operated after the checklist arrived.',
                ],
                answer: '7,688 patients in total; the after phase holds about 51.4% of them (3,955 of 7,688).',
              },
              {
                q: 'Deaths fell from 1.5% to 0.8% and complications from 11.0% to 7.0%. State both absolute reductions and interpret one of them per 1,000 operations.',
                solution: [
                  'Deaths: 1.5% − 0.8% = 0.7 percentage points.',
                  'Complications: 11.0% − 7.0% = 4.0 percentage points.',
                  'Per 1,000 operations, 0.7 points is 7 fewer deaths and 4.0 points is 40 fewer complications.',
                  'Hence the absolute gains are 0.7 points for deaths and 4.0 points for complications — 7 lives and 40 complications spared per 1,000 operations.',
                ],
                answer: 'Deaths: 0.7 points (7 per 1,000). Complications: 4.0 points (40 per 1,000).',
              },
              {
                q: 'Using the raw death rates of Haynes 2009, compute the relative reduction in mortality and reconcile it with the "about 47%" quoted in reviews.',
                solution: [
                  'Setup: relative reduction = (before − after) ÷ before × 100.',
                  'Substitute the rates: (1.5 − 0.8) ÷ 1.5 × 100 = 0.7 ÷ 1.5 × 100.',
                  'Compute: 0.7 ÷ 1.5 = 0.4667, times 100 = 46.7%.',
                  'Hence the relative reduction is 46.7%, which reviews round to "about 47%" — the absolute drop of 0.7 points measured against the 1.5% baseline risk.',
                ],
                answer: '46.7% relative reduction in deaths (0.7 points out of a 1.5% before rate).',
              },
            ],
          },
          {
            level: 'L3',
            questions: [
              {
                q: 'Compute the relative reduction in complications from the Haynes 2009 rates (11.0% before, 7.0% after) and compare it with the mortality reduction in both absolute and relative terms.',
                solution: [
                  'Setup: apply relative reduction = (before − after) ÷ before × 100 to the complication rates.',
                  'Substitute: (11.0 − 7.0) ÷ 11.0 × 100 = 4.0 ÷ 11.0 × 100.',
                  'Compute: 4.0 ÷ 11.0 = 0.3636, times 100 = 36.4%.',
                  'Compare: complications fell 4.0 points absolutely (larger than the 0.7 point mortality drop) but only 36.4% relatively (smaller than the 46.7% mortality reduction).',
                  'Hence the absolute and relative rankings disagree, and a competent summary quotes both: 4.0 points and 36.4% for complications, 0.7 points and 46.7% for deaths.',
                ],
                answer: '36.4% relative reduction in complications; bigger absolute drop than deaths, smaller relative drop.',
                figures: [
                  {
                    caption: 'The mortality pair on one scale: 1.5% falls to 0.8%, and the 0.7 point drop measured against 1.5% is the 46.7% relative reduction.',
                    svg: anat1DSF3({ aria: 'Two small bars showing deaths at 1.5 percent before and 0.8 percent after, with a label reading drop of 0.7 points equals 46.7 percent smaller' }),
                  },
                ],
              },
              {
                q: 'Express the register estimate of 1 wrong event per 113,000 operations as a decimal fraction and as events per million operations.',
                solution: [
                  'Setup: the fraction is 1 ÷ 113,000.',
                  'Compute the decimal: 1 ÷ 113,000 ≈ 0.0000088.',
                  'Scale to a per million rate: 0.0000088 × 1,000,000 = 8.8, that is about 8.8 events per million operations.',
                  'Hence the register rate is 0.0000088 of operations, or about 8.8 per million — rare per case, yet still dozens of patients per year in a large country.',
                ],
                answer: '1 in 113,000 ≈ 0.0000088 ≈ 8.8 wrong events per million operations.',
              },
              {
                q: 'A hospital performs 226,000 operations per year across its network. Using the register rate of 1 per 113,000, how many wrong site events does the register predict, and how does this compare with the weekly estimate scaled to the same network?',
                solution: [
                  'Setup: expected events = operations × rate = 226,000 × (1 ÷ 113,000).',
                  'Compute: 226,000 ÷ 113,000 = 2 events per year under the register rate.',
                  'Contrast: the Joint Commission weekly figure is national, about 2,080 events per year across a vastly larger volume of operations.',
                  'Explain the gap: the two numbers use different denominators and different reporting thresholds, so they bound the truth rather than pin it.',
                  'Hence the register predicts 2 events per year for this network, and the honest statement is a range — between the register floor and the accreditation count.',
                ],
                answer: '2 events per year at the register rate; the 40 per week figure is a different denominator and cannot be compared directly.',
              },
            ],
          },
          {
            level: 'L4',
            questions: [
              {
                q: 'Exam style. During the Time Out the consent reads "right knee arthroscopy" but the skin mark sits on the left knee. What is the next best action?',
                solution: [
                  'Setup: a description mismatch at Time Out is precisely the failure mode the protocol exists to catch, so no convention of seniority or schedule pressure applies.',
                  'Option analysis: proceeding with incision converts an ambiguity into a possible wrong side event; marking over the consent silently overrides a document; deferring to the list entry repeats the same error.',
                  'Correct action: stop; keep the patient anaesthetised if already induced only after the team rechecks consent, imaging and the awake patient record; reverify and, if any doubt remains, wake or reverse as needed.',
                  'Hence the answer is to halt before incision and resolve the discrepancy against the primary documents — never proceed, never overwrite, never delegate the doubt.',
                ],
                answer: 'Stop before incision; recheck consent, imaging and marking until every document names the same side.',
              },
              {
                q: 'Exam style. What does P = 0.003 for the mortality reduction in Haynes 2009 actually assert, and what does it not assert?',
                solution: [
                  'Setup: P values speak about the compatibility of the data with a no effect hypothesis, not about the size or the cause of the effect.',
                  'Assert: if the checklist truly had no effect, data this extreme or more would arise about 3 times in 1,000 — strong evidence that the drop from 1.5% to 0.8% is not chance noise.',
                  'Not asserted: that 47% of deaths were "caused" by the checklist; that the effect was 0.003 in size; or that the before and after design excludes observation and compliance bias.',
                  'Hence P = 0.003 licenses belief in a real association, while the honest limits ride alongside it.',
                ],
                answer: 'A drop this large would occur by chance about 3 in 1,000 times if the checklist did nothing; it is not an effect size and not proof of causation.',
              },
              {
                q: 'Exam style. Why must the operating surgeon personally mark the site, rather than the ward nurse, the registrar, or the preoperative checklist form?',
                solution: [
                  'Setup: the marking component of the Universal Protocol names the operator deliberately, so the question is about where description errors hide.',
                  'Error analysis: a ward nurse or proxy can mark correctly in most cases, but any transfer of the description through another person adds one more translation step, and wrong site events concentrate in exactly those hand overs.',
                  'Protocol logic: the operator holds the knife, so the understanding of the operator is the last description that matters; marking it personally fuses the mark, the consent reading and the incision plan in one person and one moment.',
                  'Hence the answer: the operator marks so that the skin, the consent and the mind of the person operating carry the same sentence.',
                ],
                answer: 'The operator marks the site personally — the mark must encode the incision plan, not a handed down note.',
              },
            ],
          },
          {
            level: 'L5',
            questions: [
              {
                q: 'Critique the Haynes 2009 design: list the three most serious threats to its causal claim and say how the authors acknowledged each.',
                solution: [
                  'Setup: the study compared outcomes within 8 hospitals before and after checklist introduction between October 2007 and September 2008, with no concurrent control group.',
                  'Threat 1, observation: teams knew they were participating and were audited, so performance may have improved simply from attention; the authors named this and measured checklist compliance rather than claiming magic paper.',
                  'Threat 2, case mix: the before and after cohorts (3,733 and 3,955) were not randomised, so patient mix could differ; the authors reported baseline characteristics and argued they were broadly comparable.',
                  'Threat 3, compliance heterogeneity: centres differed in how completely the 19 items were voiced, and outcomes tracked completeness, which the authors reported as a central finding, not a footnote.',
                  'Hence the study supports a strong association between a spoken checklist and lower deaths (1.5% to 0.8%) and complications (11.0% to 7.0%), while its before and after design leaves the usual residual doubts that later compliance studies addressed.',
                ],
                answer: 'Observation bias, non randomised case mix, and uneven compliance — all acknowledged by the authors; the association survives, the pure causal claim is narrower.',
              },
              {
                q: 'A hand written note says: "lump above the knee, side as discussed, proceed as planned". Rewrite it as a description a Time Out could audit, and explain each repair.',
                solution: [
                  'Repair 1, laterality: replace "side as discussed" with an explicit left or right, because "as discussed" names no moment, no document and no witness.',
                  'Repair 2, region: replace "above the knee" with a named region or plane anchored term, for example "distal anterior thigh, midline" — the sagittal and coronal words pin what "above" blurs.',
                  'Repair 3, procedure: replace "proceed as planned" with the named operation and approach, since the plan exists only in the document it is written into.',
                  'Recheck: the rewritten sentence must agree word for word with consent, list, imaging and mark, and every one of those must be shown to the patient where possible.',
                  'Hence the auditable form reads, for example: "excision of lipoma, right distal anterior thigh, midline, marked by the operator, imaging not required" — every claim checkable by every ear in the room.',
                ],
                answer: 'Name the side, the region in plane terms, and the exact procedure; a description is auditable only when each word can be checked against a document or a mark.',
              },
            ],
          },
          {
            level: 'L6',
            questions: [
              {
                q: 'Map the anatomical vocabulary of this chapter onto the structure of the 19 item WHO checklist: for each phase, show which items require laterality, which require plane or region language, and why the phases cannot be reordered.',
                solution: [
                  'Setup: treat the 19 items (7 + 7 + 5) as descriptions that must be either spoken or displayed at fixed boundaries.',
                  'Sign In (7 items): the identity, site, procedure and consent items consume laterality and region words directly — the patient is still awake, so this is the only phase where the patient can correct the side himself.',
                  'Time Out (7 items): the incision site statement, mark visualisation and imaging items consume the full grammar — side, plane, region and level — because after incision the mirror image error becomes irreversible.',
                  'Sign Out (5 items): the specimen and procedure items consume region and side words for the record, turning the operated reality back into auditable text for pathology and follow up.',
                  'Ordering: Sign In needs a conscious patient, Time Out needs a draped field and a whole team, Sign Out needs a completed operation; each phase consumes a description the previous phase produced, so the sequence is a dependency chain, not a preference.',
                  'Hence the checklist is anatomical language scheduled: laterality at the awake boundary, full plane and region grammar at the incision boundary, and record language at the exit boundary.',
                ],
                answer: 'Sign In spends laterality on a conscious patient; Time Out spends the complete grammar on the incision field; Sign Out converts the performed anatomy into record text; the order is forced by which descriptions exist at each boundary.',
              },
              {
                q: '"A checklist is a floor, not a cure." Defend or attack this claim using the numbers of this lesson, and state the design of a study that would settle the question.',
                solution: [
                  'Setup: the claim separates what the 19 spoken items guarantee (a floor: no silent, unchecked description at a hand over boundary) from what they cannot guarantee (competence, diagnosis, surgical skill).',
                  'Defence from evidence: deaths 1.5% to 0.8% (46.7% relative) and complications 11.0% to 7.0% (36.4% relative) over 7,688 patients show the floor is not cosmetic — description failures were killing real numbers of patients.',
                  'Attack acknowledged: the effect tracked compliance; a perfunctory recitation leaves the floor uninstalled; and no page can supply an anatomical grammar the team never learned.',
                  'Settling study: a stepped wedge randomised trial across many hospitals, with concealed sequencing, blinded outcome adjudication, and compliance measured by independent observers, comparing phased versus delayed introduction of the spoken checklist.',
                  'Hence the honest position: the checklist is a load bearing floor that measurably saves lives when spoken in earnest, and a ceiling made of nothing — because pages do not know anatomy, teams do.',
                ],
                answer: 'The floor is real (1.5% to 0.8%, 11.0% to 7.0%) but compliance dependent; only a randomised, compliance audited design separates the ritual from the rescue.',
              },
            ],
          },
        ],
      },
  ],
};
