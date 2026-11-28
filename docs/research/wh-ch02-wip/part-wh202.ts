import type { Lesson } from '../../../src/data/library/types'

/* wh202 — lesson 2.2 'The Classical World: Greece and Rome' (seat 2-b, RUN 3)
 * Palette c22 + font f22 + helpers wh2B* — same 14 hexes as ch.1's c11. SVG law:
 * text plain, minus U+2212, years plain, font-size 11–14.5, strokes >= 1.2. */

const c22 = { ink: '#166534', mid: '#65a30d', teal: '#0d9488', tealInk: '#0f766e', amber: '#d97706', orange: '#ea580c', red: '#dc2626', green: '#16a34a', panel: '#fef3c7', panel2: '#ffedd5', sep: '#fcd34d', faint: '#5eead4', white: '#ffffff', paper: '#fffdf5' }
const f22 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

const wh2BSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${Array.isArray(body) ? body.join('') : body}</svg>`
const wh2BTxt = (x: number, y: number, s: string, size = 13, color = c22.ink, anchor = 'middle', weight = '600'): string =>
  `<text x="${x}" y="${y}" font-family="${f22}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const wh2BLine = (x1: number, y1: number, x2: number, y2: number, color = c22.ink, w = 2.5, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const wh2BBox = (x: number, y: number, w: number, h: number, fill: string, stroke: string, r = 8): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`
