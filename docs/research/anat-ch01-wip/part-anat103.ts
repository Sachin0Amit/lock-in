import type { Lesson } from '../../../src/data/library/types'

/**
 * part-anat103.ts — part file for ANATOMY lesson 1.3
 * "The Nine-Region Map Held" (EXAM-GAP LANE RUN 4, seat anat103;
 * amendment-5 double-retry death -> ORCHESTRATOR-BUILT on the run-2
 * cell102 precedent).
 *
 * The lesson: the body's cavity map (dorsal cranial + vertebral, ventral
 * thoracic + abdominopelvic, the diaphragm divider); the abdomen's two
 * schemes (4 quadrants from median + transumbilical planes; 9 regions from
 * subcostal L3 + transtubercular L5 (+ the transpyloric L1 alternative) and
 * the two midclavicular verticals); the nine names; organ-to-region
 * assignments; McBurney's point (1/3 along the ASIS-umbilicus line; the
 * 12 cm -> 4 cm and 8 cm instance).
 *
 * Pinned numbers recomputed in v-anat103.ts; palette vivid warm table only;
 * helpers prefixed anat1C so sibling seats cannot collide.
 */

const c1C = {
  ink: '#166534',
  mid: '#65a30d',
  teal: '#0d9488',
  tealInk: '#0f766e',
  amber: '#d97706',
  orange: '#ea580c',
  red: '#dc2626',
  green: '#16a34a',
  panel: '#fef3c7',
  panel2: '#ffedd5',
  sep: '#fcd34d',
  faint: '#5eead4',
  white: '#ffffff',
  paper: '#fffdf5',
  inkOnPaper: '#1c1917',
}
const f1C = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

const r1C = (v: number): number => Math.round(v * 10) / 10

const anat1CSvg = (w: number, h: number, aria: string, body: string): string =>
  `<svg viewBox="0 0 ${r1C(w)} ${r1C(h)}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${aria}" font-family="${f1C}">${body}</svg>`

const anat1CTxt = (
  x: number, y: number, s: string,
  size = 12.5, color = c1C.ink, anchor = 'middle', weight = '600',
): string =>
  `<text x="${r1C(x)}" y="${r1C(y)}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const anat1CLine = (
  x1: number, y1: number, x2: number, y2: number,
  color = c1C.ink, w = 2.4, dash = '',
): string =>
  `<line x1="${r1C(x1)}" y1="${r1C(y1)}" x2="${r1C(x2)}" y2="${r1C(y2)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const anat1CDot = (x: number, y: number, color = c1C.ink, r = 3.4): string =>
  `<circle cx="${r1C(x)}" cy="${r1C(y)}" r="${r}" fill="${color}"/>`

const anat1CRect = (
  x: number, y: number, w: number, h: number,
  fill = 'none', stroke = '', sw = 0, rx = 6, opacity = 1,
): string =>
  `<rect x="${r1C(x)}" y="${r1C(y)}" width="${r1C(w)}" height="${r1C(h)}" rx="${rx}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}${opacity !== 1 ? ` opacity="${opacity}"` : ''}/>`

/* F1 — the cavity map */
const anat1CFig1 = ({ aria }: { aria: string }): string => {
  const parts: string[] = []
  parts.push(anat1CRect(10, 10, 460, 320, c1C.paper, c1C.green, 1.4, 10))
  // dorsal column
  parts.push(anat1CTxt(105, 42, 'DORSAL', 13, c1C.tealInk, 'middle', '700'))
  parts.push(anat1CRect(40, 56, 130, 60, c1C.panel, c1C.teal, 2.2, 8))
  parts.push(anat1CTxt(105, 80, 'cranial', 12, c1C.tealInk))
  parts.push(anat1CTxt(105, 98, 'the brain', 10.5, c1C.mid))
  parts.push(anat1CRect(40, 124, 130, 60, c1C.panel, c1C.teal, 2.2, 8))
  parts.push(anat1CTxt(105, 148, 'vertebral', 12, c1C.tealInk))
  parts.push(anat1CTxt(105, 166, 'the spinal cord', 10.5, c1C.mid))
  parts.push(anat1CLine(105, 116, 105, 124, c1C.teal, 2))
  // ventral column
  parts.push(anat1CTxt(345, 42, 'VENTRAL', 13, c1C.orange, 'middle', '700'))
  parts.push(anat1CRect(240, 56, 210, 70, c1C.panel2, c1C.amber, 2.2, 8))
  parts.push(anat1CTxt(345, 82, 'thoracic', 12, c1C.amber, 'middle', '700'))
  parts.push(anat1CTxt(345, 100, 'heart and lungs', 10.5, c1C.mid))
  // the diaphragm divider
  parts.push(anat1CLine(240, 134, 450, 134, c1C.red, 3.4))
  parts.push(anat1CTxt(452, 131, 'the diaphragm', 11, c1C.red, 'end', '700'))
  parts.push(anat1CTxt(452, 146, 'the divider', 10, c1C.red, 'end'))
  parts.push(anat1CRect(240, 156, 210, 110, c1C.panel2, c1C.amber, 2.2, 8))
  parts.push(anat1CTxt(345, 196, 'abdominopelvic', 12, c1C.amber, 'middle', '700'))
  parts.push(anat1CTxt(345, 214, 'abdomen + pelvis', 10.5, c1C.mid))
  parts.push(anat1CTxt(230, 300, 'two dorsal subcavities + two ventral divisions, one muscular divider', 11, c1C.ink))
  return anat1CSvg(480, 330, aria, parts.join(''))
}

/* F2 — the nine-region grid with the four planes */
const anat1CFig2 = ({ aria }: { aria: string }): string => {
  const parts: string[] = []
  parts.push(anat1CRect(10, 10, 440, 330, c1C.paper, c1C.green, 1.4, 10))
  const x0 = 90, y0 = 70, cw = 90, ch = 70
  const names = [
    ['right', 'hypochondriac'], ['epigastric', ''], ['left', 'hypochondriac'],
    ['right', 'lumbar'], ['umbilical', ''], ['left', 'lumbar'],
    ['right iliac', '(inguinal)'], ['hypogastric', '(pubic)'], ['left iliac', '(inguinal)'],
  ]
  for (let i = 0; i < 9; i++) {
    const col = i % 3, row = Math.floor(i / 3)
    const x = x0 + col * cw, y = y0 + row * ch
    parts.push(anat1CRect(x + 4, y + 4, cw - 8, ch - 8, row === 1 ? c1C.panel : c1C.panel2, c1C.green, 1.8, 8))
    parts.push(anat1CTxt(x + cw / 2, y + (names[i][1] ? 30 : 42), names[i][0], 11.5, c1C.ink, 'middle', '700'))
    if (names[i][1]) parts.push(anat1CTxt(x + cw / 2, y + 46, names[i][1], 10.5, c1C.mid))
  }
  // plane chips
  parts.push(anat1CTxt(30, y0 + ch + 8, 'subcostal', 10.5, c1C.orange, 'start', '700'))
  parts.push(anat1CTxt(30, y0 + ch + 22, 'plane: L3', 10.5, c1C.orange, 'start'))
  parts.push(anat1CTxt(30, y0 + 2 * ch + 8, 'transtubercular', 10.5, c1C.amber, 'start', '700'))
  parts.push(anat1CTxt(30, y0 + 2 * ch + 22, 'plane: L5', 10.5, c1C.amber, 'start'))
  parts.push(anat1CTxt(x0 + 1.5 * cw, y0 + 9 * ch + 18, 'the two midclavicular verticals drop from each clavicle\u2019s midpoint', 10.5, c1C.tealInk))
  parts.push(anat1CTxt(x0 + 1.5 * cw, 40, 'nine regions = a 3 by 3 grid, nine honest names', 12, c1C.ink, 'middle', '700'))
  return anat1CSvg(460, 350, aria, parts.join(''))
}

