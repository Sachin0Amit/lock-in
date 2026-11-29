import type { Lesson } from '../../../src/data/library/types'

/**
 * part-anat102.ts — part file for ANATOMY lesson 1.2
 * "The Three Planes with the Imaging Correlate" (EXAM-GAP LANE RUN 4,
 * seat anat102; amendment-5 double-retry death -> ORCHESTRATOR-BUILT on
 * the run-2 cell102 precedent).
 *
 * The lesson: the three named planes (sagittal + midsagittal/parasagittal,
 * coronal/frontal, transverse/axial) and the oblique family; mutual
 * perpendicularity; section vocabulary; the imaging correlate — the axial
 * CT slice IS the transverse section, the Hounsfield scale (water 0,
 * air −1000, +1000 at twice-water attenuation, +500 midpoint, the 1000 HU
 * water-to-air contrast), the 512 x 512 = 262,144-sample matrix, MRI's
 * three-plane honesty.
 *
 * Pinned numbers all recomputed in v-anat102.ts; palette vivid warm table
 * only; helpers prefixed anat1B so sibling seats cannot collide.
 */

/* ------------------------------------------------------------------ */
/* vivid palette + font (BOOK_FORMAT vivid table — warm hues only)     */
/* ------------------------------------------------------------------ */
const c1B = {
  ink: '#166534', // primary text — rich green ink
  mid: '#65a30d', // mid text — bright lime
  teal: '#0d9488', // captions, light strokes, secondary structure
  tealInk: '#0f766e', // teal ink text
  amber: '#d97706', // connectors, ticks, operand text
  orange: '#ea580c', // accent — arrows, highlights, key values
  red: '#dc2626', // refusal / warning
  green: '#16a34a', // structure strokes
  panel: '#fef3c7', // amber tinted fill
  panel2: '#ffedd5', // orange tinted fill
  sep: '#fcd34d', // light separators
  faint: '#5eead4', // faint dots, secondary fills
  white: '#ffffff',
  paper: '#fffdf5',
  inkOnPaper: '#1c1917',
}
const f1B = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

/* ------------------------------------------------------------------ */
/* anat1B SVG helpers (plain text only inside <text> — no $, no TeX;   */
/* negatives use the Unicode minus U+2212; strokes >= 1.2)             */
/* ------------------------------------------------------------------ */
const r1B = (v: number): number => Math.round(v * 10) / 10

const anat1BSvg = (w: number, h: number, aria: string, body: string): string =>
  `<svg viewBox="0 0 ${r1B(w)} ${r1B(h)}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${aria}" font-family="${f1B}">${body}</svg>`

const anat1BTxt = (
  x: number, y: number, s: string,
  size = 12.5, color = c1B.ink, anchor = 'middle', weight = '600',
): string =>
  `<text x="${r1B(x)}" y="${r1B(y)}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const anat1BLine = (
  x1: number, y1: number, x2: number, y2: number,
  color = c1B.ink, w = 2.4, dash = '',
): string =>
  `<line x1="${r1B(x1)}" y1="${r1B(y1)}" x2="${r1B(x2)}" y2="${r1B(y2)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const anat1BDot = (x: number, y: number, color = c1B.ink, r = 3.4): string =>
  `<circle cx="${r1B(x)}" cy="${r1B(y)}" r="${r}" fill="${color}"/>`

const anat1BRect = (
  x: number, y: number, w: number, h: number,
  fill = 'none', stroke = '', sw = 0, rx = 6, opacity = 1,
): string =>
  `<rect x="${r1B(x)}" y="${r1B(y)}" width="${r1B(w)}" height="${r1B(h)}" rx="${rx}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}${opacity !== 1 ? ` opacity="${opacity}"` : ''}/>`

/* F1 — the three planes cutting one body block */
const anat1BFig1 = ({ aria }: { aria: string }): string => {
  const parts: string[] = []
  parts.push(anat1BRect(10, 10, 380, 330, c1B.paper, c1B.green, 1.4, 10))
  // the body block (a stylised torso)
  parts.push(anat1BRect(90, 60, 220, 210, c1B.panel, c1B.green, 2.6, 18))
  parts.push(anat1BTxt(200, 96, 'the body in the', 12.5, c1B.tealInk))
  parts.push(anat1BTxt(200, 112, 'anatomical position', 12.5, c1B.tealInk))
  // sagittal cut: vertical front-to-back line (drawn as a vertical plane strip)
  parts.push(anat1BRect(120, 70, 26, 190, c1B.faint, c1B.teal, 2, 8, 0.85))
  parts.push(anat1BTxt(133, 285, 'sagittal', 12.5, c1B.tealInk, 'middle', '700'))
  parts.push(anat1BTxt(133, 300, 'right vs left', 11, c1B.mid))
  // coronal cut: vertical side-to-side strip
  parts.push(anat1BRect(180, 70, 26, 190, c1B.panel2, c1B.amber, 2, 8, 0.9))
  parts.push(anat1BTxt(193, 315, 'coronal: front vs back', 11, c1B.amber))
  // transverse cut: horizontal strip
  parts.push(anat1BRect(110, 150, 200, 24, c1B.panel, c1B.orange, 2, 8, 0.9))
  parts.push(anat1BTxt(320, 166, 'transverse:', 12, c1B.orange, 'start', '700'))
  parts.push(anat1BTxt(320, 182, 'top vs bottom', 11, c1B.orange, 'start'))
  parts.push(anat1BDot(200, 162, c1B.orange, 3.6))
  return anat1BSvg(410, 340, aria, parts.join(''))
}

/* F2 — the midsagittal plane vs the parasagittal family */
const anat1BFig2 = ({ aria }: { aria: string }): string => {
  const parts: string[] = []
  parts.push(anat1BRect(10, 10, 380, 300, c1B.paper, c1B.green, 1.4, 10))
  // torso outline
  parts.push(anat1BRect(120, 50, 160, 200, 'none', c1B.green, 2.4, 24))
  parts.push(anat1BDot(200, 46, c1B.green, 14))
  // parasagittal planes (lighter parallels)
  parts.push(anat1BLine(150, 60, 150, 244, c1B.teal, 2, '7 5'))
  parts.push(anat1BLine(250, 60, 250, 244, c1B.teal, 2, '7 5'))
  parts.push(anat1BTxt(150, 266, 'parasagittal', 11, c1B.tealInk))
  parts.push(anat1BTxt(250, 266, 'parasagittal', 11, c1B.tealInk))
  // the midsagittal plane (bold, exactly central)
  parts.push(anat1BLine(200, 56, 200, 248, c1B.orange, 3.6))
  parts.push(anat1BTxt(200, 288, 'midsagittal (median): exactly ONE', 12.5, c1B.orange, 'middle', '700'))
  parts.push(anat1BTxt(200, 42, 'the parasagittal family is infinite', 11, c1B.mid))
  return anat1BSvg(400, 320, aria, parts.join(''))
}