const wh2BDot = (x: number, y: number, color = c22.ink, r = 4): string =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}"/>`
const wh2BArrow = (x1: number, y1: number, x2: number, y2: number, color = c22.amber, w = 2): string => {
  const a = (Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI
  const rad = (a * Math.PI) / 180
  const hx = x2 - 9 * Math.cos(rad), hy = y2 - 9 * Math.sin(rad)
  const v: [number, number] = [-Math.sin(rad), Math.cos(rad)]
  const p1 = `${hx + v[0] * 6},${hy + v[1] * 6}`
  const p2 = `${hx - v[0] * 6},${hy - v[1] * 6}`
  return `<line x1="${x1}" y1="${y1}" x2="${hx}" y2="${hy}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"/><polygon points="${x2},${y2} ${p1} ${p2}" fill="${color}"/>`
}

/* wh2B figure functions — F1 Athens–Rome dual timeline, F2 imperial census panel,
 * F3 no-year-zero working panel, F4 Augustus span (solution), F5 collapse gap
 * (solution), F6 Republic vs unbroken line bars (solution). */

const wh2BF1 = (): string => {
  const b: string[] = []
  // era line (drawn first so bars paint over it)
  b.push(wh2BLine(349, 88, 349, 216, c22.orange, 1.8, '5 4'))
  b.push(wh2BTxt(349, 80, '1 BCE | 1 CE \u2014 no year 0', 11.5, c22.orange))
  // axis
  b.push(wh2BLine(76, 210, 604, 210, c22.ink, 2.6))
  // Athens events above the axis
  b.push(wh2BDot(77, 210, c22.green, 5))
  b.push(wh2BLine(77, 204, 77, 124, c22.green, 1.6))
  b.push(wh2BTxt(14, 96, 'Athens: Cleisthenes\u2019 demokratia', 11.5, c22.tealInk, 'start'))
  b.push(wh2BTxt(14, 112, '508/507 BCE', 11.5, c22.tealInk, 'start'))
  b.push(wh2BBox(118, 170, 14, 16, c22.orange, c22.red, 4))
  b.push(wh2BTxt(134, 164, 'Peloponnesian War 431\u2013404 BCE: 27 years', 11.5, c22.red, 'start'))
  b.push(wh2BDot(169, 210, c22.red, 5))
  b.push(wh2BTxt(169, 192, 'Alexander 336\u2013323 BCE: 13 years', 11.5, c22.amber))
  // Rome bars below the axis
  b.push(wh2BBox(76, 222, 258, 26, c22.teal, c22.tealInk, 6))
  b.push(wh2BTxt(205, 240, 'the Roman Republic \u00b7 482 years', 12, c22.white))
  b.push(wh2BBox(334, 222, 22, 26, c22.amber, c22.ink, 4))
  b.push(wh2BBox(356, 222, 55, 26, c22.panel, c22.mid, 4))
  b.push(wh2BBox(411, 222, 193, 26, c22.panel2, c22.orange, 6))
  b.push(wh2BTxt(507, 240, 'peak \u2192 fall = 359 years', 12, c22.orange))
  b.push(wh2BDot(411, 210, c22.red, 5))
  // year strip
  b.push(wh2BTxt(76, 258, '509 BCE', 11.5, c22.ink))
  b.push(wh2BTxt(218, 258, '264', 11.5, c22.ink))
  b.push(wh2BTxt(271, 258, '146', 11.5, c22.ink))
  b.push(wh2BTxt(334, 258, '27 BCE', 11.5, c22.ink))
  b.push(wh2BTxt(411, 258, '117', 11.5, c22.ink))
  b.push(wh2BTxt(604, 258, '476', 11.5, c22.ink))
  // Augustus label
  b.push(wh2BLine(345, 250, 345, 266, c22.amber, 1.6))
  b.push(wh2BTxt(345, 280, 'Augustus 27 BCE \u2013 14 CE = 40 years', 11.5, c22.amber))
  // Trajan labels
  b.push(wh2BTxt(480, 104, 'Trajan\u2019s peak: 117 CE', 12, c22.ink))
  b.push(wh2BTxt(480, 120, '5 million km\u00b2 \u00b7 55\u201360 million people', 11.5, c22.ink))
  b.push(wh2BArrow(465, 128, 416, 202, c22.red))
  // takeaways
  b.push(wh2BTxt(320, 316, 'one unbroken western state: 509 BCE to 476 CE = 509 + 476 \u2212 1 = 984 years', 12, c22.ink))
  b.push(wh2BTxt(320, 340, 'Athens invents citizen politics; Rome builds the state that carries the classical west.', 11.5, c22.amber))
  return wh2BSvg(640, 360, 'Athens and Rome dual timeline from 509 BCE to 476 CE with the Republic band, Augustus bar, Trajan peak and the 359-year fall gap', b)
}

const wh2BF2 = (): string => {
  const b: string[] = []
  b.push(wh2BBox(150, 14, 300, 40, c22.panel, c22.amber))
  b.push(wh2BTxt(300, 40, 'Rome at its peak vs the Han census', 13, c22.ink))
  // Rome area bar
  b.push(wh2BTxt(30, 86, 'Rome at Trajan\u2019s peak, 117 CE', 11.5, c22.tealInk, 'start'))
  b.push(wh2BBox(30, 94, 345, 30, c22.teal, c22.tealInk, 6))
  b.push(wh2BTxt(385, 114, '5 million km\u00b2', 12.5, c22.tealInk, 'start'))
  // Rome population band
  b.push(wh2BTxt(30, 148, 'Rome\u2019s people: the traditional estimate', 11.5, c22.ink, 'start'))
  b.push(wh2BBox(30, 156, 300, 26, c22.mid, c22.ink, 6))
  b.push(wh2BBox(330, 156, 30, 26, c22.panel, c22.mid, 6))
  b.push(wh2BTxt(368, 174, '55\u201360 million', 12.5, c22.ink, 'start'))
  // Han census bar
  b.push(wh2BTxt(30, 214, 'the Han census of 2 CE', 11.5, c22.ink, 'start'))
  b.push(wh2BBox(30, 222, 316, 26, c22.green, c22.ink, 6))
  b.push(wh2BTxt(354, 240, '57.7 million', 12.5, c22.ink, 'start'))
  b.push(wh2BTxt(354, 258, '(57,671,400 recorded)', 11.5, c22.ink, 'start'))
  // takeaway
  b.push(wh2BTxt(310, 322, 'the Han census of 2 CE records 57,671,400 people \u2014 57.7 million,', 12, c22.amber))
  b.push(wh2BTxt(310, 340, 'inside Rome\u2019s 55\u201360 million band: two classical empires of comparable size.', 12, c22.amber))
  return wh2BSvg(620, 360, 'Imperial census panel: Trajan 117 CE area of 5 million square km and population band 55 to 60 million beside the Han census of 2 CE at 57.7 million', b)
}

const wh2BF3 = (): string => {
  const b: string[] = []
  b.push(wh2BBox(150, 14, 320, 40, c22.panel, c22.amber))
  b.push(wh2BTxt(310, 40, 'The era line: 27 BCE to 14 CE', 13, c22.ink))
  // counting arrow
  b.push(wh2BArrow(65, 90, 415, 90, c22.amber))
  b.push(wh2BTxt(240, 76, '40 years from first to last \u2014 27 + 14 \u2212 1 = 40', 12, c22.amber))
  // year cells: 27 BCE ... 1 BCE
  for (let i = 27; i >= 1; i--) {
    const x = 60 + (27 - i) * 10
    const fill = i === 27 ? c22.amber : c22.paper
    b.push(wh2BBox(x, 108, 10, 24, fill, c22.ink, 2))
  }
  // the missing year zero
  b.push(wh2BBox(270, 108, 10, 24, c22.white, c22.red, 2))
  b.push(wh2BLine(270, 108, 280, 132, c22.red, 1.6))
  b.push(wh2BLine(280, 108, 270, 132, c22.red, 1.6))
  // CE cells: 1 CE ... 14 CE
  for (let j = 1; j <= 14; j++) {
    const x = 280 + (j - 1) * 10
    const fill = j === 14 ? c22.green : c22.paper
    b.push(wh2BBox(x, 108, 10, 24, fill, c22.ink, 2))
  }
  // labels
  b.push(wh2BTxt(165, 100, '27 BCE years', 11, c22.ink))
  b.push(wh2BTxt(350, 100, '14 CE years', 11, c22.ink))
  b.push(wh2BTxt(65, 158, '27 BCE', 11.5, c22.ink))
  b.push(wh2BTxt(272, 158, '1 BCE', 11.5, c22.ink, 'end'))
  b.push(wh2BTxt(278, 158, '1 CE', 11.5, c22.ink, 'start'))
  b.push(wh2BTxt(415, 158, '14 CE', 11.5, c22.ink))
  b.push(wh2BTxt(275, 176, 'no year 0', 11, c22.red))
  b.push(wh2BTxt(240, 204, 'count the steps, not the named years: 26 + 1 + 13 = 40', 12, c22.ink))
  b.push(wh2BTxt(240, 232, 'the era line has no zero \u2014 subtract 1 when counting across it', 11.5, c22.amber))
  return wh2BSvg(620, 250, 'No-year-zero working panel: 27 BCE cells, the missing year 0 drawn as a crossed gap cell, 14 CE cells, and 27 plus 14 minus 1 equals 40', b)
}

const wh2BF4 = (): string => {
  const b: string[] = []
  b.push(wh2BTxt(310, 40, 'Augustus\u2019 reign drawn across the era line', 12.5, c22.ink))
  b.push(wh2BArrow(125, 70, 535, 70, c22.amber))
  b.push(wh2BTxt(330, 58, 'span = 27 + 14 \u2212 1 = 40 years', 13, c22.amber))
  for (let i = 27; i >= 1; i--) {
    const x = 120 + (27 - i) * 10
    b.push(wh2BBox(x, 96, 10, 26, c22.amber, c22.ink, 2))
  }
  b.push(wh2BBox(390, 96, 10, 26, c22.white, c22.red, 2))
  b.push(wh2BLine(390, 96, 400, 122, c22.red, 1.6))
  b.push(wh2BLine(400, 96, 390, 122, c22.red, 1.6))
  for (let j = 1; j <= 14; j++) {
    const x = 400 + (j - 1) * 10
    b.push(wh2BBox(x, 96, 10, 26, c22.panel, c22.ink, 2))
  }
  b.push(wh2BTxt(125, 142, '27 BCE', 11.5, c22.ink))
  b.push(wh2BTxt(392, 142, '1 BCE', 11.5, c22.ink, 'end'))
  b.push(wh2BTxt(398, 142, '1 CE', 11.5, c22.ink, 'start'))
  b.push(wh2BTxt(535, 142, '14 CE', 11.5, c22.ink))
  b.push(wh2BTxt(395, 158, 'no year 0', 11, c22.red))
  b.push(wh2BTxt(310, 190, 'count 27 + 14, then subtract 1 for the era line: 40', 11.5, c22.amber))
  return wh2BSvg(620, 210, 'Solution figure: the Augustus 27 BCE to 14 CE span drawn as 41 named year cells with the missing year zero crossed out, totalling 40 years', b)
}

const wh2BF5 = (): string => {
  const b: string[] = []
  b.push(wh2BTxt(310, 40, 'The long slope: from Trajan\u2019s peak to the western fall', 12.5, c22.ink))
  b.push(wh2BDot(100, 80, c22.tealInk, 5))
  b.push(wh2BTxt(100, 64, 'peak, 117 CE', 11.5, c22.tealInk))
  b.push(`<polyline points="100,80 200,90 300,105 400,130 460,150 540,170" fill="none" stroke="${c22.red}" stroke-width="3"/>`)
  b.push(wh2BDot(540, 170, c22.red, 5))
  b.push(wh2BTxt(540, 188, 'fall, 476 CE', 11.5, c22.red))
  b.push(wh2BTxt(470, 96, 'the east carries on as Byzantium', 11.5, c22.mid))
  b.push(wh2BLine(100, 86, 100, 204, c22.ink, 1.4, '4 3'))
  b.push(wh2BLine(540, 176, 540, 204, c22.ink, 1.4, '4 3'))
  b.push(wh2BArrow(100, 204, 540, 204, c22.orange))
  b.push(wh2BTxt(320, 222, '359 years = 476 \u2212 117', 13, c22.orange))
  return wh2BSvg(620, 230, 'Solution figure: the collapse gap from the 117 CE peak down to the 476 CE western fall, 359 years, with the Byzantine east noted', b)
}

const wh2BF6 = (): string => {
  const b: string[] = []
  b.push(wh2BTxt(310, 40, 'Republic years vs the full western line', 12.5, c22.ink))
  b.push(wh2BTxt(140, 72, 'the Republic, 509 \u2192 27 BCE', 11.5, c22.tealInk, 'start'))
  b.push(wh2BBox(140, 80, 217, 34, c22.teal, c22.tealInk, 6))
  b.push(wh2BTxt(300, 102, '482 years', 12.5, c22.white))
  b.push(wh2BTxt(140, 142, 'the unbroken western line, 509 BCE \u2192 476 CE', 11.5, c22.amber, 'start'))
  b.push(wh2BBox(140, 150, 443, 34, c22.amber, c22.ink, 6))
  b.push(wh2BTxt(545, 172, '984 years', 12.5, c22.white))
  b.push(wh2BLine(357, 114, 357, 205, c22.ink, 1.4, '4 3'))
  b.push(wh2BLine(583, 184, 583, 205, c22.ink, 1.4, '4 3'))
  b.push(wh2BArrow(357, 205, 583, 205, c22.orange))
  b.push(wh2BTxt(470, 222, '984 \u2212 482 = 502 more years', 11.5, c22.orange))
  b.push(wh2BTxt(310, 244, 'the republic is half the story: the state outlives its republic by half a millennium', 11.5, c22.ink))
  return wh2BSvg(620, 260, 'Solution figure: duration bars comparing the 482-year Republic with the 984-year unbroken western line from 509 BCE to 476 CE', b)
}

export const lessonWh202: Lesson = {
  id: 'wh-classical-world-greece-and-rome',
  number: '2.2',
  title: 'The Classical World: Greece and Rome',
  concepts: [
    'the polis',
    'demokratia',
    'the Peloponnesian War',
    'Alexander',
    'the Roman Republic',
    'the Punic Wars',
    'Augustus',
    'the Pax Romana',
    'Trajan',
    'the Han mirror',
  ],
  objectives: [
    'Explain what made the polis politically inventive and how Cleisthenes\u2019 demokratia of 508/507 BCE put citizens, not aristocrats, at the centre of power',
    'Date the Roman Republic\u2019s arc \u2014 509 BCE to 27 BCE, 482 years \u2014 and place the Punic Wars\u2019 118-year span inside it',
    'Use the no-year-zero law (span = A + B \u2212 1) on imperial reigns: Augustus\u2019 40 years, the 143 years from Augustus to Trajan\u2019s peak',
    'Read Rome\u2019s peak census honestly \u2014 about 5 million km\u00b2 and 55\u201360 million people at Trajan\u2019s death in 117 CE \u2014 against the Han census of 2 CE at 57.7 million',
    'Follow the 359-year slope from the 117 CE peak to the western fall of 476 CE, and say what the eastern half carried on',
    'Connect the Han and Roman worlds as twin classical laboratories linked by the Silk Roads',
  ],
  prerequisites: ['wh-first-farmers-and-cities'],
  sources: ['wh-web-classical', 'wh-ncert-canon', 'wh-survey-ground'],
  blocks: [
    { kind: 'heading', text: 'The second act: why classical?' },
    { kind: 'para', text: 'The last lesson followed farmers into cities: irrigation, surplus, writing, and the first states along the great river valleys. This lesson is the second act of the same story. Around the middle of the first millennium BCE, on two shores of Eurasia, some of those river-valley inventions were turned inside out. On the northern shore of the Mediterranean, small city-states began asking who should hold power and experimenting with the answer; in the Yellow River basin and the coastal plains east of it, a unified administrative empire consolidated the same question in the opposite direction. Historians call the Mediterranean half of this act classical, and the label is now shared by both shores: a Greek half that invented the vocabulary, and a Roman half that built the machinery and carried it west for nearly a thousand years.' },
    { kind: 'para', text: 'The word classical is a claim, and like every claim it needs costing. It says that these societies set standards \u2014 in citizenship, law, architecture, warfare, historical writing \u2014 that later ages measured themselves against, sometimes admiringly and sometimes in rebellion. What the claim costs is proportion. The classical world was a slave-holding world; its celebrated citizenship usually excluded women, foreigners and the enslaved; its democracies practised empire, and its empires practised extermination when it paid. So this lesson holds two ideas at once: the polis and the Republic produced genuinely new political technology, and that technology served a narrow base. Keep both and the label classical becomes useful instead of ornamental.' },
    { kind: 'para', text: 'The geography is the first cause. Greece is a landscape of mountains and islands where no single power could easily swallow the whole, so political life stayed local and competitive: the polis, a city and its farmland functioning as one self-governing community. Italy offered the opposite bargain \u2014 fertile plains, a central position in the inland sea, and no deep tradition of city-state independence to overcome \u2014 so Rome grew by absorption instead. And far to the east, the Han empire governed perhaps a fifth of humanity with a census-taking bureaucracy. The Mediterranean and China were twin laboratories running the same experiment \u2014 how to organise millions of people under one political order \u2014 with opposite equipment.' },
    { kind: 'para', text: 'The lesson runs on checkable numbers, and the exercises will make you compute every one. Athens installs the demokratia in 508/507 BCE; the Peloponnesian War burns the polis world for 27 years; Alexander\u2019s 13-year reign carries Greek culture to the Indus. Rome\u2019s Republic runs 509 BCE to 27 BCE \u2014 482 years \u2014 with the Punic Wars\u2019 118-year span as its making; Augustus reigns 40 years across the era line; Trajan\u2019s empire peaks in 117 CE at about 5 million km\u00b2 and 55\u201360 million people; the western state falls in 476 CE, 359 years later. One line, one law of arithmetic across the era line, and one honest census at the far end.' },
    { kind: 'heading', text: 'The polis and the demokratia' },
    { kind: 'callout', tone: 'definition', title: 'Polis', text: 'A polis was the basic political unit of the Greek world: a city \u2014 usually small, often walled \u2014 together with its surrounding farmland and villages, organised as an independent community of citizens with its own laws, cults, assemblies and magistrates. The polis was not primarily a place but a people: a body of citizens who made, obeyed and fought for their own laws. Athens, Sparta, Corinth and Thebes were poleis; the scale was human \u2014 most held a few thousand citizens \u2014 and that scale is what made face-to-face politics possible.' },
    { kind: 'callout', tone: 'definition', title: 'Demokratia', text: 'Demokratia means literally \u201crule of the people\u201d (demos, kratos): a constitution in which sovereign decisions rest with the assembled body of citizens rather than with a monarch, an aristocratic council or a priesthood. In the Athenian version created by Cleisthenes\u2019 reforms of 508/507 BCE, the citizens\u2019 Assembly met regularly and voted the great questions of war, peace, law and finance; a re-formed council of 500 prepared its agenda; and a large share of public offices was filled by lot \u2014 sortition \u2014 so that ordinary citizens rotated through the work of government itself.' },
    { kind: 'para', text: 'Begin with the unit. A polis was small enough that a citizen could walk to the assembly and back in an afternoon, and proud enough that it counted political freedom among its possessions. That combination \u2014 tiny scale, armed and land-holding citizenship, no sacred monarchy above it \u2014 is what made the polis politically inventive. Kings and aristocrats ruled most of the ancient world; the poleis, having often begun under kings and then fallen under landowning councils, spent the seventh and sixth centuries BCE arguing about the next step, sometimes under lawgivers who codified rules, sometimes under tyrants who broke aristocratic monopolies, always with the question of who counts as the demos left open.' },
    { kind: 'para', text: 'Athens pushed the question furthest. By 508/507 BCE, after a factional crisis that had already put three regimes in as many years, Cleisthenes reorganised the citizen body into ten new tribes assembled from local demes, breaking the old aristocratic neighbourhoods\u2019 grip on voting blocks. The reforms that followed are the reason this lesson uses the word demokratia: the Assembly became the sovereign forum where citizens voted war, peace and laws; the council of 500 \u2014 fifty men from each tribe, chosen by lot \u2014 set its agenda and ran the day-to-day administration; and the principle of sortition put juries, magistracies and council seats into citizens\u2019 hands by chance rather than by birth or purchase. The citizen was conceived as an office-holder: politics was not something done to him but something he took turns doing.' },
    { kind: 'para', text: 'Costs and limits, immediately. The demos that ruled Athens meant adult male citizens only; women, resident foreigners and the enslaved majority of the workforce stood outside the circle entirely, though they lived inside all its consequences. The system also rested on empire for its day-to-day finance \u2014 tribute from allied cities paid for jury pay and naval crews \u2014 so Athenian democracy and Athenian power grew up intertwined. And the lot, for all its equality, guaranteed amateurs: a brilliant general might be followed by an incompetent one, which is exactly why the strategoi, the military commanders, stayed elected while the accounts clerks were drawn. None of this weakens the achievement; it explains its shape. The demokratia was a machine for making citizens govern, and it charged for the privilege.' },
    { kind: 'para', text: 'Now place Rome beside Athens, because the founding dates sit almost on top of each other. Roman tradition set the Republic\u2019s birth in 509 BCE \u2014 the expulsion of the last king, Tarquinius Superbus \u2014 one year before Cleisthenes\u2019 reforms: 509 \u2212 508 = 1. The near-synchrony is mostly coincidence; the two cities were solving different problems in different ways. Athens was redistributing power inside a citizen body; Rome was replacing one-man rule with annual magistrates and a senatorial aristocracy. But the coincidence is a gift to the historian: it marks the decades around 510 BCE as the moment when the western Mediterranean world joined the Aegean in the experiment of governing without a king, and it gives this lesson its first honest gap to compute.' },
    { kind: 'example', title: 'One year between two experiments', steps: [
      'Sol. The claim to check: Rome\u2019s Republic and Athens\u2019 demokratia began one year apart \u2014 and the gap must be read honestly, not celebrated into significance.',
      'Now, fix the dates: Roman tradition dates the king\u2019s expulsion and the Republic\u2019s founding to 509 BCE; Cleisthenes\u2019 tribal reorganisation and demokratia reforms are dated 508/507 BCE.',
      'So, subtract within the same BCE scale: 509 \u2212 508 = 1 year between the traditional founding dates \u2014 both events on the same side of the era line, so plain subtraction applies, no era-line correction needed.',
      'Then, read honestly: the 509 date is a later Roman tradition (modern scholars treat the early Republic\u2019s details as reconstruction), and 508/507 is a range; so the honest statement is \u201cabout one year apart on the traditional chronology,\u201d not \u201cRome copied Athens\u201d \u2014 no evidence says so.',
      'Hence: the gap is 1 year as the sources give them, and its real work is chronological bookkeeping \u2014 anchoring both experiments in the same decade of the sixth century BCE\u2019s close.',
    ] },
    { kind: 'figure', caption: 'Figure 1. The Athens\u2013Rome dual timeline, 509 BCE to 476 CE. Athens\u2019 demokratia (508/507), the Peloponnesian War (431\u2013404) and Alexander (336\u2013323) sit above the axis in the Greek register; below it Rome\u2019s Republic band runs 482 years to Augustus, whose 40-year reign straddles the era line, then the 359-year slope from Trajan\u2019s 117 CE peak to the 476 CE fall. The whole line is one unbroken western state: 509 + 476 \u2212 1 = 984 years.', svg: wh2BF1() },
    { kind: 'para', text: 'Figure 1 is the lesson\u2019s spine, and it deserves a slow read. Everything Greek happens on the left third of the axis: Cleisthenes\u2019 reforms sit almost on top of Rome\u2019s founding dot; the Peloponnesian War\u2019s 27-year band and Alexander\u2019s 13-year reign follow within the next century and a half. Everything Roman fills the remaining two thirds: the Republic band stretching 482 years, the amber sliver of Augustus straddling the era line \u2014 notice it is the only band that crosses 1 BCE to 1 CE \u2014 and the long orange slope from Trajan\u2019s peak to the fall. The figure\u2019s honest lesson is asymmetry: the Greek cities invented the political forms in a burst of two centuries, and Rome spent nearly eight centuries proving one of them could be scaled to a world estate.' },
    { kind: 'para', text: 'Read the axis as arithmetic, too. The gap between Rome\u2019s founding and the fall of the west is 509 + 476 \u2212 1 = 984 years, because the era line holds no year zero \u2014 a law this lesson works through in full below. The Republic\u2019s own band is 509 \u2212 27 = 482 years. From Augustus to the peak under Trajan is 27 + 117 \u2212 1 = 143 years. From the peak to the fall is 476 \u2212 117 = 359 years. Each of those numbers is pinned, checkable, and about to earn its keep in the exercises \u2014 the axis is not decoration but a worksheet drawn to scale.' },
    { kind: 'heading', text: 'War and the Macedonian interlude' },
    { kind: 'para', text: 'The polis world\u2019s proudest century \u2014 the one in which Athens\u2019 democracy defeated Persia\u2019s second invasion, founded an alliance-empire, and rebuilt the acropolis \u2014 ended in a war of attrition against Sparta. The Peloponnesian War, fought from 431 to 404 BCE between the Athenian-led Delian League and the Spartan-led Peloponnesian League, ran 27 years by our arithmetic: 431 \u2212 404 = 27, no era line crossed, plain subtraction. Thucydides, an exiled Athenian general who lived through it, wrote its history on the principle that it would be great because both sides were at their peak \u2014 and he was right in a way he did not intend: the war became the classical case study of how a league of small states exhausts itself.' },
    { kind: 'para', text: 'What 27 years of war did to the polis is the point. The war was fought everywhere the poleis lived \u2014 in Attica\u2019s fields, at Syracuse in Sicily, in the Aegean islands \u2014 and its costs were demographic, fiscal and moral: plague inside the besieged city, fleets lost in Sicily, allies flipping sides, stasis (civil strife) inside city after city. Sparta won in 404, tore down Athens\u2019 long walls and installed a junta; but no power could hold the Greek system together afterwards, and the fourth century was a grinding series of shifting leagues and hegemonies. The polis as a political form was not abolished \u2014 it kept its assemblies and its laws for centuries \u2014 but the age in which a polis could set the terms of its own security was over. A political unit sized for an afternoon\u2019s assembly had met a strategic problem sized for an empire.' },
    { kind: 'para', text: 'The problem found its exploiter quickly. Macedon, the half-peripheral kingdom north of the poleis, had drilled a professional infantry in phalanx formation and built the best combined-arms machine of the day; its king Philip II beat a coalition of the southern poleis at Chaeronea in 338 BCE and brought the mainland under Macedonian command. His son Alexander, aged twenty at the accession, crossed to Asia in 334 BCE and in a reign of 13 years (336\u2013323) broke the Persian empire at three decisive battles, took Egypt, and marched as far as the Indus before his army refused to go on. The arithmetic is worth pausing over: 336 \u2212 323 = 13 \u2014 thirteen years to dismantle the largest empire the Mediterranean world had known. Alexander died in Babylon in June 323 BCE, in his thirty-third year, and his generals divided the conquest within a generation.' },
    { kind: 'callout', tone: 'definition', title: 'Hellenistic', text: 'Hellenistic names the centuries after Alexander (conventionally 323 BCE to about 31 BCE) in which Greek language, coinage, art, urban forms and political habits spread and mixed across the lands of the former Persian empire \u2014 Egypt under the Ptolemies, Asia under the Seleucids, and beyond \u2014 fusing with local traditions to produce new, cosmopolitan cultures. The Hellenistic world is the bridge this lesson\u2019s Roman half will walk: Rome conquered the Hellenistic east militarily, but the east\u2019s Greek culture, administration and luxury conquered Roman taste in return.' },
    { kind: 'para', text: 'Call the Macedonian episode an interlude, as the heading does, because it changed the carrier of Greek culture without erasing the polis. Alexandria in Egypt, with its library and its museum, was a polis-sized civic engine bolted onto a continental empire; Greek became the administrative tongue from the Aegean to Afghanistan; and the scattered Greek-speaking cities of Asia became the nodes through which Roman conquerors would later move. The bridge ran eastward in ideas as well: astronomy and geometry traded routes with Babylonian arithmetic and Indian numbers along the very corridors the conquests opened. When Rome arrived in the east, it did not meet the polis world of 431 BCE \u2014 it met the Hellenistic synthesis, and hired it.' },
    { kind: 'heading', text: 'The Roman Republic' },
    { kind: 'para', text: 'Rome\u2019s Republic, as tradition dates it, began with an expulsion: in 509 BCE the aristocracy and people of the city drove out Tarquinius Superbus, the last of the kings, and swore never again to tolerate one. What they built instead was a constitution of distributed offices: two consuls elected annually and equal in power so that neither could become a king; a senate of elder statesmen from the great families advising and, in practice, steering; and popular assemblies that elected the magistrates and, in time, passed the laws. The Republic was a compromise frozen into institutions \u2014 patrician families kept the social weight, plebeian citizens kept the votes and the veto \u2014 and its genius was that it could survive losing individual battles, years and men: no office lasted long enough to become a throne.' },
    { kind: 'para', text: 'For its first two centuries the Republic was a regional power in central Italy, fighting neighbours league by league and absorbing the defeated with a particular Roman trick: it turned enemies into partners, extending citizenship or allied status with obligations on both sides, so that every war left the manpower base larger. By 264 BCE Rome controlled the Italian peninsula below the Po, and it now faced the western Mediterranean\u2019s other great power: Carthage, the maritime trading empire of the Phoenician diaspora, with its harbours, its mercenaries and its hegemony over Sicily, Sardinia and the Spanish coasts. The collision came over Sicily and lasted, with interruptions, for more than a century.' },
    { kind: 'para', text: 'The three Punic Wars ran across a 118-year span \u2014 264 to 146 BCE: 264 \u2212 146 = 118. The first (264\u2013241) was a naval war for Sicily that taught a farming people to build fleets in their hundreds; the second (218\u2013201) brought Hannibal and his elephants over the Alps, slaughtered Roman armies at Trebia, Trasimene and Cannae, and ended when a younger Scipio took the war to Africa and beat him at Zama; the third (149\u2013146) was the grim epilogue in which a besieging army razed Carthage itself. Count the arithmetic honestly: the wars were not 118 years of continuous fighting \u2014 the fighting years add up to far less \u2014 but the span matters, because every year of it remade Roman society, and 146 BCE left Rome without a rival west of the Aegean.' },
    { kind: 'para', text: 'What the wars built, at scale, was a Mediterranean estate. Victory produced provinces \u2014 Sicily, Sardinia and Corsica, then Spain, then Africa and Macedonia \u2014 each governed by a Roman magistrate with an army and a tax demand; tribute and plunder flowed toward the city; and the Republic\u2019s original machinery, designed for a city-state, now administered an empire from a senate chamber. The strain showed in the countryside: smallholders who farmed Italy\u2019s fields were conscripted for years at a time, their plots absorbed into vast estates worked by slaves captured in the conquests, while a landless urban mass grew in Rome itself. The Republic had solved its security problem so well that it destabilised its own foundations \u2014 the reformers of the late second century BCE died for proposing land laws, and the first century BCE opened with generals marching their legions on Rome.' },
    { kind: 'example', title: 'How 118 years of Punic wars remake a city-state', steps: [
      'Sol. Trace the causal chain the wars set moving \u2014 grain, fleet, provinces, generals \u2014 and watch a city-state become a Mediterranean power.',
      'Now, the fleet: Sicily in 264 BCE forced Rome to fight at sea; by the war\u2019s end it had built and lost fleets in their hundreds and learned naval logistics as a habit.',
      'So, the provinces: victory left overseas possessions that could not be governed by annual committees of farmers \u2014 Sicily in 241 BCE became the first province, a permanent governed territory with a standing tax demand.',
      'Then, the generals: provinces meant multi-year commands, armies loyal to their commanders, and fortunes for the men who held both \u2014 the office that ends the story, from Marius through Sulla to Caesar, grows directly out of this soil.',
      'Hence the span\u2019s meaning: 264 \u2212 146 = 118 years that turned a hard-pressed city-state into an empire\u2019s manager \u2014 and manager of an empire, the Republic was already carrying the institutions that would end it.',
    ] },
    { kind: 'para', text: 'Set the Republic\u2019s whole arc on one line and count it: 509 BCE to 27 BCE is 509 \u2212 27 = 482 years \u2014 nearly five centuries of annual magistrates, senatorial debates and plebeian vetoes, and the single longest-reigning constitutional order in the ancient Mediterranean. The crisis that consumed its last century was not one event but a feedback loop: provincial commands created private armies; private armies made senators into warlords; civil war made each new warlord the state\u2019s rescuer; and the rescuer\u2019s rewards required more provinces and more armies. Julius Caesar, conqueror of Gaul and briefly dictator, was assassinated in 44 BCE for grasping at kingship; thirteen more years of civil war followed his death, ending at Actium in 31 BCE, when Octavian defeated Antony and Cleopatra and stood, at thirty-two, master of the Roman world alone.' },
    { kind: 'figure', caption: 'Figure 2. The imperial census panel. Rome\u2019s estate at Trajan\u2019s 117 CE peak \u2014 about 5 million km\u00b2 \u2014 drawn beside the traditional population band of 55\u201360 million, and the Han empire\u2019s census of 2 CE, which registered 57,671,400 people: about 57.7 million, inside Rome\u2019s band. The two bars share one scale; the two ends of Eurasia carried classical populations of comparable size.', svg: wh2BF2() },
    { kind: 'para', text: 'Octavian\u2019s settlement of 27 BCE is the hinge of Figure 2\u2019s left side and of Roman history. He renounced the war powers and the panic they caused, kept the substance, and took the name Augustus \u2014 \u201cthe revered one\u201d \u2014 along with control of the frontier armies and the provinces that needed them. The Republic\u2019s forms survived: consuls still elected, senate still consulted, assemblies still meeting. The Republic\u2019s power had moved: one man held the army, the treasury and the veto over appointments. This constitutional fiction is the principate \u2014 the princeps, first citizen, ruling a restored-looking Republic that was in fact a monarchy with its roots hidden. Augustus reigned from 27 BCE to 14 CE: 27 + 14 \u2212 1 = 40 years across the era line, long enough to train successors and to make the fiction habitual.' },
    { kind: 'para', text: 'The order Augustus built \u2014 and the Julio-Claudians, Flavians and the adopted \u201cfive good emperors\u201d after him maintained \u2014 rested on three load-bearing institutions. Roads: a graded, bridged, milestone-marked network radiating from the city, built first for the legions\u2019 boots and couriers\u2019 relays, then colonised by trade until it was the empire\u2019s circulatory system. Law: Roman private law \u2014 contracts, property, inheritance, the rights of persons \u2014 administered by magistrates and jurists whose reasoning still structures legal training today, extended city by city until the Mediterranean shared one legal grammar. The army: about thirty legions, permanently enrolled and professionally drilled, garrisoning the frontiers, and in their idle hours building the roads, bridges, aqueducts and fortifications that the provinces ran on.' },
    { kind: 'para', text: 'The Pax Romana \u2014 the two centuries of general internal peace from Augustus onward \u2014 was the compound interest on those institutions. Piracy suppressed, customs barriers internal erased, a common coinage minted from Britain to Syria: trade integrated the inland sea at a depth it had never reached before, and provincial elites bought into the order because the order paid them. The census figure on the right of Figure 2 is the era\u2019s scoreboard. At Trajan\u2019s death in 117 CE the empire was at its largest \u2014 about 5 million km\u00b2, from the Atlantic to the Euphrates, Britain to the Sahara \u2014 and its traditional population estimate stands at 55\u201360 million. At the opposite end of Eurasia, the Han census of 2 CE recorded 57,671,400 people, about 57.7 million. Two empires, neither aware of the other\u2019s statistics, holding populations of the same order of magnitude. The Silk Roads that connected them are the next lesson\u2019s story; here, mark the symmetry: the classical age happened on both ends of the continent at once.' },
    { kind: 'figure', caption: 'Figure 3. The no-year-zero working panel. Augustus\u2019 reign drawn as named year cells: 27 BCE years, then the crossed gap where year zero would be, then 14 CE years. Counting named years gives 27 + 14 = 41; counting elapsed steps gives 26 + 1 + 13 = 40. The era line itself eats the difference \u2014 there is no year 0 to bridge 1 BCE to 1 CE.', svg: wh2BF3() },
    { kind: 'para', text: 'Figure 3 makes the era line physical, because this is where date arithmetic goes wrong. The calendar as historians use it runs \u2026 2 BCE, 1 BCE, 1 CE, 2 CE \u2026 with no year zero between the eras \u2014 a fact inherited from a sixth-century monk who numbered years backward from 1 CE and simply had no zero in his arithmetic. Every span that crosses the line therefore needs one subtraction: from 27 BCE to 14 CE the naive sum 27 + 14 = 41 counts the two runs of named years, but the crossing itself supplies no zeroth year to step on, so the true elapsed span is 27 + 14 \u2212 1 = 40. The derivation below states the law once, works the Augustus case, and leaves you with the three spans this lesson will keep computing.' },
    { kind: 'derivation', title: 'Reign spans across the era line', statement: 'Given a reign beginning A years before the era line and ending B years after it, find the elapsed span, using the calendar\u2019s absence of a year zero.', steps: [
      { label: 'State the law', explanation: 'The year sequence is \u2026 2 BCE, 1 BCE, 1 CE, 2 CE \u2026 with no zero between 1 BCE and 1 CE. A span that crosses the line therefore counts A years on one side plus B years on the other, minus the one overlap at the joint itself: span = A + B \u2212 1.', formula: 'span = A + B - 1' },
      { label: 'Work the Augustus case', explanation: 'Augustus held power from 27 BCE to 14 CE: A = 27, B = 14. The naive sum 27 + 14 = 41 counts named years; the true span is 27 + 14 \u2212 1 = 40 \u2014 twenty-six steps from 27 BCE to 1 BCE, one step across the era line, thirteen more to 14 CE.', formula: '27 + 14 - 1 = 40' },
      { label: 'Apply to the lesson\u2019s other crossings', explanation: 'Augustus to Trajan\u2019s peak: 27 + 117 \u2212 1 = 143 years. The whole western line from the Republic\u2019s founding to the fall: 509 + 476 \u2212 1 = 984 years. Spans that stay on one side of the line need no correction: the Republic\u2019s 509 \u2212 27 = 482 years and the peak-to-fall 476 \u2212 117 = 359 years are plain subtraction.', formula: '27 + 117 - 1 = 143,\\ 509 + 476 - 1 = 984' },
    ], result: 'Any BCE-to-CE span is A + B \u2212 1 because the calendar holds no year zero: Augustus 27 BCE to 14 CE = 40 years; Augustus to Trajan\u2019s peak = 143; the unbroken western line 509 BCE to 476 CE = 984 years.' },
    { kind: 'heading', text: 'The fall, honestly' },
    { kind: 'para', text: 'Now read the right third of Figure 1 slowly, because it is the lesson\u2019s hardest honesty test. From Trajan\u2019s peak in 117 CE to the fall of the western empire in 476 CE is 476 \u2212 117 = 359 years. Those 359 years were not a collapse in the sense of a building falling \u2014 they were a slope: the empire lost first the transient conquests beyond the rivers, then the coherence of its succession (the third century\u2019s civil wars and usurpations), then the administrative unity (Diocletian\u2019s division of the state into eastern and western halves), then the tax base and the western field armies, and finally the fiction itself, when in 476 CE the last western emperor, a boy named Romulus Augustulus, was pensioned off by a Germanic general who ruled Italy as a king in all but name.' },
    { kind: 'para', text: 'A slope needs its causes named, and the honest list is structural rather than moral: a state of 5 million km\u00b2 defending long land frontiers with a professional army that cost the treasury everything it earned; a succession rule that treated the empire as spoils; an economy in which plague, recoinage and tax flight drained the cities; and a frontier that had become a filter rather than a wall, through which Gothic and Germanic peoples moved \u2014 sometimes as recruits, sometimes as refugees, finally as kingdoms in possession. None of this means the empire \u201cfell\u201d everywhere at once: the speed varied by province by decade, and the eastern half \u2014 Greek-speaking, richer, better defended at the Bosporus \u2014 carried on for another thousand years as the Byzantine empire, keeping Roman law, Roman roads and the imperial title until Constantinople fell in 1453.' },
    { kind: 'para', text: 'And what does \u201cfall\u201d mean for a census? The 55\u201360 million people of Trajan\u2019s peak did not vanish in 476; the estate shrank, the tax collector withdrew, and the population redistributed into smaller polities \u2014 Gothic, Frankish, Visigothic, Vandal \u2014 whose kings inherited Roman taxation, Roman law courts and Roman church structures. The western fall of 476 is a date in the history of sovereignty, not of humanity: the state line breaks, the people continue. That is precisely why this lesson counts the western state as one unbroken line from 509 BCE to 476 CE \u2014 509 + 476 \u2212 1 = 984 years \u2014 and why the number is worth knowing: it measures how long one constitutional community held the same Mediterranean heartland, through republic, principate and slope, before the western half of it changed hands.' },
    { kind: 'table', head: ['Event', 'Dates', 'Span or gap', 'How computed'], rows: [
      ['Athens\u2019 demokratia after Cleisthenes\u2019 reforms', '508/507 BCE', '1 year after Rome\u2019s Republic', '509 \u2212 508 = 1'],
      ['Peloponnesian War', '431\u2013404 BCE', '27 years', '431 \u2212 404 = 27'],
      ['Alexander\u2019s reign', '336\u2013323 BCE', '13 years', '336 \u2212 323 = 13'],
      ['Roman Republic', '509 \u2192 27 BCE', '482 years', '509 \u2212 27 = 482'],
      ['Punic Wars\u2019 span', '264\u2013146 BCE', '118 years', '264 \u2212 146 = 118'],
      ['Augustus\u2019 reign (principate opens)', '27 BCE \u2192 14 CE', '40 years', '27 + 14 \u2212 1 = 40'],
      ['Augustus to Trajan\u2019s peak', '27 BCE \u2192 117 CE', '143 years', '27 + 117 \u2212 1 = 143'],
      ['Peak to western fall', '117 \u2192 476 CE', '359 years', '476 \u2212 117 = 359'],
      ['Unbroken western line', '509 BCE \u2192 476 CE', '984 years', '509 + 476 \u2212 1 = 984'],
      ['Han census beside Rome\u2019s band', '2 CE vs 117 CE', '57.7 vs 55\u201360 million', '57.7 inside 55\u201360'],
    ] },
    { kind: 'callout', tone: 'insight', title: 'What the medieval world inherits', text: 'The classical inventions do not die with the western state; they are the medieval world\u2019s starting capital. Roman law survives in the east\u2019s codifications and the west\u2019s church courts. The roads survive as the skeleton of European travel for a millennium. The Assembly idea \u2014 that ordinary citizens may legitimately deliberate and vote \u2014 survives in councils, estates, parliaments and the entire vocabulary of republican government. Even the census idea survives in the church\u2019s parish registers. When a later lesson hands you the medieval world, its institutions will already be speaking Latin and Greek.' },
    { kind: 'callout', tone: 'exam', title: 'Where this is examined', text: 'UPSC GS-I sets the classical register directly: the polis and Athenian democracy, Alexander\u2019s campaigns and the Hellenistic world, the Republic-to-principate transition, Roman administration and law, and comparative questions that pair Rome with Han China. The NCERT Themes treatment (chapter 4 of the Themes in World History reader) uses exactly these anchors \u2014 the Roman Republic\u2019s institutions, slavery in the classical economies, and the late-antique transition \u2014 so practise citing the census and the date arithmetic as evidence, not decoration. The AP World unit on classical Mediterranean empires tests the same spans and the Rome\u2013Han comparison, usually with a map or a census-style prompt.' },
    { kind: 'terms', items: [
      { term: 'Polis', def: 'The self-governing city-state of the Greek world \u2014 city plus farmland plus citizen body \u2014 the political unit in which the demokratia was built.' },
      { term: 'Demokratia', def: '\u201cRule of the people\u201d: Cleisthenes\u2019 508/507 BCE constitution putting the citizen Assembly, the council of 500 and the lot at Athens\u2019 centre.' },
      { term: 'Assembly', def: 'The sovereign citizens\u2019 forum of a polis; at Athens it voted war, peace, laws and finance, and any citizen could speak and vote.' },
      { term: 'Sortition (the lot)', def: 'Filling public offices by chance rather than election or birth \u2014 the demokratia\u2019s device for making citizens take turns governing.' },
      { term: 'Hellenistic', def: 'The post-Alexander centuries (from 323 BCE) in which Greek culture fused with the former Persian empire\u2019s lands \u2014 the bridge east that Rome later walked.' },
      { term: 'Roman Republic', def: 'The constitution of annual magistrates, senate and assemblies that ran Rome from its traditional founding in 509 BCE to 27 BCE \u2014 482 years.' },
      { term: 'Punic Wars', def: 'The three wars against Carthage spanning 264\u2013146 BCE (118 years) that made Rome a Mediterranean empire and remade its society.' },
      { term: 'Principate', def: 'Augustus\u2019 27 BCE settlement: monarchy in substance, restored Republic in form \u2014 the princeps holding army, treasury and appointments.' },
      { term: 'Pax Romana', def: 'The two centuries of internal peace, roads, coinage and law from Augustus onward \u2014 the compound interest that made the Mediterranean one market.' },
      { term: 'Legion', def: 'The Roman heavy-infantry division of some 4,000\u20136,000 men; thirty-ish legions on the frontiers were the empire\u2019s garrison and its builders.' },
      { term: 'Census', def: 'The state\u2019s registered count of people and property \u2014 Rome\u2019s traditional 55\u201360 million at the 117 CE peak; the Han\u2019s 57.7 million in 2 CE.' },
    ] },
    { kind: 'formula', name: 'The no-year-zero law', latex: 'span = A + B - 1', note: 'a BCE-to-CE span crosses a calendar with no year 0: Augustus 27 + 14 \u2212 1 = 40 years' },
    { kind: 'formula', name: 'The Republic\u2019s arc', latex: '509 - 27 = 482', note: 'same-side span, plain subtraction: the Republic runs 482 years from founding to Augustus' },
    { kind: 'formula', name: 'The peak-to-fall gap', latex: '476 - 117 = 359', note: 'same-side span: Trajan\u2019s 117 CE peak to the western fall of 476 CE' },
    { kind: 'formula', name: 'The unbroken western line', latex: '509 + 476 - 1 = 984', note: 'one constitutional community from Republic\u2019s founding to western fall, era line crossed once' },
    { kind: 'formula', name: 'Augustus to Trajan', latex: '27 + 117 - 1 = 143', note: 'from the principate\u2019s open to the empire\u2019s largest extent under Trajan' },
    { kind: 'quiz', title: 'Self-check quiz', items: [
      { q: 'Cleisthenes rebuilt Athens\u2019 tribes in 508/507 BCE around deme-based voting units. The word for the system he created \u2014 literally \u201crule of the people\u201d \u2014 is \u2026', options: ['demokratia, with the Assembly, the council of 500 and the lot at its centre', 'oligarchy, the constitution in which the few wealthy hold all offices', 'tyranny, the emergency rule of one aristocratic strongman', 'autocracy, the concentration of all power in a single monarch'], answer: 0, explain: 'Demokratia (demos + kratos) is the lesson\u2019s pinned term for Cleisthenes\u2019 system: sovereign Assembly, agenda-setting council chosen by lot, offices filled by sortition. Option (b) names the rival the reforms displaced; option (c) is the sixth-century pattern the poleis outgrew; option (d) describes the monarchy the Greek world largely lacked \u2014 none of these carries the citizens\u2019 Assembly the term requires.' },
      { q: 'Roman tradition dates the founding of the Republic \u2014 the expulsion of the last king \u2014 to \u2026', options: ['753 BCE, the legendary founding of the city itself', '431 BCE, the year the Peloponnesian War broke out', '264 BCE, the outbreak of the First Punic War', '509 BCE, one year before Cleisthenes\u2019 demokratia reforms at Athens'], answer: 3, explain: 'The Republic\u2019s traditional founding is 509 BCE \u2014 and 509 \u2212 508 = 1, the honest one-year gap to Athens\u2019 reforms. Option (a) is the city\u2019s mythic foundation, two and a half centuries earlier; option (b) dates a Greek war Rome had nothing to do with; option (c) dates the Sicilian collision that made the Republic a naval power a quarter-millennium after its birth.' },
      { q: 'The reign that opened the principate \u2014 27 BCE to 14 CE, forty years spanning the era line \u2014 belonged to \u2026', options: ['Julius Caesar, the dictator assassinated in 44 BCE', 'Marcus Aurelius, the philosopher-emperor of the late second century', 'Augustus, who took the name in 27 BCE and held army, treasury and appointments', 'Trajan, the optimus princeps under whom the empire reached its largest extent'], answer: 2, explain: 'Augustus is the pinned case: 27 BCE \u2192 14 CE, and 27 + 14 \u2212 1 = 40 years across the era line, opening the principate. Caesar died before the settlement and never held the name Augustus; Marcus Aurelius reigns nearly two centuries later in the Antonine succession; Trajan inherits the principate and extends it \u2014 he closes the arc, he does not open it.' },
      { q: 'The Roman Empire reached its largest territorial extent \u2014 about 5 million km\u00b2, population traditionally 55\u201360 million \u2014 under \u2026', options: ['Augustus, in the settlement years after Actium', 'Trajan, at the 117 CE peak after the Dacian and eastern conquests', 'Hadrian, who consolidated and built walls along the frontiers', 'Diocletian, who redivided and fortified the empire late in the third century'], answer: 1, explain: 'Trajan\u2019s death in 117 CE marks the maximum: the pinned 5 million km\u00b2 and the 55\u201360 million band. Augustus organised the estate but did not hold its maximum; Hadrian voluntarily gave up Trajan\u2019s eastern conquests and drew lines instead of arrows; Diocletian inherits a smaller, reorganised state two centuries down the slope \u2014 after the peak, not at it.' },
      { q: 'Counting the western Roman state as one unbroken constitutional line from the Republic\u2019s founding to the conventional western fall, its length is \u2026', options: ['984 years \u2014 509 + 476 \u2212 1, because no year zero separates the eras', '482 years \u2014 the Republic\u2019s arc from 509 to 27 BCE', '40 years \u2014 Augustus\u2019 reign across the era line', '985 years \u2014 509 + 476, counting the era line as a normal year'], answer: 0, explain: 'The unbroken line runs 509 BCE \u2192 476 CE: 509 + 476 \u2212 1 = 984 years, the pinned no-year-zero computation. Option (b) is the Republic\u2019s 482-year arc, which stops at Augustus; option (c) is one reign, not the state\u2019s line; option (d) is the classic error the derivation dismantles \u2014 adding without subtracting 1, as if the calendar held a year 0.' },
    ] },
    { kind: 'exercises', title: 'Exercises', sets: [
      { level: 'L1', questions: [
        { q: 'Define the polis in two sentences, and name the three political instruments of the demokratia that this lesson pins to Cleisthenes\u2019 reforms of 508/507 BCE.', solution: [
          'Sol. Answer the definition first, then the instruments \u2014 both come straight from the lesson\u2019s pinned facts.',
          'The polis is the basic political unit of the Greek world: a city with its farmland, organised as an independent community of citizens making their own laws.',
          'Its political work ran through face-to-face institutions, because the scale \u2014 a few thousand citizens \u2014 let everyone attend.',
          'Instrument 1: the Assembly, the sovereign forum where citizens voted war, peace, laws and finance.',
          'Instrument 2: the council of 500, chosen by lot from the ten tribes, which set the Assembly\u2019s agenda; Instrument 3: the lot itself \u2014 sortition filling juries and offices so citizens took turns governing.',
          'Hence: the polis is the unit, and the demokratia\u2019s instruments are the Assembly, the council (by lot) and sortition \u2014 the citizen as office-holder.',
        ], answer: 'polis = independent citizen city-state; instruments = the Assembly, the council of 500, and the lot (sortition)' },
        { q: 'Arrange these events in chronological order and give each its pinned date: Augustus\u2019 principate opens; Cleisthenes\u2019 reforms; the fall of the western empire; the Republic\u2019s founding; Alexander\u2019s accession; the Peloponnesian War\u2019s outbreak.', solution: [
          'Sol. Work down the BCE scale first, then cross the era line with the no-year-zero law in mind.',
          'Rome\u2019s Republic is founded in 509 BCE \u2014 earliest of the six.',
          'Cleisthenes\u2019 reforms follow in 508/507 BCE (the honest 1-year gap: 509 \u2212 508 = 1).',
          'The Peloponnesian War breaks out in 431 BCE; Alexander accedes in 336 BCE.',
          'The era line passes uncounted: Augustus\u2019 principate opens in 27 BCE, and the western empire falls in 476 CE \u2014 the only CE event in the list.',
          'Hence: 509 BCE (Republic), 508/507 (reforms), 431 (war), 336 (Alexander), 27 (principate), 476 CE (fall).',
        ], answer: 'Republic 509 BCE \u2192 Cleisthenes 508/507 \u2192 Peloponnesian War 431 \u2192 Alexander 336 \u2192 Augustus 27 \u2192 western fall 476 CE' },
        { q: 'State the three pinned numbers of Trajan\u2019s peak (year, area, population), and say which lesson fact makes the Han empire its mirror.', solution: [
          'Sol. The peak numbers are pinned by the lesson\u2019s figure and prose; the mirror is a census.',
          'Year: 117 CE, the peak of Roman territorial extent at Trajan\u2019s death.',
          'Area: about 5 million km\u00b2, from the Atlantic to the Euphrates.',
          'Population: the traditional estimate of 55\u201360 million people.',
          'The mirror: the Han census of 2 CE records 57,671,400 people \u2014 about 57.7 million \u2014 inside Rome\u2019s band: two classical empires of comparable population at opposite ends of Eurasia.',
          'Hence: 117 CE, about 5 million km\u00b2, 55\u201360 million \u2014 mirrored by the Han\u2019s 57.7 million in 2 CE.',
        ], answer: '117 CE; about 5 million km\u00b2; 55\u201360 million people \u2014 mirrored by the Han census of 2 CE at 57.7 million' },
      ] },
      { level: 'L2', questions: [
        { q: 'Compute the length of the Peloponnesian War (431\u2013404 BCE) and the length of Alexander\u2019s reign (336\u2013323 BCE). Both stay on one side of the era line \u2014 say why the arithmetic needs no correction.', solution: [
          'Sol. Both spans are BCE-to-BCE, so plain subtraction applies; no era line is crossed.',
          'The Peloponnesian War: 431 \u2212 404 = 27 years between outbreak and Spartan victory.',
          'Alexander\u2019s reign: 336 \u2212 323 = 13 years from accession to death in Babylon.',
          'The correction A + B \u2212 1 is only for spans that cross 1 BCE to 1 CE; subtracting within BCE is ordinary arithmetic.',
          'Hence: the war ran 27 years and Alexander reigned 13 \u2014 both plain subtractions, no year-zero correction needed.',
        ], answer: 'Peloponnesian War = 431 \u2212 404 = 27 years; Alexander = 336 \u2212 323 = 13 years' },
        { q: 'Rome\u2019s Republic is traditionally dated 509 BCE and Cleisthenes\u2019 reforms 508/507 BCE. Compute the gap between the two founding dates and state what the gap does NOT prove.', solution: [
          'Sol. Both dates sit on the BCE side, so subtract directly: 509 \u2212 508 = 1.',
          'Now check the edge: the 508/507 is a two-year range, so the honest gap is about one year (509 \u2212 507 = 2 at the widest).',
          'So the traditional founding dates are one year apart \u2014 the same decade\u2019s close, as Figure 1 draws them.',
          'What it does not prove: influence or copying \u2014 Rome replaced a king with annual magistrates while Athens redistributed power to citizens; different problems, different solutions.',
          'Hence: gap = 1 year on the traditional chronology, evidence of synchrony, not of borrowing.',
        ], answer: '509 \u2212 508 = 1 year apart on the traditional chronology; it proves synchrony, not influence' },
        { q: 'Augustus reigned from 27 BCE to 14 CE. Compute the reign\u2019s length using the no-year-zero law, and show the naive count it corrects.', solution: [
          'Sol. The span crosses the era line, so the law applies: span = A + B \u2212 1 with A = 27, B = 14.',
          'Now the naive count: 27 + 14 = 41 named years \u2014 but the calendar holds no year 0 between 1 BCE and 1 CE.',
          'So correct it: 27 + 14 \u2212 1 = 40 years, as the working panel draws with the crossed gap cell.',
          'Then count the steps honestly: 26 steps from 27 BCE to 1 BCE, 1 step across the era line, 13 more to 14 CE \u2014 26 + 1 + 13 = 40.',
          'Hence: Augustus reigned 40 years (27 + 14 \u2212 1), not 41.', ],
          answer: '27 + 14 \u2212 1 = 40 years (the naive 27 + 14 = 41 double-counts across the yearless line)', figures: [
          { caption: 'The Augustus 40-year span drawn across the era line: 27 amber BCE cells, the crossed no-year-0 gap, 14 pale CE cells, and the arrow labelled 27 + 14 \u2212 1 = 40.', svg: wh2BF4() },
        ] },
      ] },
      { level: 'L3', questions: [
        { q: 'The Roman Republic ran from its traditional founding in 509 BCE to Augustus\u2019 settlement in 27 BCE. Compute the Republic\u2019s span, and compare it with Alexander\u2019s 13-year reign \u2014 how many times would Alexander\u2019s whole career fit into the Republic\u2019s arc?', solution: [
          'Sol. The Republic\u2019s dates stay on the BCE side: 509 \u2212 27 = 482 years.',
          'Now the comparison: 482 \u00f7 13 = 37 remainder 1, since 13 \u00d7 37 = 481.',
          'So Alexander\u2019s entire 13-year career would fit into the Republic\u2019s arc 37 full times, with 1 year left over.',
          'Then read the proportion: the Republic outlasted the Macedonian interlude by more than four centuries of annual magistrates.',
          'Hence: the Republic ran 482 years \u2014 482 \u00f7 13 = 37 Alexander-length reigns plus 1 spare year.',
        ], answer: '509 \u2212 27 = 482 years; 482 \u00f7 13 = 37 full Alexander reigns (481) with 1 year to spare' },
        { q: 'The three Punic Wars span 264\u2013146 BCE. Compute the span, and show how many times the 27-year Peloponnesian War would fit into it, with the remainder.', solution: [
          'Sol. The span stays on the BCE side: 264 \u2212 146 = 118 years.',
          'Now fit the Peloponnesian War: 27 \u00d7 4 = 108, and 118 \u2212 108 = 10.',
          'So the Greek world\u2019s great 27-year war would fit into the Punic span four times, with 10 years left over.',
          'Then read honestly: 118 years is the span from first outbreak to final destruction, not continuous fighting \u2014 the wars ran roughly 24 + 17 + 3 fighting years inside it.',
          'Hence: the Punic span is 118 years (264 \u2212 146), room for four Peloponnesian Wars and a 10-year remainder.',
        ], answer: '264 \u2212 146 = 118 years; 27 \u00d7 4 = 108, leaving 118 \u2212 108 = 10 years' },
        { q: 'From Augustus\u2019 settlement in 27 BCE to Trajan\u2019s peak in 117 CE \u2014 compute the gap with the era-line law, and name the two reigns that bracket the principate\u2019s high noon.', solution: [
          'Sol. The gap crosses from BCE to CE, so span = A + B \u2212 1 with A = 27, B = 117.',
          'Now compute: 27 + 117 = 144 named years; subtract 1 for the yearless line: 27 + 117 \u2212 1 = 143.',
          'So 143 years separate the principate\u2019s opening from the empire\u2019s largest extent.',
          'The bracketing reigns: Augustus opens the principate in 27 BCE; Trajan\u2019s 117 CE death marks the territorial peak of about 5 million km\u00b2.',
          'Hence: 143 years from Augustus to Trajan\u2019s peak \u2014 the principate\u2019s whole rise, computed with one subtraction at the era line.',
        ], answer: '27 + 117 \u2212 1 = 143 years from Augustus\u2019 settlement to Trajan\u2019s peak' },
      ] },
      { level: 'L4', questions: [
        { q: 'Compute the peak-to-fall gap: from Trajan\u2019s 117 CE peak to the western fall of 476 CE. Then explain why the lesson calls it a slope rather than a collapse, and name what continues in the east.', solution: [
          'Sol. Both dates are CE, so plain subtraction: 476 \u2212 117 = 359 years.',
          'Now the slope reading: the 359 years lose the empire in stages \u2014 overreach beyond the rivers, third-century civil wars, the Diocletian division, the western field armies\u2019 decay.',
          'So no single event is the fall; 476 CE is the last administrative act, when Romulus Augustulus was pensioned off and a Germanic general ruled Italy.',
          'Then the east: the Greek-speaking half carries on as the Byzantine empire \u2014 Roman law, roads and title intact for another thousand years, to 1453.',
          'Hence: 476 \u2212 117 = 359 years of slope, ending the western line while the eastern empire continues.',
        ], answer: '476 \u2212 117 = 359 years; a staged slope, not a collapse \u2014 the Byzantine east continues', figures: [
          { caption: 'The collapse gap chart for the solution: the red slope from the 117 CE peak to the 476 CE fall, the 359-year arrow beneath it, and the Byzantine east noted above.', svg: wh2BF5() },
        ] },
        { q: 'Count the western Roman state as one unbroken line from the Republic\u2019s founding (509 BCE) to the western fall (476 CE). Compute its length, and compute how many years the state outlived its Republic (984 \u2212 482).', solution: [
          'Sol. The line crosses the era line once, so the law applies: 509 + 476 \u2212 1 = 984 years.',
          'Now the Republic\u2019s arc alone: 509 \u2212 27 = 482 years.',
          'So the state\u2019s post-Republican remainder is 984 \u2212 482 = 502 years \u2014 check it directly as 27 BCE to 476 CE: 27 + 476 \u2212 1 = 502.',
          'Then read the bars: the Republic is just under half the story; principate plus slope carries the other 502 years.',
          'Hence: the unbroken western line is 984 years, of which 502 run after the Republic \u2014 the state outlives its republic by half a millennium.',
        ], answer: '509 + 476 \u2212 1 = 984 years; the state outlives the Republic by 984 \u2212 482 = 502 years', figures: [
          { caption: 'The Republic-vs-empire duration bars for the solution: the 482-year Republic bar against the full 984-year western line, with the 502-year remainder arrowed.', svg: wh2BF6() },
        ] },
      ] },
      { level: 'L5', questions: [
        { q: 'Rome\u2019s traditional population band at the peak is 55\u201360 million and the Han census of 2 CE records 57.7 million. Verify that the Han figure lies inside Rome\u2019s band, compute the band\u2019s midpoint, and the difference between census and midpoint.', solution: [
          'Sol. Inside test: the band runs 55 to 60, and 55 \u2264 57.7 \u2264 60 \u2014 the census lies inside it.',
          'Now the midpoint: (55 + 60) \u00f7 2 = 115 \u00f7 2 = 57.5 million.',
          'Then the difference: 57.7 \u2212 57.5 = 0.2 million \u2014 200,000 people above the midpoint.',
          'So the Han count sits almost exactly at the centre of Rome\u2019s traditional band: the comparandum is fair, not rhetorical.',
          'Hence: 57.7 is inside 55\u201360; midpoint 57.5 million; the census exceeds it by 0.2 million.',
        ], answer: 'yes: 55 \u2264 57.7 \u2264 60; midpoint = (55 + 60) \u00f7 2 = 57.5; 57.7 \u2212 57.5 = 0.2 million above it' },
        { q: 'Using the pinned figures, compute the combined lower and upper population of the two classical empires \u2014 Rome\u2019s band 55\u201360 million plus the Han census 57.7 million \u2014 and state what the pair implies about the classical age\u2019s scale.', solution: [
          'Sol. Take the band\u2019s ends and add the census to each: lower 55 + 57.7 = 112.7 million; upper 60 + 57.7 = 117.7 million.',
          'Now read the interval: the two empires together held between 112.7 and 117.7 million people \u2014 each empire alone roughly the same order of magnitude.',
          'So the classical age concentrated perhaps a fifth of humanity into two administrative systems, at opposite ends of Eurasia.',
          'Then connect: the Silk Roads will link these two demographic masses \u2014 the next lesson\u2019s subject \u2014 with trade running between the Roman demand for silk and the Han supply.',
          'Hence: combined range 112.7\u2013117.7 million (55 + 57.7 and 60 + 57.7) \u2014 twin populations awaiting one road network.',
        ], answer: 'lower 55 + 57.7 = 112.7 million; upper 60 + 57.7 = 117.7 million combined' },
      ] },
      { level: 'L6', questions: [
        { q: 'Verify by two routes that the span from Augustus\u2019 settlement (27 BCE) to the western fall (476 CE) is 502 years: once directly with the era-line law, once as the sum of the lesson\u2019s two intermediate gaps (Augustus to Trajan, Trajan to fall).', solution: [
          'Sol. Route 1, direct: the span crosses the era line once \u2014 27 + 476 \u2212 1 = 502 years.',
          'Now route 2, by segments: Augustus to Trajan\u2019s peak is 27 + 117 \u2212 1 = 143 years.',
          'Then Trajan\u2019s peak to the fall is 476 \u2212 117 = 359 years.',
          'So the segmented total is 143 + 359 = 502 \u2014 and the two routes agree, as they must: the era-line correction is applied exactly once, at the BCE-to-CE crossing.',
          'Hence: 502 years from Augustus to the fall (27 + 476 \u2212 1 = 143 + 359) \u2014 the additivity check that proves the law\u2019s consistency.',
        ], answer: '27 + 476 \u2212 1 = 502 years, and 143 + 359 = 502 \u2014 both routes agree' },
        { q: 'Design a one-minute timeline talk carrying a listener from 509 BCE to 476 CE using only this lesson\u2019s pinned numbers (the 1-year founding gap, 27-year war, 13-year reign, 118-year Punic span, 482-year Republic, 40-year Augustus, 143 and 359 gaps, the 984 line, and the two censuses). Write the sequence of nine beats.', solution: [
          'Sol. The talk must run chronologically with each beat carrying one pinned number \u2014 nine beats, no invented figures.',
          'Beat 1: \u201cIn 509 BCE Rome expels its king \u2014 one year before Athens\u2019 demokratia, 508/507.\u201d',
          'Beat 2: \u201cThe polis world fights a 27-year war, 431\u2013404; Beat 3: Alexander\u2019s 13-year reign (336\u2013323) carries Greek culture to the Indus.\u201d',
          'Beat 4: \u201cRome fights Carthage across 118 years (264\u2013146) and inherits the Mediterranean; Beat 5: the Republic that began in 509 ends after 482 years, in 27 BCE.\u201d',
          'Beat 6: \u201cAugustus reigns 40 years across the yearless line (27 + 14 \u2212 1); Beat 7: 143 years after his settlement, Trajan peaks in 117 CE at 5 million km\u00b2 and 55\u201360 million people \u2014 the Han census of 2 CE counts 57.7 million.\u201d',
          'Beat 8: \u201c359 years of slope bring the western line to 476 CE.\u201d Beat 9: \u201cOne unbroken state: 509 + 476 \u2212 1 = 984 years.\u201d Hence the nine-beat chain: 1, 27, 13, 118, 482, 40, 143, 359, 984 \u2014 the whole classical west on one line.',
        ], answer: 'nine beats carrying 1, 27, 13, 118, 482, 40, 143, 359, 984 \u2014 plus the 55\u201360 / 57.7 million censuses at the peak' },
      ] },
    ] },
  ],
}