/* F3 — the quadrant map */
const anat1CFig3 = ({ aria }: { aria: string }): string => {
  const parts: string[] = []
  parts.push(anat1CRect(10, 10, 400, 270, c1C.paper, c1C.green, 1.4, 10))
  const x0 = 90, y0 = 50, cw = 110, ch = 90
  const quads = [['right upper', 'RUQ'], ['left upper', 'LUQ'], ['right lower', 'RLQ'], ['left lower', 'LLQ']]
  for (let i = 0; i < 4; i++) {
    const col = i % 2, row = Math.floor(i / 2)
    const x = x0 + col * cw, y = y0 + row * ch
    parts.push(anat1CRect(x + 4, y + 4, cw - 8, ch - 8, i % 2 ? c1C.panel : c1C.panel2, c1C.green, 1.8, 8))
    parts.push(anat1CTxt(x + cw / 2, y + 42, quads[i][0], 12, c1C.ink, 'middle', '700'))
    parts.push(anat1CTxt(x + cw / 2, y + 62, quads[i][1], 12, c1C.orange, 'middle', '700'))
  }
  parts.push(anat1CLine(x0 + cw, y0, x0 + cw, y0 + 2 * ch, c1C.orange, 2.8))
  parts.push(anat1CLine(x0, y0 + ch, x0 + 2 * cw, y0 + ch, c1C.orange, 2.8))
  parts.push(anat1CTxt(x0 + cw, y0 - 8, 'median plane', 10.5, c1C.orange))
  parts.push(anat1CTxt(x0 + 2 * cw + 6, y0 + ch, 'transumbilical plane', 10.5, c1C.orange, 'start'))
  parts.push(anat1CDot(x0 + cw, y0 + ch, c1C.red, 4))
  parts.push(anat1CTxt(x0 + cw + 8, y0 + ch - 8, 'at the umbilicus', 10.5, c1C.red, 'start'))
  parts.push(anat1CTxt(x0 + cw, y0 + 2 * ch + 28, 'two planes, four quadrants: the ward\u2019s fast scheme', 11.5, c1C.ink))
  return anat1CSvg(420, 290, aria, parts.join(''))
}

/* F4 — the McBurney construction */
const anat1CFig4 = ({ aria }: { aria: string }): string => {
  const parts: string[] = []
  parts.push(anat1CRect(10, 10, 460, 270, c1C.paper, c1C.green, 1.4, 10))
  // the line ASIS -> umbilicus
  parts.push(anat1CLine(70, 190, 390, 90, c1C.green, 3))
  parts.push(anat1CDot(70, 190, c1C.amber, 5))
  parts.push(anat1CTxt(70, 212, 'right ASIS', 11.5, c1C.amber, 'middle', '700'))
  parts.push(anat1CDot(390, 90, c1C.teal, 5))
  parts.push(anat1CTxt(390, 76, 'umbilicus', 11.5, c1C.teal, 'middle', '700'))
  // the 1/3 point
  const mx = 70 + (390 - 70) / 3
  const my = 190 + (90 - 190) / 3
  parts.push(anat1CDot(mx, my, c1C.red, 6))
  parts.push(anat1CTxt(mx, my - 16, 'McBurney\u2019s point', 11.5, c1C.red, 'middle', '700'))
  parts.push(anat1CTxt(mx, my - 30, '1/3 of the way', 10.5, c1C.red))
  // chips
  parts.push(anat1CTxt(170, 172, '4 cm', 11.5, c1C.orange, 'middle', '700'))
  parts.push(anat1CTxt(288, 118, '8 cm', 11.5, c1C.amber, 'middle', '700'))
  parts.push(anat1CTxt(230, 246, 'on a 12 cm line: 12 \u00d7 1/3 = 4 cm from the ASIS, 8 cm from the umbilicus', 11, c1C.ink))
  return anat1CSvg(480, 290, aria, parts.join(''))
}

/* solution figures */
const anat1CSF1 = ({ aria }: { aria: string }): string => {
  const parts: string[] = []
  parts.push(anat1CRect(10, 10, 380, 150, c1C.paper, c1C.green, 1.4, 10))
  // the thirds ladder
  parts.push(anat1CLine(40, 80, 340, 80, c1C.green, 3))
  for (const fx of [140, 240]) parts.push(anat1CLine(fx, 70, fx, 90, c1C.teal, 2))
  parts.push(anat1CTxt(90, 60, '1/3', 12, c1C.red, 'middle', '700'))
  parts.push(anat1CTxt(190, 60, '1/3', 12, c1C.mid, 'middle'))
  parts.push(anat1CTxt(290, 60, '1/3', 12, c1C.mid, 'middle'))
  parts.push(anat1CTxt(40, 106, 'ASIS', 11, c1C.amber))
  parts.push(anat1CTxt(340, 106, 'umbilicus', 11, c1C.teal))
  parts.push(anat1CDot(140, 80, c1C.red, 5))
  parts.push(anat1CTxt(140, 128, 'McBurney\u2019s point: the first third from the ASIS', 11, c1C.ink))
  return anat1CSvg(400, 170, aria, parts.join(''))
}

const anat1CSF2 = ({ aria }: { aria: string }): string => {
  const parts: string[] = []
  parts.push(anat1CRect(10, 10, 380, 150, c1C.paper, c1C.green, 1.4, 10))
  parts.push(anat1CTxt(190, 40, '12 cm total', 12, c1C.ink, 'middle', '700'))
  parts.push(anat1CRect(50, 60, 130, 26, c1C.panel2, c1C.orange, 2, 6))
  parts.push(anat1CTxt(115, 78, '4 cm (1/3)', 11.5, c1C.orange, 'middle', '700'))
  parts.push(anat1CRect(180, 60, 260 - 180 + 200, 26, c1C.panel, c1C.amber, 2, 6))
  parts.push(anat1CTxt(285, 78, '8 cm (2/3)', 11.5, c1C.amber, 'middle', '700'))
  parts.push(anat1CTxt(190, 118, '12 \u00d7 1/3 = 4 and 12 \u2212 4 = 8: the two distances in one line', 11, c1C.tealInk))
  return anat1CSvg(400, 170, aria, parts.join(''))
}