/* F3 — the Hounsfield scale as one labelled bar */
const anat1BFig3 = ({ aria }: { aria: string }): string => {
  const parts: string[] = []
  const W = 460
  parts.push(anat1BRect(10, 10, W - 20, 220, c1B.paper, c1B.green, 1.4, 10))
  // bar: air at x=60, water at x=230, +1000 at x=400
  parts.push(anat1BRect(60, 90, 340, 26, c1B.panel, c1B.green, 2, 8))
  // the zero tick (water)
  parts.push(anat1BLine(230, 78, 230, 128, c1B.green, 3))
  parts.push(anat1BTxt(230, 68, 'water: 0', 12, c1B.ink, 'middle', '700'))
  // air end
  parts.push(anat1BLine(60, 78, 60, 128, c1B.teal, 3))
  parts.push(anat1BTxt(60, 68, 'air: \u22121000', 12, c1B.tealInk, 'middle', '700'))
  // bone end
  parts.push(anat1BLine(400, 78, 400, 128, c1B.amber, 3))
  parts.push(anat1BTxt(400, 68, 'dense bone: about +1000', 12, c1B.amber, 'end', '700'))
  // contrast arc
  parts.push(anat1BTxt(145, 150, 'the air\u2192water contrast = 1000 HU', 11.5, c1B.orange, 'middle', '700'))
  parts.push(anat1BLine(60, 160, 230, 160, c1B.orange, 2, '5 4'))
  parts.push(anat1BDot(60, 160, c1B.orange, 3))
  parts.push(anat1BDot(230, 160, c1B.orange, 3))
  parts.push(anat1BTxt(230, 190, 'every value is linear in the attenuation \u03bc', 11, c1B.mid))
  parts.push(anat1BTxt(230, 208, 'the midpoint value +500 sits at 1.5 \u00d7 water', 11, c1B.mid))
  return anat1BSvg(W, 240, aria, parts.join(''))
}

/* F4 — plane-to-image mapping: three cut arrows lead to three mini panels */
const anat1BFig4 = ({ aria }: { aria: string }): string => {
  const parts: string[] = []
  parts.push(anat1BRect(10, 10, 470, 300, c1B.paper, c1B.green, 1.4, 10))
  // the body block
  parts.push(anat1BRect(30, 70, 120, 170, c1B.panel, c1B.green, 2.2, 14))
  parts.push(anat1BTxt(90, 60, 'the body', 12, c1B.tealInk))
  parts.push(anat1BLine(60, 100, 120, 100, c1B.orange, 2.6))
  parts.push(anat1BLine(60, 155, 120, 155, c1B.teal, 2.6))
  parts.push(anat1BLine(90, 80, 90, 210, c1B.amber, 2.6))
  // three arrows to three panels
  const arrow = (x1: number, y1: number, x2: number, y2: number, color: string): string =>
    `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="2.2" stroke-linecap="round"/>` +
    `<circle cx="${x2}" cy="${y2}" r="3.2" fill="${color}"/>`
  parts.push(arrow(150, 100, 210, 90, c1B.orange))
  parts.push(arrow(150, 155, 210, 165, c1B.teal))
  parts.push(arrow(90, 80, 210, 240, c1B.amber))
  // the three mini image panels
  const panel = (x: number, y: number, label: string, color: string, horizontal: boolean): string => {
    const p: string[] = []
    p.push(anat1BRect(x, y, 90, 62, c1B.paper, color, 2, 8))
    if (horizontal) {
      p.push(anat1BRect(x + 10, y + 18, 70, 26, c1B.panel, color, 1.6, 5))
    } else {
      p.push(anat1BRect(x + 32, y + 8, 26, 46, c1B.panel, color, 1.6, 5))
    }
    p.push(anat1BTxt(x + 45, y + 78, label, 11.5, color, 'middle', '700'))
    return p.join('')
  }
  parts.push(panel(212, 58, 'axial', c1B.orange, true))
  parts.push(panel(212, 138, 'coronal', c1B.teal, false))
  parts.push(panel(212, 218, 'sagittal', c1B.amber, false))
  parts.push(anat1BTxt(370, 100, 'the axial panel IS a', 12, c1B.ink, 'start'))
  parts.push(anat1BTxt(370, 116, 'transverse section', 12, c1B.ink, 'start'))
  parts.push(anat1BTxt(370, 140, 'MRI reads all three,', 12, c1B.mid, 'start'))
  parts.push(anat1BTxt(370, 156, 'with honest labels', 12, c1B.mid, 'start'))
  parts.push(anat1BTxt(370, 180, 'the plane follows', 11.5, c1B.tealInk, 'start'))
  parts.push(anat1BTxt(370, 196, 'the clinical question', 11.5, c1B.tealInk, 'start'))
  return anat1BSvg(490, 320, aria, parts.join(''))
}

/* solution figures */
const anat1BSF1 = ({ aria }: { aria: string }): string => {
  const parts: string[] = []
  // the perpendicular triad
  parts.push(anat1BLine(30, 120, 210, 120, c1B.green, 3))
  parts.push(anat1BLine(120, 30, 120, 210, c1B.teal, 3))
  parts.push(anat1BTxt(120, 22, 'coronal axis', 11, c1B.tealInk))
  parts.push(anat1BTxt(212, 134, 'sagittal axis', 11, c1B.ink, 'end'))
  parts.push(anat1BRect(108, 96, 24, 24, c1B.panel2, c1B.amber, 1.8, 4))
  parts.push(anat1BTxt(120, 113, '90\u00b0', 10.5, c1B.amber))
  parts.push(anat1BTxt(120, 236, 'three pairwise 90\u00b0 angles: three named planes', 11.5, c1B.orange, 'middle', '700'))
  return anat1BSvg(240, 250, aria, parts.join(''))
}

const anat1BSF2 = ({ aria }: { aria: string }): string => {
  const parts: string[] = []
  // mu ladder: 0, 0.5, 1.0, 1.5, 2.0 x water with HU chips
  parts.push(anat1BRect(10, 10, 380, 170, c1B.paper, c1B.green, 1.4, 10))
  parts.push(anat1BLine(40, 120, 360, 120, c1B.green, 2.6))
  const pts: Array<[number, number, string, string]> = [
    [60, 0, '\u22121000', 'air (mu 0)'],
    [230, 1, '0', 'water (mu 1)'],
    [310, 1.5, '+500', 'midpoint'],
    [340, 2, '+1000', 'mu 2 water'],
  ]
  for (const [x, , hu, lab] of pts) {
    parts.push(anat1BDot(x, 120, c1B.orange, 3.4))
    parts.push(anat1BTxt(x, 100, hu, 11.5, c1B.orange, 'middle', '700'))
    parts.push(anat1BTxt(x, 140, lab, 10.5, c1B.mid))
  }
  parts.push(anat1BTxt(200, 60, 'HU is linear: equal mu steps buy equal HU steps', 11.5, c1B.ink))
  parts.push(anat1BTxt(200, 165, 'a tissue at 1.5 \u00d7 water sits at +500 HU', 11.5, c1B.tealInk))
  return anat1BSvg(400, 190, aria, parts.join(''))
}

const anat1BSF3 = ({ aria }: { aria: string }): string => {
  const parts: string[] = []
  // the 512x512 grid chain
  parts.push(anat1BRect(10, 10, 380, 170, c1B.paper, c1B.green, 1.4, 10))
  // a small grid
  for (let i = 0; i <= 4; i++) {
    parts.push(anat1BLine(50 + i * 16, 60, 50 + i * 16, 124, c1B.teal, 1.4))
    parts.push(anat1BLine(50, 60 + i * 16, 114, 60 + i * 16, c1B.teal, 1.4))
  }
  parts.push(anat1BTxt(82, 48, '512', 11, c1B.tealInk))
  parts.push(anat1BTxt(82, 146, '512', 11, c1B.tealInk))
  parts.push(anat1BTxt(160, 96, '512 \u00d7 512', 13, c1B.ink, 'start', '700'))
  parts.push(anat1BTxt(160, 116, '= 262,144 samples', 13, c1B.orange, 'start', '700'))
  parts.push(anat1BTxt(160, 140, 'in every axial slice', 11, c1B.mid, 'start'))
  return anat1BSvg(400, 190, aria, parts.join(''))
}

/* ------------------------------------------------------------------ */
/* the lesson                                                          */
/* ------------------------------------------------------------------ */
export const lessonAnat102: Lesson = {
  id: 'anat-the-three-planes-with-the-imaging-correlate',
  number: '1.2',
  title: 'The Three Planes with the Imaging Correlate',
  concepts: [
    'sagittal plane', 'coronal plane', 'transverse plane', 'midsagittal',
    'axial CT slice', 'Hounsfield unit', 'windowing',
  ],
  objectives: [
    'Name the three anatomical planes and state what each divides',
    'Distinguish the midsagittal plane from the parasagittal family',
    'Convert between an imaging label and the anatomical plane it names',
    'Compute Hounsfield values from the linear definition',
    'Explain the 262,144-sample arithmetic of a standard CT matrix',
  ],
  prerequisites: ['anat-the-position-and-the-terms-by-drill'],
  blocks: [
    { kind: 'para', text: 'A cut is a question. Ask a butchers shop for a cut of meat and you must say where the knife goes; ask a radiologist for a look inside a patient and the same grammar applies. The anatomical planes are the three standard answers to where the knife goes, fixed once and forever against the anatomical position you drilled in the previous lesson. Because every clinician in every country shares the same three answers, a description written in Delhi reads identically in Boston and in Lagos. That repeatability is the entire point of the convention: the planes are not discoveries about the body, they are agreements about how to ask questions of it, and the agreements are what let a surgical team, an imaging report and a textbook speak with one voice.' },
    { kind: 'para', text: 'Definition first, in the formal register. **The sagittal plane** is any vertical plane that runs front-to-back through the body and divides it into right and left portions. **The coronal (frontal) plane** is any vertical plane that runs side-to-side and divides the body into anterior and posterior portions. **The transverse (axial, horizontal) plane** is any plane parallel to the ground with the body standing, and it divides the body into superior and inferior portions. Every other angled cut belongs to the **oblique** family, and honest descriptions say so: an oblique cut is named oblique precisely because it belongs to none of the three standard families.' },
    { kind: 'callout', tone: 'definition', title: 'The three planes, formally', text: 'Sagittal: vertical, front-to-back, right versus left. Coronal (frontal): vertical, side-to-side, anterior versus posterior. Transverse (axial): horizontal, superior versus inferior. The three named planes are mutually perpendicular — three pairwise angles of 90 degrees. Everything angled is oblique.' },
    { kind: 'para', text: 'Notice how cleanly the plane names read off the position vocabulary you already own. The sagittal plane preserves the anterior-to-posterior direction and the vertical axis, so it must trade away the left-to-right axis — hence right versus left. The coronal plane preserves vertical and left-to-right, trading away front-to-back — hence anterior versus posterior. The transverse plane preserves both horizontal directions and trades away height — hence superior versus inferior. Each plane is defined by the one direction it discards, which is why the definitions can never drift: the position axes of lesson 1.1 and the planes of this lesson are one coordinate system read twice, and a student who owns the first owns the second for free.' },
    { kind: 'figure', caption: 'Figure 1 — the three planes cutting one body: the sagittal strip runs front-to-back (right versus left), the coronal strip side-to-side (front versus back), the transverse strip horizontal (top versus bottom). One body, three standard questions.', svg: anat1BFig1({ aria: 'A stylised torso block with three cutting strips: a vertical teal strip labelled sagittal dividing right from left, an amber vertical strip labelled coronal dividing front from back, and a horizontal orange strip labelled transverse dividing top from bottom.' }) },
    { kind: 'para', text: 'Within the sagittal family there is one member so useful it carries its own name. The **midsagittal (median) plane** is the single sagittal plane passing exactly through the midline, dividing the body into hypothetical right and left halves of equal standing; it is one plane, exactly one. Every other sagittal plane is **parasagittal**, and the parasagittal family is infinite: slide the knife one millimetre to either side and you have a new, perfectly legitimate parasagittal section. The asymmetry of the naming — one median, infinitely many para — is itself a teaching point: the midline is a datum the body supplies, and descriptions anchor to it whenever they can.' },
    { kind: 'figure', caption: 'Figure 2 — one median plane, infinitely many parasagittal neighbours: the bold orange line is the single midsagittal plane through the midline; the dashed teal parallels are parasagittal sections, each shifted but each still right-versus-left.', svg: anat1BFig2({ aria: 'A torso outline with one bold central orange line labelled midsagittal exactly one, flanked by two dashed teal parallel lines labelled parasagittal, with a note that the parasagittal family is infinite.' }) },
    { kind: 'para', text: 'The three named planes are **mutually perpendicular**: sagittal against coronal makes 90 degrees, coronal against transverse makes 90 degrees, transverse against sagittal makes 90 degrees. Three planes, three pairwise right angles. This geometry is not decoration — it is what lets three pictures of the same body be reconciled into one mental three-dimensional object. Hold any two cuts in your head and the third is determined; a radiologist reading an odd-looking structure flips mentally between the planes exactly the way a geometer flips between the axes of a coordinate system.' },
    { kind: 'para', text: 'Reconciling three pictures is a skill worth one deliberate rehearsal. Take the brain as the object: a coronal picture shows the hemispheres side by side with the ventricles between them like facing mirrors; a sagittal picture slices one hemisphere into a profile, the corpus callosum arched in the middle; an axial picture looks down from above, the hemispheres like two hemispheres of a walnut. None of the three is the truth; all three are true, and the reader who can snap between them holds the whole organ in one moving model. Practise the snap on one structure per week until it is reflex: where is this in the other two planes? The radiologist\u2019s fluency is nothing more than that reflex, kept sharp by thousands of repetitions, and it begins here with the named planes.' },
    { kind: 'para', text: 'The geometry also explains how clinicians triangulate without ever opening the body. A finding seen in one plane pins two coordinates and leaves the third loose; a second view at right angles pins the remaining axis, and the finding now has a full three-dimensional address. Two honest pictures at right angles outperform any amount of staring at one, which is why reports that need precision ask for the second plane explicitly — and why a stem that hands you two views is offering you the means to localize, not testing your patience. The habit of asking what the second plane would show begins here, with the recognition that the three planes are the coordinate system of clinical seeing.' },
    { kind: 'para', text: 'Section vocabulary comes next, because the words travel with the tissue. A **cross-section** is a cut across the long axis of a structure — for a limb or a tube, typically a transverse cut through the structure itself; a **longitudinal section** runs along the long axis. The same structure tells different stories in different planes, and drilling the difference is the fastest way to own the vocabulary. Take a simple tube: a cross-section is a ring, a longitudinal section is a pair of rails. Take the brainstem: axial cuts show the little cross-shaped grey matter that gives the midbrain its name, while sagittal cuts show its curved slink down the clivus. Same organ, different question, different cut.' },
    { kind: 'list', marker: 'roman', items: [
      '(i) A ring is the cross-sectional story of a tube: the wall as a circle, the lumen as a dot.',
      '(ii) A pair of rails is the longitudinal story of the same tube: the wall twice, the lumen as the gap between.',
      '(iii) Neither picture lies; each answers only its own question — which is why reports always name the plane.',
    ] },
    { kind: 'para', text: 'Drill the grammar on ordinary objects until the words stop feeling technical. A loaf of bread cut for sandwiches has received a stack of transverse sections; cut it lengthwise instead and you have made the sagittal or coronal decision, depending on which long axis you followed. A tree trunk cut across shows the rings as a bullseye \u2014 a cross-section \u2014 while a lengthwise split shows the grain running in rails, a longitudinal section. Cucumber rounds are transverse slices of a cucumber; a cucumber cut for a sandwich is longitudinal. The jokes are thin but the grammar is the point: every cut you have ever seen was one of these cuts, and anatomy simply fixed the names against the body\u2019s own axes. Once you hear a plane name and involuntarily picture the cut, the vocabulary is owned.' },
    { kind: 'para', text: 'The drill sharpens on structures with a long axis of their own, because there the plane names travel with the structure, not the body. A transverse section of the forearm cuts the radius and ulna across their lengths: two dots of cortical bone, the interosseous membrane stretched between them. A longitudinal section of the same forearm lays the bones out as rails with the elbow at one end and the wrist at the other. Both are legitimate; both are named; and a report that omits the name leaves its reader guessing which picture to expect. From your first written description onward, the plane is part of the address of every finding, along with the region and the side \u2014 the discipline you drilled in lesson 1.1 now gains its third coordinate.' },
    { kind: 'heading', text: 'The Imaging Correlate' },
    { kind: 'para', text: 'Now the payoff of the whole vocabulary: modern imaging speaks fluent plane. A **CT scan** reconstructs the body as a stack of thin transverse slabs — each slice is a picture of one transverse section, and the stack, walked bottom to top, walks the body from pelvis to skull. When a radiologist opens an abdominal CT, the default view IS the transverse plane made physical: anatomy\u2019s third plane wearing pixels. The imaging label for it is **axial**, and the two words — anatomical transverse, radiological axial — name the same cut without embarrassment; the report you will write uses one word and the clinic you will stand in uses the other, and you must hear them as one.' },
    { kind: 'para', text: 'One honest boundary note keeps the vocabulary precise: a plain radiograph — the chest film, the bone film — is a PROJECTION, not a section. The X-ray beam passes through the whole body and flattens everything in its path onto one plate, so the film superimposes anterior and posterior structures rather than cutting between them. The chest film is conventionally read with a coronal-minded eye, and it answers the questions a projection can answer — alignment, silhouette, density summed along the beam — but it is not a slice in the sense of this lesson. The sectional machines (CT and MRI) took their names from the planes precisely because they finally delivered what the projection could not: one chosen plane at a time, clean of superimposition.' },
    { kind: 'para', text: '**MRI** earns its place in this lesson by a different honesty: it reads the same body in ALL THREE planes without compromise. A lumbar spine MRI arrives as a folder of sagittal pictures (the disc herniations and the cord), coronal pictures (the alignment left-to-right), and axial pictures (the nerve roots in cross-section), and each picture is labelled with its plane. The radiology vocabulary is anatomy\u2019s vocabulary — axial, coronal, sagittal — and the plane chosen is never arbitrary: the clinical question picks the plane. A suspected disc prolapse is asked in sagittal first; a renal mass is staged in axial and coronal; the plane follows the question, and the question is yours to frame.' },
    { kind: 'figure', caption: 'Figure 3 — one body, three standard questions, three standard pictures: each cut arrow leads to the mini panel that answers it, and the axial panel is exactly a transverse section. The plane follows the clinical question.', svg: anat1BFig4({ aria: 'A body block with three cut arrows leading to three mini image panels labelled axial, coronal and sagittal, with notes that the axial panel is a transverse section, MRI reads all three planes, and the plane follows the clinical question.' }) },
    { kind: 'para', text: 'The stack itself deserves one paragraph of craft. Each axial slice carries a thickness \u2014 the slab of body it summarises \u2014 and the protocol chooses that number to fit the question: thin slices chase small findings in fine detail, thicker slices cover more body per radiation budget in routine work. The slices are numbered by position along the body\u2019s long axis, so a report can point at one slab by number and level, and the reader can walk the stack upward or downward slab by slab like floors of a building. Contiguity is the default \u2014 each slab begins where the last ended \u2014 which is why the arithmetic of coverage is honest division: span over thickness, as you will compute in the exercise set. Overlapping stacks exist for special questions; the ward default is the clean, contiguous walk.' },
    { kind: 'callout', tone: 'insight', title: 'Why the planes make imaging honest', text: 'A three-dimensional body cannot fit on a two-dimensional screen without an agreement about how to cut. The three planes ARE the agreement. Because they are mutually perpendicular and named identically in anatomy and in radiology, any image can be placed back into the body — the reader always knows which slice of the patient the picture is. This is why imaging reports begin with the plane and the level, and why you should too, from your first written description.' },
    { kind: 'heading', text: 'The Hounsfield Scale: How a Slice Stores Numbers' },
    { kind: 'para', text: 'A CT slice is not a photograph; it is a grid of measured numbers, and the numbers live on the scale named for **Godfrey Hounsfield**, the engineer whose laboratory built the first clinical CT scanner (installed in 1971) and who shared the 1979 Nobel Prize in Physiology or Medicine with Allan Cormack for the achievement. The **Hounsfield unit (HU)** is defined linearly against two anchors the body supplies free of charge: the attenuation of pure water and the (near-zero) attenuation of air. Write the definition once and it does arithmetic for you for the rest of your career.' },
    { kind: 'equation', latex: 'HU = 1000 \\times \\frac{\\mu_{\\text{tissue}} - \\mu_{\\text{water}}}{\\mu_{\\text{water}}} \\tag{1}', note: 'the linear definition of every CT number; \u03bc is the attenuation coefficient, and the water value is the reference' },
    { kind: 'derivation', title: 'The two anchors fall out of the definition', statement: 'Substitute the two reference tissues into the linear definition and the scale pins itself.', steps: [
      { label: 'Set the tissue to water', formula: 'HU_{\\text{water}} = 1000 \\times \\frac{\\mu_{\\text{water}} - \\mu_{\\text{water}}}{\\mu_{\\text{water}}}', explanation: 'the numerator collapses to zero, so water reads exactly 0 HU by construction — water is the scale\u2019s origin.' },
      { label: 'Set the tissue to air', formula: 'HU_{\\text{air}} = 1000 \\times \\frac{0 - \\mu_{\\text{water}}}{\\mu_{\\text{water}}}', explanation: 'air\u2019s attenuation is effectively nothing, so the fraction is \u22121 and air reads \u22121000 HU — the scale\u2019s floor.' },
      { label: 'Double the attenuation', formula: 'HU(2\\mu_{\\text{water}}) = 1000 \\times \\frac{2\\mu_{\\text{water}} - \\mu_{\\text{water}}}{\\mu_{\\text{water}}}', explanation: 'a tissue attenuating twice as much as water reads +1000 HU — the neighbourhood of dense bone.' },
      { label: 'Take the midpoint', formula: 'HU(1.5\\mu_{\\text{water}}) = +500', explanation: 'because the definition is linear, halfway in \u03bc is halfway in HU: a tissue attenuating 1.5 times water sits at exactly +500 HU.' },
    ], result: 'water 0 HU, air \u22121000 HU, twice-water +1000 HU — and every other value linear in between.' },
    { kind: 'formula', name: 'The Hounsfield definition', latex: 'HU = 1000 \\times \\frac{\\mu - \\mu_{\\text{water}}}{\\mu_{\\text{water}}}', note: 'water 0, air \u22121000; contrast air-to-water = 1000 HU' },
    { kind: 'figure', caption: 'Figure 4 — the scale as one bar: water at 0, air at \u22121000, dense bone near +1000, and the 1000-HU air-to-water contrast marked. Every position on the bar is linear in the tissue\u2019s attenuation.', svg: anat1BFig3({ aria: 'A horizontal Hounsfield bar with ticks at air minus 1000, water 0 and dense bone plus 1000, an orange dashed arc marking the 1000 HU air to water contrast, and notes on linearity and the plus 500 midpoint.' }) },
    { kind: 'para', text: 'The arithmetic worth drilling is the contrast. Water sits at 0 HU and air at \u22121000 HU, so the water-to-air contrast is 0 \u2212 (\u22121000) = 1000 HU — one full air-to-water span. That single span is the ruler of CT reading: a lesion 500 HU above water is half a contrast brighter than water; fluid one tenth of a contrast below water reads about \u2212100 HU. You do not yet need the tissue-library numbers of the radiology year; you need the structural fact that the scale is linear, anchored, and legible with school arithmetic. Two more values fall straight out of the definition and are worth carrying: the +500 midpoint (a tissue at 1.5 times water\u2019s attenuation) and the arithmetic identity that doubling a tissue\u2019s attenuation above water adds exactly +1000 HU.' },
    { kind: 'para', text: 'The window deserves its own honest paragraph, because it is the reading register\u2019s first knob. The stored grid carries every value on the full scale, but a screen shows greyscale over a chosen band: the window\u2019s centre sets the midpoint of that band and its width sets the span. A wide window shows a long stretch of the scale at once and the picture looks flat and grey; a narrow window spreads a short stretch across all the greys and small differences shout. Reading protocols pair named windows with named questions, and the pairing logic is exactly the arithmetic you drilled \u2014 centre plus and minus half the width \u2014 so a window centred at 0 with width 1000 displays the band from \u2212500 to +500, and a value outside the band clips to black or white rather than lying about itself. The stored number is never wrong; the display choice just decides what you get to see of it.' },
    { kind: 'para', text: 'One register above arithmetic, and honestly qualitative at this stage of your training: contrast. Certain examinations introduce materials whose attenuation sits far from the tissues\u2019 own \u2014 intravenously for vessels and organ enhancement, into a body cavity when the question needs a space outlined \u2014 and the pre- and post-contrast pictures are then compared against the 0-of-water anchor you now understand. The physics of why those agents attenuate belongs to the imaging year; what belongs to today is the structural idea that the scale\u2019s linearity is what makes the comparison legible at all. A change of appearance on the post-contrast picture is a change of HU value on the grid \u2014 the plane, the matrix and the scale working together as one instrument.' },
    { kind: 'callout', tone: 'warn', title: 'Two traps on this scale', text: 'First, HU values are relative to water by definition — a machine defect shifts the whole scale, which is why calibration rides every QA sheet. Second, do not confuse the SCALE with the WINDOW: the scanner stores every value on the full scale, but the DISPLAYED image shows only the band a window selects. The number is physics; the picture is a choice.' },
    { kind: 'para', text: 'The last arithmetic makes the plane discrete. A standard CT matrix is **512 by 512**: every axial slice stores 512 \u00d7 512 = 262,144 sampled values, one Hounsfield number per cell of the grid. The slice thickness — the third dimension — is chosen by the protocol, and the stack of slices walks the plane through the body. Say it once in your own words: the plane is the question, the slice is one transverse answer, the matrix is how finely that answer is sampled, and the Hounsfield value is what each sample stores. That whole sentence is this lesson in miniature.' },
    { kind: 'figure', caption: 'Figure 5 — the plane made discrete: the 512-by-512 grid stores 262,144 sampled values per slice. The plane answers where; the matrix answers how finely; the HU value answers what.', svg: anat1BSF3({ aria: 'A small teal grid standing for the 512 by 512 CT matrix with the arithmetic chain 512 times 512 equals 262,144 samples in every axial slice.' }) },
    { kind: 'table', caption: 'The three planes and their imaging names', head: ['Plane', 'Divides the body into', 'Imaging label', 'Typical question'], rows: [
      ['Sagittal', 'right versus left', 'sagittal', 'midline structures: the cord, the aorta, the disc heights'],
      ['Coronal (frontal)', 'anterior versus posterior', 'coronal', 'side-to-side alignment: the chest film\u2019s plane logic'],
      ['Transverse (axial)', 'superior versus inferior', 'axial', 'the CT default: slices walked through the body'],
      ['Oblique', 'everything else', 'named oblique with its angle', 'specialised cardiac and MSK protocols'],
    ] },
    { kind: 'para', text: 'Writing the plane into your own sentences is a habit to install now, at the level of the single line. A well-formed finding has an address: the plane of the image it was seen on, the region or structure, the side, and the finding itself. "On the axial series, a ring of low attenuation around the right renal collection" tells its reader where to look and what was seen; "a ring around the kidney" tells nothing about where to look first. The habit costs one clause per sentence and repays it every single time a colleague reads your note cold \u2014 which is to say, always. The planes you drilled as geometry become, in prose, the first word of every honest description.' },
    { kind: 'list', marker: 'roman', items: [
      '(i) Name the plane first: "on the axial series\u2026", "on the sagittal reconstruction\u2026" \u2014 the reader\u2019s eye goes to the right pictures before it reads the finding.',
      '(ii) Name the side in the patient\u2019s frame: right means the patient\u2019s right, the discipline of lesson 1.1 carried forward.',
      '(iii) Name the level or region, then the finding: the address complete, the description repeatable, the safety value of the language realised in one line.',
    ] },
    { kind: 'para', text: 'Carry one worked habit out of this lesson and into your ward bags: before you open any cross-sectional study, say aloud which plane you are about to read and what you expect that plane to divide. On an axial abdominal series you should expect superior-versus-inferior slabs walked in numbered order, organs round in section, vessels as dots; on a sagittal spine you should expect the cord in profile and the discs as stacked cushions. The ten seconds of expectation cost nothing and catch mislabelled films instantly — the picture that does not match the announced plane is either labelled wrong or sliced at an angle, and either way you have caught it before it misleads the team. Expectation is the cheapest instrument in radiology, and it is built entirely from this lesson\u2019s vocabulary.' },
    { kind: 'para', text: 'A final note on fluency across the vocabulary\u2019s two dialects \u2014 the anatomy word and the radiology word for the same cut. Transverse is the anatomist\u2019s plane; axial is the scanner\u2019s label for the same slice. Frontal is the older anatomy name; coronal is the word the imaging console prints. Sagittal is the same word in both worlds, which is why it causes the least confusion and why the other two pairs deserve deliberate rehearsal. When you read aloud on a ward round, match the dialect of the room; when you write for the record, prefer the name your institution\u2019s reports use, and stay consistent. The convention serves only while it is uniform \u2014 the same honesty, after all, as the anatomical position itself.' },
    { kind: 'para', text: 'Rehearse the snap one last time before the questions: three named planes, three pairwise right angles, one midsagittal among infinitely many parasagittal cousins; the axial slice a transverse section made physical; the scale linear from \u22121000 to the neighbourhood of +1000 with water at 0; the matrix sampling each slice at 512 by 512 = 262,144 values; the window choosing what shows. Everything in this lesson has been an agreement \u2014 about cuts, about numbers, about names \u2014 and the agreements are what let three professions describe one body without a whisper of ambiguity. That is the language\u2019s safety value, and it is the standard you will write to for the rest of your working life.' },
    { kind: 'callout', tone: 'historical', title: 'A convention with a birthday', text: 'The first clinical CT scan was performed in 1971 on the EMI scanner built by Godfrey Hounsfield\u2019s team; Hounsfield and Allan Cormack shared the 1979 Nobel Prize in Physiology or Medicine for the invention. The Hounsfield unit carries the engineer\u2019s name in the scale every scan prints to this day.' },
    { kind: 'example', title: 'Read an imaging sentence and name the plane', steps: [
      'Setup: the sentence reads "MRI of the lumbar spine, sagittal and axial sequences, disc protrusion at L4 to L5".',
      'Now, take the first label: sagittal — a vertical front-to-back cut, right versus left; this is where disc heights and the cord are asked.',
      'Next, take the second: axial — the radiology name for the transverse plane, superior versus inferior; this is where the nerve roots show in cross-section.',
      'Check, the pair against the question: a disc protrusion asked in both a sagittal (level, height, the cord) and an axial (which root) view — the plane list answers the clinical question.',
      'Hence the sentence reads: sagittal plane for the levels, transverse (axial) plane for the roots — two named planes doing one job each.',
    ] },
    { kind: 'example', title: 'The +500 midpoint, computed from the definition', steps: [
      'Setup: a tissue attenuates 1.5 times as much as water; find its HU value from the definition alone.',
      'Now, write the definition: HU = 1000 \u00d7 (\u03bc \u2212 \u03bcw) \u00f7 \u03bcw, with \u03bc = 1.5 \u03bcw.',
      'So, the numerator is 1.5\u03bcw \u2212 1\u03bcw = 0.5\u03bcw, and the fraction is 0.5 \u00f7 1 = 0.5.',
      'Check, the units: 1000 \u00d7 0.5 = 500 — positive, above water, half of the +1000 that twice-water would read.',
      'Hence the tissue reads +500 HU: the linear midpoint between water at 0 and twice-water at +1000, as the derivation promised.',
    ], figures: [{ caption: 'The attenuation ladder from air through water to twice-water with HU chips at each rung — the +500 midpoint exactly halfway.', svg: anat1BSF2({ aria: 'A horizontal ladder with orange dots at air minus 1000, water 0, midpoint plus 500 and twice-water plus 1000, labelled with attenuation multiples of water.' }) }] },
    { kind: 'para', text: 'Why anchor to water, and why linear? Both choices are the quiet genius of the scale. Water is the one material every scanner, every tissue and every body carries in abundance — it sets the zero locally, so the whole grid of a scan reads against the patient\u2019s own physics rather than against an absolute standard that no two machines agree on. Linearity then makes the whole scale portable arithmetic: halves, doubles and midpoints transfer between machines, between patients and between years without a correction table. An anchored zero plus a straight line is the same bargain as a thermometer\u2019s freezing point plus even degree marks — and it means every HU number you will ever compute by hand, including every one in this lesson\u2019s exercises, is school arithmetic wearing a clinical coat.' },
    { kind: 'callout', tone: 'exam', title: 'Exam corner', text: 'Plane-recognition and section-orientation questions are standard entry credit in NEET PG, FMGE and NEXT anatomy papers, and image-based USMLE Step 1 stems open with the plane in the first line ("axial CT of the abdomen..."). The Hounsfield definition arithmetic — water 0, air \u22121000, the linear midpoint — is the radiology ground the same papers assume. Expect to convert between the radiology label (axial) and the anatomy name (transverse) without hesitation.' },
    { kind: 'para', text: 'One more drill before the question set, because the trap is real: **oblique** is not a fourth named plane. Cardiac protocols deliberately fire angled cuts along the heart\u2019s own long axis, and musculoskeletal protocols follow the slant of a tendon — those are oblique sections, named with their angle, and honest reports say oblique. The named planes are the standard three; the oblique family is the honest remainder. When a stem describes a cut and no named plane fits, the answer is oblique — not sagittal-ish, not nearly coronal. The vocabulary earns its safety value precisely by refusing approximations.' },
    { kind: 'terms', items: [
      { term: 'Sagittal plane', def: 'any vertical plane running front-to-back that divides the body into right and left portions.' },
      { term: 'Midsagittal (median) plane', def: 'the single sagittal plane through the exact midline, dividing the body into equal right and left halves; one plane.' },
      { term: 'Parasagittal plane', def: 'any sagittal plane parallel to but off the midline; the family is infinite.' },
      { term: 'Coronal (frontal) plane', def: 'any vertical plane running side-to-side that divides the body into anterior and posterior portions.' },
      { term: 'Transverse (axial) plane', def: 'any horizontal plane dividing the body into superior and inferior portions; the CT default slice.' },
      { term: 'Hounsfield unit (HU)', def: 'the CT density number, defined linearly as 1000 times the tissue\u2019s excess attenuation over water, divided by water\u2019s.' },
    ] },
    { kind: 'quiz', title: 'Self-check', items: [
      { q: 'Which plane divides the body into anterior and posterior portions?',
        options: ['the coronal (frontal) plane', 'the sagittal plane', 'the transverse plane', 'the midsagittal plane', 'the parasagittal plane'],
        answer: 0,
        explain: 'The coronal plane runs side-to-side and divides front from back — option A. The sagittal plane (B) divides right from left, and the midsagittal plane (D) is just its exactly-central member, so both still answer the right-versus-left question. The transverse plane (C) divides top from bottom. The parasagittal plane (E) is a sagittal variant and equally a right-versus-left cut.' },
      { q: 'An "axial CT slice of the abdomen" is a picture of which anatomical plane?',
        options: ['the sagittal plane', 'the coronal plane', 'an oblique section', 'the transverse plane', 'the midsagittal plane'],
        answer: 3,
        explain: 'Axial is radiology\u2019s name for the transverse plane — option D. Sagittal (A) and coronal (B) are the other two named planes and would be labelled as such on the scan; midsagittal (E) is one specific sagittal slice, never the CT default. Oblique (C) is the honest name for angled cuts, which a routine axial series is not.' },
      { q: 'On the Hounsfield scale, air reads:',
        options: ['0 HU', '+1000 HU', '\u22121000 HU', '+500 HU', '262,144 HU'],
        answer: 2,
        explain: 'Air\u2019s attenuation is effectively zero, so the definition gives 1000 \u00d7 (0 \u2212 \u03bcw) \u00f7 \u03bcw = \u22121000 — option C. Water reads 0 (option A is the water value, not air\u2019s). +1000 (B) is the twice-water value near dense bone; +500 (D) is the 1.5-times-water midpoint; 262,144 (E) is the sample count of a 512-by-512 matrix, a completely different quantity.' },
      { q: 'The water-to-air contrast on the Hounsfield scale is:',
        options: ['500 HU', '262,144 HU', '2000 HU', '0 HU', '1000 HU'],
        answer: 4,
        explain: 'Contrast = 0 \u2212 (\u22121000) = 1000 HU — option E, one full air-to-water span. Option A is the half-span (water to the +500 midpoint is not the air-to-water contrast); B confuses the scale with the matrix sample count; C doubles the span by misreading one anchor; D is the water value itself, not a contrast.' },
      { q: 'The exactly-central member of the sagittal family is called:',
        options: ['the parasagittal plane', 'the midsagittal (median) plane', 'the coronal plane', 'the transverse plane', 'an oblique plane'],
        answer: 1,
        explain: 'The single sagittal plane through the midline is the midsagittal (median) plane — option B. Option A is precisely the WRONG side of the distinction: parasagittal names every off-midline member of the infinite family. Coronal (C) and transverse (D) are the other named planes with different dividing axes, and oblique (E) names angled cuts that belong to no named family.' },
    ] },
    { kind: 'exercises', title: 'Graded exercises', sets: [
      { level: 'L1', questions: [
        { q: 'Name the three anatomical planes and state, in one line each, what each divides.',
          solution: [
            'Setup: answer against the anatomical position, one line per plane.',
            'The sagittal plane is vertical and runs front-to-back: it divides right from left.',
            'The coronal (frontal) plane is vertical and runs side-to-side: it divides anterior from posterior.',
            'The transverse (axial) plane is horizontal: it divides superior from inferior.',
            'Hence: sagittal right-versus-left, coronal front-versus-back, transverse top-versus-bottom.',
          ],
          answer: 'sagittal: right vs left; coronal: anterior vs posterior; transverse: superior vs inferior' },
        { q: 'A report says "axial CT of the chest". Which anatomical plane is the scan showing, and what does one slice divide?',
          solution: [
            'Setup: convert the radiology label to the anatomy name.',
            'Now, axial is radiology\u2019s name for the transverse plane.',
            'So one slice divides the body into a superior part and an inferior part.',
            'Hence: the transverse plane, dividing superior from inferior.',
          ],
          answer: 'the transverse plane; it divides superior from inferior' },
      ] },
      { level: 'L2', questions: [
        { q: 'How many midsagittal planes does a body have? How many parasagittal planes? Justify both counts in one sentence each.',
          solution: [
            'Setup: the midline is a datum the body supplies.',
            'The midsagittal plane passes exactly through the midline — there is exactly one such plane, so the count is 1.',
            'Any sagittal plane parallel to it but off the midline is parasagittal, and the knife can slide continuously: the family is infinite.',
            'Hence: exactly one midsagittal plane, infinitely many parasagittal planes.',
          ],
          answer: 'one midsagittal; infinitely many parasagittal' },
        { q: 'A coronal section of the head is made. Name the two portions it separates, and give one structure-pair whose members land on opposite sides of the cut.',
          solution: [
            'Setup: a coronal (frontal) cut runs side-to-side, vertically.',
            'Now, it divides the head into an anterior portion (the face side) and a posterior portion (the back of the head).',
            'So any structure sitting in front of the plane separates from its partner behind it — for instance the frontal lobes land anterior while the occipital lobes land posterior.',
            'Hence: anterior versus posterior; frontal cortex in front of the cut, occipital cortex behind it.',
          ],
          answer: 'anterior vs posterior; frontal lobes anterior, occipital lobes posterior',
          figures: [{ caption: 'The perpendicular triad: sagittal and coronal axes crossing at 90 degrees — the first of the three pairwise right angles.', svg: anat1BSF1({ aria: 'A perpendicular pair of axes labelled sagittal axis and coronal axis with a 90 degree chip at the crossing and a note that the three named planes make three pairwise right angles.' }) }] },
        { q: 'State the Hounsfield values of water and of air, and explain in one line why they are what they are.',
          solution: [
            'Setup: read both values off the linear definition, not off memory.',
            'Water substituted into the definition cancels the numerator: HU(water) = 0 exactly — water is the origin.',
            'Air\u2019s attenuation is effectively nothing: HU(air) = 1000 \u00d7 (0 \u2212 \u03bcw) \u00f7 \u03bcw = \u22121000.',
            'Hence: water 0 HU by construction, air \u22121000 HU by near-zero attenuation.',
          ],
          answer: 'water 0 HU; air \u22121000 HU' },
      ] },
      { level: 'L3', questions: [
        { q: 'A tissue attenuates exactly twice as much as water. Compute its HU value from the definition, showing the substitution.',
          solution: [
            'Setup: write HU = 1000 \u00d7 (\u03bc \u2212 \u03bcw) \u00f7 \u03bcw and set \u03bc = 2\u03bcw.',
            'Now, the numerator: 2\u03bcw \u2212 \u03bcw = \u03bcw.',
            'So the fraction is \u03bcw \u00f7 \u03bcw = 1, and HU = 1000 \u00d7 1 = +1000.',
            'Hence: the tissue reads +1000 HU — the neighbourhood of dense bone.',
          ],
          answer: '+1000 HU' },
        { q: 'Compute the water-to-air contrast in HU, and then state how many such contrasts separate water (+0) from the twice-water value (+1000).',
          solution: [
            'Setup: contrast = water minus air on the scale.',
            'Now, water is 0 and air is \u22121000, so the contrast is 0 \u2212 (\u22121000) = 1000 HU.',
            'So the water-to-twice-water span is 1000 \u2212 0 = 1000 HU as well.',
            'Check, the ratio: 1000 \u00f7 1000 = exactly 1 contrast.',
            'Hence: the contrast is 1000 HU, and the water-to-twice-water span is exactly one contrast.',
          ],
          answer: '1000 HU; exactly one contrast' },
        { q: 'A CT matrix is 512 by 512. How many sampled values does ONE slice store? Show the product.',
          solution: [
            'Setup: one slice stores one value per grid cell.',
            'Now, the grid is 512 by 512, so the count is 512 \u00d7 512.',
            'So: 512 \u00d7 512 = 262,144.',
            'Hence: 262,144 sampled Hounsfield values per slice.',
          ],
          answer: '262,144 samples per slice',
          figures: [{ caption: 'The matrix chain: 512 by 512 cells of one axial slice carrying 262,144 stored values.', svg: anat1BSF3({ aria: 'A small teal grid standing for the 512 by 512 CT matrix with the arithmetic chain 512 times 512 equals 262,144 samples in every axial slice.' }) }] },
      ] },
      { level: 'L4', questions: [
        { q: 'A tissue reads +500 HU. Express its attenuation as a multiple of water\u2019s, and compute how far it sits above water in HU.',
          solution: [
            'Setup: invert the linear definition from the value.',
            'Now, +500 = 1000 \u00d7 (\u03bc \u2212 \u03bcw) \u00f7 \u03bcw, so (\u03bc \u2212 \u03bcw) \u00f7 \u03bcw = 0.5.',
            'So \u03bc = 1.5 \u03bcw: one and a half times water\u2019s attenuation.',
            'Check, the distance above water: 500 \u2212 0 = 500 HU.',
            'Hence: 1.5 times water, sitting 500 HU above the origin.',
          ],
          answer: '1.5 \u00d7 water; 500 HU above water' },
        { q: 'Two readings are taken: structure A at twice-water attenuation, structure B at water\u2019s attenuation. Compute the HU of each and the contrast between them.',
          solution: [
            'Setup: compute each value from the definition, then subtract.',
            'A at 2\u03bcw: HU = 1000 \u00d7 (2\u03bcw \u2212 \u03bcw) \u00f7 \u03bcw = +1000.',
            'B at \u03bcw: HU = 0 by definition.',
            'So the contrast is 1000 \u2212 0 = 1000 HU.',
            'Hence: A +1000 HU, B 0 HU, contrast 1000 HU — the same size as the air-to-water span.',
          ],
          answer: 'A +1000 HU; B 0 HU; contrast 1000 HU' },
        { q: 'How many pairwise 90-degree angles do the three named planes make? Name each pair.',
          solution: [
            'Setup: the pairwise pairs of three planes are three.',
            'Now, sagittal against coronal: both vertical, one front-to-back and one side-to-side — 90 degrees.',
            'Coronal against transverse: vertical against horizontal — 90 degrees.',
            'Transverse against sagittal: horizontal against vertical — 90 degrees.',
            'Hence: three pairwise right angles — sagittal-coronal, coronal-transverse, transverse-sagittal.',
          ],
          answer: 'three; sagittal-coronal, coronal-transverse, transverse-sagittal' },
      ] },
      { level: 'L5', questions: [
        { q: 'A display window centred at 0 HU with a total width of 1000 HU shows every value between which two bounds? Compute both, and say what happens to a value at \u2212600 HU under this window.',
          solution: [
            'Setup: a window of width W centred at C shows the band from C \u2212 W\u20442 to C + W\u20442.',
            'Now, C = 0 and W = 1000, so the half-width is 500.',
            'So the band runs from 0 \u2212 500 = \u2212500 to 0 + 500 = +500.',
            'Check, the \u2212600 reading: it lies below the band\u2019s floor of \u2212500.',
            'Hence: the window shows \u2212500 to +500 HU, and a \u2212600 HU value is clipped to the band\u2019s dark floor — stored correctly, displayed flat.',
          ],
          answer: '\u2212500 to +500 HU; the \u2212600 value clips to the dark floor',
          figures: [{ caption: 'The linear scale with the window band marked: values inside the band show faithfully, values outside clip.', svg: anat1BSF2({ aria: 'A horizontal ladder with orange dots at air minus 1000, water 0, midpoint plus 500 and twice-water plus 1000, labelled with attenuation multiples of water.' }) }] },
        { q: 'A protocol takes contiguous 5 mm axial slices to cover a 200 mm span of the abdomen. How many slices does the stack contain?',
          solution: [
            'Setup: contiguous slices mean no gaps, so the count is span over thickness.',
            'Now, 200 mm \u00f7 5 mm per slice.',
            'So the count is 40 slices.',
            'Check, the arithmetic: 40 \u00d7 5 = 200 — the span is exactly covered.',
            'Hence: a stack of 40 axial slices.',
          ],
          answer: '40 slices' },
      ] },
      { level: 'L6', questions: [
        { q: 'From the linear definition alone, derive all three anchor values (water, air, twice-water) and explain why the definition\u2019s linearity makes the +500 midpoint automatic rather than a coincidence.',
          solution: [
            'Setup: write the definition once: HU = 1000 \u00d7 (\u03bc \u2212 \u03bcw) \u00f7 \u03bcw.',
            'Now, water: substituting \u03bc = \u03bcw gives a zero numerator, so HU(water) = 0 — the origin is water by construction.',
            'Next, air: \u03bc \u2248 0 gives a fraction of \u22121, so HU(air) = \u22121000 — the floor follows from air\u2019s near-zero attenuation.',
            'Now, twice-water: \u03bc = 2\u03bcw gives a fraction of +1, so HU = +1000.',
            'So, the linearity: the definition maps \u03bc to HU by a straight line, so ANY proportional step in \u03bc is a proportional step in HU — the halfway attenuation 1.5\u03bcw must land at the halfway value +500.',
            'Hence: 0, \u22121000 and +1000 are the definition\u2019s own anchors, and the +500 midpoint is linearity itself, not an accident.',
          ],
          answer: 'water 0 by construction; air \u22121000 by near-zero \u03bc; twice-water +1000; linearity forces the +500 midpoint' },
        { q: 'A tissue reads +500 HU. Express its height above AIR in HU, and state how many air-to-water contrasts (1000 HU each) that height represents.',
          solution: [
            'Setup: the height above air is the value minus the air anchor.',
            'Now, +500 \u2212 (\u22121000) = 1500 HU above air.',
            'So, in contrast units: 1500 \u00f7 1000 = 1.5 contrasts.',
            'Check, the sanity: the tissue is 500 above water (half a contrast) and 1000 below twice-water (one contrast) — 0.5 + 1.5 of the total air-to-twice-water span of 2000 checks out as 1.5 above air.',
            'Hence: 1500 HU above air, exactly 1.5 contrasts.',
          ],
          answer: '1500 HU above air; 1.5 contrasts' },
      ] },
    ] },
  ],
}