const anat1CSF3 = ({ aria }: { aria: string }): string => {
  const parts: string[] = []
  // quadrant-count chain: 2 planes x 2 halves = 4
  parts.push(anat1CRect(10, 10, 380, 150, c1C.paper, c1C.green, 1.4, 10))
  parts.push(anat1CTxt(190, 40, '2 planes \u00d7 2 halves = 4 quadrants', 12, c1C.ink, 'middle', '700'))
  parts.push(anat1CTxt(190, 70, '9 regions: 3 columns \u00d7 3 rows = 9', 12, c1C.orange, 'middle', '700'))
  parts.push(anat1CTxt(190, 100, 'quadrants: fast ward speech', 11, c1C.mid))
  parts.push(anat1CTxt(190, 122, 'regions: finer written description', 11, c1C.mid))
  return anat1CSvg(400, 170, aria, parts.join(''))
}

export const lessonAnat103: Lesson = {
  id: 'anat-the-nine-region-map-held',
  number: '1.3',
  title: 'The Nine-Region Map Held',
  concepts: [
    'body cavities', 'diaphragm divider', 'nine regions', 'four quadrants',
    'subcostal plane', 'transtubercular plane', "McBurney's point",
  ],
  objectives: [
    'Reproduce the body\u2019s cavity map and the diaphragm\u2019s division',
    'Build the nine regions from their four planes and name all nine cold',
    'Choose honestly between the quadrant and region schemes',
    'Assign the major organs to their regions at survey depth',
    'Construct McBurney\u2019s point from the one-third fraction',
  ],
  prerequisites: ['anat-the-position-and-the-terms-by-drill', 'anat-the-three-planes-with-the-imaging-correlate'],
  blocks: [
    { kind: 'para', text: 'Two lessons built the grammar: the position fixed the frame, the planes fixed the cuts. This lesson builds the addresses \u2014 the named places where findings live. It begins one storey above the abdomen, with the body\u2019s cavities, because every address in the trunk presumes the cavity it sits in; it then maps the abdomen twice, once fast for the ward and once fine for the record; and it ends with the map\u2019s most famous single point, where a fraction learned in school becomes a clinical test performed at the bedside. Hold the chapter\u2019s promise in view throughout: language here is not decoration \u2014 it is how a finding is told so that it can be found again by every reader who follows.' },
    { kind: 'para', text: 'Consider for a moment why named places beat compass directions in medicine. "Three finger-widths below and right of the navel" describes a spot but commits to nothing \u2014 whose fingers, facing which way, on which patient\u2019s frame. "Right iliac region" commits everything: the territory is shared, bounded by named planes, and identical in every textbook ever printed. The named address also survives translation \u2014 the Latin roots carry the same territory through every language of medicine \u2014 while a hand-width description dies with the hand. This is the deep reason the profession invests a whole chapter in its first geography: the names are the only coordinates that never need re-deriving, and re-deriving coordinates at a bedside is exactly where errors are born.' },
    { kind: 'heading', text: 'The Body\u2019s Cavities First' },
    { kind: 'para', text: 'Definition, formally. The body contains two great cavity systems. The **dorsal cavity** runs along the back and has two subcavities: the **cranial cavity**, housing the brain within the skull, and the **vertebral cavity** (the spinal canal), housing the spinal cord within the vertebral column. The **ventral cavity** runs along the front and is larger and busier: it divides into the **thoracic cavity**, housing the heart and lungs, and the **abdominopelvic cavity**, housing the abdominal organs and the pelvic viscera. And between the thoracic and the abdominopelvic divisions stands the single most important wall in this part of anatomy: the **diaphragm**, the muscular sheet whose dome separates chest from abdomen.' },
    { kind: 'callout', tone: 'definition', title: 'The cavity census', text: 'Dorsal: cranial + vertebral (two subcavities, one nervous tenant). Ventral: thoracic + abdominopelvic (two divisions), separated by the diaphragm. Two systems, four named compartments, one muscular divider.' },
    { kind: 'figure', caption: 'Figure 1 — the cavity map: the dorsal system (cranial + vertebral) runs along the back; the ventral system (thoracic + abdominopelvic) runs along the front, and the diaphragm is the one muscular divider between its two divisions.', svg: anat1CFig1({ aria: 'A cavity map with the dorsal column of cranial and vertebral cavities beside the ventral column of thoracic and abdominopelvic cavities, a red line marking the diaphragm as the divider.' }) },
    { kind: 'para', text: 'Why the cavities matter before the regions: because a cavity is a behaviour as much as a place. Problems spread within cavities along their own floors and ceilings; the diaphragm\u2019s domes are the thorax\u2019s floor and the abdomen\u2019s ceiling at once; the pleural spaces slide within the thoracic division. When a later chapter prices a pneumothorax or a peritoneal reflection, the vocabulary of this page is what it will use. For now hold the honest summary: four named compartments, one divider, and a map every reader shares \u2014 the address system\u2019s storeys.' },
    { kind: 'para', text: 'The thoracic and abdominopelvic divisions carry their own internal furniture, and naming it now keeps later chapters honest. Within the thoracic division sit the two pleural cavities, one wrapped round each lung, and the pericardial cavity wrapping the heart \u2014 spaces defined by their coverings, each a potential register for the fluids that collect when disease strikes. The abdominopelvic division subdivides, in the same honest spirit, into the abdominal cavity proper and the pelvic cavity, the pelvic inlet \u2014 the bony rim you will walk in the pelvis chapter \u2014 drawing the line between them. None of this furniture is examined in detail yet; what belongs to today is its existence: each named space is an address within the address, and reports use the same grammar at every scale.' },
    { kind: 'para', text: 'The cavity map also explains the grammar of spread that clinical speech takes for granted. An abdominal collection tracking under a diaphragm dome is described in exactly those words because the diaphragm IS the shared wall; a pleural problem stays pleural until a procedure crosses the parietal covering. The map\u2019s power is precisely its conservatism: the compartments were fixed long before any particular patient, so a sentence built on them carries the same territory to every reader. That is the chapter\u2019s refrain in its first key: shared names, shared territory, shared safety.' },
    { kind: 'heading', text: 'The Abdomen\u2019s Two Schemes' },
    { kind: 'para', text: 'The abdomen needs its own finer mapping, and anatomy supplies two schemes, honest about their different jobs. The **four-quadrant scheme** is the ward\u2019s fast speech: two planes \u2014 the median sagittal plane running down the body\u2019s middle and the **transumbilical plane** running horizontally through the umbilicus \u2014 cross at the navel and cut the abdomen into right-upper, left-upper, right-lower and left-lower quadrants. The scheme is fast to say, fast to teach, and honest enough for first reports: the appendicitis that points to the right-lower quadrant, the gallbladder story that lives in the right-upper.' },
    { kind: 'figure', caption: 'Figure 2 — the quadrant map: median plane and transumbilical plane crossing at the umbilicus, four quadrants named, RUQ, LUQ, RLQ, LLQ.', svg: anat1CFig3({ aria: 'A four-quadrant abdominal grid with the median and transumbilical planes crossing at the umbilicus, quadrants labelled right upper, left upper, right lower and left lower.' }) },
    { kind: 'para', text: 'The **nine-region scheme** is the record\u2019s fine speech: two horizontal planes and two vertical planes cross to cut the abdomen into a three-by-three grid of nine named regions. The two horizontals are the **subcostal plane**, passing through the body at the level of the third lumbar vertebra (L3), and the **transtubercular plane**, passing through the level of the fifth lumbar vertebra (L5) and joining the iliac tubercles; the two verticals are the **midclavicular lines**, dropped from the midpoint of each clavicle. (Some schemes raise the upper horizontal to the **transpyloric plane**, at the inferior border of the first lumbar vertebra (L1); the honest habit is to say which scheme you are using.) The grid\u2019s arithmetic is the tiling itself: three columns by three rows makes nine.' },
    { kind: 'figure', caption: 'Figure 3 — the nine-region grid: subcostal plane at L3 and transtubercular plane at L5 as the horizontals, the midclavicular verticals, and the nine names held in a 3 by 3 layout.', svg: anat1CFig2({ aria: 'A nine-region abdominal grid with rows labelled right hypochondriac, epigastric and left hypochondriac, right lumbar, umbilical and left lumbar, right iliac, hypogastric and left iliac, with plane chips for L3 and L5.' }) },
    { kind: 'table', caption: 'The nine regions, held cold, row by row', head: ['Right column', 'Middle column', 'Left column'], rows: [
      ['right hypochondriac', 'epigastric', 'left hypochondriac'],
      ['right lumbar', 'umbilical', 'left lumbar'],
      ['right iliac (inguinal)', 'hypogastric (pubic)', 'left iliac (inguinal)'],
    ] },
    { kind: 'para', text: 'Hold the nine names by their logic, not by rote alone. The top row sits under the ribs: hypochondriac to either side (the old word\u2019s root places the region below the costal cartilages), epigastric in the middle (over the stomach). The middle row is the belt: lumbar to either side, umbilical at the centre. The bottom row holds the groins and the pubis: iliac (inguinal) to either side, hypogastric at the centre (below the stomach\u2019s register, over the bladder). Read the grid row by row and the names pay for themselves: each is an address where a finding can be told and found again.' },
    { kind: 'para', text: 'The quadrant scheme\u2019s four tiles each carry their fast register, worth one line each now that the organ names are coming. The right-upper quadrant holds the liver\u2019s bulk, the gallbladder and the hepatic flexure of the colon; the left-upper holds the stomach\u2019s great curve, the spleen and the splenic flexure. The right-lower holds the appendix\u2019s territory \u2014 this lesson\u2019s headline \u2014 along with the terminal ileum and the right ovary in the female register; the left-lower holds the sigmoid\u2019s loops and the left ovary. Read the tiles as the ward\u2019s shorthand: one word each, one territory each, and the examination already half-aimed by the time the word is out.' },
    { kind: 'para', text: 'Quadrant speech also disciplines the EXAMINATION, not just the description. Palpation proceeds quadrant by quadrant in a routine order, so the examiner\u2019s hands traverse the same map the report will speak; tenderness is recorded by tile, guarding and rigidity likewise. The discipline\u2019s virtue is again repeatability: two examiners, one map, comparable findings \u2014 and when the second examiner disagrees, the disagreement is itself localizable, because the tiles are shared. This is the language\u2019s safety value in miniature, met here for the first time at the bedside\u2019s pace.' },
    { kind: 'para', text: 'Fast speech deserves its worked example, so take the classic ward sentence apart: \u201ctenderness in the RUQ, guarding, worse after fatty meals.\u201d The tile \u2014 right-upper quadrant \u2014 loads the biliary shortlist; the guarding records the examination\u2019s finding; the timing ties the story to the gallbladder\u2019s work. Every word is general vocabulary, yet the sentence hands the next reader a working hypothesis before they enter the room. Now imagine the same sentence without the tile: \u201ctenderness, guarding, worse after fatty meals\u201d \u2014 competent words, lost coordinates. The tile is the sentence\u2019s engine, and building such sentences is this lesson\u2019s practical craft.' },
    { kind: 'callout', tone: 'insight', title: 'Quadrants or regions \u2014 an honest choice', text: 'Neither scheme is better; they answer different speeds of question. Quadrants are fast ward speech, four tiles from two planes. Regions are fine written speech, nine tiles from four planes, each tile with a name that carries anatomy in it. Speak in quadrants at the bedside; write in regions when the record must be found again years later. The honest error is mixing the two in one sentence without saying which scheme you are in.' },
    { kind: 'para', text: 'A practical rehearsal fixes the grid on your own body before any patient\u2019s. Palpate the bony margin of your own ribs front and sides: the soft notch below the costal margin is the subcostal plane\u2019s territory, and the name now tells you its vertebral behind-the-scenes address of L3. Find your own iliac tubercles \u2014 the bony bumps at the outer ends of the groin crease line: the line joining them is the transtubercular plane, L5 behind. Drop a mental line from the midpoint of each collarbone toward the groin crease: those are the midclavicular verticals. The grid now sits on you; the next patient inherits it. Ten seconds of self-palpation buys the map for life, and no atlas can teach it faster.' },
    { kind: 'para', text: 'One honesty note on the vertebral levels: the planes are named by their TYPICAL levels, and bodies vary \u2014 build and habit shift the landmarks a little from patient to patient. The honest reading is the one this lesson has used throughout: L3 and L5 name the conventional planes (with the transpyloric L1 as some schemes\u2019 alternative upper line), and the patient in front of you defines the local truth. The levels are the shared scaffold, not a promise; the examination is the local survey. That double bookkeeping \u2014 convention for the vocabulary, examination for the case \u2014 is the map\u2019s honest terms of service.' },
    { kind: 'para', text: 'One rehearsal binds the whole map before the organ register: read your own abdomen as a grid, in one slow pass. Top row, under the ribs: the right hypochondriac over the liver\u2019s reach, the epigastric in the middle over the stomach, the left hypochondriac beside it. Middle row, the belt: lumbar on each flank, umbilical at the centre where the fast scheme\u2019s two planes crossed. Bottom row: iliac on each side above the groin creases, hypogastric in the middle over the bladder. Say the nine names in that order three times, feeling each territory as you name it, and then place the McBurney point: one third along the right-hand line from the spine end. The entire lesson now lives under your own hand \u2014 four cavities above, nine regions across, one constructed point \u2014 and no patient\u2019s map will ever feel foreign again.' },
    { kind: 'heading', text: 'The Map\u2019s Payload: Organs to Regions' },
    { kind: 'para', text: 'The map earns its keep as the organ register\u2019s index. At survey depth the assignments to hold are these. The **liver** fills much of the right hypochondriac region and crosses the epigastric; the **stomach** lives epigastric with a left-hypochondriac reach; the **gallbladder** sits on the liver\u2019s under-surface in the right hypochondrium, which is why the right-upper quadrant is its quadrant. The **small bowel** is central, umbilical by name and habit; the **colon** frames the whole grid on its outside. The **appendix** \u2014 of the next point\u2019s fame \u2014 belongs to the right iliac region, which is the right-lower quadrant by the fast scheme. The **bladder**, when full, rises into the hypogastric region; the **sigmoid colon** favours the left iliac; and the **kidneys** flank the spine behind, in the lumbar register on both sides.' },
    { kind: 'para', text: 'Two honesty notes on that register. First, these are survey addresses, not precise surveys: organs move with filling, with posture, with the body\u2019s habit, and the map is a shared vocabulary for where a finding TENDS to be \u2014 the examination of the patient, not the atlas, decides the individual case. Second, the region names carry no promise of pathology: a right-lower-quadrant pain is not an appendix until the history and the examination say so. The map tells the reader where; it is the clinician\u2019s job to tell them what.' },
    { kind: 'para', text: 'The register also runs in reverse, and the reverse is the examiner\u2019s direction. Given a complaint in the left iliac region, the shortlist opens with the sigmoid colon\u2019s cramps; given the right hypochondriac, the biliary register wakes first. The map does not diagnose \u2014 the history and the examination do that \u2014 but it loads the shortlist in the right order and lets the student\u2019s questions land where the territory points. Practise the reverse run until it is reflex: region to shortlist, quadrant to shortlist, and back to region for the written record. The vocabulary\u2019s two directions \u2014 address the organ, and shortlist the complaint \u2014 are the same map read both ways.' },
    { kind: 'para', text: 'A note on the kidneys\u2019 honesty, because the register says \u201clumbar, behind\u201d and the behind matters. The kidneys sit against the posterior abdominal wall, one flank each side of the spine, sheltered by the ribs\u2019 lower reach \u2014 which is why kidney complaints often announce themselves in the LOIN rather than the front of the abdomen, and why the front-of-the-grid map under-reports them. The lesson\u2019s survey addresses are honest for the front of the trunk; the posterior register gets its own pages in the abdominal chapter, and the wise student keeps the two straight from the start: front map for front complaints, loin register for kidney stories.' },
    { kind: 'heading', text: "McBurney's Point: the Map's Arithmetic" },
    { kind: 'para', text: 'One point on the map is famous enough to carry its own name and its own arithmetic. **McBurney\u2019s point** sits one third of the way along the line from the right anterior superior iliac spine (the ASIS, the bony prominence at the front of the hip) to the umbilicus. In words: take the straight line joining those two landmarks; walk one third of the way from the spine end. The point\u2019s fame is clinical: maximal tenderness there is the classic sign of appendicitis, because the point approximates the appendix\u2019s usual surface projection in the right iliac region. The eponym honours Charles McBurney, the surgeon who described the tenderness\u2019s seat in the 1880s.' },
    { kind: 'para', text: 'The arithmetic is the schoolroom\u2019s, and it is worth doing once in full. On a patient whose ASIS-to-umbilicus line measures twelve centimetres, one third of the way is twelve \u00d7 one third = four centimetres from the ASIS, and the remainder \u2014 twelve minus four \u2014 eight centimetres from the umbilicus. The two distances always sum to the line\u2019s length, which is the quiet check on every such computation: a third plus two thirds is the whole. The fraction generalises to any patient\u2019s line, which is the point of pinning the method rather than the centimetres.' },
    { kind: 'figure', caption: 'Figure 4 — the McBurney construction: the line from the right ASIS to the umbilicus, the point at one third from the spine end, and the twelve-centimetre instance handing out four and eight.', svg: anat1CFig4({ aria: 'A line from the right ASIS to the umbilicus with McBurney point marked one third of the way from the ASIS, chips reading 4 cm and 8 cm on a 12 cm line.' }) },
    { kind: 'para', text: 'How the point is actually examined, in one honest paragraph. The examiner\u2019s hand presses gradually at the constructed spot \u2014 one third along the line, as the arithmetic fixed it \u2014 watching the patient\u2019s face rather than the finger, and asks the patient to say which pain is the deep one and which is the guard. Rebound, guarding and the patient\u2019s wince are the examination\u2019s data; the point\u2019s construction merely aims the hand. And the honesty clause that the examination teaches from day one: a negative McBurney test does not empty the right iliac region of differential diagnoses, because appendices move and patients vary \u2014 the point is the classic seat, not a contract. The map aims the examination; it never replaces it.' },
    { kind: 'para', text: 'The point also anchors a family of bedside signs at survey depth, named here so the ward\u2019s speech does not surprise you: pain that deepens when the hip is extended stretches a muscle behind the appendix and is read accordingly; pain on flexing and rotating the hip inward engages a different muscle in the same region. Each sign is the region\u2019s anatomy interrogated through a movement \u2014 and each is recorded, like everything in this lesson, by the shared address. You will meet their full registers in the abdominal chapter; what belongs to today is the shape of the trick: the named place, the movement that interrogates it, the vocabulary that records the answer.' },
    { kind: 'para', text: 'The moving-appendix honesty deserves its own paragraph, because examinations ask it and patients live it. The appendix\u2019s position varies with its mesentery\u2019s length: some appendices curl behind the caecum (the retrocaecal register, where posterior complaints can mute the front-wall signs), some dip toward the pelvis (where the complaint may reach the bladder register\u2019s edge). The construction of McBurney\u2019s point therefore aims at the USUAL projection \u2014 the address where the classic case presents \u2014 and the examination reads the patient\u2019s own anatomy against that scaffold. When a stem describes atypical tenderness, the honest answer respects the variance rather than forcing the classic address onto an atypical patient; the map\u2019s whole discipline, again, is convention for the vocabulary and examination for the case.' },
    { kind: 'derivation', title: 'The two distances from the one-third fraction', statement: 'Given the line length, the fraction alone fixes both distances \u2014 the derivation is one line each.', steps: [
      { label: 'State the fraction', formula: 'd_{\\text{ASIS}} = \\frac{1}{3} \\times L', explanation: 'the point sits one third of the line\u2019s length from the ASIS end; L is the ASIS-to-umbilicus distance.' },
      { label: 'Substitute the instance', formula: 'd_{\\text{ASIS}} = \\frac{1}{3} \\times 12\\,\\text{cm} = 4\\,\\text{cm}', explanation: 'on a twelve-centimetre line the point sits four centimetres from the ASIS.' },
      { label: 'Take the remainder', formula: 'd_{\\text{umbilicus}} = L - d_{\\text{ASIS}} = 12 - 4 = 8\\,\\text{cm}', explanation: 'the rest of the line belongs to the umbilicus side: eight centimetres.' },
      { label: 'Check the sum', formula: '4 + 8 = 12', explanation: 'the two distances sum to the whole line \u2014 the fraction\u2019s bookkeeping closes.' },
    ], result: '4 cm from the ASIS and 8 cm from the umbilicus on a 12 cm line \u2014 the method, not the centimetres, is the keeper.' },
    { kind: 'formula', name: "McBurney's construction", latex: 'd_{\\text{ASIS}} = \\frac{L}{3}, \\quad d_{\\text{umbilicus}} = L - \\frac{L}{3} = \\frac{2L}{3}', note: 'one third from the ASIS, two thirds from the umbilicus; the two sum to L' },
    { kind: 'callout', tone: 'historical', title: 'An eponym with a date', text: 'Charles McBurney described the point of maximal tenderness in appendicitis in 1889, and the point carries his name in every examination skill list since. The deeper lesson of the eponym: a shared, named landmark converts one surgeon\u2019s observation into every clinician\u2019s test \u2014 the map\u2019s whole purpose in miniature.' },
    { kind: 'example', title: 'Locate the pain twice: quadrant first, region second', steps: [
      'Setup: a patient points to tenderness below and to the right of the umbilicus; produce both the fast and the fine address.',
      'Now, the fast scheme: the tenderness sits below the transumbilical plane and right of the median plane, so it is the right-lower quadrant.',
      'Next, the fine scheme: the same spot, low and right, belongs to the right iliac (inguinal) region of the nine-region grid.',
      'Check, the two schemes agree: the right-lower quadrant CONTAINS the right iliac region \u2014 the fast tile holds the fine tile.',
      'Hence: right-lower quadrant, right iliac region \u2014 one finding, two honest addresses at two speeds.',
    ] },
    { kind: 'example', title: 'A different patient, the same method', steps: [
      'Setup: another patient\u2019s ASIS-to-umbilicus line measures fifteen centimetres; find both distances.',
      'Now, one third of fifteen: fifteen \u00f7 3 = 5, so the point sits 5 cm from the ASIS.',
      'So, the remainder: fifteen minus five = 10 cm from the umbilicus.',
      'Check, the sum: 5 + 10 = 15 \u2014 the bookkeeping closes again.',
      'Hence: 5 cm and 10 cm \u2014 the method travels to any line length the patient brings.',
    ], figures: [{ caption: 'The thirds strip: the line split into three equal parts, the point at the end of the first third \u2014 the fraction made visible.', svg: anat1CSF1({ aria: 'A strip divided into three equal thirds labelled from ASIS to umbilicus, with a red dot marking the end of the first third as McBurney point.' }) }] },
    { kind: 'example', title: 'The examination writes its own address', steps: [
      'Setup: a patient reports a day of pain that moved from around the navel to the right-lower territory; the examination must now produce an address.',
      'Now, the quadrant pass: palpation finds maximal tenderness below the transumbilical plane and right of the median plane \u2014 the right-lower quadrant of the fast scheme.',
      'Next, the fine pass: the same spot is re-expressed in the nine-region grid as the right iliac (inguinal) region \u2014 the written record\u2019s tile.',
      'Next, the arithmetic: the ASIS-to-umbilicus line is measured at 14 cm; one third is 14 \u00f7 3 = 4.7 (about 4.7), so tenderness 5 cm from the ASIS sits at the constructed point.',
      'Check, the convergence: quadrant, region and constructed point all name one territory \u2014 the addresses agree.',
      'Hence: the record reads \u201cmaximal tenderness at McBurney\u2019s point, right iliac region\u201d \u2014 two schemes and one arithmetic converging on one honest address.',
    ] },
    { kind: 'callout', tone: 'warn', title: 'Two traps on this map', text: 'First, the transumbilical plane of the QUADRANT scheme and the subcostal plane of the REGION scheme are different lines \u2014 do not let the quadrants\u2019 upper boundary masquerade as L3. Second, laterality is the patient\u2019s, not yours: the right iliac region is on the patient\u2019s right, the discipline of lesson 1.1 applied to the abdomen. The map fails exactly when its two honest rules \u2014 named planes and the patient\u2019s frame \u2014 are dropped.' },
    { kind: 'callout', tone: 'exam', title: 'Exam corner', text: 'Region-and-quadrant questions are standard credit in NEET PG, FMGE and NEXT papers ("pain localises to the right iliac fossa \u2014 which region?"), and USMLE Step 1 abdominal stems routinely open in quadrant speech. The McBurney construction \u2014 the one-third fraction and its arithmetic \u2014 is a classic viva item. Expect to convert between the two schemes in both directions, quickly.' },
    { kind: 'para', text: 'The map\u2019s final service in this chapter is to make the safety lesson ahead legible. A time-out that names the side, the region and the planned procedure is speaking this lesson\u2019s vocabulary at the moment of highest stakes; a site marking on the right iliac region is the region scheme made visible on skin. When the next lesson prices the wrong-side catastrophe, the reader will already own every word of the protocol\u2019s grammar \u2014 because the grammar was built here, on cavities, quadrants, regions and one red point at the end of the first third.' },
    { kind: 'list', marker: 'roman', items: [
      '(i) Cavity first: the complaint\u2019s division and the divider\u2019s honesty \u2014 thoracic above the diaphragm, abdominopelvic below it.',
      '(ii) Scheme second: quadrant for speed at the bedside, region for the record \u2014 one scheme per sentence, never mixed unnamed.',
      '(iii) Point third: the constructed landmark whose arithmetic \u2014 one third, summed and checked \u2014 turns the map into a test.',
    ] },
    { kind: 'para', text: 'Rehearse the whole lesson in one breath before the question set: four named cavities under two systems, one diaphragm dividing the ventral pair; four fast quadrants from two planes; nine fine regions from four \u2014 subcostal at L3, transtubercular at L5, the transpyloric alternative at L1, and the two midclavicular verticals; the nine names in three rows; the organ register at survey depth; and one red point one third along the line, where arithmetic becomes a bedside test. That is the abdomen\u2019s address book \u2014 the grammar of the previous lessons made geography, and the geography that the surgical-safety lesson ahead will find worth protecting.' },
    { kind: 'para', text: 'A closing drill seals the lesson\u2019s two directions. Take five organ names \u2014 liver, stomach, appendix, sigmoid, bladder \u2014 and run them forward to their regions without hesitation; then take five region names \u2014 right hypochondriac, epigastric, right iliac, left iliac, hypogastric \u2014 and run them backward to their shortlists. Forward is the anatomist\u2019s direction, backward is the examiner\u2019s, and fluency in both is what separates a student who knows the map from one who can use it at the speed of a ward round. The question set below rehearses both directions, plus the arithmetic that turned one red point into medicine\u2019s most famous fraction.' },
    { kind: 'terms', items: [
      { term: 'Dorsal cavity', def: 'the back-running cavity system: cranial + vertebral subcavities, housing brain and spinal cord.' },
      { term: 'Ventral cavity', def: 'the front-running cavity system: thoracic + abdominopelvic divisions, divided by the diaphragm.' },
      { term: 'Transumbilical plane', def: 'the horizontal plane through the umbilicus; with the median plane it makes the four quadrants.' },
      { term: 'Subcostal / transtubercular planes', def: 'the region scheme\u2019s horizontals, at the L3 and L5 vertebral levels respectively.' },
      { term: 'Hypogastric (pubic) region', def: 'the lowest middle region of the nine-region grid, over the bladder.' },
      { term: "McBurney's point", def: 'one third of the way along the line from the right ASIS to the umbilicus; the classic seat of appendicitis tenderness.' },
    ] },
    { kind: 'quiz', title: 'Self-check', items: [
      { q: 'The diaphragm divides which pair?',
        options: ['cranial from vertebral', 'thoracic from abdominopelvic', 'right from left lumbar', 'epigastric from umbilical', 'dorsal from vertebral'],
        answer: 4,
        explain: 'The diaphragm is the muscular divider between the ventral system\u2019s two divisions: thoracic above, abdominopelvic below — option E in this list\u2019s ordering. Cranial and vertebral (A) are the dorsal system\u2019s subcavities, divided by bone, not by the diaphragm. Right from left lumbar (C) and epigastric from umbilical (D) are separations made by the region scheme\u2019s planes, not by any muscle. Option B\u2019s words are right but it is the same fact as E; the distractor set tests whether you can find the fact in unfamiliar ordering \u2014 the exam-honest skill.' },
      { q: 'The transtubercular plane passes through which vertebral level?',
        options: ['L1', 'L5', 'L2', 'L3', 'L4'],
        answer: 1,
        explain: 'The transtubercular plane joins the iliac tubercles and passes through L5 — option B. L3 (D) is the SUBCOSTAL plane\u2019s level, the classic swap; L1 (A) is the transpyloric alternative\u2019s level; L2 (C) and L4 (E) belong to neither of this lesson\u2019s horizontals.' },
      { q: 'How many regions does the fine scheme cut the abdomen into, and from how many planes?',
        options: ['4 quadrants from 2 planes', '9 regions from 2 planes', '6 regions from 4 planes', '9 regions from 4 planes', '4 quadrants from 4 planes'],
        answer: 3,
        explain: 'Two horizontal + two vertical planes tile a 3 by 3 grid: nine regions from four planes — option D. Option A is the QUADRANT scheme (true of quadrants, not regions); option B forgets the two verticals; C and E miscount both tiles and planes. The tiling arithmetic is the honest check: 3 columns \u00d7 3 rows = 9.' },
      { q: 'A patient\u2019s ASIS-to-umbilicus line measures 15 cm. Where does McBurney\u2019s point sit?',
        options: ['5 cm from the ASIS, 10 cm from the umbilicus', '10 cm from the ASIS, 5 cm from the umbilicus', '7.5 cm from both landmarks', '3 cm from the ASIS, 12 cm from the umbilicus', '5 cm below the umbilicus in the midline'],
        answer: 0,
        explain: 'One third of 15 is 5, so 5 cm from the ASIS and the remaining 10 cm from the umbilicus — option A. Option B reverses the fraction\u2019s anchor (it measures from the WRONG end \u2014 the point is one third from the SPINE end); C halves the line instead of thirds; D miscomputes the third; E puts the point in the midline, which no construction here supports.' },
      { q: 'The appendix\u2019s classic surface address is best given as:',
        options: ['left iliac region', 'epigastric region', 'right iliac region \u2014 the right-lower quadrant', 'hypogastric region', 'right lumbar region'],
        answer: 2,
        explain: 'The appendix\u2019s usual projection is the right iliac (inguinal) region, which the fast scheme calls the right-lower quadrant — option C names both dialects of one address. The left iliac region (A) is the sigmoid\u2019s register; the epigastric (B) belongs to the stomach\u2019s; the hypogastric (D) sits over the bladder; the right lumbar (E) is the kidney\u2019s flank \u2014 each distractor is the true address of a different tenant, which is how the map is honestly learned.' },
    ] },
    { kind: 'exercises', title: 'Graded exercises', sets: [
      { level: 'L1', questions: [
        { q: 'Name the two cavity systems and their four named compartments, and the divider between the ventral pair.',
          solution: [
            'Setup: answer from the cavity census, one line per compartment.',
            'The dorsal system: cranial cavity (brain) and vertebral cavity (spinal cord).',
            'The ventral system: thoracic cavity (heart, lungs) and abdominopelvic cavity.',
            'The diaphragm divides thoracic from abdominopelvic.',
            'Hence: two systems, four compartments, one muscular divider.',
          ],
          answer: 'dorsal (cranial + vertebral), ventral (thoracic + abdominopelvic); the diaphragm divides' },
        { q: 'Name the four quadrants in their grid positions.',
          solution: [
            'Setup: place them against the two planes.',
            'Above the transumbilical plane: right-upper and left-upper, split by the median plane.',
            'Below it: right-lower and left-lower.',
            'Hence: RUQ, LUQ, RLQ, LLQ \u2014 four quadrants from two planes.',
          ],
          answer: 'right-upper, left-upper, right-lower, left-lower' },
      ] },
      { level: 'L2', questions: [
        { q: 'Name the nine regions, row by row, and give the horizontal planes that build the rows.',
          solution: [
            'Setup: the grid is three rows by three columns.',
            'Top row: right hypochondriac, epigastric, left hypochondriac.',
            'Middle row: right lumbar, umbilical, left lumbar.',
            'Bottom row: right iliac (inguinal), hypogastric (pubic), left iliac (inguinal).',
            'Hence: the rows are built between the subcostal plane (L3) above and the transtubercular plane (L5) below, with the transpyloric (L1) as some schemes\u2019 alternative.',
          ],
          answer: 'nine regions in three rows; subcostal L3 and transtubercular L5' },
        { q: 'Which scheme \u2014 quadrants or regions \u2014 is the ward\u2019s fast speech, and why does the other scheme still exist?',
          solution: [
            'Setup: consider what each scheme trades.',
            'Quadrants are fast: two planes, four tiles, quick ward speech.',
            'Regions are fine: four planes, nine named tiles, each name carrying anatomy \u2014 better for a written record that must be found again.',
            'Hence: quadrants for speed, regions for precision \u2014 both honest, neither redundant.',
          ],
          answer: 'quadrants are the fast speech; regions give the finer written record',
          figures: [{ caption: 'The two schemes compared on one strip: 2 planes \u00d7 2 halves = 4 quadrants; 3 \u00d7 3 = 9 regions.', svg: anat1CSF3({ aria: 'A comparison strip showing two planes times two halves equal four quadrants and three columns times three rows equal nine regions, with notes on ward speech versus written description.' }) }] },
        { q: 'State the vertical planes of the region scheme and their landmark.',
          solution: [
            'Setup: the region scheme\u2019s verticals pair the horizontals.',
            'Now, they are the left and right midclavicular lines.',
            'So, each drops from the midpoint of its clavicle toward the groin crease.',
            'Hence: two midclavicular verticals, landmarked at each clavicle\u2019s midpoint.',
          ],
          answer: 'the two midclavicular lines, from each clavicle\u2019s midpoint' },
      ] },
      { level: 'L3', questions: [
        { q: 'On a 12 cm ASIS-to-umbilicus line, compute both distances to McBurney\u2019s point and verify the sum.',
          solution: [
            'Setup: the point is one third of the line from the ASIS end.',
            'Now, one third of 12 = 4 cm from the ASIS.',
            'So, the remainder is 12 \u2212 4 = 8 cm from the umbilicus.',
            'Check, the sum: 4 + 8 = 12 \u2014 the whole line is accounted for.',
            'Hence: 4 cm and 8 cm, summing to the 12 cm line.',
          ],
          answer: '4 cm from the ASIS; 8 cm from the umbilicus; 4 + 8 = 12',
          figures: [{ caption: 'The 12 cm line split by the one-third fraction into 4 cm and 8 cm \u2014 the bookkeeping in one picture.', svg: anat1CSF2({ aria: 'A bar of 12 cm split into a 4 cm one-third segment and an 8 cm two-thirds segment with the arithmetic line twelve times one third equals four.' }) }] },
        { q: 'On a 21 cm line, compute both distances and state the check that guards the arithmetic.',
          solution: [
            'Setup: the fraction method, then the sum check.',
            'Now, one third of 21 = 7 cm from the ASIS.',
            'So, the remainder is 21 \u2212 7 = 14 cm from the umbilicus.',
            'Check, the sum: 7 + 14 = 21.',
            'Hence: 7 cm and 14 cm; the sum check is that the two distances always reassemble the whole line.',
          ],
          answer: '7 cm from the ASIS; 14 cm from the umbilicus; 7 + 14 = 21' },
        { q: 'A stem says "tenderness in the right-lower quadrant". Give the same address in the region scheme, and name the organ whose classic sign lives there.',
          solution: [
            'Setup: convert the fast tile to the fine tile.',
            'Now, the right-lower quadrant contains the right iliac (inguinal) region.',
            'So, the fine address is the right iliac region.',
            'And the organ: the appendix \u2014 whose McBurney tenderness is the classic sign.',
            'Hence: right iliac region; the appendix\u2019s register.',
          ],
          answer: 'right iliac (inguinal) region; the appendix' },
      ] },
      { level: 'L4', questions: [
        { q: 'Name the region scheme\u2019s two horizontal planes with their vertebral levels, and the alternative upper horizontal some schemes use.',
          solution: [
            'Setup: the horizontals in order.',
            'The subcostal plane: the upper horizontal, at the level of L3.',
            'The transtubercular plane: the lower horizontal, at the level of L5, joining the iliac tubercles.',
            'The alternative: the transpyloric plane at the inferior border of L1 replaces the subcostal in some schemes.',
            'Hence: subcostal L3, transtubercular L5, transpyloric L1 as the honest alternative.',
          ],
          answer: 'subcostal L3; transtubercular L5; transpyloric L1 alternative' },
        { q: 'A patient\u2019s line measures 9 cm. Compute both distances, and then compute what fraction of the line the umbilicus-side distance represents.',
          solution: [
            'Setup: the fraction method twice \u2014 once for distances, once for the ratio.',
            'Now, one third of 9 = 3 cm from the ASIS.',
            'So, the umbilicus side is 9 \u2212 3 = 6 cm.',
            'Check, the fraction: 6 \u00f7 9 = 2/3 of the line.',
            'Hence: 3 cm and 6 cm; the umbilicus side is two thirds of the line \u2014 as the construction promises.',
          ],
          answer: '3 cm from the ASIS, 6 cm from the umbilicus; two thirds' },
        { q: 'Assign each to its survey region: liver (principal), stomach, appendix, bladder-when-full, kidneys.',
          solution: [
            'Setup: the organ register at survey depth.',
            'The liver: right hypochondriac principally, crossing the epigastric.',
            'The stomach: epigastric, reaching the left hypochondriac.',
            'The appendix: right iliac region.',
            'The bladder when full: hypogastric region; the kidneys: the lumbar flanks behind.',
            'Hence: the register read off the grid \u2014 survey addresses, examination decides the case.',
          ],
          answer: 'liver right hypochondriac + epigastric; stomach epigastric + left hypochondriac; appendix right iliac; bladder hypogastric; kidneys lumbar (behind)' },
      ] },
      { level: 'L5', questions: [
        { q: 'A classmate writes "pain in the right hypochondriac quadrant". Repair the sentence honestly, and give both correct forms.',
          solution: [
            'Setup: the sentence mixes the two schemes\u2019 vocabularies.',
            'Now, hypochondriac is a REGION word; quadrant is the other scheme\u2019s word.',
            'So, the two honest repairs: "right hypochondriac region" (fine scheme) or "right-upper quadrant" (fast scheme).',
            'Check, the containment: the right hypochondriac region lies inside the right-upper quadrant \u2014 the repairs describe the same territory at two speeds.',
            'Hence: pick one scheme and say it \u2014 region for the record, quadrant for the ward.',
          ],
          answer: '"right hypochondriac region" or "right-upper quadrant" \u2014 one scheme per sentence' },
        { q: 'A friend computes "on a 30 cm line, McBurney\u2019s point is 10 cm from the umbilicus". Check the work and repair it if needed.',
          solution: [
            'Setup: the fraction anchors at the ASIS end.',
            'Now, one third of 30 = 10 cm \u2014 from the ASIS, not the umbilicus.',
            'So, the umbilicus-side distance is 30 \u2212 10 = 20 cm.',
            'Check, the friend\u2019s claim: 10 cm from the umbilicus would leave 20 cm from the ASIS \u2014 that is the two-thirds-from-the-ASIS point, the anchor reversed.',
            'Hence: repaired \u2014 10 cm from the ASIS, 20 cm from the umbilicus.',
          ],
          answer: '10 cm from the ASIS and 20 cm from the umbilicus \u2014 the friend anchored at the wrong end' },
      ] },
      { level: 'L6', questions: [
        { q: 'A patient\u2019s line is L centimetres. Derive the two distances symbolically, verify their sum, and explain why the METHOD (not any single centimetre value) is what must be learned.',
          solution: [
            'Setup: let L be the ASIS-to-umbilicus length.',
            'Now, the point\u2019s ASIS distance is L/3.',
            'So, the umbilicus distance is L \u2212 L/3 = 2L/3.',
            'Check, the sum: L/3 + 2L/3 = L \u2014 the bookkeeping closes for every L.',
            'Hence: the distances scale with the patient; the one-third fraction and the sum check are the portable method, and memorised centimetres are not.',
          ],
          answer: 'L/3 from the ASIS, 2L/3 from the umbilicus, summing to L \u2014 the method scales with the patient' },
        { q: 'Explain, in one connected paragraph\u2019s worth of steps, how the cavity map, the two schemes and McBurney\u2019s point chain into one clinical sentence about suspected appendicitis.',
          solution: [
            'Setup: the chain runs cavity \u2192 scheme \u2192 point.',
            'Now, the cavity map: the complaint is ventral, abdominopelvic division \u2014 the diaphragm is not crossed, the chest is not the story.',
            'Next, the schemes: the tenderness addresses as right-lower quadrant (fast) and right iliac region (fine) \u2014 two dialects, one territory.',
            'Next, the point: within that region, McBurney\u2019s construction fixes the classic seat of maximal tenderness at one third of the line.',
            'So, the sentence: a ventral, abdominopelvic complaint, right iliac region, maximal at McBurney\u2019s point \u2014 the classic appendicitis address.',
            'Hence: the map\u2019s three storeys compose into one repeatable clinical sentence \u2014 language as the instrument the next reader uses to find the same finding.',
          ],
          answer: 'abdominopelvic division \u2192 right iliac region \u2192 McBurney\u2019s point: one chain, one sentence' },
      ] },
    ] },
  ],
}
