import type { Chapter, Lesson } from '../../../types'

/**
 * Foundation Physics — chapter 1 "What Physics Measures" (OPENED by the
 * PHYSICS LANE RUN 1, 2026-11-29; CLOSED COMPLETE by RUNS 2-3, 2026-11-30 /
 * 2026-12-01 — the physics lane of the owner's 2026-11-29 physics+chemistry
 * directive; the whole chapter as a six-seat swarm, one lesson per seat,
 * seats 1.3/1.4 landed orchestrator-written through the gateway's
 * empty-response wall and seats 1.5/1.R landed agent-written in RUN 3 —
 * seat 1.5 on the smaller-spec retry per the staged-seats law).
 *
 * The six seats: 1.1 'The Scope of Physics' (pf101 — 12/12 + 62/62, 6,030
 * words); 1.2 'The SI System: Length, Time, Mass' (pf102 — 15/15 + 64/64,
 * 6,032 words, the seven 2019 defining constants); 1.3 'Estimation and
 * Order of Magnitude' (pf103 — 13/13 + 56/56, 6,065 words, the ly/AU/pc
 * ladder + Eratosthenes 39,375 km); 1.4 'The Physicist\u2019s Tool Kit'
 * (pf104 — 13/13 + 56/56, 6,068 words, the 3-4-5 triangle + slope-as-rate);
 * 1.5 'Laws, Theories and Guesses' (pf105 — 10/10 + 56/56, 6,490 words,
 * the pendulum inquiry T = 2\u03c0\u221a(L/g), T(1.0 m) = 2.006 s, the
 * falsifiability loop); 1.R 'Unit 1 Completion Review' (pf1R — 11/11 +
 * 62/62, 4,638 words, the eleven formula cards + the unit map) — ~35,300
 * chapter words.
 *
 * THE PIN REGISTER: docs/research/pf-ch01-wip (pin_check_pf101.py 57/57
 * GREEN before any prose; the six seat harnesses v-pf101..1R all ENGINE +
 * PINS green — 74 engine + 356 pins total). Engine law held: verify-first,
 * every engine green before assembly. The assembler keeps each seat's
 * prefixed helpers (c1/pf1Svg..cR/pfRSvg — no shared consts); the shipped
 * lesson objects are byte-pass-through from the parts. Ch.1's plannedLessons
 * block was dropped at this close: the four real planned spine titles fold
 * as the written lessons and the SIXTEEN Drive-TOC leak lines trimmed
 * (the HSS ch.4 / chemistry ch.1 precedent).
 */


const c1 = { ink: '#166534', mid: '#65a30d', teal: '#0d9488', tealInk: '#0f766e', amber: '#d97706', orange: '#ea580c', red: '#dc2626', green: '#16a34a', panel: '#fef3c7', panel2: '#ffedd5', sep: '#fcd34d', faint: '#5eead4', white: '#ffffff', paper: '#fffdf5' }
const f1 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

const pf1Svg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${Array.isArray(body) ? body.join('') : body}</svg>`
const pf1Txt = (x: number, y: number, s: string, size = 13, color = c1.ink, anchor = 'middle', weight = '600'): string =>
  `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${x}" y="${y}" font-family="${f1}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const pf1Line = (x1: number, y1: number, x2: number, y2: number, color = c1.ink, w = 1.8, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const pf1Box = (x: number, y: number, w: number, h: number, fill: string, stroke: string, r = 8): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`
const pf1Circle = (cx: number, cy: number, r: number, fill: string, stroke = 'none', sw = 0): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${stroke !== 'none' ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
const pf1Arrow = (x1: number, y1: number, x2: number, y2: number, color = c1.ink, w = 1.8): string =>
  pf1Line(x1, y1, x2, y2, color, w) + `<circle cx="${x2}" cy="${y2}" r="3.5" fill="${color}"/>`

// F1 — the length ladder: log10(m) of each rung, mapped onto y = 580 -> 30 across the span 61.4 decades
const rung = (y: number, label: string, val: string, fill: string): string[] => [
  pf1Line(150, y, 430, y, c1.sep, 2),
  pf1Box(150, y - 17, 280, 34, fill, c1.tealInk, 6),
  pf1Txt(172, y + 5, label, 13.5, c1.ink, 'start'),
  pf1Txt(424, y + 5, val, 12.5, c1.tealInk, 'end'),
]

export const lessonPf101: Lesson = {
  id: 'pf-the-scope-of-physics',
  number: '1.1',
  title: 'The Scope of Physics',
  concepts: ['scope of physics', 'measurement', 'length ladder', 'mass ladder', 'time ladder', 'physics and technology', 'interdisciplinary reach'],
  objectives: [
    'Describe any physical quantity by its unit, its symbol and its size',
    'Place objects on the length, mass and time ladders and count the orders of magnitude between them',
    'Explain why measurement, not machinery, defines the subject of physics',
    'Give concrete examples of physics-driven technology and of physics at work in neighbouring sciences',
  ],
  sources: ['ncert-keph101-units', 'hrw-fop-measurement'],
  blocks: [
    { kind: 'heading', text: 'What Physics Measures' },
    { kind: 'para', text: 'Ask a working physicist what the subject is and the answer rarely mentions machines or laboratories. Physics is the study of what can be measured, and of the patterns that survive every honest measurement. That definition is stricter than it sounds. A quantity earns its place in physics only when two things can be said about it: which unit it is counted in, and how big it is. Length is a quantity because it can be stated as so many metres; time is a quantity because it can be stated as so many seconds; mass is a quantity because it can be stated as so many kilograms. Every number that appears in this book carries a unit, a symbol and a size, and the discipline of attaching all three is the first habit this book installs.' },
    { kind: 'para', text: 'The definition also explains the strange unity of the subject. An astronomer measuring the drift of a galaxy, a biologist timing a nerve impulse and an engineer testing a bridge girder are all doing the same two things: attaching a number to nature with a unit, and checking whether the number survives a repeat. Physics is the discipline that keeps those habits sharp everywhere. When the habits transfer, the sciences blend; when they fail, the claims stay guesses. This chapter builds the vocabulary of that transfer — the ladders of size on which every measurable thing sits — and the next lesson builds the shared ruler: the SI system.' },
    { kind: 'callout', tone: 'definition', title: 'Physics, stated by what it measures', text: 'Physics is the study of measurable quantities — each describable by a unit, a symbol and a size — and of the patterns among those quantities that reproduce under every honest, repeatable measurement. A claim that no measurement could test is not part of physics; a claim that survives every test earns the name of law. The three ladders of this lesson — length, mass and time — are the first survey of that territory, and every later chapter revisits them with sharper instruments.' },
    { kind: 'para', text: 'One caution belongs at the very start, because it prevents the most common beginner mistake. Measuring is not the same as merely observing. Observation says the sky is bright; measurement says the sunlight at noon delivers about 1,000 watts on every square metre facing the Sun. Observation says the apple fell fast; measurement says its speed grew by about $9.8\\ \\text{m/s}$ during each second of the fall. The difference between the two sentences is the whole discipline: a unit, a symbol, a size, and the willingness to be checked. Everything else in this book — the laws, the derivations, the worked solutions — is a consequence of that one discipline.' },
    { kind: 'para', text: 'The definition also tells you what a physics argument is allowed to look like. It may compare two quantities only when they carry the same unit — a length against a length, a mass against a mass — and when the units differ, the first move is always conversion, never comparison. It may round, but only honestly: rounding to one significant figure and saying so is measurement craft, while rounding silently and hoping nobody checks is not. And it must survive the walk down to zero assumptions: strip away every stated number and ask what remains that any reader could re-measure. If nothing remains, the argument was decoration. These three permissions — compare like with like, round honestly, assume nothing — are the working rules of every derivation this book performs.' },
    { kind: 'para', text: 'Why does the discipline insist on units at all? Because numbers alone are slippery. The figure 384 is meaningless in physics — 384 what? Kilometres to the Moon, metres above the ground, seconds on a stopwatch? Each choice describes a different world. The unit is not decoration attached to a number; it is half the information. Physicists therefore treat unit errors the way accountants treat lost receipts: not as sloppiness but as missing data. The habit of writing the unit at every line of a calculation — never only at the end — is the cheapest error trap ever invented, and the next lesson turns it into a system.' },

    { kind: 'heading', text: 'The Length Ladder' },
    { kind: 'para', text: 'The fastest way to feel the scope of the subject is to climb the length ladder. Its lowest honest rung is the Planck length, $1.616 \\times 10^{-35}\\ \\text{m}$ — the scale below which the very idea of a distance measurement stops making sense, because any probe energetic enough to resolve it would collapse itself into a black hole. Nobody has measured anything that small; the rung marks the edge of the map. The next meaningful rungs are genuinely measured: a proton, whose radius is about $8.4 \\times 10^{-16}\\ \\text{m}$; a hydrogen atom, about $10^{-10}\\ \\text{m}$ across; a DNA helix, about $2 \\times 10^{-9}\\ \\text{m}$ wide; a red blood cell, about $8 \\times 10^{-6}\\ \\text{m}$; a human being, roughly $1.7\\ \\text{m}$ in the middle of the ladder.' },
    { kind: 'para', text: 'Above the human rung the ladder keeps climbing through everything the sciences share. Earth\u2019s mean radius is $6.37 \\times 10^{6}\\ \\text{m}$. The Moon sits $384{,}400\\ \\text{km}$ away — $3.844 \\times 10^{8}\\ \\text{m}$ — and the Sun $1.496 \\times 10^{11}\\ \\text{m}$, a distance so convenient that astronomers gave it its own name and made it exact: the astronomical unit, defined as precisely $149{,}597{,}870{,}700\\ \\text{m}$. One light-year — the distance light covers in a Julian year — works out to $9.4607 \\times 10^{15}\\ \\text{m}$, and the nearest stars after the Sun begin at about four of them. The Milky Way spans roughly $100{,}000$ light-years, about $9.4607 \\times 10^{20}\\ \\text{m}$.' },
    { kind: 'para', text: 'Reading the ladder honestly takes one more skill: placing values between rungs, not just on them. A school building is neither a human rung nor an Earth rung, yet it has a perfectly good position — about $10^{1}\\ \\text{m}$, five decades below Earth\u2019s radius and one decade above a person. The ladder is continuous in principle: every positive length belongs somewhere between the Planck floor and the cosmic ceiling. What the eight named rungs provide is calibration — the fixed points against which you place everything else. That is exactly how measurement works everywhere in physics: a few pinned standards, and everything else stated relative to them. The ladder is not a memorization exercise; it is the reference frame for every size you will ever state.' },
    { kind: 'para', text: 'At the top of the ladder sits the observable universe, whose matter is distributed across a sphere of radius about $4.4 \\times 10^{26}\\ \\text{m}$. Count the rungs from bottom to top: the ratio of the largest length to the smallest is $\\frac{4.4 \\times 10^{26}}{1.616 \\times 10^{-35}} \\approx 2.72 \\times 10^{61}$, so the ladder has about 61 orders of magnitude — factors of ten — between its floor and its ceiling. Each of those decades is somebody\u2019s speciality: nuclear physics on the low rungs, atomic and molecular physics below the human scale, geophysics and astronomy above it, cosmology at the ceiling. One subject spans them all because one method — measure, compare, repeat — spans them all.' },
    { kind: 'figure', caption: 'The length ladder: eight rungs from the Planck length to the observable universe, spanning about 61 orders of magnitude.', svg: pf1Svg(560, 620, 'The length ladder from Planck length to observable universe', [
      pf1Txt(280, 26, 'The Length Ladder', 17, c1.tealInk, 'middle', '700'),
      pf1Txt(280, 48, '8 rungs, about 61 orders of magnitude', 12, c1.ink, 'middle'),
      ...rung(92, 'Observable universe (radius)', '4.4e26 m', c1.panel),
      ...rung(158, 'Milky Way (diameter)', '9.5e20 m', c1.paper),
      ...rung(224, 'One light-year', '9.4607e15 m', c1.panel),
      ...rung(290, 'Earth to Sun (1 AU)', '1.496e11 m', c1.paper),
      ...rung(356, 'Earth (mean radius)', '6.37e6 m', c1.panel),
      ...rung(422, 'A human being', '1.7 m', c1.paper),
      ...rung(488, 'A hydrogen atom', '1e-10 m', c1.panel),
      ...rung(554, 'A proton', '8.4e-16 m', c1.paper),
      pf1Box(150, 586, 280, 24, c1.panel2, c1.amber, 6),
      pf1Txt(290, 602, 'Planck length 1.616e-35 m — the floor of the map', 11.5, c1.amber, 'middle', '700'),
    ]) },
    { kind: 'terms', items: [
      { term: 'Physics', def: 'The study of measurable quantities and of the patterns among them that survive every honest, repeatable measurement.' },
      { term: 'Physical quantity', def: 'A property of nature that can be assigned a number together with a unit — for example a length of 1.7 metres or a time of 9.19 billion cycles.' },
      { term: 'Planck length', def: 'The scale $1.616 \\times 10^{-35}\\ \\text{m}$ below which distance measurement itself loses meaning; the lowest rung of the length ladder.' },
      { term: 'Light-year', def: 'The distance light travels in one Julian year, $9.4607 \\times 10^{15}\\ \\text{m}$; a distance unit, not a time unit.' },
      { term: 'Observable universe', def: 'The sphere of radius about $4.4 \\times 10^{26}\\ \\text{m}$ from which light has had time to reach us in the age of the universe.' },
    ] },

    { kind: 'heading', text: 'The Mass Ladder' },
    { kind: 'para', text: 'The same climb works for mass, and the rungs are just as wide apart. The lightest counted object of ordinary physics is the electron, $9.109 \\times 10^{-31}\\ \\text{kg}$. A proton weighs about $1.673 \\times 10^{-27}\\ \\text{kg}$ — nearly two thousand times more. A human being lands near $70\\ \\text{kg}$, Earth at $5.97 \\times 10^{24}\\ \\text{kg}$, the Sun at $1.989 \\times 10^{30}\\ \\text{kg}$. The heaviest honest rung is the total ordinary matter of the observable universe, about $10^{53}\\ \\text{kg}$. From the electron to that ceiling the ratio is $\\frac{10^{53}}{9.109 \\times 10^{-31}} \\approx 1.098 \\times 10^{83}$, so the mass ladder climbs about 83 orders of magnitude — twenty-two more than the length ladder.' },
    { kind: 'para', text: 'Notice what the mass ladder does that observation alone cannot. Standing on Earth, you feel its mass as weight; standing on the Moon you would feel roughly one sixth of that weight, because the Moon pulls less. But the ladder says more than either feeling: it says the Moon itself carries $7.35 \\times 10^{22}\\ \\text{kg}$ and Earth $5.97 \\times 10^{24}\\ \\text{kg}$, and it lets you compare the two with one division. The habit of the ladder — place every object, count the decades, compare by ratio — is the first tool of every branch of physics, and it costs nothing but honest bookkeeping.' },
    { kind: 'table', caption: 'The mass ladder: six rungs from the electron to the matter of the observable universe.', head: ['Object', 'Mass (kg)', 'Where it sits'], rows: [
      ['Electron', '9.109e-31', 'the floor of counted masses'],
      ['Proton', '1.673e-27', 'about 1836 electrons'],
      ['A human being', '70', 'the middle rung'],
      ['Earth', '5.97e24', 'home scale'],
      ['Sun', '1.989e30', 'about 333,000 Earths'],
      ['Ordinary matter in the observable universe', 'about 1e53', 'the ceiling: about 83 orders above the electron'],
    ] },
    { kind: 'para', text: 'The mass ladder also quietly answers a question students rarely think to ask: where does the everyday world sit? The answer is embarrassingly far from both ends. A seventy-kilogram person is 30 decades above the electron and 53 below the universe\u2019s matter ceiling, but only about 25 decades below Earth and just 6 below the Moon. Almost everything a human measures without instruments lives inside a window about three decades wide — from a grain of salt near $10^{-7}\\ \\text{kg}$ to a car near $10^{3}\\ \\text{kg}$. Every rung outside that window was reached by instrument, argument and cross-check, which is why the instruments of the next lessons matter: they are the only reason the ladder exists beyond arm\u2019s reach.' },
    { kind: 'para', text: 'There is a second honest lesson in the electron\u2019s rung. Nobody ever put an electron on a balance; its mass is inferred from measured deflections in electromagnetic fields, cross-checked against the measured chemistry of atoms and the measured energy of atomic light. The ladder\u2019s low rungs are constructions of many measurements agreeing, not single readings. That is worth knowing before any claim of a new smallest particle earns your belief: a rung is real when several independent instruments agree on it, and the discipline of demanding that agreement is what this lesson\u2019s definition of physics means by the word honest.' },

    { kind: 'heading', text: 'The Time Ladder' },
    { kind: 'para', text: 'Time runs the widest of the three ladders. Below, the honest floor is the Planck time, $5.39 \\times 10^{-44}\\ \\text{s}$ — the time light would need to cross one Planck length, and the shortest interval the map admits. Everyday rungs follow fast: a computer clock cycle near $10^{-9}\\ \\text{s}$, a heartbeat near $1\\ \\text{s}$, a school day near $3 \\times 10^{4}\\ \\text{s}$, a human lifetime near $2.2 \\times 10^{9}\\ \\text{s}$. Above, recorded history spans roughly $5{,}000$ years, and the universe itself has been expanding for $13.8$ billion years — $13.8 \\times 10^{9} \\times 3.15576 \\times 10^{7}\\ \\text{s} \\approx 4.35 \\times 10^{17}\\ \\text{s}$. The climb from Planck time to that age covers $\\log_{10}\\left(\\frac{4.35 \\times 10^{17}}{5.39 \\times 10^{-44}}\\right) \\approx 60.9$ — about 61 orders of magnitude.' },
    { kind: 'para', text: 'A useful curiosity hides in the middle of the time ladder: biology and physics meet near the human rung and diverge quickly in both directions. The fastest nerve signals travel at about $100\\ \\text{m/s}$, so a reflex taking $20\\ \\text{ms}$ — $2 \\times 10^{-2}\\ \\text{s}$ — is a measured journey of about two metres. Above, geological time stretches millions of times beyond a lifetime; below, the chemistry of vision flips a retinal molecule in about $200\\ \\text{ms}$ — slow — while the photon absorption that started it takes femtoseconds, $10^{-15}\\ \\text{s}$, sixteen decades faster still. The time ladder is the quiet reminder that every science is a window of decades onto the same measured world.' },
    { kind: 'para', text: 'The time ladder also explains why clocks are physics instruments and not only conveniences. To say the universe is $4.35 \\times 10^{17}\\ \\text{s}$ old is to stake a claim that a clock — the cesium atomic clock, met properly in the next lesson — can hold to a part in $10^{15}$ over years of running. No other science stakes routine claims across sixty decades of its own quantity. Physics does it on all three ladders at once, and the habit of placing every number on its ladder is what keeps the claims honest.' },

    { kind: 'heading', text: 'Three Ladders, One Habit' },
    { kind: 'derivation', title: 'Counting the decades between any two rungs', statement: 'To place two quantities on the same ladder, divide the larger by the smaller and take the base-ten logarithm; the whole-number part of the result is the number of decades between them.', steps: [
      { label: 'Express both values in the same unit', explanation: 'A comparison is legal only between like units — metres against metres, kilograms against kilograms. If the units differ, convert first; that is lesson 1.2\u2019s craft.' },
      { label: 'Divide the larger by the smaller', formula: '\\text{ratio} = \\frac{Q_{\\text{large}}}{Q_{\\text{small}}}', explanation: 'The ratio is a pure number — the units cancel — so it measures a size difference, not a physical quantity.' },
      { label: 'Take the logarithm base ten', formula: '\\text{decades} = \\log_{10}(\\text{ratio})', explanation: 'Each power of ten in the ratio contributes exactly one decade; the logarithm counts them.' },
      { label: 'Interpret honestly', explanation: 'The proton-to-atom walk gives $\\log_{10}(1.19 \\times 10^{5}) = 5.08$: five whole decades, with a small remainder. Say five, and mean a little more than five.' },
    ], result: 'The decade count between any two quantities is the base-ten logarithm of their ratio — the walk that makes all three ladders climbable.' },
    { kind: 'figure', caption: 'The three ladders compared: length spans about 61 orders, mass about 83, time about 61 — one habit of measurement covers all three.', svg: pf1Svg(640, 300, 'Three ladders compared: length 61, mass 83, time 61 orders of magnitude', [
      pf1Txt(320, 26, 'Three Ladders, One Habit', 16, c1.tealInk, 'middle', '700'),
      // bars scaled: 61 -> 244 px, 83 -> 332 px, 61 -> 244 px (4 px per order)
      pf1Box(60, 60, 244, 40, c1.panel, c1.tealInk, 6),
      pf1Txt(70, 85, 'LENGTH', 12.5, c1.ink, 'start'),
      pf1Txt(296, 85, '61 orders', 12.5, c1.tealInk, 'start'),
      pf1Line(60, 60, 60, 100, c1.sep, 2),
      pf1Box(60, 130, 332, 40, c1.panel2, c1.amber, 6),
      pf1Txt(70, 155, 'MASS', 12.5, c1.ink, 'start'),
      pf1Txt(384, 155, '83 orders', 12.5, c1.amber, 'start'),
      pf1Box(60, 200, 244, 40, c1.panel, c1.tealInk, 6),
      pf1Txt(70, 225, 'TIME', 12.5, c1.ink, 'start'),
      pf1Txt(298, 225, '61 orders', 12.5, c1.tealInk, 'start'),
      pf1Txt(320, 274, 'one decade = one factor of 10; every ladder is climbable by the same habit', 12, c1.ink, 'middle'),
    ]) },
    { kind: 'para', text: 'Put the three ladders side by side and a single habit emerges. Physics never says only big or small, fast or slow; it says how many decades, and then it walks the decades one power of ten at a time. The habit scales because the decades are countable. A nucleus to an atom is about five orders ($\\log_{10}\\frac{10^{-10}}{8.4 \\times 10^{-16}} \\approx 5.08$); Earth to the Sun is about four more ($\\log_{10}\\frac{1.496 \\times 10^{11}}{6.37 \\times 10^{6}} \\approx 4.37$). Every comparison in this book is a walk of that kind, and the walk always starts the same way: state the unit, state the size, count the decades.' },
    { kind: 'callout', tone: 'insight', title: 'Why the ladders make physics scalable', text: 'A subject that spans 83 decades could drown in numbers. It does not, because decades are countable: moving one rung is multiplying by ten, and every rung has a name and a symbol — the prefix ladder of the next lesson. The ladders turn an unmeasurable-feeling range into an arithmetic you can walk.' },
    { kind: 'para', text: 'The comparison habit also disciplines the words we use for big and small. A proton is not merely small; it is $8.4 \\times 10^{-16}\\ \\text{m}$, nineteen decades below a metre. The universe is not merely big; it is $4.4 \\times 10^{26}\\ \\text{m}$, forty-two decades above a metre. Stated that way, both claims carry their own evidence — anyone with the pinned rungs can re-derive the decades without trusting the author. That self-checking quality is what distinguishes a physical statement from an impressively worded one, and it is the reason the ladder belongs to the reader and not to the textbook.' },
    { kind: 'para', text: 'Counting decades also exposes false precision the moment it appears. Suppose a report claims a fibre of diameter $1.000 \\times 10^{-6}\\ \\text{m}$ measured with an instrument whose finest division is a micrometre. The three trailing zeros claim certainty the instrument cannot deliver — the honest statement is of order $10^{-6}\\ \\text{m}$, one decade of confidence. The ladders teach you to hear that difference. Chapter 2 builds the full machinery of significant figures and error ranges; the ladder already trains the ear for it, because every rung is a statement about what is known to a factor of ten and nothing more.' },

    { kind: 'heading', text: 'Physics and Technology' },
    { kind: 'para', text: 'The ladders are not a museum display; they are a supply chain. Every rung of them has been turned into technology by people who measured first and built second. The transistor — announced in 1947 at Bell Laboratories — works because physicists could measure how electrons move through a crystal, and every phone and laptop is a city of those measured motions. The laser — first demonstrated in 1960 — works because physicists could measure exactly how an excited atom releases a photon, and the two-metre telescope of the measurement became a scalpel, a surveying tool and the carrier of the internet through optical fibre. Neither device was an accident; each was a ladder rung turned into hardware.' },
    { kind: 'para', text: 'The deepest technology of the three is the one with no moving parts at all: the atomic clock. Since 1955, when the first cesium standard was built at the National Physical Laboratory in England, time itself has been measured by counting the cesium atom\u2019s own vibrations — $9{,}192{,}631{,}770$ of them per second, exactly. That count is why satellite navigation can place you on a map, why internet data arrives in the right order, and why the definition of the second in the next lesson is not a convention but a working instrument. Measurement made the modern world punctual.' },
    { kind: 'para', text: 'Medicine supplies the most personal example. An MRI scanner works because physicists measured how hydrogen nuclei respond to magnetic fields and radio pulses — a rung-of-the-ladder measurement, made inside a living person without a single cut. The scanner\u2019s images are the measured responses, mapped onto the anatomy; the technology is the measurement wearing a hospital gown. Hearing aids, pacemakers and laser surgery carry the same signature: a physical quantity measured honestly, then engineered into care. When someone says physics is abstract, the scanner answers — it is measurement that reaches places observation alone never could.' },
    { kind: 'para', text: 'The direction of the supply chain matters as much as its products. Technology did not appear because engineers wanted gadgets; it appeared because the measurements underneath them were honest enough to build on. When the measurement sharpens, the technology follows — smaller transistors, purer lasers, faster clocks. When the measurement wobbles, the technology wobbles with it. That is why this book spends its first chapter on units, estimates and the craft of measurement rather than on devices: the devices are downstream.' },
    { kind: 'callout', tone: 'historical', title: 'December 1947: the measured thing becomes the useful thing', text: 'At Bell Laboratories, John Bardeen, Walter Brattain and William Shockley demonstrated the first working transistor — a point-contact device built on measured knowledge of how electrons behave at a germanium surface. The measurement predates the machine: the physics of semiconductors was mapped in the decades before, and the transistor is what that map became when it met engineering. The 1956 Nobel Prize in Physics followed.' },
    { kind: 'callout', tone: 'exam', title: 'What examinations actually ask about scope', text: 'Order-of-magnitude comparisons dominate. Expect to place quantities on a ladder (is a proton nearer $10^{-15}\\ \\text{m}$ or $10^{-10}\\ \\text{m}$?), to count decades between two rungs, and to name the SI quantity and unit that a measurement uses. Train the walk: state both values in the same unit, divide, take the log base ten, round to whole decades.' },

    { kind: 'heading', text: 'The Reach Across Disciplines' },
    { kind: 'para', text: 'Because measurement is a transferable habit, physics does not stop at its own borders, and the borders themselves are drawn by what is being measured. Chemistry is physics at the scale of bonds: a chemical bond is a length of about $10^{-10}\\ \\text{m}$ governed by the quantum rules of the atom, and every periodic table trend taught in the chemistry shelf is a measured pattern in those lengths and energies. Geology is physics at the scale of planets: the same gravitation that swings the Moon holds Earth\u2019s crust together, and the same wave physics that carries sound carries earthquakes. Astronomy is physics at the top of the ladder, with the whole sky as its laboratory.' },
    { kind: 'para', text: 'One of the cleanest shared territories is the atmosphere, because each layer of it is defined by how its physics changes with height. The troposphere — from the surface to about $12\\ \\text{km}$ — is where weather lives: its temperature falls with height, its air is dense, and its convection drives every storm. The stratosphere, from about $12$ to $50\\ \\text{km}$, holds the ozone layer, which absorbs ultraviolet light — energy measured in photon wavelengths — and warms with height because of it. The mesosphere, from about $50$ to $80\\ \\text{km}$, is where meteors burn: the air is thin but fast enough to heat them. The ionosphere, from about $80$ to $1000\\ \\text{km}$, is the layer the Sun\u2019s radiation ionizes, and it is the layer that bounces radio waves back to the ground. Four bands, four measured regimes — one table.' },
    { kind: 'para', text: 'Notice how the atmospheric table earns its keep: it converts a vague word — the sky — into four measured bands with heights and regimes. That conversion is the interdisciplinary method in miniature. Biology does the same when it times a nerve impulse at about $100\\ \\text{m/s}$, putting it on the time ladder between a heartbeat and a computer cycle; geology does it when it dates a rock by measured decay; economics does it whenever it treats money flow as a measurable rate. The lesson\u2019s claim — that the measuring habit transfers — is not a slogan. It is what those tables and numbers are: physics\u2019s grammar spoken in another discipline\u2019s vocabulary.' },
    { kind: 'table', caption: 'The atmosphere as physics: four bands defined by measured regimes of density, temperature and ionization.', head: ['Band', 'Height range', 'The physics that defines it'], rows: [
      ['Troposphere', '0-12 km', 'dense air, falling temperature with height, convection — the weather layer'],
      ['Stratosphere', '12-50 km', 'ozone absorbing ultraviolet light; temperature rises with height'],
      ['Mesosphere', '50-80 km', 'thin air that still burns meteors; the coldest measured band'],
      ['Ionosphere', '80-1000 km', 'solar radiation ionizes the thin air; radio waves reflect from it'],
    ] },
    { kind: 'para', text: 'The same reach shows up in named fields rather than layers. Hydrodynamics — the physics of fluids in motion — is measured flow: rivers, pipelines, blood vessels and air over a wing are all its territory, and this book meets it at first pass in the gravitation chapter under floating and sinking. Magnetization — how a material\u2019s domains line up inside a magnetic field — is measured alignment, and it is the door to the electricity-and-magnetism rungs of the ladder. Both fields earned their names by measuring first: the flowmeter and the magnetometer came before the theories that organize their numbers. That is the reach of the habit, not the reach of the machinery.' },
    { kind: 'para', text: 'Hydrodynamics deserves one more sentence because it shows how a field\u2019s scope is set by its measured quantities. A river\u2019s flow is stated as volume per second; a pipeline\u2019s duty is stated as pressure drop per metre; blood\u2019s work is stated as flow resistance across a vessel. Each statement is a quantity with a unit and a size — the same atomic operation, applied to moving water. When the measured quantities of a field are named, the field\u2019s scope names itself. That is the quiet test this lesson leaves you with: for any subject you study next, ask what it measures and in what unit, and its territory becomes legible at once.' },
    { kind: 'callout', tone: 'warn', title: 'The misconception this lesson retires', text: 'Physics is not a subject about big machines, and it does not begin with formulas. It begins when a quantity gets a unit, a symbol and a size. A student who can place the proton, the atom, the tree and the galaxy on one ladder understands more physics than one who can recite a formula without knowing which rung it lives on.' },
    { kind: 'para', text: 'A second misconception deserves the same treatment: the idea that the ladders are for specialists. They are for everyone who ever states a size. The nurse timing a pulse, the cook weighing flour, the carpenter setting a level are all walking the same ladders this lesson drew — mass near the human rung, time near the second rung, length near the metre. The specialist\u2019s difference is only reach: the same walk extended by instruments across forty more decades in either direction. When the next lesson builds the SI system, it is building one shared set of rung names for a walk every reader already takes daily.' },
    { kind: 'para', text: 'Finally, notice what the ladders do to the word impossible. A claim that the universe is 61 decades wide is testable at every rung; a claim that some object sits off all three ladders would be extraordinary — and would demand extraordinary evidence on exactly these terms. The ladders are therefore not just a map of what is measured but a sieve for what can be believed. Every later chapter of this book applies that sieve: place the claim on its ladder, count its decades, and check whether the rungs it needs actually exist. That checking reflex, more than any single fact, is what this first lesson exists to install. Keep the three rungs of this lesson in hand — the Planck floor, the human middle, the cosmic ceiling — and every claim you will ever meet has somewhere honest to stand.' },

    { kind: 'heading', text: 'What Makes This Subject Work' },
    { kind: 'para', text: 'Two disciplines hold the whole subject together, and both are habits rather than talents. The first is measurement with units: every quantity stated completely, every comparison made in the same unit, every result carried with the unit it was measured in. The second is honest counting: when two quantities differ by a factor of ten, say so; when they differ by a factor of two, say that instead. The ladders of this lesson are the counting habit made visible. The SI system of the next lesson is the unit habit made exact. Everything after that — laws, derivations, solutions — is the two habits applied to nature\u2019s patterns.' },
    { kind: 'para', text: 'The habits also explain why physics can be trusted across cultures and decades. A measured length is the same number in every country and every century, provided the unit is stated and the instrument is honest. A claimed measurement that no second laboratory can reproduce stays outside the subject until it is — that gate is developed fully in the lesson on laws, theories and guesses. For now, take the working rule: a number without a unit is not physics; a number that cannot be repeated is not yet physics; a number that does both is the raw material every law is made of.' },
    { kind: 'para', text: 'The next lesson takes the unit half of that rule and makes it exact. It builds the SI system from its seven base quantities, meets the seven defining constants that fixed the system in 2019, walks the prefix ladder that names every decade from $10^{-30}$ to $10^{30}$, and practices the factor-label conversion craft that turns any stated unit into any other. By its end, every number on every ladder of this lesson will have a home: a unit, a symbol, a prefix — and an exact bridge to every rung around it.' },
    { kind: 'terms', items: [
      { term: 'Measurement', def: 'The act of assigning a number to a quantity in a stated unit — the atomic operation of physics.' },
      { term: 'Order of magnitude', def: 'A factor of ten; the rung spacing of every ladder in this lesson, and the standard currency of honest comparison.' },
      { term: 'SI', def: 'The International System of Units — the shared ruler of length, mass, time and four further quantities, detailed in the next lesson.' },
      { term: 'Troposphere', def: 'The atmospheric band from the surface to about 12 km: dense air, falling temperature with height, and every storm you have watched.' },
      { term: 'Ionosphere', def: 'The atmospheric band from about 80 to 1000 km where solar radiation ionizes the thin air — the layer that returns radio waves to the ground.' },
      { term: 'Magnetization', def: 'The measured alignment of a material\u2019s magnetic domains inside a magnetic field — the door to the electricity-and-magnetism rungs of the ladder.' },
      { term: 'Decade (in measurement)', def: 'One factor of ten on any ladder; the unit in which physics counts scope.' },
      { term: 'Reference rung', def: 'A pinned, exactly-known value — such as the astronomical unit\u2019s 149,597,870,700 m — against which other sizes are placed.' },
    ] },
    { kind: 'quiz', items: [
      { q: 'Which rung sits nearest the FLOOR of the length ladder?', options: ['A hydrogen atom, about $10^{-10}\\ \\text{m}$', 'A proton, about $8.4 \\times 10^{-16}\\ \\text{m}$', 'The Planck length, $1.616 \\times 10^{-35}\\ \\text{m}$', 'A human being, about $1.7\\ \\text{m}$'], answer: 2, explain: 'The ladder floor is the Planck length at $1.616 \\times 10^{-35}\\ \\text{m}$ — below it, distance measurement loses meaning entirely. The proton at $8.4 \\times 10^{-16}\\ \\text{m}$ is about 19 orders above it, the atom another 6 above the proton, and the human sits near the middle of the ladder. The Planck length is the smallest honest rung.' },
      { q: 'About how many orders of magnitude separate a proton ($8.4 \\times 10^{-16}\\ \\text{m}$) from a hydrogen atom ($10^{-10}\\ \\text{m}$)?', options: ['About 5 orders', 'About 10 orders', 'About 19 orders', 'About 61 orders'], answer: 0, explain: 'Divide and take the log base ten: $\\log_{10}\\left(\\frac{10^{-10}}{8.4 \\times 10^{-16}}\\right) = \\log_{10}(1.19 \\times 10^{5}) \\approx 5.08$. Five orders of magnitude — the atom is roughly one hundred thousand proton radii across. The full ladder to the observable universe continues to about 61 decades.' },
      { q: 'Which statement about the mass ladder is true?', options: ['It spans about 61 orders of magnitude', 'It spans about 83 orders of magnitude, from the electron to the universe\u2019s ordinary matter', 'It spans fewer decades than the length ladder', 'It stops at the mass of the Sun'], answer: 1, explain: 'The electron at $9.109 \\times 10^{-31}\\ \\text{kg}$ to the ordinary matter of the observable universe at about $10^{53}\\ \\text{kg}$ is a ratio of $1.098 \\times 10^{83}$ — about 83 decades, twenty-two more than the length ladder. The Sun at $1.989 \\times 10^{30}\\ \\text{kg}$ is only a middle rung, not the ceiling.' },
      { q: 'A band of air from 12 to 50 km above the ground, where ozone absorbs ultraviolet light, is called the', options: ['troposphere', 'mesosphere', 'ionosphere', 'stratosphere'], answer: 3, explain: 'The stratosphere spans about 12 to 50 km and warms with height because its ozone absorbs ultraviolet radiation. The troposphere is the 0-12 km weather layer below it, the mesosphere 50-80 km above it, and the ionosphere is the 80-1000 km region where solar radiation ionizes the thin air.' },
      { q: 'Why does the lesson call measurement the atomic operation of physics?', options: ['Because every claim in physics reduces to a number with a unit that can be repeated and checked', 'Because measurements are made with atoms', 'Because atoms are the smallest measurable things', 'Because measuring instruments are built from atoms'], answer: 0, explain: 'A measurement — a number in a stated unit that can be repeated — is the indivisible building block from which laws, theories and technologies are composed. Claims that no measurement could test stay outside physics; claims that survive every test become its laws. The atom metaphor is about indivisibility, not about instruments.' },
    ] },
    { kind: 'exercises', title: 'Graded exercises', sets: [
      { level: 'L1', questions: [
        { q: 'Which is longer: a red blood cell ($8 \\times 10^{-6}\\ \\text{m}$) or a hydrogen atom ($10^{-10}\\ \\text{m}$)?', solution: ['Compare in the same unit: both are in metres.', 'The cell is $8 \\times 10^{-6}\\ \\text{m}$; the atom is $10^{-10}\\ \\text{m}$.', 'Hence the red blood cell is longer — by a factor of $\\frac{8 \\times 10^{-6}}{10^{-10}} = 8 \\times 10^{4}$.'], answer: 'The red blood cell, about $8 \\times 10^{4}$ times longer' },
        { q: 'Name the SI quantity and unit used to state the size of a hydrogen atom.', solution: ['The quantity is length.', 'The SI unit is the metre (m).', 'Hence the atom\u2019s size is stated as a length in metres: about $10^{-10}\\ \\text{m}$.'], answer: 'Length, measured in metres (m)' },
      ] },
      { level: 'L2', questions: [
        { q: 'State the mass ladder rungs for the electron and the Sun, and say which is larger.', solution: ['Electron: $9.109 \\times 10^{-31}\\ \\text{kg}$.', 'Sun: $1.989 \\times 10^{30}\\ \\text{kg}$.', 'Hence the Sun is vastly larger — by a factor of $\\frac{1.989 \\times 10^{30}}{9.109 \\times 10^{-31}} \\approx 2.18 \\times 10^{60}$.'], answer: 'The Sun, by a factor of about $2.18 \\times 10^{60}$' },
        { q: 'How many orders of magnitude lie between Earth\u2019s mean radius ($6.37 \\times 10^{6}\\ \\text{m}$) and the Earth-Sun distance ($1.496 \\times 10^{11}\\ \\text{m}$)?', solution: ['Take the ratio: $\\frac{1.496 \\times 10^{11}}{6.37 \\times 10^{6}} = 2.348 \\times 10^{4}$.', 'Now, $\\log_{10}(2.348 \\times 10^{4}) = 4 + \\log_{10} 2.348 = 4 + 0.371 = 4.37$.', 'Hence about 4 orders of magnitude.'], answer: 'About 4 orders of magnitude' },
        { q: 'A dust mote is about $10^{-4}\\ \\text{m}$ across. Place it between two named rungs of the length ladder.', solution: ['The human rung is $1.7\\ \\text{m}$; the atom rung is $10^{-10}\\ \\text{m}$.', 'Check: $\\log_{10}\\frac{1.7}{10^{-4}} = 4.23$ decades below the human rung; $\\log_{10}\\frac{10^{-4}}{10^{-10}} = 6$ decades above the atom.', 'Hence the mote sits six decades above the atom and about four below a person — between the cell and the human rungs.'], answer: 'Between the cell and human rungs — about 6 decades above the atom' },
      ] },
      { level: 'L3', questions: [
        { q: 'A satellite orbits at 400 km altitude. Place it on the length ladder relative to Earth\u2019s radius.', solution: ['Convert: 400 km $= 4 \\times 10^{5}\\ \\text{m}$.', 'Earth\u2019s mean radius is $6.37 \\times 10^{6}\\ \\text{m}$.', 'Check the ratio: $\\frac{6.37 \\times 10^{6}}{4 \\times 10^{5}} = 15.9$, so the orbit sits less than one order of magnitude above the surface.', 'Hence the satellite is only about 1.2 decades above the human scale and just under one decade below Earth\u2019s radius.'], answer: 'Just under one order of magnitude below Earth\u2019s radius ($\\approx 15.9\\times$ smaller)', figures: [{ caption: 'The satellite placed on the length ladder: two decades of context around the 400 km orbit', svg: pf1Svg(520, 200, 'Satellite orbit versus Earth radius on the length ladder', [
        pf1Line(40, 150, 480, 150, c1.sep, 2),
        pf1Box(120, 132, 120, 36, c1.paper, c1.tealInk, 6),
        pf1Txt(180, 155, 'human 1.7 m', 12, c1.ink, 'middle'),
        pf1Box(270, 132, 120, 36, c1.panel2, c1.amber, 6),
        pf1Txt(330, 155, 'orbit 4e5 m', 12, c1.amber, 'middle'),
        pf1Box(420, 132, 100, 36, c1.panel, c1.tealInk, 6),
        pf1Txt(470, 155, 'Earth 6.37e6', 11.5, c1.tealInk, 'middle'),
        pf1Arrow(240, 120, 270, 120, c1.mid, 2),
        pf1Txt(255, 108, '2 decades', 11, c1.ink, 'middle'),
        pf1Arrow(390, 120, 420, 120, c1.mid, 2),
        pf1Txt(405, 108, '1.2 decades', 11, c1.ink, 'middle'),
      ]) }] },
        { q: 'Without computing exactly, state whether the universe\u2019s age ($4.35 \\times 10^{17}\\ \\text{s}$) is nearer to $10^{17}\\ \\text{s}$ or $10^{18}\\ \\text{s}$.', solution: ['The mantissa is 4.35, and $\\sqrt{10} \\approx 3.16$ is the halfway point of a decade.', 'Check: $4.35 > 3.16$, so the value sits in the upper half of the $10^{17}$ decade.', 'Hence it is nearer to $10^{17}\\ \\text{s}$ than to $10^{18}\\ \\text{s}$.'], answer: 'Nearer to $10^{17}\\ \\text{s}$ (mantissa 4.35 sits above the $\\sqrt{10}$ midpoint)' },
        { q: 'A nerve impulse travels at about $100\\ \\text{m/s}$. Place the 20 ms reflex journey of lesson text on the time ladder.', solution: ['The journey time is $20\\ \\text{ms} = 2 \\times 10^{-2}\\ \\text{s}$.', 'The heartbeat rung is near $1\\ \\text{s}$; the computer cycle rung near $10^{-9}\\ \\text{s}$.', 'Hence $2 \\times 10^{-2}\\ \\text{s}$ sits seven decades above a computer cycle and almost two decades below a heartbeat — the biology window on the time ladder.'], answer: 'Seven decades above the computer-cycle rung, two below the heartbeat' },
      ] },
      { level: 'L4', questions: [
        { q: 'Count the decades between one Julian year and the age of the universe.', solution: ['One Julian year: $365.25 \\times 86400 = 31{,}557{,}600\\ \\text{s} = 3.156 \\times 10^{7}\\ \\text{s}$.', 'Universe age: $4.35 \\times 10^{17}\\ \\text{s}$.', 'Take the ratio: $\\frac{4.35 \\times 10^{17}}{3.156 \\times 10^{7}} = 1.38 \\times 10^{10}$.', 'Hence $\\log_{10}(1.38 \\times 10^{10}) = 10.14$, about 10 orders of magnitude.'], answer: 'About 10 orders of magnitude' },
        { q: 'A memory chip stores $10^{11}$ bits. A bit is written by moving roughly $10^{6}$ electrons. Estimate the total electron traffic the chip\u2019s storage represents.', solution: ['Multiply the powers of ten: $10^{11} \\times 10^{6} = 10^{17}$ electrons\u2019 worth of storage traffic.', 'So, the estimate is of order $10^{17}$ electrons.', 'Hence the chip\u2019s storage represents of order $10^{17}$ electron moves.'], answer: 'Of order $10^{17}$ electrons' },
      ] },
      { level: 'L5', questions: [
        { q: 'Show that the mass ladder spans about 83 orders of magnitude.', solution: ['Ceiling: ordinary matter in the observable universe, about $10^{53}\\ \\text{kg}$.', 'Floor: the electron, $9.109 \\times 10^{-31}\\ \\text{kg}$.', 'Take the ratio: $\\frac{10^{53}}{9.109 \\times 10^{-31}} = 1.098 \\times 10^{83}$.', 'Hence $\\log_{10}(1.098 \\times 10^{83}) = 83.04$, about 83 orders.'], answer: 'About 83 orders of magnitude ($1.098 \\times 10^{83}$)', figures: [{ caption: 'The mass-ladder span audit: floor, ceiling and the 83-decade gap', svg: pf1Svg(520, 180, 'Mass ladder span from electron to universe matter', [
        pf1Line(60, 130, 460, 130, c1.sep, 2),
        pf1Circle(80, 130, 10, c1.teal),
        pf1Txt(80, 158, 'electron 9.109e-31 kg', 11, c1.ink, 'middle'),
        pf1Circle(440, 130, 10, c1.amber),
        pf1Txt(440, 158, 'universe matter ~1e53 kg', 11, c1.ink, 'middle'),
        pf1Line(80, 130, 440, 130, c1.mid, 2, '8 6'),
        pf1Box(215, 96, 90, 26, c1.panel, c1.tealInk, 6),
        pf1Txt(260, 114, '83 decades', 12, c1.tealInk, 'middle', '700'),
      ]) }] },
        { q: 'Explain, with one measurement example, why the transistor (1947) counts as measurement turned into technology.', solution: ['The transistor works because electron motion in a crystal was measured first.', 'Now, that measured knowledge — how charge carriers cross a doped germanium surface — is exactly what the device switches.', 'So, the map of measurements became the machine; the 1947 demonstration at Bell Laboratories is the map turned into hardware.', 'Hence every microchip is a city of measured motions, which is why measurement counts as the subject\u2019s supply chain.'], answer: 'Measured carrier motion became the switching action itself' },
        { q: 'A grain of salt has mass near $10^{-7}\\ \\text{kg}$ and a car has mass near $10^{3}\\ \\text{kg}$. Count the decades of the everyday window and compare it with the full mass ladder.', solution: ['Take the ratio: $\\frac{10^{3}}{10^{-7}} = 10^{10}$ — the everyday window is 10 decades wide.', 'The full ladder spans about 83 decades (electron to universe matter).', 'Hence $\\frac{10}{83} \\approx 0.12$: the everyday window is barely 12% of the climb — the ladder exists because instruments carry us beyond arm\u2019s reach.'], answer: 'The everyday window is 10 of the ladder\u2019s 83 decades — about 12%' },
      ] },
      { level: 'L6', questions: [
        { q: 'Prove from the pinned rungs that the length ladder\u2019s span is 61 orders, and state what fraction of the span lies below the human rung.', solution: ['Span: $\\frac{4.4 \\times 10^{26}}{1.616 \\times 10^{-35}} = 2.72 \\times 10^{61}$, so $\\log_{10} = 61.4$ — about 61 decades.', 'Below the human rung: $\\frac{1.7}{1.616 \\times 10^{-35}} = 1.052 \\times 10^{35}$, so $\\log_{10} = 35.02$ decades.', 'Fraction: $\\frac{35.02}{61.4} = 0.570$, about 57% of the climb.', 'Hence the microscopic half of the ladder is the longer half — scope is not where intuition puts it.'], answer: '61 orders total; about 57% of the climb lies below the human rung' },
        { q: 'A claim says a new particle has mass $10^{-20}\\ \\text{kg}$. Place it on the mass ladder and say which disciplines it belongs to.', solution: ['Compare with the proton: $\\frac{10^{-20}}{1.673 \\times 10^{-27}} = 5.98 \\times 10^{6}$ — six orders above a proton.', 'Check against known rungs: $10^{-20}\\ \\text{kg}$ is about $5.6 \\times 10^{9}$ electron masses times $1.8 \\times 10^{3}$... more directly, it is between the proton ($1.673 \\times 10^{-27}\\ \\text{kg}$) and a large molecule ($\\sim 10^{-22}\\ \\text{kg}$).', 'So, the claim sits in the mesoscale — particle physics meets chemistry territory.', 'Hence the claim would need nuclear-particle measurements below and molecular-chemistry ones above to be placed honestly, which is why the ladder is the referee.'], answer: 'Between proton and large molecule — particle physics meets chemistry' },
      ] },
    ] },
  ],
}


/* ================================================================== */
/* lesson 1.2 — from docs/research/pf-ch01-wip/part-pf102.ts            */
/* ================================================================== */

const c2 = { ink: '#166534', mid: '#65a30d', teal: '#0d9488', tealInk: '#0f766e', amber: '#d97706', orange: '#ea580c', red: '#dc2626', green: '#16a34a', panel: '#fef3c7', panel2: '#ffedd5', sep: '#fcd34d', faint: '#5eead4', white: '#ffffff', paper: '#fffdf5' }
const f2 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

const pf2Svg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${Array.isArray(body) ? body.join('') : body}</svg>`
const pf2Txt = (x: number, y: number, s: string, size = 13, color = c2.ink, anchor = 'middle', weight = '600'): string =>
  `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${x}" y="${y}" font-family="${f2}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const pf2Line = (x1: number, y1: number, x2: number, y2: number, color = c2.ink, w = 1.8, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const pf2Box = (x: number, y: number, w: number, h: number, fill: string, stroke: string, r = 8): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`
const pf2Arrow = (x1: number, y1: number, x2: number, y2: number, color = c2.ink, w = 1.8): string =>
  pf2Line(x1, y1, x2, y2, color, w) + `<circle cx="${x2}" cy="${y2}" r="3.5" fill="${color}"/>`

const constBox = (y: number, sym: string, val: string, unit: string, fill: string): string[] => [
  pf2Box(30, y - 20, 300, 40, fill, c2.tealInk, 6),
  pf2Txt(48, y + 5, sym, 14, c2.ink, 'start', '700'),
  pf2Txt(196, y + 5, val, 12.5, c2.tealInk, 'end'),
  pf2Txt(216, y + 5, unit, 11.5, c2.ink, 'start'),
  pf2Arrow(334, y, 408, y, c2.mid, 1.8),
  pf2Box(412, y - 20, 238, 40, c2.paper, c2.amber, 6),
  pf2Txt(531, y + 5, unit.replace(/^-/, ''), 15, c2.amber, 'middle', '700'),
]

export const lessonPf102: Lesson = {
  id: 'pf-the-si-system',
  number: '1.2',
  title: 'The SI System: Length, Time, Mass',
  concepts: ['SI system', 'base quantities', 'defining constants', 'metre definition', 'second definition', 'kilogram redefinition', 'SI prefixes', 'unit conversion'],
  objectives: [
    'Name the seven SI base quantities and their units',
    'State the seven defining constants of the 2019 revision with their exact values',
    'Explain how fixing constants replaced the metre, second and kilogram artifacts',
    'Walk the SI prefix ladder from quecto to quetta and convert units by the factor-label method',
  ],
  sources: ['ncert-keph101-units', 'bipm-si-defining-constants', 'nist-si-redefinition'],
  blocks: [
    { kind: 'heading', text: 'Why the World Agreed on One System' },
    { kind: 'para', text: 'Before the 1790s, measurement was a tower of local dialects. A league, a toise, a pound and a gallon each meant something slightly different in the next province, and trade, taxation and engineering all paid the price. The French revolutionary assembly attacked the problem at its root: build units from nature itself, so that no merchant, king or customs house owns them. The metre was defined in 1795 as one ten-millionth of the distance from the North Pole to the equator along the meridian through Paris — a quarter meridian — and the gram followed from the mass of a cubic centimetre of water. The idea was radical: units would belong to the Earth, and hence to everyone.' },
    { kind: 'para', text: 'The idea matured into a treaty. The Metre Convention of 1875 created the International Bureau of Weights and Measures at Sevres, near Paris, where platinum-iridium artifacts — a metre bar and a kilogram cylinder — served as the physical masters of the system. Copies were compared against them by hand; national laboratories carried the copies home. For most of a century the system lived in metal. It worked, but it carried two weaknesses that chapter-length physics could not ignore forever: the artifacts could change (the kilogram drifted measurably against its copies over decades), and only Paris held the originals. A system owned by objects is a system that can be lost.' },
    { kind: 'callout', tone: 'historical', title: 'Sevres: the vault where the units lived', text: 'The International Bureau of Weights and Measures (BIPM) at Sevres housed the International Prototype Metre and the International Prototype Kilogram — nicknamed Le Grand K — in a controlled vault. Three independent keys were needed to open it. The kilogram cylinder served as the world\u2019s mass master from 1889 until May 2019: 130 years as the one object whose mass was, by definition, exactly one kilogram.' },
    { kind: 'terms', items: [
      { term: 'SI', def: 'The International System of Units (Systeme International) — the world\u2019s shared measurement system, maintained by the BIPM under the Metre Convention of 1875.' },
      { term: 'Base quantity', def: 'One of the seven quantities whose units define the whole system: length, mass, time, electric current, thermodynamic temperature, amount of substance, luminous intensity.' },
      { term: 'Derived quantity', def: 'Any quantity built from the base ones by multiplication and division — speed (m/s), force (newton), energy (joule).' },
      { term: 'Defining constant', def: 'One of seven constants of nature whose numerical values are fixed exactly by convention; together they define every SI unit.' },
    ] },

    { kind: 'heading', text: 'The Seven Base Quantities' },
    { kind: 'para', text: 'The system rests on seven base quantities. Three of them — length, mass and time — this chapter has already met on their ladders. The remaining four extend measurement into electricity, heat, chemistry and light: electric current measured in amperes, thermodynamic temperature in kelvin, amount of substance in moles, luminous intensity in candelas. Every other quantity in physics is built from these seven by multiplication and division alone. Speed is length divided by time; force is mass times acceleration, hence kilograms times metres per squared second; energy is force through distance, hence the joule, $\\text{kg}\\cdot\\text{m}^2/\\text{s}^2$. The seven units are the alphabet; every derived unit is a word spelled from them.' },
    { kind: 'table', caption: 'The seven SI base quantities, their units and symbols.', head: ['Base quantity', 'Unit', 'Symbol'], rows: [
      ['Length', 'metre', 'm'],
      ['Mass', 'kilogram', 'kg'],
      ['Time', 'second', 's'],
      ['Electric current', 'ampere', 'A'],
      ['Thermodynamic temperature', 'kelvin', 'K'],
      ['Amount of substance', 'mole', 'mol'],
      ['Luminous intensity', 'candela', 'cd'],
    ] },
    { kind: 'para', text: 'Two entries in the table deserve a second look because they are not what a first glance expects. The kilogram, not the gram, is the base unit of mass — a historical accident of the 1795 design that survives in the modern system and earns its own warning later in this lesson. And the mole counts particles the way a dozen counts eggs: one mole is exactly $6.02214076 \\times 10^{23}$ specified elementary entities, a number fixed by the same 2019 revision that fixed the kilogram. Seven units, two surprises — the table rewards careful reading.' },
    { kind: 'para', text: 'The four non-mechanical units deserve a short tour so the table does not stay abstract. The ampere measures electric current — charge flowing per second — and after 2019 it is anchored to the elementary charge $e = 1.602176634 \\times 10^{-19}\\ \\text{C}$: one ampere is the flow of about $6.24 \\times 10^{18}$ electron charges per second. The kelvin measures temperature from absolute zero, anchored since 2019 to the Boltzmann constant $k = 1.380649 \\times 10^{-23}\\ \\text{J/K}$, which converts temperature into energy per particle. The mole counts chemistry\u2019s crowds, and the candela measures luminous intensity — brightness weighted by the human eye\u2019s measured sensitivity, anchored to $K_{\\mathrm{cd}} = 683\\ \\text{lm/W}$. Four units, four constants — the table and the seven-constants map are the same architecture seen from the unit side and the constant side.' },
    { kind: 'para', text: 'The candela hides the most human story of the seven. Luminous intensity is brightness as the eye weighs it: the unit\u2019s anchor, $K_{\\mathrm{cd}} = 683\\ \\text{lm/W}$, is defined at a green-yellow wavelength around $540 \\times 10^{12}\\ \\text{Hz}$ — near where human vision is most sensitive. The constant therefore bakes a measured biological fact into a physical unit, and lighting standards everywhere inherit it. A unit can be exact and still carry a measurement of ourselves; that is worth remembering whenever the SI seems purely abstract.' },
    { kind: 'callout', tone: 'definition', title: 'Derived units are spelled, not invented', text: 'Every derived SI unit is a product or quotient of base units with no numerical factor left in: speed is $\\text{m/s}$, force is the newton $\\text{kg}\\cdot\\text{m}\\cdot\\text{s}^{-2}$, energy is the joule $\\text{kg}\\cdot\\text{m}^2\\cdot\\text{s}^{-2}$. A special name (newton, joule, watt) is a nickname for a spelled-out combination — the spelling remains the legal definition and the tool for checking any equation\u2019s balance.' },
    { kind: 'para', text: 'The four non-mechanical units deserve a short tour so the table does not stay abstract. The ampere measures electric current — charge flowing per second — and after 2019 it is anchored to the elementary charge $e = 1.602176634 \\times 10^{-19}\\ \\text{C}$: one ampere is the flow of about $6.24 \\times 10^{18}$ electron charges per second. The kelvin measures temperature from absolute zero, anchored since 2019 to the Boltzmann constant $k = 1.380649 \\times 10^{-23}\\ \\text{J/K}$, which converts temperature into energy per particle. The mole counts chemistry\u2019s crowds, and the candela measures luminous intensity — brightness weighted by the human eye\u2019s measured sensitivity, anchored to $K_{\\mathrm{cd}} = 683\\ \\text{lm/W}$. Four units, four constants — the table and the seven-constants map are the same architecture seen from the unit side and the constant side.' },
    { kind: 'callout', tone: 'definition', title: 'Derived units are spelled, not invented', text: 'Every derived SI unit is a product or quotient of base units with no numerical factor left in: speed is $\\text{m/s}$, force is the newton $\\text{kg}\\cdot\\text{m}\\cdot\\text{s}^{-2}$, energy is the joule $\\text{kg}\\cdot\\text{m}^2\\cdot\\text{s}^{-2}$. A special name (newton, joule, watt) is a nickname for a spelled-out combination — the spelling remains the legal definition and the tool for checking any equation\u2019s balance.' },
    { kind: 'para', text: 'The four non-mechanical units deserve a short tour so the table does not stay abstract. The ampere measures electric current — charge flowing per second — and after 2019 it is anchored to the elementary charge $e = 1.602176634 \\times 10^{-19}\\ \\text{C}$: one ampere is the flow of about $6.24 \\times 10^{18}$ electron charges per second. The kelvin measures temperature from absolute zero, anchored since 2019 to the Boltzmann constant $k = 1.380649 \\times 10^{-23}\\ \\text{J/K}$, which converts temperature into energy per particle. The mole counts chemistry\u2019s crowds, and the candela measures luminous intensity — brightness weighted by the human eye\u2019s measured sensitivity, anchored to $K_{\\mathrm{cd}} = 683\\ \\text{lm/W}$. Four units, four constants — the table and the seven-constants map are the same architecture seen from the unit side and the constant side.' },
    { kind: 'callout', tone: 'definition', title: 'Derived units are spelled, not invented', text: 'Every derived SI unit is a product or quotient of base units with no numerical factor left in: speed is $\\text{m/s}$, force is the newton $\\text{kg}\\cdot\\text{m}\\cdot\\text{s}^{-2}$, energy is the joule $\\text{kg}\\cdot\\text{m}^2\\cdot\\text{s}^{-2}$. A special name (newton, joule, watt) is a nickname for a spelled-out combination — the spelling remains the legal definition and the tool for checking any equation\u2019s balance.' },
    { kind: 'para', text: 'One historical thread runs through the whole story and explains why the second was the first unit to escape objects: astronomy kept time for centuries before anyone built a clock good enough to challenge it. The Earth\u2019s rotation defined the day, the day was divided into hours and seconds, and the artifacts of 1795 never touched time. When cesium clocks arrived in the 1950s and outperformed the rotating Earth — whose spin wobbles measurably with seasons and tides — the definition moved to the atom in 1967. The pattern repeats with the metre (light outran the artifact) and the kilogram (constants outran the cylinder): each unit moves to a constant the moment the constant\u2019s measurement becomes more honest than the object\u2019s. The lesson: honesty is comparative, and the instrument that measures more honestly sets the definition. The object\u2019s era ended not because objects failed, but because constants succeeded more honestly. Every conversion in this book inherits that success.' },

    { kind: 'heading', text: 'The 2019 Revolution: Constants Instead of Objects' },
    { kind: 'para', text: 'On 20 May 2019 the system changed its foundation. Instead of being anchored to objects in a vault, every SI unit became anchored to constants of nature whose numerical values are fixed by convention — exact, unchanging, available everywhere. Seven constants now carry the whole system: the cesium-133 hyperfine transition frequency $\\Delta\\nu_{\\mathrm{Cs}} = 9{,}192{,}631{,}770\\ \\text{Hz}$; the speed of light in vacuum $c = 299{,}792{,}458\\ \\text{m/s}$; the Planck constant $h = 6.62607015 \\times 10^{-34}\\ \\text{J}\\cdot\\text{s}$; the elementary charge $e = 1.602176634 \\times 10^{-19}\\ \\text{C}$; the Boltzmann constant $k = 1.380649 \\times 10^{-23}\\ \\text{J/K}$; the Avogadro constant $N_A = 6.02214076 \\times 10^{23}\\ \\text{mol}^{-1}$; and the luminous efficacy $K_{\\mathrm{cd}} = 683\\ \\text{lm/W}$.' },
    { kind: 'para', text: 'The word exact does real work in that sentence. These seven numbers have no uncertainty — not because nature gave us round values, but because the units were redefined so that the constants come out with exactly those values. Fix a constant, and the unit it anchors is defined wherever a laboratory can measure it. No vault, no artifacts, no drift: a copy of the metre in Tokyo is as perfect as the original, because there is no original. The values were chosen to match the best measurements of the old system as closely as possible, so nothing anyone had measured jumped — but the foundation under every measurement changed from metal to nature.' },
    { kind: 'figure', caption: 'The 2019 architecture: seven exact defining constants fix the seven base units — every SI unit descends from them.', svg: pf2Svg(680, 420, 'Seven defining constants map to the seven SI base units', [
      pf2Txt(340, 26, 'The 2019 SI: Constants Instead of Objects', 15, c2.tealInk, 'middle', '700'),
      ...constBox(70, 'dnu_Cs', '9192631770', '- Hz -> s', c2.panel),
      ...constBox(120, 'c', '299792458', '- m/s -> m', c2.paper),
      ...constBox(170, 'h', '6.62607015e-34', '- J s -> kg', c2.panel),
      ...constBox(220, 'e', '1.602176634e-19', '- C -> A', c2.paper),
      ...constBox(270, 'k', '1.380649e-23', '- J/K -> K', c2.panel),
      ...constBox(320, 'N_A', '6.02214076e23', '- /mol -> mol', c2.paper),
      ...constBox(370, 'K_cd', '683', '- lm/W -> cd', c2.panel),
      pf2Box(30, 395, 620, 18, c2.panel2, c2.amber, 4),
      pf2Txt(340, 408, 'every value is EXACT by convention - no uncertainty, no vault, no drift', 11, c2.amber, 'middle', '700'),
    ]) },
    { kind: 'callout', tone: 'insight', title: 'Why constants beat artifacts', text: 'An object can be scratched, lost or drift; a constant of nature cannot. Fixing numerical values turned the SI from a possession into a procedure: any laboratory, on any continent, in any century, can realize the units by measuring the constants. The metre is no longer a bar in Paris — it is a distance light covers in a stated fraction of a second, realizable wherever light and clocks exist. The seven constants are the fixed points; every unit in the table hangs from one of them by a stated algebraic sentence.' },

    { kind: 'heading', text: 'The Metre and the Second' },
    { kind: 'para', text: 'The second is the oldest constant-defined unit. One second is the duration of exactly $9{,}192{,}631{,}770$ periods of the radiation that flips the cesium-133 atom between its two lowest-energy states — the hyperfine transition. The definition was adopted in 1967, twelve years after the first cesium standard was built at the National Physical Laboratory in 1955, and it has run unchanged since. An atomic clock simply counts those flips; the best modern cesium fountains hold time to about one part in $10^{16}$. The count $9{,}192{,}631{,}770$ was chosen so that the new second matched the astronomical second the world was already using — continuity, again, by design.' },
    { kind: 'para', text: 'The metre follows from two constants. Since 1983 the speed of light has been fixed exactly at $c = 299{,}792{,}458\\ \\text{m/s}$, so the metre is now defined as the distance light travels in vacuum in $\\frac{1}{299{,}792{,}458}$ of a second. Turn the definition around and it becomes a measurement tool: light covers one metre in $\\frac{1}{299{,}792{,}458}\\ \\text{s} \\approx 3.3356 \\times 10^{-9}\\ \\text{s}$ — about 3.34 nanoseconds. Every distance measurement that times light (radar ranging, laser surveying, satellite navigation) is the metre definition at work.' },
    { kind: 'para', text: 'The continuity choices hidden in the two definitions deserve explicit notice, because they show how metrologists avoid breaking the world. The cesium count $9{,}192{,}631{,}770$ was picked so the atomic second matched the astronomical second the Earth\u2019s motion had already set; the light speed $299{,}792{,}458$ was picked so the light-defined metre matched the artifact metre the world had already measured. Both numbers look arbitrary but are negotiations: the definition changed its foundation while every existing measurement kept its value. That discipline — never move the numbers, only the foundation beneath them — is why scientists trusted the 2019 revision enough to rewrite the kilogram the same way.' },
    { kind: 'equation', latex: '1\\ \\text{m} = c \\cdot \\frac{1}{299{,}792{,}458}\\ \\text{s}', note: 'The metre definition: the distance light travels in 1/299792458 of a second, with c exact.' },
    { kind: 'para', text: 'Why did the world need one system rather than several good ones? Because science is a conversation, and the conversation stalls when the participants speak in incompatible units. The centimetre-gram-second system of the nineteenth century competed with the metre-kilogram-second system; electromagnetism added rival electrical units whose conversions carried hidden factors of the speed of light. The SI settled the competition by folding electricity into the same seven-column table and by making the conversions exact by definition. One system, one grammar — the payoff is that a measurement made in Osaka is checkable in Oslo without a single conversion note.' },
    { kind: 'callout', tone: 'theorem', title: 'The metre, verbatim', text: 'The metre is defined by taking the fixed numerical value of the speed of light in vacuum $c$ to be 299 792 458 when expressed in the unit m/s, where the second is defined through the cesium frequency $\u0394\u03bd_Cs$. Formally since 1983 as an object-free definition, and inside the full constant-based SI since 2019.' },
    { kind: 'para', text: 'Notice the architecture: the second is defined first through cesium, and the metre is defined through light and that second. The units stand on each other in a deliberate order — time below length, and in the next paragraph mass above both. No unit stands alone; each is a sentence in a grammar whose seven constants are the vocabulary. When the verifier engines of this book recompute a length, they are literally re-running that grammar: count cesium periods, time a light beam, divide.' },
    { kind: 'para', text: 'The continuity choices hidden in the two definitions deserve explicit notice, because they show how metrologists avoid breaking the world. The cesium count $9{,}192{,}631{,}770$ was picked so the atomic second matched the astronomical second the Earth\u2019s motion had already set; the light speed $299{,}792{,}458$ was picked so the light-defined metre matched the artifact metre the world had already measured. Both numbers look arbitrary but are negotiations: the definition changed its foundation while every existing measurement kept its value. That discipline — never move the numbers, only the foundation beneath them — is why scientists trusted the 2019 revision enough to rewrite the kilogram the same way.' },
    { kind: 'para', text: 'The continuity choices hidden in the two definitions deserve explicit notice, because they show how metrologists avoid breaking the world. The cesium count $9{,}192{,}631{,}770$ was picked so the atomic second matched the astronomical second the Earth\u2019s motion had already set; the light speed $299{,}792{,}458$ was picked so the light-defined metre matched the artifact metre the world had already measured. Both numbers look arbitrary but are negotiations: the definition changed its foundation while every existing measurement kept its value. That discipline — never move the numbers, only the foundation beneath them — is why scientists trusted the 2019 revision enough to rewrite the kilogram the same way.' },

    { kind: 'heading', text: 'The Kilogram Without an Object' },
    { kind: 'para', text: 'The kilogram was the last holdout. Until 2019 it was Le Grand K — the platinum-iridium cylinder sealed at Sevres since 1889 — and its mass was, by definition, exactly one kilogram. The problem was not the cylinder but the drift: over a century of comparisons, the cylinder and its official copies diverged by tens of micrograms. Nobody could say which side had moved, because the definition itself lived in the metal. The solution took the better part of a century of measurement science: fix the Planck constant $h = 6.62607015 \\times 10^{-34}\\ \\text{J}\\cdot\\text{s}$ exactly, and the kilogram follows.' },
    { kind: 'derivation', title: 'How fixing h fixes the kilogram', statement: 'The Planck constant carries the unit joule-second, and the joule is a derived unit: $1\\ \\text{J} = 1\\ \\text{kg}\\cdot\\text{m}^2/\\text{s}^2$. With the metre and second already defined by $c$ and $\\Delta\\nu_{\\mathrm{Cs}}$, fixing $h$ pins the kilogram.', steps: [
      { label: 'Read the unit of h', formula: '[h] = \\text{J}\\cdot\\text{s} = \\text{kg}\\cdot\\text{m}^2\\cdot\\text{s}^{-1}', explanation: 'The Planck constant is energy times time, and energy decomposes into the base units as kilograms times metres squared per squared second.' },
      { label: 'Substitute the exact value', formula: '6.62607015 \\times 10^{-34} = h_{\\text{number}} \\cdot \\text{kg}\\cdot\\text{m}^2\\cdot\\text{s}^{-1}', explanation: 'By convention the numerical value is exact: 6.62607015e-34 with no uncertainty at all.' },
      { label: 'Solve for the kilogram', formula: '1\\ \\text{kg} = \\frac{h}{6.62607015 \\times 10^{-34}}\\ \\text{s}^{-1}\\cdot\\text{m}^{-2}', explanation: 'With $h$ exact and the metre and second already fixed through $c$ and cesium, this sentence defines the kilogram — no object required.' },
    ], result: 'The kilogram is defined by fixing $h = 6.62607015 \\times 10^{-34}\\ \\text{J}\\cdot\\text{s}$ exactly; in practice a laboratory realizes it with a Kibble balance or a silicon sphere, and every such realization is as good as the original — because there is no original anymore.' },
    { kind: 'para', text: 'The two realization instruments deserve their own sentence of praise, because they are the 2019 revision\u2019s physical proof. A Kibble balance relates mechanical power to electrical power: it moves a coil through a magnetic field, measures the induced voltage with the same constants that fix the electrical units, and balances the test mass\u2019s weight against the resulting force — the arithmetic closes only if $h$ is what the convention says. A silicon sphere takes the counting route: measure the sphere\u2019s diameter and lattice spacing, count its atoms through the crystal\u2019s perfect structure, and the mole\u2019s exact value turns the count into a mass. Two completely different instruments landed within a few parts in a hundred million — the cross-check that certified the whole architecture.' },
    { kind: 'para', text: 'The engineering that made this possible is its own story of measurement craft. A Kibble balance weighs a test mass against electromagnetic forces measured through electrical quantities traceable to $h$ and $e$; a silicon sphere counts nearly a mole of silicon atoms by measuring its lattice spacing and diameter, tracing mass to $N_A$. Both routes landed on the same value within a few parts in $10^8$ — the cross-agreement that let the 2019 revision go ahead. When the cylinder retired in May 2019 after 130 years, nothing in the vault was lost: the definition had moved into nature.' },
    { kind: 'para', text: 'It is worth asking why the drift mattered at all — tens of micrograms is invisible to any kitchen scale. The answer is that metrology serves the sharpest customers first. Semiconductor factories weigh doses of dopant measured in fractions of a microgram; pharmaceutical plants verify doses to the microgram; the calibration chain runs from those factories upward, step by step, to the national kilogram and finally to Le Grand K. A wobble at the top of the chain propagates downward into every calibrated balance on Ea The chain is only as honest as its topmost link, which is why the world\u2019s metrologists spent a century chasing the drift. The vault\u2019s drift was invisible and still intolerable — which is exactly the standard of honesty this whole chapter asks you to adopt.' },
    { kind: 'callout', tone: 'historical', title: 'Le Grand K, 1889-2019', text: 'The International Prototype Kilogram was ratified in 1889 and served for exactly 130 years. Its official copies drifted from it by tens of micrograms over the decades — an uncertainty the old system could not even express, since the cylinder itself was the definition. On World Metrology Day, 20 May 2019, the constant-based SI took over and the cylinder became a museum-grade relic.' },
    { kind: 'para', text: 'It is worth asking why the drift mattered at all — tens of micrograms is invisible to any kitchen scale. The answer is that metrology serves the sharpest customers first. Semiconductor factories weigh doses of dopant measured in fractions of a microgram; pharmaceutical plants verify doses to the microgram; the calibration chain runs from those factories upward, step by step, to the national kilogram and finally to Le Grand K. A wobble at the top of the chain propagates downward into every calibrated balance on Earth. The vault\u2019s drift was invisible and still intolerable — which is exactly the standard of honesty this whole chapter asks you to adopt.' },
    { kind: 'para', text: 'It is worth asking why the drift mattered at all — tens of micrograms is invisible to any kitchen scale. The answer is that metrology serves the sharpest customers first. Semiconductor factories weigh doses of dopant measured in fractions of a microgram; pharmaceutical plants verify doses to the microgram; the calibration chain runs from those factories upward, step by step, to the national kilogram and finally to Le Grand K. A wobble at the top of the chain propagates downward into every calibrated balance on Earth. The vault\u2019s drift was invisible and still intolerable — which is exactly the standard of honesty this whole chapter asks you to adopt.' },

    { kind: 'heading', text: 'The Prefix Ladder' },
    { kind: 'para', text: 'Lesson 1.1 walked the ladders in decades; the prefix ladder names them. Each prefix attaches a power of ten to any unit: a kilometre is $10^{3}$ metres, a nanosecond is $10^{-9}$ seconds, a gigawatt is $10^{9}$ watts. The ladder extends from quecto ($q$, $10^{-30}$) up to quetta ($Q$, $10^{30}$) — sixty named decades in each direction, enough for the whole length ladder of lesson 1.1 with room to spare. Four of the twenty names are young: ronna ($R$, $10^{27}$), quetta ($Q$, $10^{30}$), ronto ($r$, $10^{-27}$) and quecto ($q$, $10^{-30}$) were added by the CGPM in 2022, when data science began measuring quantities beyond the old ceiling.' },
    { kind: 'table', caption: 'The SI prefix ladder: twenty named decades from quecto to quetta.', head: ['Prefix', 'Symbol', 'Factor'], rows: [
      ['quetta', 'Q', '1e30'], ['ronna', 'R', '1e27'], ['yotta', 'Y', '1e24'], ['zetta', 'Z', '1e21'],
      ['exa', 'E', '1e18'], ['peta', 'P', '1e15'], ['tera', 'T', '1e12'], ['giga', 'G', '1e9'],
      ['mega', 'M', '1e6'], ['kilo', 'k', '1e3'], ['milli', 'm', '1e-3'], ['micro', 'u', '1e-6'],
      ['nano', 'n', '1e-9'], ['pico', 'p', '1e-12'], ['femto', 'f', '1e-15'], ['atto', 'a', '1e-18'],
      ['zepto', 'z', '1e-21'], ['yocto', 'y', '1e-24'], ['ronto', 'r', '1e-27'], ['quecto', 'q', '1e-30'],
    ] },
    { kind: 'para', text: 'Read the table as the lesson 1.1 ladders made official. The proton rung at $8.4 \\times 10^{-16}\\ \\text{m}$ is a fraction of a femtometre; the DNA helix at $2 \\times 10^{-9}\\ \\text{m}$ is two nanometres; the universe\\u2019s age at $4.35 \\times 10^{17}\\ \\text{s}$ is about $0.44$ exaseconds. Every decade from $10^{-30}$ to $10^{30}$ has a name, so no measurement is too large or too small to be spoken aloud. The ladder also explains why scientific notation and prefixes are interchangeable: $3 \\times 10^{-9}\\ \\text{s}$ and $3\\ \\text{ns}$ are the same sentence in two fonts.' },
    { kind: 'para', text: 'The ladder also gives you a reading habit for the real world: whenever a quantity arrives with a prefix, translate it to its decade before doing arithmetic. A capacitor labelled 47 uF (microfarads) is $47 \\times 10^{-6}\\ \\text{F}$; a data centre consuming 5 PW is $5 \\times 10^{15}\\ \\text{W}$; a laser pulse of 30 fs is $3 \\times 10^{-14}\\ \\text{s}$. Translation first, arithmetic second — the same unit habit lesson 1.1 installed, now with sixty named rungs to walk on. Students who skip the translation multiply the wrong powers of ten; the ladder exists precisely so that never happens silently. Sixty named decades, one habit: translate, then compute. The translation is the unit habit at the prefix rung: read the decade first, then compute.' },
    { kind: 'callout', tone: 'warn', title: 'The kilogram trap', text: 'The kilogram is the only base unit whose name already contains a prefix: kilo-gram. The base unit is still the kilogram, and $1\\ \\text{kg} = 1000\\ \\text{g}$ — the gram is a prefixed unit, not the base. The safest route is always through grams: convert to grams, then to kilograms, and the factors write themselves. Converting masses therefore needs one extra step of care: $1\\ \\text{mg} = 10^{-6}\\ \\text{kg}$, not $10^{-3}$. Write the chain through grams and the trap never fires.' },
    { kind: 'figure', caption: 'The prefix ladder as a walk: six decades from quecto to quetta with the 2022 additions tagged.', svg: pf2Svg(640, 360, 'The SI prefix ladder from quecto 10^-30 to quetta 10^30', [
      pf2Txt(320, 26, 'The Prefix Ladder: sixty named decades', 15, c2.tealInk, 'middle', '700'),
      pf2Line(320, 60, 320, 320, c2.sep, 1.8),
      pf2Txt(335, 78, 'Q quetta  1e30', 13.5, c2.amber, 'start', '700'),
      pf2Txt(335, 108, 'R ronna   1e27  (CGPM 2022)', 13, c2.ink, 'start'),
      pf2Txt(335, 138, 'Y yotta   1e24', 13, c2.ink, 'start'),
      pf2Txt(335, 168, 'T tera    1e12', 13, c2.ink, 'start'),
      pf2Txt(335, 198, 'k kilo    1e3', 13, c2.ink, 'start'),
      pf2Txt(335, 228, 'm milli   1e-3', 13, c2.ink, 'start'),
      pf2Txt(335, 258, 'n nano    1e-9', 13, c2.ink, 'start'),
      pf2Txt(335, 288, 'r ronto   1e-27  (CGPM 2022)', 13, c2.ink, 'start'),
      pf2Txt(335, 318, 'q quecto  1e-30', 13.5, c2.amber, 'start', '700'),
      pf2Txt(320, 344, 'from 10^-30 to 10^30 = 60 decades, every rung named', 11.5, c2.ink, 'middle'),
    ]) },

    { kind: 'heading', text: 'Converting Units Without Fear' },
    { kind: 'para', text: 'Conversion is the factor-label method: multiply by fractions that equal one. A fraction such as $\\frac{1000\\ \\text{m}}{1\\ \\text{km}}$ has the same quantity top and bottom, so its value is 1 — but it trades the unit on the bottom for the unit on the top. Chain two such fractions and the unwanted units cancel like common factors in arithmetic. The method never touches the quantity, only its dress; that is why it is safe to chain as many as needed. The only rule is to write the units at every line, exactly as the unit habit of lesson 1.1 demands.' },
    { kind: 'example', title: 'Convert 72 km/h into m/s', steps: [
      'Write the quantity with its unit: $72\\ \\text{km/h}$.',
      'Trade hours for seconds: $\\frac{72\\ \\text{km}}{1\\ \\text{h}} \\times \\frac{1\\ \\text{h}}{3600\\ \\text{s}} = \\frac{72\\ \\text{km}}{3600\\ \\text{s}}$.',
      'Trade kilometres for metres: $\\frac{72 \\times 1000\\ \\text{m}}{3600\\ \\text{s}}$.',
      'Check the arithmetic: $\\frac{72{,}000}{3600} = \\frac{72}{3.6} = 20$.',
    ], answer: '$72\\ \\text{km/h} = 20\\ \\text{m/s}$ exactly' },
    { kind: 'para', text: 'Some bridges are exact by definition and should be used without apology: one inch is exactly $2.54\\ \\text{cm}$; one foot is exactly $0.3048\\ \\text{m}$; one mile is exactly $1609.344\\ \\text{m}$; one pound is exactly $0.45359237\\ \\text{kg}$; one hour is exactly $3600\\ \\text{s}$; one day is exactly $86{,}400\\ \\text{s}$; and the Julian year of the astronomers is exactly $365.25$ days, hence $31{,}557{,}600\\ \\text{s}$. The Julian year is the bridge this book uses to derive the light-year in the next lesson — c times one exact year. Exact bridges are the quiet backbone of honest conversion: no rounding enters the chain until you choose it. Keep a written list of the exact bridges you use — the seven above cover nearly every school conversion you will ever face.' },
    { kind: 'para', text: 'Compound units convert one ingredient at a time, and the km/h to m/s family hides a shortcut worth deriving once. Since $1\\ \\text{km/h} = \\frac{1000}{3600}\\ \\text{m/s} = \\frac{1}{3.6}\\ \\text{m/s}$, dividing a speed in km/h by 3.6 always gives m/s; multiplying m/s by 3.6 gives km/h. The 72 km/h example becomes $72 \\div 3.6 = 20$ in one step. Derive the shortcut, then use it as a check rather than a substitute for the chain — the chain is the evidence, the shortcut is the summary. That order (evidence first, summary second) is the same one this book\u2019s solutions follow everywhere.' },
    { kind: 'para', text: 'Density gives the compound-unit practice its classic drill. Water\u2019s density is about $1000\\ \\text{kg/m}^3$ — a mass per volume. Convert it to grams per cubic centimetre: $\\frac{1000\\ \\text{kg}}{1\\ \\text{m}^3} \\times \\frac{1000\\ \\text{g}}{1\\ \\text{kg}} \\times \\frac{(0.01\\ \\text{m})^3}{1\\ \\text{cm}^3} = \\frac{10^{6}\\ \\text{g}}{10^{6}\\ \\text{cm}^3} = 1\\ \\text{g/cm}^3$. The cube in the unit cubed the conversion factor — $(0.01)^3 = 10^{-6}$ — and the chain caught it automatically. That is the factor-label method\u2019s quiet superpower: it converts units you forgot you had. From now on, this book\u2019s solutions convert at the chain level and sanity-check at the size level — both habits, every time.' },
    { kind: 'para', text: 'A closing habit ties the lesson together: after any conversion, sanity-check the size. If you convert a human lifetime into seconds you should land near $10^{9}$ — nine decades, not three. If you convert the Sun\u2019s mass into grams you should land near $10^{33}$ — the exponent grows by three, not by nothing. The sanity check costs one line and catches every dropped factor of ten that the ladder of lesson 1.1 spent a whole lesson teaching you to respect. Physics never asks you to trust arithmetic blindly; it asks you to interrogate it, once at the level of units and once at the level of size.' },
    { kind: 'terms', items: [
      { term: 'Factor-label method', def: 'Converting units by multiplying by fractions equal to 1 whose units cancel in a chain — the standard conversion craft of physics.' },
      { term: 'Exact conversion', def: 'A bridge whose value is fixed by definition — 1 inch = 2.54 cm — carrying no rounding into the calculation.' },
      { term: 'Julian year', def: 'Exactly 365.25 days = 31,557,600 s; the astronomers\u2019 year and the bridge used to define the light-year.' },
      { term: 'Ampere (after 2019)', def: 'The SI base unit of electric current, anchored to the exact elementary charge: one ampere is a flow of about 6.24e18 elementary charges per second.' },
      { term: 'Kelvin (after 2019)', def: 'The SI base unit of thermodynamic temperature, anchored to the exact Boltzmann constant $k = 1.380649 \\times 10^{-23}\\ \\text{J/K}$.' },
      { term: 'Kibble balance', def: 'The instrument that realizes the kilogram from fixed electrical constants — weighing a mass against electromagnetic force measured through h and e.' },
      { term: 'Realization', def: 'The experimental procedure by which a defined unit is actually produced in a laboratory — e.g. a cesium fountain realizing the second.' },
      { term: 'Calibration chain', def: 'The step-by-step link from a working instrument upward to national standards and the defining constants — each step adds a measured uncertainty.' },
    ] },
    { kind: 'callout', tone: 'exam', title: 'Conversion questions are free marks', text: 'Examiners award full credit for a written factor chain even when the final digit is off; they award nothing for a bare answer with no units. Write the chain, cancel the units visibly, and keep exact bridges exact. The 72 km/h to 20 m/s conversion is a national-exam classic for exactly this reason. Practice the chain until it is reflex, because the marks live in the visible cancellation. The chain is the evidence; the shortcut is only its summary.' },
    { kind: 'quiz', items: [
      { q: 'How many SI base quantities are there?', options: ['Three — length, mass and time', 'Seven — including electric current, temperature, amount of substance and luminous intensity', 'Ten — one for each branch of physics', 'Twenty — one per prefix'], answer: 1, explain: 'The SI rests on seven base quantities: length (m), mass (kg), time (s), electric current (A), thermodynamic temperature (K), amount of substance (mol) and luminous intensity (cd). Every derived unit — newton, joule, watt — is spelled from those seven.' },
      { q: 'What is the exact speed of light in vacuum, and which unit does it anchor?', options: ['9192631770 m/s — the metre', '6.62607015e34 m/s — the kilogram', '299792458 km/s — the second', '299792458 m/s — the metre'], answer: 3, explain: '$c = 299{,}792{,}458\\ \\text{m/s}$ exactly, and it anchors the metre: the metre is the distance light travels in 1/299792458 s. The cesium frequency 9192631770 Hz anchors the second, and the Planck constant anchors the kilogram.' },
      { q: 'Since 2019, the kilogram is defined by fixing which constant exactly?', options: ['The speed of light c', 'The cesium frequency', 'The Planck constant h = 6.62607015e-34 J s', 'The Avogadro constant NA'], answer: 2, explain: 'Fixing $h$ pins the kilogram because the joule-second decomposes into $\\text{kg}\\cdot\\text{m}^2/\\text{s}$, and the metre and second are already fixed by $c$ and cesium. The Avogadro constant provides an independent route via silicon-sphere atom counting; the speed of light defines the metre.' },
      { q: 'Convert 72 km/h to m/s.', options: ['20 m/s', '7.2 m/s', '26 m/s', '200 m/s'], answer: 0, explain: 'Chain the exact bridges: $\\frac{72 \\times 1000\\ \\text{m}}{3600\\ \\text{s}} = \\frac{72}{3.6} = 20\\ \\text{m/s}$ exactly. The factor-label chain — hours to seconds, kilometres to metres — keeps the units honest at every line, which is why the conversion lands exact.' },
      { q: 'Which statement about the SI prefix ladder is true?', options: ['It runs from milli to kilo only', 'It runs from quecto (1e-30) to quetta (1e30) — sixty named decades, with ronna, quetta, ronto and quecto added in 2022', 'It stops at yotta (1e24)', 'Prefixes apply only to lengths'], answer: 1, explain: 'The CGPM added the four outermost names in 2022 as data-scale quantities pushed past the old 1e24 ceiling. The ladder now spans sixty decades, every rung named, applicable to any unit — though the kilogram keeps its built-in kilo as the one historical exception.' },
    ] },
    { kind: 'exercises', title: 'Graded exercises', sets: [
      { level: 'L1', questions: [
        { q: 'Convert 1609.344 m into kilometres.', solution: ['Use the exact bridge $1\\ \\text{km} = 1000\\ \\text{m}$: multiply by $\\frac{1\\ \\text{km}}{1000\\ \\text{m}}$.', 'Check: $\\frac{1609.344}{1000} = 1.609344$.', 'Hence 1609.344 m = 1.609344 km (and one mile is exactly 1609.344 m).'], answer: '1.609344 km' },
        { q: 'Name the SI unit and symbol for amount of substance, and say how many entities one mole counts.', solution: ['The unit is the mole, symbol mol.', 'One mole counts exactly $6.02214076 \\times 10^{23}$ specified entities.', 'Hence a mole is a counting unit — a chemist\\u2019s dozen fixed by the 2019 revision.'], answer: 'Mole (mol); $6.02214076 \\times 10^{23}$ entities' },
      ] },
      { level: 'L2', questions: [
        { q: 'Convert 0.3048 m into feet, given 1 foot = 12 inches and 1 inch = 2.54 cm exactly.', solution: ['Inches first: $\\frac{0.3048\\ \\text{m}}{0.0254\\ \\text{m/in}} = 12$ inches exactly.', 'Feet next: $\\frac{12\\ \\text{in}}{12\\ \\text{in/ft}} = 1$ foot.', 'Hence 0.3048 m is exactly one foot — the bridge itself.'], answer: 'Exactly 1 foot' },
        { q: 'How many cesium periods fit in one minute of atomic-clock time?', solution: ['One second is $9{,}192{,}631{,}770$ periods.', 'One minute is $60\\ \\text{s}$: multiply $9{,}192{,}631{,}770 \\times 60 = 551{,}557{,}906{,}200$.', 'Hence about $5.5156 \\times 10^{11}$ periods per minute.'], answer: '$551{,}557{,}906{,}200$ periods' },
      ] },
      { level: 'L3', questions: [
        { q: 'Convert 5.97e24 kg (Earth\\u2019s mass) into yottagrams.', solution: ['Grams first: $1\\ \\text{kg} = 1000\\ \\text{g}$, so the mass is $5.97 \\times 10^{27}\\ \\text{g}$.', 'One yottagram is $10^{24}\\ \\text{g}$: divide $\\frac{5.97 \\times 10^{27}}{10^{24}} = 5.97 \\times 10^{3}$.', 'Hence Earth\\u2019s mass is $5970\\ \\text{Yg}$ — the prefix ladder reaches the planet easily.'], answer: '$5.97 \\times 10^{3}$ yottagrams (5970 Yg)' },
        { q: 'A laser pulse lasts 3.34 ns. How far does light travel in that time?', solution: ['Light covers $1\\ \\text{m}$ in $3.3356 \\times 10^{-9}\\ \\text{s}$ (one metre in $\\frac{1}{299792458}\\ \\text{s}$).', 'The pulse duration matches: $3.34\\ \\text{ns} = 3.34 \\times 10^{-9}\\ \\text{s}$.', 'Hence light travels almost exactly $1\\ \\text{m}$ in the pulse — the metre definition running backwards.'], answer: 'About 1 m' },
        { q: 'Convert water\u2019s density $1000\\ \\text{kg/m}^3$ into grams per cubic centimetre.', solution: ['Mass leg: $1000\\ \\text{kg} \\times 1000 = 10^{6}\\ \\text{g}$.', 'Volume leg: $1\\ \\text{m}^3 = (100\\ \\text{cm})^3 = 10^{6}\\ \\text{cm}^3$.', 'Hence $\\frac{10^{6}\\ \\text{g}}{10^{6}\\ \\text{cm}^3} = 1\\ \\text{g/cm}^3$ — the familiar chemistry value, rederived.'], answer: '$1\\ \\text{g/cm}^3$' },
      ] },
      { level: 'L4', questions: [
        { q: 'Using the factor-label method, convert 100 km/h into m/s and state whether the result is exact.', solution: ['Chain the bridges: $\\frac{100 \\times 1000\\ \\text{m}}{3600\\ \\text{s}}$.', 'Check the arithmetic: $\\frac{100{,}000}{3600} = \\frac{1000}{36} = 27.778...$ — a repeating decimal.', 'The bridges (1000 m/km, 3600 s/h) are exact, so the conversion chain is exact; the decimal merely does not terminate.', 'Hence $100\\ \\text{km/h} = 27.\\overline{7}\\ \\text{m/s}$ — exact in form, rounded in display.'], answer: '$1000/36 = 27.\\overline{7}\\ \\text{m/s}$ (exact chain, rounded display)' },
        { q: 'Express the electron mass 9.109e-31 kg in yoctograms.', solution: ['Kilograms to grams: $9.109 \\\\times 10^{-31} \\times 10^{3} = 9.109 \\\\times 10^{-28}\\ \\text{g}$.', 'One yoctogram is $10^{-24}\\ \\text{g}$: divide $\\frac{9.109 \\\\times 10^{-28}}{10^{-24}} = 9.109 \\\\times 10^{-4}$.', 'Hence the electron is about $0.000911\\ \\text{yg}$ — five decades below the smallest named prefix rung\\u2019s comfort.'], answer: '$9.109 \\times 10^{-4}$ yoctograms' },
        { q: 'A highway sign reads 80 km/h. A radar gun reads the same car as 22.2 m/s. Reconcile the two readings with the 3.6 shortcut.', solution: ['Derive the shortcut: $1\\ \\text{km/h} = \\frac{1000}{3600}\\ \\text{m/s} = \\frac{1}{3.6}\\ \\text{m/s}$.', 'Apply it: $80 \\div 3.6 = 22.222...\\ \\text{m/s}$.', 'Hence the radar\u2019s 22.2 m/s is the same speed rounded to one decimal — both readings are the one honest chain.'], answer: '$80\\ \\text{km/h} = 22.\\overline{2}\\ \\text{m/s}$; the radar display rounds it' },
        { q: 'Derive the 3.6 shortcut from the exact bridges and use it to check 90 km/h.', solution: ['Bridges: $1\\ \\text{km} = 1000\\ \\text{m}$ (exact) and $1\\ \\text{h} = 3600\\ \\text{s}$ (exact).', 'So, $1\\ \\text{km/h} = \\frac{1000}{3600}\\ \\text{m/s} = \\frac{1}{3.6}\\ \\text{m/s}$ exactly.', 'Check: $90 \\div 3.6 = 25\\ \\text{m/s}$ — and the chain agrees: $\\frac{90 \\times 1000}{3600} = 25$.', 'Hence the shortcut is the chain compressed, exact because its bridges are exact.'], answer: '$90\\ \\text{km/h} = 25\\ \\text{m/s}$ exactly' },
      ] },
      { level: 'L5', questions: [
        { q: 'Light travels 1 m in 3.335641e-9 s. How far does light travel in 1 microsecond?', solution: ['Distance = speed x time: $299{,}792{,}458 \\times 10^{-6}\\ \\text{m}$.', 'Check: $299{,}792{,}458 \\times 0.000001 = 299.792458$.', 'Hence about $299.79\\ \\text{m}$ — light crosses three football fields in a microsecond.'], answer: '299.792458 m', figures: [{ caption: 'Light in a microsecond: the 299.792458 m journey on a school-scale map', svg: pf2Svg(520, 190, 'Light travels 299.792458 m in one microsecond', [
        pf2Line(40, 140, 480, 140, c2.sep, 2),
        pf2Box(40, 118, 120, 44, c2.paper, c2.tealInk, 6),
        pf2Txt(100, 145, 'start 0 m', 12, c2.ink, 'middle'),
        pf2Box(360, 118, 120, 44, c2.panel2, c2.amber, 6),
        pf2Txt(420, 145, '299.792458 m', 11.5, c2.amber, 'middle'),
        pf2Arrow(160, 140, 360, 140, c2.mid, 1.8),
        pf2Txt(260, 128, '1 microsecond of flight', 11.5, c2.tealInk, 'middle'),
        pf2Txt(260, 170, 'three football fields per microsecond', 11, c2.ink, 'middle'),
      ]) }] },
        { q: 'Show from the 2019 definitions that the kilogram needs no object, and name the two instruments that realize it.', solution: ['The second is fixed by cesium ($\\Delta\\nu_{\\mathrm{Cs}} = 9{,}192{,}631{,}770\\ \\text{Hz}$) and the metre by light ($c = 299{,}792{,}458\\ \\text{m/s}$).', 'The Planck constant $h = 6.62607015 \\\\times 10^{-34}\\ \\text{J}\\\\cdot\\\\text{s}$ is fixed exactly; its unit decomposes into $\\\\text{kg}\\\\cdot\\\\text{m}^2\\\\cdot\\\\text{s}^{-1}$.', 'So, with m and s already defined, fixing h defines the kilogram algebraically.', 'Hence the realization instruments are the Kibble balance (mass from electrical measurements traceable to h and e) and the silicon sphere (mass from atom counting traceable to NA).'], answer: 'kg defined via fixed h; realized by Kibble balance or silicon sphere', figures: [{ caption: 'The realization map: fixed h plus fixed m and s define the kilogram, realized two ways', svg: pf2Svg(540, 200, 'How the fixed Planck constant defines the kilogram', [
        pf2Box(30, 60, 150, 44, c2.panel, c2.tealInk, 6),
        pf2Txt(105, 87, 'cesium -> second', 12, c2.ink, 'middle'),
        pf2Box(30, 116, 150, 44, c2.paper, c2.tealInk, 6),
        pf2Txt(105, 143, 'light -> metre', 12, c2.ink, 'middle'),
        pf2Box(230, 88, 150, 44, c2.panel2, c2.amber, 6),
        pf2Txt(305, 115, 'h fixed exactly', 12, c2.amber, 'middle'),
        pf2Arrow(180, 82, 230, 100, c2.mid, 2),
        pf2Arrow(180, 138, 230, 120, c2.mid, 2),
        pf2Arrow(380, 110, 430, 110, c2.mid, 2),
        pf2Box(430, 88, 80, 44, c2.panel, c2.tealInk, 6),
        pf2Txt(470, 115, 'kg', 16, c2.tealInk, 'middle', '700'),
        pf2Txt(270, 178, 'realized by Kibble balance or silicon sphere', 11, c2.ink, 'middle'),
      ]) }] },
        { q: 'The old kilogram drifted relative to its copies. Explain why that drift threatened science even though no experiment\u2019s numbers visibly changed.', solution: ['The cylinder was the definition: whatever it weighed WAS one kilogram, exactly.', 'Its copies drifted from it by tens of micrograms — but with no independent referee, nobody could say which side moved.', 'So, every calibrated balance on Earth inherited an unknown uncertainty from the top of its calibration chain.', 'Hence fixing h replaced the uncheckable object with a checkable constant: drift became measurable, and therefore correctable, everywhere.'], answer: 'The object was its own referee; constants provide an external one' },
      ] },
      { level: 'L6', questions: [
        { q: 'A student claims: \u201csince 1 mg = 10^-3 g, therefore 1 mg = 10^-3 kg.\u201d Diagnose and repair the claim using the kilogram trap.', solution: ['The gram step is right: $1\\ \\text{mg} = 10^{-3}\\ \\text{g}$.', 'The kilogram step doubles the prefix: $1\\ \\text{kg} = 1000\\ \\text{g} = 10^{3}\\ \\text{g}$, not $1\\ \\text{g}$.', 'So, chain honestly: $1\\ \\text{mg} = 10^{-3}\\ \\text{g} = 10^{-6}\\ \\text{kg}$.', 'Hence the student\\u2019s claim is off by $10^{3}$ — the kilogram carries a built-in prefix, the only base unit that does.'], answer: '$1\\ \\text{mg} = 10^{-6}\\ \\text{kg}$ (the kilo in kilogram is a real prefix)' },
        { q: 'Argue why the 2019 revision makes the SI immune to loss, using the seven constants as premises.', solution: ['Premise: all seven defining constants have exact numerical values fixed by convention.', 'Premise: constants of nature are realizable anywhere light, cesium, or counted atoms exist — no vault holds them.', 'So, any laboratory on any continent can realize any SI unit by measuring the constants against its own instruments.', 'Hence the system cannot be lost, worn, or drifted: the 2019 architecture is a procedure, not a possession — the deepest possible answer to the Sevres problem. Loss, wear and drift became categories of the past: the units now live in the constants, and the constants live everywhere.'], answer: 'Constants are everywhere realizable; objects were losable — the SI is now a procedure' },
      ] },
    ] },
  ],
}


/* ================================================================== */
/* lesson 1.3 — from docs/research/pf-ch01-wip/part-pf103.ts            */
/* ================================================================== */

const c3 = { ink: '#166534', mid: '#65a30d', teal: '#0d9488', tealInk: '#0f766e', amber: '#d97706', orange: '#ea580c', red: '#dc2626', green: '#16a34a', panel: '#fef3c7', panel2: '#ffedd5', sep: '#fcd34d', faint: '#5eead4', white: '#ffffff', paper: '#fffdf5' }
const f3 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

const pf3Svg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${Array.isArray(body) ? body.join('') : body}</svg>`
const pf3Txt = (x: number, y: number, s: string, size = 13, color = c3.ink, anchor = 'middle', weight = '600'): string =>
  `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${x}" y="${y}" font-family="${f3}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const pf3Line = (x1: number, y1: number, x2: number, y2: number, color = c3.ink, w = 1.8, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const pf3Box = (x: number, y: number, w: number, h: number, fill: string, stroke: string, r = 8): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`
const pf3Circle = (cx: number, cy: number, r: number, fill: string, stroke = 'none', sw = 0): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${stroke !== 'none' ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
const pf3Arrow = (x1: number, y1: number, x2: number, y2: number, color = c3.ink, w = 1.8): string =>
  pf3Line(x1, y1, x2, y2, color, w) + `<circle cx="${x2}" cy="${y2}" r="3.5" fill="${color}"/>`

export const lessonPf103: Lesson = {
  id: 'pf-estimation-and-order-of-magnitude',
  number: '1.3',
  title: 'Estimation and Order of Magnitude',
  concepts: ['estimation', 'order of magnitude', 'powers of ten', 'Fermi problem', 'light-year', 'parsec', 'Eratosthenes', 'astronomical distances'],
  objectives: [
    'Round any quantity to the nearest power of ten and state its order of magnitude',
    'Multiply and divide powers of ten with the exponent rules and use them on astronomical distances',
    'Derive the light-year, the astronomical unit and the parsec from exact definitions',
    'Reproduce the Eratosthenes shadow measurement as a chain of ratios',
    'Solve a Fermi problem by splitting it into factors whose product lands within an order of magnitude',
  ],
  prerequisites: ['pf-the-si-system'],
  sources: ['hrw-fop-measurement', 'ncert-keph101-units'],
  blocks: [
    { kind: 'heading', text: 'The Estimation Habit' },
    { kind: 'para', text: 'Physics rewards a habit that costs nothing and repays daily: before any careful measurement, ask how big the answer should be in round powers of ten. Is the length nearer a metre, a kilometre or a thousand kilometres? Is the time nearer a millisecond, a second or an hour? This first rough pass is called estimation, and its currency is the order of magnitude — a factor of ten. Two quantities that differ by less than one order of magnitude are, for the purposes of the rough pass, the same size; two that differ by three orders differ a thousandfold. The vocabulary sounds modest, but it is the fastest error trap in the subject: a calculation that predicts a car travelling at $10^{6}\\ \\text{m/s}$ has not made a small mistake — it has made an order-of-magnitude mistake, and the habit catches it before anyone believes the digits.' },
    { kind: 'para', text: 'The habit has a precise form. Strip every number down to its nearest power of ten — 47,000 becomes $10^{5}$-ish, 0.0027 becomes $10^{-3}$-ish — and carry only those coarse values through the reasoning. If the coarse chain lands near the answer the detailed calculation produces, the detailed calculation is probably sound; if the coarse chain lands three decades away, something in the detailed work is broken and the digits are not worth reading. Professional physicists run this double bookkeeping on every serious result, and the best of them do it in their heads before the computer finishes booting. The skill is learnable, and this lesson builds it in three moves: the arithmetic of powers of ten, the astronomical distance ladder, and the Fermi problems that chain many rough factors into one honest estimate.' },
    { kind: 'para', text: 'Why does such a coarse tool deserve a whole lesson in a measurement chapter? Because estimation is measurement\u2019s quality control. Lesson 1.1 defined physics by what it measures; lesson 1.2 gave every measurement a shared ruler. But a ruler in careless hands produces confident nonsense, and the nonsense is hardest to see when it arrives with eight significant figures. Estimation supplies the sanity perimeter around every careful number: the detailed result must land inside the perimeter or explain itself. The habit also earns its keep when no measurement is possible at all — the size of a molecule before X-ray crystallography, the number of piano tuners in a city, the distance to a star too far for parallax. In all of these, a disciplined chain of rough factors is the only instrument available, and it works astonishingly well.' },
    { kind: 'para', text: 'One piece of vocabulary before the machinery. When physicists say a value is of order $10^{11}$, they mean its size sits nearer $10^{11}$ than $10^{10}$ or $10^{12}$ — and they often write that claim with the tilde, $\\sim 10^{11}$. The boundary between adjacent decades sits at the square root of ten, about 3.16: a value like 3.0 belongs to the decade below, a value like 3.2 to the decade above. That convention sounds fussy until you notice it is the honest midpoint rule — rounding 4 to $10^{1}$ and 3 to $10^{0}$ treats both fairly. Every ladder in this book, from the length ladder of lesson 1.1 to the distance ladder below, is read with exactly this rule.' },
    { kind: 'para', text: 'One more habit belongs here because it costs nothing: reading other people\u2019s numbers with the same ladder. Any claimed quantity can be sanity-laddered in seconds — place it between two rungs, ask whether the placement embarrasses the claim, and only then attend to its digits. A report of a drone cruising at thirty kilometres altitude places itself five decades above a human and well above the passenger jets it supposedly shares the sky with, embarrassing enough to check before repeating. This referee work is estimation\u2019s quiet daily job, and it needs nothing but the ladder and the honesty to use it.' },
    { kind: 'para', text: 'A useful drill grounds the habit in familiar territory. The mass of a person is of order $10^{2}\\ \\text{kg}$; Earth\u2019s mass nearer $10^{25}$ than any other decade; the heartbeats in a lifetime of order $10^{9}$. Building this private library of calibrated rungs \u2014 a person, a car, a city block, a day, a lifetime \u2014 is what makes estimation fast: every Fermi factor is borrowed from such a rung. When the library is stocked, the chain of the piano-tuner problem below is not invention but recall \u2014 2.5 people per household, one piano in ten, four tunings a day. The drill costs an afternoon and pays for itself every time a calculator result needs a referee.' },
    { kind: 'callout', tone: 'insight', title: 'Why powers of ten, not percentages', text: 'Human intuition handles differences reasonably well and ratios badly. Estimation in orders of magnitude replaces ratio-judgement with counting: each factor of ten is one rung, and rungs can be counted on fingers. A proton and an atom differ by five rungs; a city and a continent by about two. The counting habit survives where percentage intuition fails — nobody feels that a bacterium is a thousand times smaller than a sand grain, but everybody can count three rungs on a ladder diagram.' },
    { kind: 'terms', items: [
      { term: 'Estimation', def: 'The craft of obtaining an approximate answer from rounded, order-of-magnitude reasoning before or instead of a precise measurement.' },
      { term: 'Sanity perimeter', def: 'The order-of-magnitude range inside which a detailed result must land to be believed; the estimate\u2019s role in quality control.' },
      { term: 'Order of magnitude', def: 'A factor of ten; two quantities differ by n orders of magnitude when their ratio is about $10^{n}$.' },
      { term: 'Fermi problem', def: 'An estimate built by chaining many individually rough factors, named for Enrico Fermi; the classic test of estimation craft.' },
      { term: 'Light-year', def: 'The distance light travels in one Julian year, $9.4607 \\times 10^{15}\\ \\text{m}$ — a distance unit, despite its name.' },
      { term: 'Astronomical unit', def: 'The mean Earth-Sun distance, defined since 2012 as exactly $149{,}597{,}870{,}700\\ \\text{m}$.' },
      { term: 'Parsec', def: 'The distance at which one astronomical unit subtends an angle of one arcsecond, $3.0857 \\times 10^{16}\\ \\text{m}$, about 3.26 light-years.' },
    ] },

    { kind: 'heading', text: 'Powers of Ten Arithmetic' },
    { kind: 'para', text: 'Estimation is fast because powers of ten turn multiplication into addition. A number written as $a \\times 10^{m}$ carries two separable parts: the mantissa $a$, a value between 1 and 10, and the exponent $m$, which counts decades. Multiply two such numbers and the mantissas multiply while the exponents add: $(a \\times 10^{m})(b \\times 10^{n}) = (ab) \\times 10^{m+n}$. Divide and the exponents subtract. Square a number and the exponent doubles. Every operation of arithmetic becomes an operation on small integers, and small integers can be handled while walking to the bus stop.' },
    { kind: 'para', text: 'A worked flick of the fingers shows the speed. The product $(4 \\times 10^{6}) \\times (2 \\times 10^{3})$ has mantissa $4 \\times 2 = 8$ and exponent $6 + 3 = 9$, so the answer is $8 \\times 10^{9}$ — no paper needed. The quotient $\\frac{9.4607 \\times 10^{15}}{1.496 \\times 10^{11}}$ has mantissa $\\frac{9.4607}{1.496} \\approx 6.3$ and exponent $15 - 11 = 4$, so about $6.3 \\times 10^{4}$: a light-year is roughly sixty-three thousand astronomical units. Notice how the mantissa arithmetic stayed inside single digits throughout; that is the design of scientific notation, and it is why the form is worth insisting on in every estimate this book performs.' },
    { kind: 'para', text: 'Division and squaring complete the toolkit, and both are the same exponent bookkeeping. The quotient $\\frac{10^{15}}{10^{11}}$ subtracts exponents; a square doubles them; a square root halves them, which is why square roots land halfway down a decade \u2014 the same $\\sqrt{10} \\approx 3.16$ midpoint that settles decade membership. One warning keeps the arithmetic safe: the mantissa ledger and the exponent ledger are separate bookkeeping. When a mantissa product lands outside the range 1 to 10, re-normalize by moving one factor of ten between the ledgers \u2014 from mantissa to exponent or back \u2014 exactly as the exercises practice. Nothing about the transfer changes the value; it only restores the standard form in which comparisons stay honest.' },
    { kind: 'para', text: 'The same ledger runs downward, and the exponents go negative without any change of rule. Divide the Moon\u2019s rung by a thousand and the exponent drops by three: $\\frac{3.844 \\times 10^{8}}{10^{3}} = 3.844 \\times 10^{5}$, roughly the width of a large country. Drop five more decades and the metre has become a micrometre, the scale of cells; five below that, atomic sizes. The point of the drill is that there is no separate small-number arithmetic to learn \u2014 the mantissa carries the digits, the exponent carries the size, and negative exponents are just decades counted downward. Estimation across the whole length ladder of lesson 1.1 is one ledger with sixty pages, and this lesson\u2019s rules turn every page with a single subtraction or addition.' },
    { kind: 'derivation', title: 'The product rule for powers of ten', statement: 'Multiplying two scientific-notation values multiplies their mantissas and adds their exponents, which is the entire engine of estimation arithmetic.', steps: [
      { label: 'Write both factors in separated form', formula: 'a \\times 10^{m} \\quad \\text{and} \\quad b \\times 10^{n}', explanation: 'The mantissas a and b sit between 1 and 10; the exponents m and n count decades.' },
      { label: 'Group mantissas and exponents', formula: '(a \\times 10^{m})(b \\times 10^{n}) = (a \\cdot b) \\times (10^{m} \\cdot 10^{n})', explanation: 'Multiplication commutes, so the powers of ten can be gathered in one place.' },
      { label: 'Add the exponents', formula: '(a \\cdot b) \\times 10^{m+n}', explanation: 'Ten copies of itself m times, then n times more, is ten to the m+n — the entire engine of estimation arithmetic.' },
    ], result: 'The product of $a \\times 10^{m}$ and $b \\times 10^{n}$ is $(ab) \\times 10^{m+n}$ — mantissas multiply, exponents add, and if $ab$ exceeds 10 one factor of ten re-normalizes into the exponent.' },
    { kind: 'para', text: 'The rule earns its keep most visibly when chains grow long. A Fermi estimate multiplies six or eight factors, and with plain numbers the rounding errors of each factor pile up into an unreadable product. With powers of ten, each factor contributes its exponent to a running total, and the running total is the answer\u2019s order of magnitude — visible at every intermediate step, not only at the end. If the running total drifts into an implausible decade mid-chain, the faulty factor announces itself immediately. This transparency is why the professional form of every Fermi problem below is a column of exponents, summed at the bottom like a ledger.' },

    { kind: 'heading', text: 'Measuring the Solar System' },
    { kind: 'para', text: 'Astronomy is where estimation arithmetic stops being a classroom trick and becomes the daily language, because the distances involved defeat every ordinary unit. The Earth-Moon distance is $384{,}400\\ \\text{km}$ — the farthest humans have travelled, and the only rung of the ladder directly measured by round-trip laser ranging: retroreflectors left on the Moon return the light of pulses sent from Earth, and the round-trip time gives the distance to centimetres. The Earth-Sun distance is a thousand times larger, and rather than write its eleven-digit metre count astronomers gave it a name and then, in 2012, made the name exact: the astronomical unit is defined as precisely $149{,}597{,}870{,}700\\ \\text{m}$. An exact definition is not a measurement — it is a convention, fixed so that every orbit calculation in the solar system shares one ruler.' },
    { kind: 'para', text: 'Beyond the solar system the astronomical unit itself becomes too small to be convenient, and two larger rungs take over: the light-year and the parsec. Both are distances, though the light-year\u2019s name smuggles in a time — the unit is the distance light covers in one year, which packages a huge number into a memorable phrase. The table below pins the four rungs every later chapter will use. Learn them as a ladder, not as four unrelated constants: each rung is roughly a factor of $10^{3.5}$ to $10^{4}$ above the last, and knowing the ladder lets you place any astronomical claim within a decade before you check it.' },
    { kind: 'table', caption: 'The astronomical distance ladder: four rungs from the Moon to the stars.', head: ['Rung', 'Value', 'In words'], rows: [
      ['Earth to Moon', '384,400 km', 'the round-trip laser rung'],
      ['Earth to Sun (1 AU)', '149,597,870,700 m (exact)', 'the solar-system ruler'],
      ['One light-year', '9.4607e15 m', 'light\u2019s Julian year of travel'],
      ['One parsec', '3.0857e16 m = 3.26 ly', 'the parallax rung'],
    ] },
    { kind: 'para', text: 'Rungs between the named ones keep the ladder honest at mid-scale. The Moon at $3.844 \\times 10^{8}\\ \\text{m}$ and the Sun at $1.496 \\times 10^{11}\\ \\text{m}$ are three decades apart, and everything the space age has touched sits between them: low Earth satellites about a decade above the Moon\u2019s rung, planetary probes two or three. When a report quotes an asteroid\u2019s distance, the first move is to place it on this ladder \u2014 inside the solar system or beyond it, nearer the Moon\u2019s rung or the Sun\u2019s. The placement takes seconds and usually settles whether the claim is plausible before any digit is checked.' },
    { kind: 'para', text: 'The AU\u2019s exact status is recent, and the history teaches the difference between a measured value and a defined one. For centuries the Earth-Sun distance was genuinely measured \u2014 first from parallax arguments, then from the transits of Venus, then from radar ranging once radio pulses could be bounced off the inner planets and timed. Each generation\u2019s measurement tightened the number but kept it a measurement, with an uncertainty. The 2012 definition froze the best measured value into a convention: the AU can never be re-measured because it can no longer be wrong. Every later refinement of instruments refines something else \u2014 and that distinction between the measured and the defined is one of the chapter\u2019s quiet lessons, rehearsed here on the ladder\u2019s most familiar rung.' },
    { kind: 'callout', tone: 'definition', title: 'Parsec, stated once and for all', text: 'The parsec is the distance from which a length of one astronomical unit, held perpendicular to the line of sight, subtends an angle of one arcsecond — one sixtieth of one sixtieth of a degree. Its name contracts parallax of one arcsecond. Numerically $1\\ \\text{pc} = 3.0857 \\times 10^{16}\\ \\text{m} \\approx 3.26$ light-years. Professional astronomers quote stellar distances in parsecs; the light-year is the popular rung of the same ladder.' },

    { kind: 'heading', text: 'The Light-Year, Derived Honestly' },
    { kind: 'para', text: 'The light-year deserves a full derivation rather than a declaration, because its value is the first genuinely computable rung of the ladder — built from two exact definitions and one multiplication. The speed of light is exact by the 2019 SI: $c = 299{,}792{,}458\\ \\text{m/s}$, the defining constant of the metre. The Julian year is exact by convention in astronomy: $365.25 \\times 86{,}400\\ \\text{s} = 31{,}557{,}600\\ \\text{s}$, the 365-day year plus the quarter-day that leap years redistribute. Multiply the two exact values and the light-year falls out with no measurement anywhere in the chain.' },
    { kind: 'derivation', title: 'One light-year from exact definitions', statement: 'The light-year is the distance light covers in one Julian year, so its value follows from multiplying the exact speed of light by the exact Julian year — no measurement enters the chain.', steps: [
      { label: 'The exact speed', formula: 'c = 299{,}792{,}458\\ \\text{m/s}', explanation: 'The 2019 SI defines the metre through this exact value, so no experimental uncertainty hides in it.' },
      { label: 'The exact year', formula: '1\\ \\text{Julian year} = 365.25 \\times 86{,}400\\ \\text{s} = 31{,}557{,}600\\ \\text{s}', explanation: 'The Julian year is the astronomer\u2019s convention of 365.25 days — the calendar\u2019s leap-day debt paid in advance.' },
      { label: 'Multiply', formula: '1\\ \\text{ly} = 299{,}792{,}458 \\times 31{,}557{,}600\\ \\text{m} = 9.4607304725808 \\times 10^{15}\\ \\text{m}', explanation: 'The product is exact, but book prose rounds it honestly to $9.4607 \\times 10^{15}\\ \\text{m}$ — five significant figures are already beyond any need.' },
    ], result: 'One light-year is $9.4607 \\times 10^{15}\\ \\text{m}$ (exact product, honestly rounded to five figures).' },
    { kind: 'para', text: 'Two habits hide inside that derivation. First, exact times exact is still exact: nothing in the chain was measured, so the eleven-digit product carries no error bars, and the rounding to $9.4607 \\times 10^{15}\\ \\text{m}$ is a courtesy to the reader, not an admission of doubt. Second, the result lands where estimation said it must: light crosses one astronomical unit in about 499 seconds — eight minutes and a breath — and a year holds about 63,241 of those crossings. An estimate done in the head (500 seconds, 60,000 crossings, order $10^{4}$ times $10^{11}$ metres) pins the same decade as the exact product. The derivation and the estimate agree, and that agreement is what a sanity perimeter looks like in practice.' },

    { kind: 'para', text: 'The jump from the solar system to the stars shows why the ladder needs its bigger rungs at all. Light crosses the Sun-to-Earth gap in about eight minutes but needs more than four years to reach the nearest stars beyond the Sun, and the jump from those stars to the galaxy\u2019s far side is several more decades of light-years. In astronomical units the same distances would be unreadable: the nearest star sits about a quarter of a million AU out, and the galaxy\u2019s span about six billion. The light-year compresses both into speakable numbers \u2014 which is precisely what a good unit does.' },

    { kind: 'heading', text: 'The Parsec Bridge' },
    { kind: 'para', text: 'The parsec is built from geometry rather than travel time. Hold a ruler of length one astronomical unit perpendicular to your line of sight and slide it outward until the ruler appears one arcsecond wide — the distance at which that happens is one parsec. The whole definition lives in one small-angle triangle: the angle is $1$ arcsecond $= \\frac{\\pi}{648000}\\ \\text{rad} \\approx 4.8481 \\times 10^{-6}\\ \\text{rad}$, the opposite side is 1 AU, and the distance is the side adjacent to that tiny angle. Small-angle arithmetic then hands over the rung directly.' },
    { kind: 'derivation', title: 'One parsec from one arcsecond', statement: 'The parsec is defined by a small-angle triangle: a one-AU ruler seen from a distance subtends one arcsecond, and the small-angle relation converts that angle into a distance.', steps: [
      { label: 'Convert the angle to radians', formula: '1\\ \\text{arcsec} = \\frac{\\pi}{180 \\times 3600}\\ \\text{rad} = \\frac{\\pi}{648000}\\ \\text{rad} \\approx 4.8481 \\times 10^{-6}\\ \\text{rad}', explanation: 'One degree is 3,600 arcseconds; a full turn is 648,000 of them.' },
      { label: 'Apply the small-angle relation', formula: 's = r\\,\\theta \\quad \\Rightarrow \\quad r = \\frac{1\\ \\text{AU}}{\\theta} = \\frac{1.495978707 \\times 10^{11}\\ \\text{m}}{4.8481 \\times 10^{-6}}', explanation: 'For angles this small, arc length and straight distance differ by less than a part in $10^{12}$ — irrelevant at five significant figures.' },
      { label: 'Evaluate', formula: '1\\ \\text{pc} = 3.0857 \\times 10^{16}\\ \\text{m} = 3.2616\\ \\text{ly} \\approx 3.26\\ \\text{ly}', explanation: 'Dividing by the light-year: $\\frac{3.0857 \\times 10^{16}}{9.4607 \\times 10^{15}} = 3.2616$ — the parsec sits 3.26 rungs-of-light-years out.' },
    ], result: 'One parsec is $3.0857 \\times 10^{16}\\ \\text{m}$, about 3.26 light-years — the parallax rung of the ladder.' },
    { kind: 'figure', caption: 'The distance ladder beyond the solar system: four rungs on a logarithmic axis, with the parsec bridging the gap between the Sun\u2019s neighborhood and the light-year.', svg: pf3Svg(680, 340, 'Distance ladder from Earth-Moon to the Milky Way with the parsec bridge', [
      pf3Txt(340, 26, 'The Astronomical Distance Ladder', 16, c3.tealInk, 'middle', '700'),
      pf3Txt(340, 46, 'each rung about 3.5 to 4 decades above the last', 11.5, c3.ink, 'middle'),
      pf3Line(60, 300, 640, 300, c3.sep, 2),
      pf3Box(48, 170, 130, 44, c3.paper, c3.tealInk, 7),
      pf3Txt(113, 188, 'Earth to Moon', 12.5, c3.ink, 'middle', '700'),
      pf3Txt(113, 205, '3.844e8 m', 12, c3.tealInk, 'middle'),
      pf3Box(212, 170, 130, 44, c3.panel, c3.tealInk, 7),
      pf3Txt(277, 188, 'One AU', 12.5, c3.ink, 'middle', '700'),
      pf3Txt(277, 205, '1.496e11 m', 12, c3.tealInk, 'middle'),
      pf3Box(408, 170, 130, 44, c3.paper, c3.tealInk, 7),
      pf3Txt(473, 188, 'One light-year', 12.5, c3.ink, 'middle', '700'),
      pf3Txt(473, 205, '9.4607e15 m', 12, c3.tealInk, 'middle'),
      pf3Box(560, 170, 110, 44, c3.panel, c3.tealInk, 7),
      pf3Txt(615, 188, 'Milky Way', 12.5, c3.ink, 'middle', '700'),
      pf3Txt(615, 205, '9.4607e20 m', 12, c3.tealInk, 'middle'),
      pf3Arrow(178, 192, 212, 192, c3.mid, 1.8),
      pf3Txt(195, 180, 'x 3.9e2', 10.5, c3.ink, 'middle'),
      pf3Arrow(342, 192, 408, 192, c3.mid, 1.8),
      pf3Txt(375, 180, 'x 6.3e4', 10.5, c3.ink, 'middle'),
      pf3Arrow(538, 192, 560, 192, c3.mid, 1.8),
      pf3Txt(549, 180, 'x 1e5', 10.5, c3.ink, 'middle'),
      pf3Box(432, 92, 200, 40, c3.panel2, c3.amber, 7),
      pf3Txt(532, 108, 'parsec bridge', 12, c3.amber, 'middle', '700'),
      pf3Txt(532, 124, '1 pc = 3.0857e16 m = 3.26 ly', 11, c3.amber, 'middle'),
      pf3Line(473, 132, 473, 170, c3.amber, 2, '5 4'),
      pf3Line(532, 132, 532, 214, c3.amber, 1.5, '3 4'),
      pf3Txt(340, 326, 'the parsec sits between the AU and the light-year — 206,265 AU, but only 3.26 ly', 11.5, c3.tealInk, 'middle'),
    ]) },
    { kind: 'para', text: 'The bridge explains a puzzle that confuses every first reader: the parsec is 206,265 times larger than the astronomical unit, yet only 3.26 times larger than the light-year. Both statements are true because the light-year itself is about 63,241 AU. The ladder\u2019s rungs are not evenly spaced in factors — the AU-to-parsec jump is $2 \\times 10^{5}$ while the parsec-to-light-year jump is 3.26 — and the honest response is simply to keep the numbers pinned, as the table above does. In the distance estimate that closes this lesson\u2019s exercises you will hop this ladder in both directions, and the arithmetic of powers of ten is what makes the hops safe.' },

    { kind: 'para', text: 'Why astronomers keep two big rungs instead of one is a story of instruments. The parsec is native to parallax measurement: divide one arcsecond of measured parallax into 1 AU and the distance in parsecs falls out with no unit conversion \u2014 the instrument\u2019s own language. The light-year is native to light travel: divide a journey time by a year and the distance in light-years falls out. Both rungs are honest and pinned, and converting between them is one division by 3.26. When a source quotes one and your working uses the other, convert once at the start and keep the ladder single-valued for the rest of the estimate.' },

    { kind: 'heading', text: 'Eratosthenes: The First Great Estimate' },
    { kind: 'para', text: 'The oldest celebrated estimate in physics is also the purest demonstration of the craft, and it measured the entire planet with a stick\u2019s shadow. Around 240 BCE, Eratosthenes — the librarian of Alexandria — read that at noon on the summer solstice in Syene (modern Aswan), the Sun lit the bottom of a deep well: the Sun stood exactly overhead, with no shadow at all. In Alexandria the same noon cast a shadow: a vertical pillar tilted $7.2^{\\circ}$ from the Sun\u2019s rays, a shadow angle measurable with a gnomon and a protractor\u2019s ancestor. Two cities, one noon, one angle — and the geometry of circles did the rest.' },
    { kind: 'para', text: 'The key insight is that the two cities are close together compared with the Earth\u2019s size, so the Sun\u2019s rays arriving at both are, to excellent accuracy, parallel. Overhead at Syene but tilted $7.2^{\\circ}$ at Alexandria means the angle between the two cities\u2019 directions from Earth\u2019s centre — the central angle of the arc between them — is itself $7.2^{\\circ}$. And $7.2^{\\circ}$ is a suspiciously convenient fraction: $\\frac{360^{\\circ}}{7.2^{\\circ}} = 50$, so the full circle holds exactly fifty of the Alexandria-to-Syene arcs. Measure one arc, multiply by fifty, and the whole circumference is known.' },
    { kind: 'para', text: 'The arc distance came from caravan travel time: camel caravans needed about fifty days to walk the route, at a pace that surveyors of the era put near 100 stadia per day, giving 5,000 stadia between the cities. Eratosthenes therefore announced the Earth\u2019s circumference as $50 \\times 5{,}000 = 250{,}000$ stadia. The stadion was a Greek unit of length, and its exact modern value depends on which local stadion his sources used; the classical reconstruction takes about 157.5 m, which turns the announcement into $250{,}000 \\times 157.5\\ \\text{m} = 39{,}375\\ \\text{km}$. Earth\u2019s modern equatorial circumference is $40{,}075\\ \\text{km}$, so the shortfall is $\\frac{40{,}075 - 39{,}375}{40{,}075} \\approx 1.7\\%$ — a stick, a well, and a two-millennium-young planet measured to within a percent and a half.' },
    { kind: 'para', text: 'The measurement\u2019s genius is what it did not need. No ruler long enough to span the two cities, no clock, no instrument beyond a shadow-casting pillar and a well: the parallel-ray assumption and the circle\u2019s fifty-fold division did the heavy lifting. The structure \u2014 one local angle, one arc distance, one circle relation \u2014 is the template for every indirect measurement this book performs, including the tool-kit lesson coming next. When lesson 1.4 measures a tree\u2019s height from its shadow it will run Eratosthenes\u2019 chain on a backyard scale, and later chapters run the same logic again: place the unknown in a ratio with something measurable.' },
    { kind: 'figure', caption: 'Eratosthenes\u2019 measurement: parallel noon rays, an overhead Sun at Syene, and a 7.2-degree shadow angle at Alexandria that divides the full circle fifty times.', svg: pf3Svg(640, 400, 'Eratosthenes geometry with parallel sun rays and the 7.2 degree shadow angle', [
      pf3Txt(320, 26, 'Two Cities, One Noon, One Angle', 16, c3.tealInk, 'middle', '700'),
      '<defs><clipPath id="pf3erato"><rect x="0" y="0" width="640" height="400"/></clipPath></defs>',
      '<g clip-path="url(#pf3erato)">' + pf3Circle(320, 1080, 810, c3.paper, c3.tealInk, 1.8) + pf3Line(240, 262, 320, 560, c3.mid, 2, '6 5') + pf3Line(470, 244, 320, 560, c3.mid, 2, '6 5') + '</g>',
      pf3Line(240, 271, 240, 60, c3.amber, 2),
      pf3Line(470, 253, 470, 60, c3.amber, 2),
      pf3Arrow(240, 120, 240, 262, c3.amber, 2),
      pf3Arrow(470, 120, 470, 244, c3.amber, 2),
      pf3Txt(238, 106, 'parallel noon rays', 11.5, c3.amber, 'middle'),
      pf3Box(230, 200, 20, 62, c3.panel2, c3.amber, 3),
      pf3Txt(240, 196, 'pillar', 10.5, c3.amber, 'middle'),
      pf3Line(240, 262, 204, 262, c3.ink, 2),
      pf3Txt(212, 280, 'shadow', 10.5, c3.ink, 'middle'),
      pf3Box(455, 236, 30, 18, c3.panel, c3.tealInk, 3),
      pf3Txt(470, 232, 'the well, Sun overhead', 10.5, c3.tealInk, 'middle'),
      pf3Txt(186, 310, 'Alexandria', 12.5, c3.ink, 'middle', '700'),
      pf3Txt(470, 292, 'Syene', 12.5, c3.ink, 'middle', '700'),
      pf3Txt(450, 368, 'Earth\u2019s centre (off-map)', 10.5, c3.mid, 'start'),
      pf3Txt(196, 262, '7.2 deg', 12, c3.orange, 'middle', '700'),
      pf3Txt(320, 340, 'central angle between the cities = 7.2 deg = 360/50', 11.5, c3.orange, 'middle'),
      pf3Arrow(262, 300, 448, 300, c3.tealInk, 1.8),
      pf3Txt(355, 292, '5000 stadia apart', 11.5, c3.tealInk, 'middle'),
      pf3Txt(320, 384, '50 arcs of 7.2 deg close the circle: circumference = 50 x 5000 = 250,000 stadia', 11.5, c3.tealInk, 'middle'),
    ]) },
    { kind: 'para', text: 'A closing observation about the angle itself. The shadow angle was small \u2014 $7.2^{\\circ}$ is one fiftieth of a full turn \u2014 and small angles are where ratio methods are most trustworthy, because the geometry’s corrections shrink faster than the angle itself. That is the same reason the parsec’s one-arcsecond triangle above could treat arc length and straight distance as equal, and the same reason surveyors still measure tall buildings from small ground angles. Big angles carry corrections; small angles carry clean ratios. Eratosthenes\u2019 chain and the parsec’s triangle are the two ends of one honest method, and both live on small angles.' },
    { kind: 'callout', tone: 'historical', title: 'A well, a pillar, and camel days', text: 'The two field instruments of the measurement were humbler than any laboratory: a well at Syene whose bottom lit only when the Sun stood exactly overhead, and a gnomon pillar at Alexandria whose shadow angle carried the whole result. The distance between the cities came from professional camel walkers — the bematists, surveyors trained to count paces at a regulated stride — whose fifty-day figure entered physics as 5,000 stadia. Eratosthenes held the largest library of his era, and the estimate is still celebrated as the first honest number for the size of the Earth.' },
    { kind: 'derivation', title: 'The full chain, from angle to percent', statement: 'Eratosthenes\u2019 measurement is one ratio chain: shadow angle to arc count, arc to circumference, stadia to kilometres, and the honest percent against the modern value.', steps: [
      { label: 'Angle to arc count', formula: '\\frac{360^{\\circ}}{7.2^{\\circ}} = 50', explanation: 'The shadow angle at Alexandria equals the central angle of the city-to-city arc, and fifty of them close the circle.' },
      { label: 'Arc to circumference', formula: '50 \\times 5{,}000\\ \\text{stadia} = 250{,}000\\ \\text{stadia}', explanation: 'The caravan survey supplies the one arc that is actually walked.' },
      { label: 'Stadia to kilometres', formula: '250{,}000 \\times 157.5\\ \\text{m} = 39{,}375\\ \\text{km}', explanation: 'The classical stadion reconstruction; other stadion values shift the answer, which is why the percentage below is quoted to one figure.' },
      { label: 'Compare with the modern value', formula: '\\frac{40{,}075 - 39{,}375}{40{,}075} = 0.0175 \\approx 1.7\\%', explanation: 'Earth\u2019s equatorial circumference is 40,075 km; the ancient chain lands about 1.7 percent short.' },
    ], result: 'Fifty arcs of $7.2^\\circ$ give a circumference of 250,000 stadia \u2248 39,375 km \u2014 about 1.7 percent below the modern 40,075 km.' },

    { kind: 'heading', text: 'The Fermi Craft: Counting the Invisible' },
    { kind: 'para', text: 'The purest sport of estimation is the Fermi problem: a question whose answer cannot be looked up, answered anyway by chaining rough factors until the product lands. Enrico Fermi — the physicist who built the first self-sustaining reactor under a stadium — delighted in questions like how many piano tuners work in a city nobody has surveyed. The point was never the pianos. It was that a large product of uncertain factors is far more reliable than any single factor: errors of two in opposite directions cancel, and even when they stack, the product stays inside a decade. One factor off by $2 \\times$, the next by $\\frac{1}{2} \\times$, and the chain lands home.' },
    { kind: 'para', text: 'The craft has a fixed grammar: split the target quantity into factors you can bound from ordinary experience, estimate each factor to its nearest power of ten (or its mantissa when it matters), and multiply through with the exponent arithmetic of this lesson. Each factor should be defensible — not guessed from nowhere but bracketed by things you genuinely know, such as household sizes, instrument workloads, or how often a piano needs care. The worked example below runs the full grammar on the classic target city of a million people.' },
    { kind: 'para', text: 'Fermi problems reward a sense for which factors matter. In the tuner chain the household size, the piano rate and the tuner workload each shift the answer by their own uncertainty, so all three deserve a defensible bracket; but the number of working days could move only a few percent and need not be argued. A quick sensitivity pass \u2014 ask which factors could plausibly double \u2014 tells you where the estimate\u2019s honesty budget should be spent. That pass is also what separates a Fermi chain from a wish: every factor is either bounded by experience or flagged as the soft spot it is.' },
    { kind: 'terms', items: [
      { term: 'Fermi factor', def: 'One link in a Fermi chain \u2014 a quantity bounded from ordinary experience rather than measured.' },
      { term: 'Soft factor', def: 'The chain link whose uncertainty dominates the answer; the honesty budget is spent pinning it.' },
      { term: 'Sensitivity pass', def: 'The quick audit that asks which factors could plausibly double, locating the chain\u2019s soft factors before the arithmetic.' },
      { term: 'Bracket', def: 'The honest low-to-high range of an estimate, quoted instead of pretend precision.' },
    ] },
    { kind: 'example', title: 'The piano tuners of a million-person city', steps: [
      'Split: tuners wanted per year equals pianos in the city times tunings per piano per year, divided by tunings one tuner performs per year.',
      'Households: 1,000,000 people at 2.5 per household gives $\\frac{1{,}000{,}000}{2.5} = 400{,}000$ households.',
      'Pianos: about 1 household in 10 keeps a piano, so $\\frac{400{,}000}{10} = 40{,}000$ pianos.',
      'Tunings: a kept piano is tuned about once a year, so the city demands about 40,000 tunings per year.',
      'Capacity: one tuner tunes 4 pianos a day for 250 working days, so $4 \\times 250 = 1{,}000$ tunings per tuner per year.',
      'Divide: $\\frac{40{,}000}{1{,}000} = 40$ — the city supports about 40 piano tuners.',
      'Check the chain\u2019s soft spots: the 1-in-10 piano rate and the once-a-year tuning are each rough to a factor of two, and their product lands within an order — exactly the reliability the craft promises.',
    ], answer: 'About 40 piano tuners' },
    { kind: 'callout', tone: 'exam', title: 'What examiners look for in an estimate', text: 'A credit-worthy estimate shows its factor chain explicitly, states each factor\u2019s justification in one clause, keeps the arithmetic in powers of ten, and closes with the answer rounded to one or two significant figures with a unit. An answer with eight digits and no chain earns nothing — the digits are the estimate\u2019s least credible part. When a range is honest, give it: about 40 tuners means the tens digit is meaningful and nothing beyond it is.' },

    { kind: 'heading', text: 'Where Estimation Breaks' },
    { kind: 'para', text: 'Honesty about the tool\u2019s limits is part of the tool. Estimation compounds: a chain of eight factors each uncertain by $2 \\times$ can drift by up to $2^{8} = 256 \\times$ in the worst direction, three decades of bad luck, even though typical chains do far better because errors partially cancel. Chains through exponential growth break worse — populations, epidemics and compound interest double on schedules, and a factor-of-two slip in the doubling time is a factor-of-two slip in every generation of the growth, which no end-of-chain cancelling rescues. And some quantities simply refuse coarse treatment: defined constants, resonance frequencies, safety margins and anything that feeds an exponential are measured, never estimated.' },
    { kind: 'para', text: 'One more failure mode deserves its own sentence: estimating a count is not estimating a value. The tuner problem estimates a count spread across a city, where soft factors average out over many households; estimating a single object\u2019s property \u2014 one bridge\u2019s load limit, one patient\u2019s dose \u2014 has no population to average over, so every factor\u2019s uncertainty lands whole on the one answer. The craft\u2019s honest reply is to widen the stated range: an estimate for the one case quotes the full bracket, never the midpoint dressed in extra digits.' },
    { kind: 'para', text: 'The relationship between estimate and measurement is a loop, not a rivalry. Rough brackets tell the measurer which instrument and which range to reach for; the measurement, when it lands, retires the estimate and calibrates the estimator\u2019s next bracket. Every chapter of this book runs that loop \u2014 an order-of-magnitude expectation first, a pinned value second, and the two compared honestly at the end. When they disagree, the detailed chain goes on trial, and the habit has already paid for itself.' },
    { kind: 'callout', tone: 'warn', title: 'Estimates inform, they never replace measurement', text: 'An estimate has one honest job: to bracket an answer and to catch errors in the detailed work that follows. It cannot substitute for the measurement of a defined constant — the metre is $c$-exact, the astronomical unit is definition-exact, and no chain of rough factors may overwrite them. It cannot certify a safety-critical number, where the worst-case stack of uncertainties is the only case that matters. And it must never be presented with more digits than its factors support: an estimate quoted as 41.7 tuners is not more honest than 40 — it is less true, because it claims certainty the chain never had.' },

    { kind: 'para', text: 'Where does the craft sit in this book\u2019s arc? Chapter 2 will teach the error craft \u2014 significant figures, least counts, the honest arithmetic of uncertainty \u2014 and estimation is its coarse cousin: both disciplines refuse digits that the method cannot support. The exercises below run the powers-of-ten ledger, the astronomical ladder and the Fermi grammar; they also practice the refusal, because an estimate that overstates its own precision is exactly the failure mode chapter 2 will make you able to name. Estimate first, measure second, refuse false precision always.' },

    { kind: 'quiz', items: [
      { q: 'Two quantities differ by three orders of magnitude. Their ratio is about', options: ['a factor of 6', 'a factor of 100', 'a factor of 1,000', 'a factor of 10'], answer: 0, explain: 'Three orders of magnitude means three factors of ten: $10^{3} = 1{,}000$. The phrase counts factors of ten, so three orders is a thousandfold. The trap is answering with the order count itself (10) or a familiar small factor (6 or 100); the order count is the exponent, not the ratio.' },
      { q: 'The astronomical unit is, by the 2012 IAU definition,', options: ['the Earth-Moon distance, 384,400 km', 'exactly 149,597,870,700 m', 'the distance light travels in one year', 'about 3.26 light-years'], answer: 1, explain: 'The AU was made a defined exact value, $149{,}597{,}870{,}700\\ \\text{m}$, so solar-system calculations share one exact ruler. The Earth-Moon distance is a different, measured rung; the light-year is $9.4607 \\times 10^{15}\\ \\text{m}$; and 3.26 ly is the parsec, not the AU.' },
      { q: 'One arcsecond equals', options: ['$\\frac{\\pi}{648000}$ radians', 'one sixtieth of a degree', '$4.8481 \\times 10^{-3}$ radians', 'one 3,600th of a full turn'], answer: 3, explain: 'A full turn of $2\\pi$ radians holds $360 \\times 3600 = 648{,}000$ arcseconds, so one arcsecond is $\\frac{\\pi}{648000} \\approx 4.8481 \\times 10^{-6}$ radians. One sixtieth of a degree is an arcminute, sixty times larger; option 3 is a thousand times too big; option 4 is off by 180.' },
      { q: 'In the piano-tuner chain, the factor \u201c1 household in 10 keeps a piano\u201d is best described as', options: ['an exact defined constant', 'a measured SI quantity', 'an estimate rough to about a factor of two', 'irrelevant to the final answer'], answer: 2, explain: 'The piano-keeping rate is ordinary experience bracketed loosely — it could plausibly be 1 in 5 or 1 in 20, so it is rough to a factor of about two either way. It is neither exact nor measured, and it matters directly: it scales the piano count, and with it the tuner count.' },
      { q: 'A Fermi chain of eight factors, each uncertain by up to $2 \\times$, can in the worst case drift by', options: ['it cannot drift — the errors always cancel', '$8 \\times$', '$16 \\times$', '$256 \\times$'], answer: 3, explain: 'Worst case the uncertainties all stack the same way: $2^{8} = 256$, three decades. Typical chains do far better because errors partially cancel, but the worst-case stack is why safety-critical and exponential-growth quantities are measured rather than estimated. Options 1 and 2 undercount the stack; option 4 denies the drift the lesson warns about.' },
    ] },
    { kind: 'exercises', title: 'Graded exercises', sets: [
      { level: 'L1', questions: [
        { q: 'Round the light-year to one significant figure, as an order of magnitude.', solution: ['The pinned value is $9.4607 \\times 10^{15}\\ \\text{m}$.', 'Split: one significant figure keeps one mantissa digit, so the mantissa 9.4607 rounds to 9.', 'Take: $9 \\times 10^{15}\\ \\text{m}$ is the one-significant-figure rounding.', 'Check the decade rule: $\\sqrt{10} \\approx 3.16$ and $9.4607 > 3.16$, so the order of magnitude is the decade above — $10^{16}\\ \\text{m}$.', 'Hence the rounding keeps 9e15 while the decade is 10^16: both statements are honest, and which one you quote depends on whether you are rounding or laddering.'], answer: '$9 \\times 10^{15}\\ \\text{m}$ to one significant figure; order of magnitude $10^{16}\\ \\text{m}$' },
        { q: 'Express the Earth-Moon distance 384,400 km in metres, in scientific notation.', solution: ['Convert: $1\\ \\text{km} = 10^{3}\\ \\text{m}$.', 'Take: $384{,}400 \\times 10^{3} = 3.844 \\times 10^{8}\\ \\text{m}$.', 'Hence the distance is $3.844 \\times 10^{8}\\ \\text{m}$.'], answer: '$3.844 \\times 10^{8}\\ \\text{m}$' },
      ] },
      { level: 'L2', questions: [
        { q: 'Use the powers-of-ten product rule to compute $(4 \\times 10^{6}) \\times (2 \\times 10^{3})$.', solution: ['Split: mantissas and exponents separate.', 'Take: $4 \\times 2 = 8$ and $6 + 3 = 9$.', 'Hence the product is $8 \\times 10^{9}$.'], answer: '$8 \\times 10^{9}$' },
        { q: 'How many astronomical units are in one light-year?', solution: ['Divide the rungs: $\\frac{9.4607 \\times 10^{15}}{1.496 \\times 10^{11}}\\ \\text{AU}$.', 'Take the mantissas: $\\frac{9.4607}{1.496} \\approx 6.32$; take the exponents: $15 - 11 = 4$.', 'So, the quotient is $6.32 \\times 10^{4}$ AU.', 'Hence one light-year is about 63,000 AU.'], answer: 'About $6.3 \\times 10^{4}$ AU (roughly 63,000)' },
      ] },
      { level: 'L3', questions: [
        { q: 'Convert one parsec to light-years.', solution: ['The pinned values: $1\\ \\text{pc} = 3.0857 \\times 10^{16}\\ \\text{m}$ and $1\\ \\text{ly} = 9.4607 \\times 10^{15}\\ \\text{m}$.', 'Take: $\\frac{3.0857 \\times 10^{16}}{9.4607 \\times 10^{15}} = 3.2616$.', 'Hence one parsec is about 3.26 light-years.'], answer: '$3.26\\ \\text{ly}$' },
        { q: 'The Milky Way spans about 100,000 light-years. Express that span in metres.', solution: ['Split: $100{,}000\\ \\text{ly} = 10^{5}\\ \\text{ly}$.', 'Take: $10^{5} \\times 9.4607 \\times 10^{15}\\ \\text{m}$.', 'Now, $10^{5} \\times 10^{15} = 10^{20}$ with mantissa 9.4607.', 'Hence the span is $9.4607 \\times 10^{20}\\ \\text{m}$.'], answer: '$9.4607 \\times 10^{20}\\ \\text{m}$' },
      ] },
      { level: 'L4', questions: [
        { q: 'Recompute Eratosthenes\u2019 circumference using the longer stadion of 185 m, and compare with the modern 40,075 km.', solution: ['Take: $250{,}000 \\times 185\\ \\text{m} = 46{,}250{,}000\\ \\text{m} = 46{,}250\\ \\text{km}$.', 'Compare: $\\frac{46{,}250 - 40{,}075}{40{,}075} = \\frac{6{,}175}{40{,}075} = 0.154$.', 'Hence the 185 m stadion version overshoots by about 15.4 percent — the stadion choice is the estimate\u2019s main soft spot.'], answer: '46,250 km, about 15.4 percent above the modern value' },
        { q: 'Between which two consecutive powers of ten does the Earth-Sun distance $1.496 \\times 10^{11}\\ \\text{m}$ sit, and which decade does it belong to?', solution: ['The mantissa is 1.496, so the value sits between $10^{11}$ and $10^{12}$.', 'Check the midpoint rule: $\\sqrt{10} \\approx 3.16$, and $1.496 < 3.16$.', 'Hence the value belongs to the lower decade: its order of magnitude is $10^{11}\\ \\text{m}$.'], answer: 'Between $10^{11}$ and $10^{12}$; order of magnitude $10^{11}\\ \\text{m}$' },
      ] },
      { level: 'L5', questions: [
        { q: 'Run the piano-tuner chain with 2 people per household instead of 2.5, keeping every other factor from the lesson.', solution: ['Households: $\\frac{1{,}000{,}000}{2} = 500{,}000$.', 'Pianos: 1 in 10 keeps one, so $\\frac{500{,}000}{10} = 50{,}000$ pianos.', 'Tunings: once a year each, so 50,000 tunings per year.', 'Capacity: $4 \\times 250 = 1{,}000$ tunings per tuner per year.', 'Hence $\\frac{50{,}000}{1{,}000} = 50$ tuners — one soft factor moved the answer from 40 to 50, well within the promised order.'], answer: 'About 50 tuners' },
        { q: 'Show the powers-of-ten shortcut on $(6 \\times 10^{7}) \\times (5 \\times 10^{-4})$ and explain why the mantissa product needed re-normalizing.', solution: ['Take: mantissas $6 \\times 5 = 30$; exponents $7 + (-4) = 3$.', 'So, the raw product is $30 \\times 10^{3}$.', 'Normalize: $30 = 3 \\times 10^{1}$, so the answer is $3 \\times 10^{4}$.', 'Hence re-normalizing moved one factor of ten from the mantissa into the exponent — the form $a \\times 10^{m}$ demands $1 \\le a < 10$.'], answer: '$3 \\times 10^{4}$', figures: [{ caption: 'The powers-of-ten multiply map: mantissas multiply, exponents add, then re-normalize', svg: pf3Svg(520, 170, 'Powers of ten multiply map from two factors to the normalized product', [
          pf3Box(20, 60, 120, 44, c3.paper, c3.tealInk, 7),
          pf3Txt(80, 78, 'first factor', 11, c3.ink, 'middle', '700'),
          pf3Txt(80, 95, '6 x 10^7', 12, c3.tealInk, 'middle'),
          pf3Box(200, 60, 120, 44, c3.paper, c3.tealInk, 7),
          pf3Txt(260, 78, 'second factor', 11, c3.ink, 'middle', '700'),
          pf3Txt(260, 95, '5 x 10^-4', 12, c3.tealInk, 'middle'),
          pf3Arrow(140, 82, 200, 82, c3.mid, 1.8),
          pf3Txt(170, 70, 'multiply', 10, c3.mid, 'middle'),
          pf3Box(340, 60, 160, 44, c3.panel, c3.tealInk, 7),
          pf3Txt(420, 78, 'mantissas: 6 x 5 = 30', 10.5, c3.ink, 'middle'),
          pf3Txt(420, 95, 'exponents: 7 - 4 = 3', 10.5, c3.tealInk, 'middle'),
          pf3Box(150, 118, 220, 36, c3.panel2, c3.amber, 7),
          pf3Txt(260, 141, '30 x 10^3 = 3 x 10^4', 12.5, c3.amber, 'middle', '700'),
        ]) }] },
      ] },
      { level: 'L6', questions: [
        { q: 'Both the 157.5 m and the 185 m stadion versions of Eratosthenes are quoted. Recompute both shortfalls and argue which stadion his sources more plausibly used.', solution: ['157.5 m version: $250{,}000 \\times 157.5 = 39{,}375\\ \\text{km}$; shortfall $\\frac{40{,}075 - 39{,}375}{40{,}075} = 1.75\\%$.', '185 m version: $250{,}000 \\times 185 = 46{,}250\\ \\text{km}$; overshoot $\\frac{46{,}250 - 40{,}075}{40{,}075} = 15.4\\%$.', 'Now, the caravan pace and the bematists\u2019 stride are the chain\u2019s weakest links, and a 1.7 percent miss needs no luck while a 15.4 percent miss needs a systematic error elsewhere.', 'Hence the 157.5 m stadion is the more plausible reconstruction — though honesty keeps both on the table, since the stadion\u2019s true value is not independently pinned.'], answer: '1.7 percent short versus 15.4 percent over; the 157.5 m stadion fits better', figures: [{ caption: 'The Eratosthenes ratio map: two stadion reconstructions against the modern circumference', svg: pf3Svg(540, 190, 'Eratosthenes ratio map comparing the two stadion reconstructions', [
          pf3Line(60, 150, 500, 150, c3.sep, 2),
          pf3Box(90, 118, 110, 30, c3.panel, c3.tealInk, 6),
          pf3Txt(145, 138, '157.5 m stadion', 10.5, c3.ink, 'middle'),
          pf3Box(240, 118, 110, 30, c3.paper, c3.tealInk, 6),
          pf3Txt(295, 138, '185 m stadion', 10.5, c3.ink, 'middle'),
          pf3Box(400, 118, 100, 30, c3.panel2, c3.amber, 6),
          pf3Txt(450, 138, 'modern 40,075', 10.5, c3.amber, 'middle'),
          pf3Txt(145, 106, '39,375 km', 11, c3.tealInk, 'middle', '700'),
          pf3Txt(295, 106, '46,250 km', 11, c3.tealInk, 'middle', '700'),
          pf3Txt(145, 172, '1.7% short', 10.5, c3.mid, 'middle'),
          pf3Txt(295, 172, '15.4% over', 10.5, c3.orange, 'middle'),
        ]) }] },
        { q: 'A classmate proposes estimating the metre from a Fermi chain of human pace counts and rejecting the SI definition as unnecessary. Refute the proposal in the lesson\u2019s terms.', solution: ['Split: the metre is not a measured quantity at all — it is defined through the exact speed of light $c = 299{,}792{,}458\\ \\text{m/s}$.', 'Take: a definition carries no uncertainty, so no measurement, however careful, can be more exact than it.', 'Now, a Fermi chain compounds factor uncertainties (each soft factor is rough to $2 \\times$), so it can never even reach measurement-grade accuracy, let alone definition-grade.', 'Hence estimates may bracket and sanity-check measured values, but they cannot replace defined constants — the lesson\u2019s warn callout in action.'], answer: 'Definitions are exact by fiat; estimates compound rough factors and cannot reach either measurement or definition grade' },
      ] },
    ] },
  ],
}


/* ================================================================== */
/* lesson 1.4 — from docs/research/pf-ch01-wip/part-pf104.ts            */
/* ================================================================== */

const c4 = { ink: '#166534', mid: '#65a30d', teal: '#0d9488', tealInk: '#0f766e', amber: '#d97706', orange: '#ea580c', red: '#dc2626', green: '#16a34a', panel: '#fef3c7', panel2: '#ffedd5', sep: '#fcd34d', faint: '#5eead4', white: '#ffffff', paper: '#fffdf5' }
const f4 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

const pf4Svg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${Array.isArray(body) ? body.join('') : body}</svg>`
const pf4Txt = (x: number, y: number, s: string, size = 13, color = c4.ink, anchor = 'middle', weight = '600'): string =>
  `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${x}" y="${y}" font-family="${f4}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const pf4Line = (x1: number, y1: number, x2: number, y2: number, color = c4.ink, w = 1.8, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const pf4Box = (x: number, y: number, w: number, h: number, fill: string, stroke: string, r = 8): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`
const pf4Circle = (cx: number, cy: number, r: number, fill: string, stroke = 'none', sw = 0): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${stroke !== 'none' ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
const pf4Arrow = (x1: number, y1: number, x2: number, y2: number, color = c4.ink, w = 1.8): string =>
  pf4Line(x1, y1, x2, y2, color, w) + `<circle cx="${x2}" cy="${y2}" r="3.5" fill="${color}"/>`

export const lessonPf104: Lesson = {
  id: 'pf-the-physicists-tool-kit',
  number: '1.4',
  title: 'The Physicist\u2019s Tool Kit',
  concepts: ['trigonometry', 'indirect measurement', 'similar triangles', 'graphs', 'slope as rate', 'area under curve', 'rates of change', 'data tables'],
  objectives: [
    'Use the three right-triangle ratios to turn an angle and one distance into another distance',
    'Recognize similar triangles as the engine behind shadow, parallax and scale drawings',
    'Read a position-time graph as a pattern and compute its slope as a rate with units',
    'Distinguish average rate over an interval from the instantaneous rate at a point',
    'Run the data cycle from collection through table and graph to an honest claim',
  ],
  prerequisites: ['pf-the-si-system'],
  sources: ['hrw-fop-measurement'],
  blocks: [
    { kind: 'heading', text: 'Measure, Then Transform' },
    { kind: 'para', text: 'Lesson 1.2 handed every measurement a shared ruler; this lesson hands the measurer the tools that stretch it. The toolkit has three master tools, and each is a transformation: trigonometry turns an angle plus one distance into another distance, graphs turn a table of readings into a visible pattern, and rates turn a pattern into a claim about how fast something changes. None of the three requires new equipment — a protractor, a notebook and honest arithmetic are the whole kit — yet together they let a person measure a tree they cannot climb, a river they cannot cross, and a speed they cannot touch.' },
    { kind: 'para', text: 'The transformations earn the name of tools because they are reusable across the whole subject. The same right-triangle ratio that sizes a flagpole reappears in the parallax triangle that sizes a star\u2019s distance; the same slope arithmetic that reads a runner\u2019s graph reappears in every motion chapter this book contains; the same data cycle that turns stopwatch readings into a claim turns laboratory work into physics. This lesson builds each tool once, on small and checkable examples, so that later chapters can reach for them without ceremony. The examples are chosen so every number in them is pinned and verifiable — a habit inherited from the whole chapter.' },
    { kind: 'callout', tone: 'insight', title: 'Why transformation beats bigger instruments', text: 'A ladder long enough to reach a treetop costs more than the mathematics that replaces it. Every tool in this lesson converts a hard measurement into two easy ones: an angle you can sight and a distance you can pace. The conversion is exact — carried by ratios, not approximations — which is why indirect measurement is not a compromise but the professional standard. Physics constantly measures the unreachable this way, from building heights to stellar distances.' },
    { kind: 'terms', items: [
      { term: 'Indirect measurement', def: 'Determining a quantity from other, more accessible quantities through a fixed mathematical relation — the toolbox\u2019s common purpose.' },
      { term: 'Similar triangles', def: 'Triangles with equal angles, whose corresponding sides stay in the same ratio no matter the scale.' },
      { term: 'Slope', def: 'The rise of a graph line divided by its run; on a position-time graph, the rate of change of position — the speed.' },
      { term: 'Rate of change', def: 'How fast one quantity changes per unit of another; the meaning a graph\\u2019s slope carries.' },
    ] },

    { kind: 'heading', text: 'Trigonometry: Angles Into Distances' },
    { kind: 'para', text: 'The first tool is the trigonometry of the right triangle, and it needs only three ratios. In any right triangle, name the sides relative to one acute angle $\\theta$: the hypotenuse is the side across from the right angle, the opposite side is across from $\\theta$, and the adjacent side is beside $\\theta$. The three ratios carry names that have been standard for centuries, and each fixes a proportion that depends on the angle alone.' },
    { kind: 'equation', latex: '\\sin\\theta = \\frac{\\text{opposite}}{\\text{hypotenuse}} \\qquad \\cos\\theta = \\frac{\\text{adjacent}}{\\text{hypotenuse}} \\qquad \\tan\\theta = \\frac{\\text{opposite}}{\\text{adjacent}}', note: 'The three right-triangle ratios: fixed by the angle, independent of the triangle\\u2019s size.' },
    { kind: 'para', text: 'The ratios\u2019 size-independence is the whole magic. Build the triangle out of matchsticks or out of mountain ranges: as long as the angle is $36.87^{\\circ}$, the opposite side is exactly three quarters of the adjacent side, because similar triangles scale every side by the same factor and the ratio of two scaled sides keeps the same value. The school anchors make the idea concrete: $\\sin 30^{\\circ} = 0.5$, $\\cos 60^{\\circ} = 0.5$, $\\tan 45^{\\circ} = 1$. The 3-4-5 triangle — sides three, four, five, the oldest Pythagorean triple — gives the anchor used all lesson: $\\tan\\theta = \\frac{3}{4} = 0.75$, and the angle that owns this tangent is $36.87^{\\circ}$.' },
    { kind: 'para', text: 'One worked height shows the tool at work. Stand 30 m from a tree and sight its top: the elevation angle from the ground line to the sight line is $36.87^{\\circ}$ — the 3-4-5 angle. The tree, the sight line and the ground form a right triangle whose adjacent side is the 30 m you paced and whose opposite side is the height you want. The tangent ratio hands it over: $\\tan 36.87^{\\circ} = 0.75 = \\frac{h}{30}$, so $h = 30 \\times 0.75 = 22.5\\ \\text{m}$. Three quantities entered — an angle, a distance, a ratio — and an unclimbable height came out, exactly.' },
    { kind: 'figure', caption: 'The 3-4-5 indirect-height triangle: a 30 m pace and a 36.87-degree sight angle return a 22.5 m tree, with the 0.75 ratio doing the work.', svg: pf4Svg(620, 380, 'Indirect height measurement with the 3-4-5 right triangle', [
      pf4Txt(310, 26, 'One Angle, One Pace, One Height', 16, c4.tealInk, 'middle', '700'),
      pf4Line(80, 320, 480, 320, c4.ink, 2),
      pf4Line(480, 320, 480, 95, c4.green, 1.8),
      pf4Circle(478, 88, 9, c4.mid),
      pf4Txt(500, 100, 'treetop', 11.5, c4.green, 'start'),
      pf4Line(80, 320, 480, 95, c4.amber, 1.8),
      pf4Txt(300, 190, 'sight line (hypotenuse 37.5 m)', 12, c4.amber, 'middle'),
      pf4Txt(280, 342, 'ground: 30 m paced from the observer', 12, c4.ink, 'middle'),
      pf4Txt(497, 210, 'tree 22.5 m', 12, c4.green, 'start', '700'),
      pf4Circle(80, 320, 5, c4.teal),
      pf4Txt(80, 338, 'observer', 11, c4.tealInk, 'middle'),
      pf4Line(120, 320, 135, 320, c4.orange, 2),
      pf4Line(135, 320, 135, 298, c4.orange, 1.5),
pf4Txt(150, 310, '36.87 deg', 12, c4.orange, 'middle', '700'),
            pf4Box(150, 232, 250, 40, c4.panel2, c4.amber, 7),
      pf4Txt(275, 248, 'tan 36.87 = 3/4 = 0.75', 13, c4.amber, 'middle', '700'),
      pf4Txt(275, 265, 'h = 30 x 0.75 = 22.5 m', 12.5, c4.ink, 'middle'),
      pf4Line(480, 230, 480, 260, c4.sep, 2),
      pf4Txt(310, 366, 'the same ratio survives scaling — that is similar triangles', 11.5, c4.tealInk, 'middle'),
    ]) },
    { kind: 'para', text: 'Choosing the right ratio is half the craft, and the choice has a rule: name the two sides you have and the side you want, then keep the ratio built from exactly those. Want a height from a ground distance? Opposite over adjacent — the tangent. Want a slope\u2019s length from an angle and the height? Hypotenuse over opposite — the reciprocal sine. Want a shadow\u2019s angle from the stick and its shadow? Opposite over adjacent again, solved for the angle. The ratios are not three separate tools but one table consulted at the right row.' },
    { kind: 'para', text: 'The hypotenuse deserves its check, because the sight line is the side most often mis-measured. In the tree problem the sight line’s length came out $37.5\\ \\text{m}$ — the 3-4-5 triangle scaled by 7.5 — and the check costs one Pythagoras line: $\\sqrt{30^{2} + 22.5^{2}} = \\sqrt{900 + 506.25} = \\sqrt{1406.25} = 37.5$. If the hypotenuse had not closed the triple, one of the three inputs would be wrong. The check habit travels with the tool: every indirect triangle closes on itself, and a triangle that refuses to close is announcing which measurement to redo.' },
    { kind: 'example', title: 'The tree height, end to end', steps: [
      'Split: the wanted height is the opposite side; the paced 30 m is the adjacent side; the sight angle is $36.87^{\\circ}$.',
      'Choose the ratio that pairs opposite with adjacent: the tangent.',
      'Take: $\\tan 36.87^{\\circ} = 0.75$, from the 3-4-5 triangle where $\\frac{3}{4} = 0.75$.',
      'Set up: $\\tan\\theta = \\frac{h}{30}$, so $h = 30 \\times 0.75$.',
      'Now, $30 \\times 0.75 = 22.5$.',
      'Check: the hypotenuse the sight line covers is $\\sqrt{30^{2} + 22.5^{2}} = 37.5\\ \\text{m}$ — the 3-4-5 triangle scaled by 7.5, which is consistent.',
      'Hence the tree stands 22.5 m tall, measured with a pace and a sight.',
    ], answer: '22.5 m' },
    { kind: 'table', caption: 'School anchors worth keeping in memory: the three ratios at 30, 45 and 60 degrees.', head: ['Angle', 'sin', 'cos', 'tan'], rows: [
      ['30 deg', '0.5', '0.866', '0.577'],
      ['45 deg', '0.707', '0.707', '1'],
      ['60 deg', '0.866', '0.5', '1.732'],
    ] },
    { kind: 'para', text: 'A sine worked through once makes the third ratio concrete. A ladder of length 5 m leans with its foot 3 m from a wall: the ladder is the hypotenuse, the ground gap is the adjacent side, and the height reached is the opposite side. The angle at the ground satisfies $\\sin\\theta = \\frac{4}{5} = 0.8$ — the 3-4-5 triangle again, now read through the sine — so the height is $5 \\times 0.8 = 4\\ \\text{m}$ and the angle is $53.13^{\\circ}$, the tangent\u2019s complement of 36.87. One anchor triangle, three readings, depending on which two sides the problem hands you: that flexibility is why the table of three ratios, not one, belongs in the kit.' },
    { kind: 'callout', tone: 'warn', title: 'Degrees versus radians — the calculator trap', text: 'Every trigonometric ratio depends on the angle\\u2019s UNIT as well as its value, and calculators keep two modes. In degree mode $\\tan 45 = 1$, the school anchor; in radian mode $\\tan 45$ reads an angle of 45 radians — about seven full turns — and returns a wild number. Chapter 2\u2019s work and every later physics formula takes radians, but this lesson\u2019s sight angles are spoken in degrees. The habit that prevents the trap: before any trigonometric press, check the mode against the unit you actually mean, and convert rather than trust.' },

    { kind: 'para', text: 'Measuring the angle honestly is the tool\u2019s other half, and the instruments are humbler than the mathematics. A protractor sighted along a stretched string returns the elevation angle to a degree or so; a clinometer \u2014 the folded version with a weighted needle \u2014 does the same in one hand. The height’s error follows the angle\u2019s: at 30 m distance, one degree of sight-angle error moves the computed height by roughly half a metre. The professional reply is repetition \u2014 sight the top several times, average the angles \u2014 and the data cycle at this lesson\u2019s end makes that discipline systematic.' },

    { kind: 'heading', text: 'One Ratio, Three Scales' },
    { kind: 'para', text: 'The tree triangle is one member of a family that spans the whole chapter, and seeing the family is seeing the method. Eratosthenes\u2019 measurement of lesson 1.3 ran the same move at planetary scale: a shadow angle of $7.2^{\\circ}$, an arc distance of 5,000 stadia, and the circle relation closing the chain — an angle turning into an arc through a ratio. The parsec ran it at stellar scale: a 1-arcsecond angle, a 1-AU baseline, and the small-angle relation turning the pair into $3.0857 \\times 10^{16}\\ \\text{m}$. The tree ran it at backyard scale: a $36.87^{\\circ}$ angle, a 30 m baseline, and the tangent turning the pair into 22.5 m.' },
    { kind: 'para', text: 'The shared engine underneath all three is similar triangles. Wherever an angle and a baseline pair up with a wanted length, a triangle exists whose proportions the angle fixes; the baseline sets the scale, and the ratio sets the rest. That is why one short table of anchors — $\\sin 30^{\\circ} = 0.5$, $\\tan 45^{\\circ} = 1$, $\\tan 36.87^{\\circ} = 0.75$ — serves the backyard and the galaxy alike. Physics texts return to this move so often precisely because it is scale-free: the same three ratios carry surveying, navigation, optics and the parallax ladder.' },
    { kind: 'para', text: 'Navigation and optics inherit the same triangle. A ship’s officer taking a bearing on a lighthouse runs a tangent from a charted baseline to an offshore distance; an optician tracing a ray through a lens runs sines through the angles the ray makes with the axis. Neither thinks of the tree, but both live on the identical proportion: an angle, a scale-setting side, and the ratio completing the triangle. The kit\u2019s first tool is therefore not a school topic but a lifelong instrument \u2014 the reason this chapter banks it before any physics machinery arrives.' },
    { kind: 'para', text: 'Scale-free reasoning has one caution worth pinning. The ratios are scale-free; the MEASUREMENTS are not. The backyard triangle tolerates a one-degree sight error that would wreck the stellar parallax, whose angles are millionths of a degree; conversely the parallax tolerates a baseline uncertainty that would sink the tree measurement. Precision must match scale \u2014 the same lesson the AU’s exact definition taught in 1.3, met here from the instrument side. Each scale demands its own instruments, and the mathematics serves whichever scale the instruments can reach.' },
    { kind: 'para', text: 'One everyday member of the family closes the section on a practical note. A shadow’s angle at a known time of day gives a building\u2019s height exactly as the tree did \u2014 the Sun plays the sight line \u2014 and the same triangle, inverted, gave ancient miners their tunnel grades and modern road engineers their cut-and-fill slopes. Wherever a ratio of rise to run is quoted in degrees or in a fraction, the 3-4-5 anchors and their neighbors do the converting. The reader has now seen the family at four scales: temple shadow, backyard tree, ocean bearing and stellar parallax \u2014 one method, no new mathematics anywhere.' },
    { kind: 'callout', tone: 'historical', title: 'The same move from shadows to stars', text: 'Eratosthenes\u2019 shadow chain (lesson 1.3), the backyard tree of this lesson, and the stellar parallax that anchors the parsec are one method dressed in three scales. Ancient Greek surveyors called the shadow version skiagraphy — shadow-measuring — and used it on temples and tunnels; nineteenth-century astronomers ran the identical triangle with the Earth\u2019s orbit as the baseline instead of a paced 30 m. The instrument changed, the mathematics never did: angle in, ratio applied, distance out.' },

    { kind: 'heading', text: 'Graphs That Tell the Truth' },
    { kind: 'para', text: 'The second tool is the honest graph. A table of readings is a record; a graph is an argument — the eye sees the pattern the table only stores. The kit\u2019s rules for truth-telling graphs are few and strict. Label each axis with the quantity and its unit, so the graph says what it plots. Choose honest scales: each division the same size, the axes not compressed or stretched to flatter a claim, the origin shown unless there is a stated reason. Plot every point; never silently drop the reading that disagrees, because the outlier is data until proven otherwise. A graph that obeys the rules can be read by a stranger a year later and still tell the truth.' },
    { kind: 'para', text: 'The runner\u2019s record below shows the tool on five pinned readings: position recorded every second. Plotted, the five points sit on one straight line — the pattern the table only implies. The graph\u2019s visual verdict is immediate: equal steps of position per equal step of time, which is the picture of uniform motion. The next section turns that picture into a number with units.' },
    { kind: 'figure', caption: 'Left: the uniform runner\u2019s straight line through the five pinned points, with a slope triangle showing 5 m per 1 s. Right: the curving record of x = 3t\u00b2 with the interval-secant and the point-tangent marked.', svg: pf4Svg(680, 320, 'Two position-time graphs: a straight uniform line and a curving accelerated record', [
      pf4Txt(170, 24, 'uniform: x = 5t', 13.5, c4.tealInk, 'middle', '700'),
      pf4Txt(510, 24, 'curved: x = 3t\u00b2', 13.5, c4.orange, 'middle', '700'),
      pf4Line(60, 250, 300, 250, c4.ink, 2),
      pf4Line(60, 250, 60, 70, c4.ink, 2),
      pf4Txt(180, 274, 't (s)', 11.5, c4.ink, 'middle'),
      pf4Txt(46, 160, 'x (m)', 11.5, c4.ink, 'middle'),
      pf4Line(60, 250, 300, 90, c4.teal, 2),
      pf4Circle(120, 210, 4, c4.teal), pf4Circle(180, 170, 4, c4.teal), pf4Circle(240, 130, 4, c4.teal),
      pf4Line(180, 170, 240, 170, c4.mid, 2, '5 4'),
      pf4Line(240, 170, 240, 130, c4.mid, 2, '5 4'),
      pf4Txt(238, 186, 'run 1 s', 10, c4.mid, 'middle'),
      pf4Txt(262, 152, 'rise 5 m', 10, c4.mid, 'middle'),
      pf4Txt(180, 66, 'slope = 5 m/s', 11.5, c4.teal, 'middle', '700'),
      pf4Line(380, 250, 640, 250, c4.ink, 2),
      pf4Line(380, 250, 380, 70, c4.ink, 2),
      pf4Txt(510, 274, 't (s)', 11.5, c4.ink, 'middle'),
      pf4Txt(366, 160, 'x (m)', 11.5, c4.ink, 'middle'),
      pf4Line(380, 250, 460, 250, c4.orange, 2),
      pf4Line(460, 250, 480, 226, c4.orange, 2),
      pf4Line(480, 226, 500, 178, c4.orange, 2),
      pf4Line(500, 178, 520, 106, c4.orange, 2),
      pf4Line(380, 250, 530, 178, c4.mid, 2, '6 4'),
      pf4Txt(445, 205, 'secant 0-2 s: avg 6 m/s', 10, c4.mid, 'middle'),
      pf4Line(452, 176, 585, 65, c4.amber, 1.8),
      pf4Circle(480, 122, 4.5, c4.amber),
      pf4Txt(565, 100, 'tangent at 2 s: 12 m/s', 10, c4.amber, 'middle'),
      pf4Txt(510, 300, 'the tangent steepens as the curve bends', 11, c4.tealInk, 'middle'),
    ]) },
    { kind: 'table', caption: 'The uniform runner\u2019s record: position read each second.', head: ['t (s)', 'x (m)'], rows: [
      ['0', '0'], ['1', '5'], ['2', '10'], ['3', '15'], ['4', '20'],
    ] },
    { kind: 'para', text: 'The straight line earns a second reading beyond its shape: it is the graph\u2019s promise that the pattern continues between and beyond the recorded points. A table says what happened at five instants; the line claims the rule held everywhere in between. That claim is exactly the kind physics lives on — the pattern, not the inventory — and it is why graphs belong in the tool kit beside the ruler. Every later chapter plots before it derives, because the eye\u2019s verdict on the pattern arrives faster than any algebra.' },
    { kind: 'para', text: 'Honest scaling has one more consequence worth naming: the graph\u2019s message can be stolen by the axes. Compress the time axis and the same data looks flat; stretch it and the same data looks steep. The defence is procedural, not mathematical — fix the unit, fix the division size, plot all the points, and let the pattern speak in the units\\u2019 own voice. When a source\u2019s graph omits its axis units, the graph has told no truth at all, whatever its shape.' },

    { kind: 'para', text: 'Between the plotted points, the straight line is also a fair guess \u2014 and knowing when a guess is fair is part of graph literacy. For uniform motion the line’s straightness licenses interpolation: at 2.5 s the runner’s position is 12.5 m, read from the line with confidence, because the pattern’s rule covers the gaps. Extrapolation \u2014 reading beyond the recorded span \u2014 is braver: the line licenses it only as long as the pattern’s reason holds, and physics supplies the reasons later. The honest habit: interpolate on a straight pattern freely, extrapolate sparingly and label it as a claim.' },
    { kind: 'para', text: 'Reading a graph pattern-first also reverses cleanly into building one. A claim \u2014 the runner moves uniformly \u2014 predicts a straight line through the origin; the data either lands on the predicted line or does not. Prediction-first plotting is how experiments test claims rather than decorate them, and the five pinned points earn their keep by agreeing with the prediction to the millimetre. When a later chapter predicts a curve, the same discipline applies: the prediction’s shape is on the graph before the data arrives.' },
    { kind: 'para', text: 'The axes\u2019 unit labels carry more than decoration \u2014 they decide what the graph can prove. The same five readings plotted as position against time prove a speed; plotted as position against distance walked, they prove nothing about time at all. A graph without axis units is unreadable in principle, and a graph whose units are mislabelled is worse than unreadable because it looks persuasive. The data cycle’s graph stage therefore ends with a unit audit: each axis, one quantity, one unit, stated.' },

    { kind: 'para', text: 'The table itself rewards one more look before the graph replaces it. Read down the position column: 0, 5, 10, 15, 20 \u2014 equal steps of five. Read down the time column: equal steps of one. Equal-per-equal is the arithmetic fingerprint of uniform motion, and the graph merely draws it. A table whose steps GROW \u2014 say 0, 3, 12, 27 \u2014 announces a curve before any plotting begins. Training the eye to read step patterns in tables is the cheapest graph preview there is, and it makes the coming curve section feel inevitable rather than new.' },

    { kind: 'heading', text: 'Slope as Rate' },
    { kind: 'para', text: 'The number hidden in a straight graph line is its slope: the rise divided by the run between any two of its points. On the runner\u2019s graph the rise between the 1 s and 3 s marks is $15 - 5 = 10\\ \\text{m}$ and the run is $3 - 1 = 2\\ \\text{s}$, so the slope is $\\frac{10}{2} = 5\\ \\text{m/s}$. The units matter as much as the number: metres over seconds is a speed. The slope of a position-time graph IS the rate of change of position — and for uniform motion the rate is constant, which is why the line never bends.' },
    { kind: 'para', text: 'Negative slopes belong to the same grammar and deserve one sentence each of respect. A position-time graph that runs downhill \u2014 position decreasing as time advances \u2014 carries a negative slope, and the physical reading is motion back toward the origin: a speed, with the direction reversed. The magnitude alone is the speed; the sign is the direction. Chapter 3\u2019s velocity will formalize exactly this pairing of size and sign, and the seed of it is visible on any graph whose line leans the other way.' },
    { kind: 'derivation', title: 'The slope of the runner\u2019s line', statement: 'Any two points of a straight line give the same slope, so the runner\u2019s rate can be read from any convenient pair of the five pinned readings.', steps: [
      { label: 'Choose two pinned points', formula: '(t_{1}, x_{1}) = (1, 5) \\quad (t_{2}, x_{2}) = (3, 15)', explanation: 'Any pair works; a wide interval keeps the arithmetic clean.' },
      { label: 'Divide rise by run', formula: '\\text{slope} = \\frac{x_{2} - x_{1}}{t_{2} - t_{1}} = \\frac{15 - 5}{3 - 1} = \\frac{10\\ \\text{m}}{2\\ \\text{s}}', explanation: 'The numerator carries metres, the denominator seconds — the units travel with the division.' },
      { label: 'Evaluate with units attached', formula: '\\text{slope} = 5\\ \\text{m/s}', explanation: 'Metres per second is a speed; the graph\\u2019s steepness and the runner\\u2019s rate are the same quantity.' },
    ], result: 'The runner\\u2019s slope is $5\\ \\text{m/s}$ — read off any pair of points, the same at every interval because the motion is uniform.' },
    { kind: 'para', text: 'The any-pair property of a straight line\u2019s slope doubles as an error check. Compute the slope from the first and last pinned points, then from a middle pair: $\\frac{20 - 0}{4 - 0} = 5$ and $\\frac{15 - 5}{3 - 1} = 5$. Agreement says the data is genuinely uniform; disagreement of more than the reading uncertainty says some reading is off pattern and should be re-examined. One arithmetic line, two independent verdicts \u2014 the cheapest consistency test in the kit, and one that scales unchanged to every straight-line dataset this book will meet.' },
    { kind: 'para', text: 'A distinction separates the slope from the value and saves a whole class of errors. The graph’s VALUE at a point is the height \u2014 where the object is; the graph’s SLOPE at a point is the rate \u2014 how fast that height changes. On the runner’s line the value at 3 s is 15 m and the slope is 5 m/s, and neither answers the other\u2019s question. Confusing them produces the classic wrong answer \u2014 quoting a position for a speed \u2014 and the defence is mechanical: before quoting, ask whether the number carries metres or metres per second.' },
    { kind: 'callout', tone: 'theorem', title: 'Uniform motion, stated as a graph law', text: 'When position grows by equal amounts in equal times, the position-time graph is a straight line, and its slope — the same at every interval — is the constant speed. Conversely, a straight position-time graph of nonzero slope IS uniform motion: the straightness is the constancy, made visible. This is the first graph law of mechanics, and chapter 3 builds directly on it.' },
    { kind: 'para', text: 'Slope generalizes far beyond runners. Wherever two quantities are graphed against each other, the slope reads how the vertical one responds to the horizontal one: metres per second here, degrees Celsius per minute for a heating curve, kilometres per litre for a fuel record. The habit of naming the slope\\u2019s units before quoting its value is the habit that keeps rates physical — a bare 5 says nothing, while $5\\ \\text{m/s}$ is a claim about the world that later chapters will test, refine and reuse.' },

    { kind: 'heading', text: 'When the Graph Curves' },
    { kind: 'para', text: 'Straight lines are the special case; curves are the honest rule. The record on the right of the two-graph figure follows $x = 3t^{2}$, the signature of uniform acceleration — the physics of chapter 3 arriving as a preview. Its steepness is not one number but a changing one: the curve starts shallow and bends upward. To read such a graph the toolkit adds a distinction that this chapter can only preview honestly: the AVERAGE rate over an interval, which is one secant\u2019s slope, and the INSTANTANEOUS rate at a point, which is the tangent\u2019s slope there.' },
    { kind: 'para', text: 'Both numbers are computable in the pinned example. The average over the first two seconds is the total distance over the total time: $\\frac{x(2) - x(0)}{2 - 0} = \\frac{12 - 0}{2} = 6\\ \\text{m/s}$. The instantaneous rate at the 2 s mark belongs to the tangent that just grazes the curve there; its slope is 12 m/s. Average 6, instantaneous 12 — both true, and different because the curve is steeper at the end of the interval than on average through it. Confusing the two is the classic graph-reading error, and chapter 3 makes the distinction permanent with the full machinery of derivatives.' },
    { kind: 'derivation', title: 'The average-then-instant chain on x = 3t\u00b2', statement: 'The interval secant gives the average rate; shrinking the interval lets the secant settle onto the tangent, whose slope is the instantaneous rate at the point.', steps: [
      { label: 'Average rate over 0 to 2 s', formula: '\\frac{x(2) - x(0)}{2 - 0} = \\frac{12 - 0}{2} = 6\\ \\text{m/s}', explanation: 'One secant, one number — the rate the whole first two seconds shared on average.' },
      { label: 'Shrink the interval', explanation: 'A secant through 1.9 s and 2.1 s hugs the curve tighter than the 0-to-2 secant; the average it carries is already near the point\u2019s own rate.' },
      { label: 'The tangent at t = 2 s', formula: '\\frac{dx}{dt} = 6t \\quad \\Rightarrow \\quad 6 \\times 2 = 12\\ \\text{m/s}', explanation: 'The tangent touches the curve at the 2 s mark alone; its slope is the instantaneous rate there — the number the curve carries at that point.' },
    ], result: 'Average over 0 to 2 s: $6\\ \\text{m/s}$. Instantaneous at 2 s: $12\\ \\text{m/s}$. The curve\\u2019s steepening lives between them.' },
    { kind: 'para', text: 'Curves appear in physics whenever the rate itself changes \u2014 and the reasons are everywhere. A falling ball speeds up as it falls, so its position-time graph bends upward; a cooling drink slows its own cooling, so its temperature-time graph bends flat. The curve’s bending direction is itself information: upward bend means the rate is growing, downward bend means it is shrinking. Reading bend direction is the graph skill that later chapters will sharpen into second-derivative talk, but the visual act needs no calculus \u2014 only the honesty to look at the whole shape before quoting any number.' },
    { kind: 'para', text: 'The secant arithmetic also shows WHY shrinking the interval sharpens the answer. The 0-to-2 secant blends the whole early history of the motion; a secant from 1.5 s to 2.5 s blends less history and centers on the moment; a secant from 1.99 s to 2.01 s barely blends anything. Each shrink keeps the secant honest but strips away more of the averaging that made it differ from the point. The tangent is the limit of that stripping \u2014 the secant with nothing left to average \u2014 and that picture, not a formula, is what chapter 3 will formalize.' },
    { kind: 'callout', tone: 'warn', title: 'Chapter 3 doorway — average is not instantaneous', text: 'This lesson only previews the distinction; chapter 3\u2019s differentiation makes it permanent and computable for any curve. Until then, carry the picture: a secant\u2019s slope is an average over an interval, a tangent\u2019s slope is the rate at one instant, and a bending curve is exactly the case where the two disagree. On $x = 3t^{2}$ the disagreement is 6 against 12 — a factor of two, not a rounding footnote.' },

    { kind: 'heading', text: 'The Data Cycle' },
    { kind: 'para', text: 'The toolkit\u2019s last tool organizes the others into a working loop. Measurement in practice is not one reading but a cycle: collect the readings, order them in a table, graph them, read the pattern, and state the claim the pattern supports — each stage feeding the next and the claim answering back to the collection. The cycle is the physicist\\u2019s ordinary working day, and its stages are worth naming because each has its own discipline and its own characteristic failure.' },
    { kind: 'para', text: 'Repeats are the cycle\u2019s insurance policy. Any single reading can catch the instrument\u2019s wobble, the eye\u2019s timing error or the world\u2019s random noise; three or five repeats, averaged, drown the randomness and expose the trend. The runner\u2019s five-second record is the repeat discipline in miniature \u2014 enough readings to see the pattern, each one checkable against its neighbors. When the readings disagree beyond the instrument\u2019s own least count, the disagreements themselves are data: they say the phenomenon varies, or the method does, and chapter 2\u2019s error craft will tell them apart.' },
    { kind: 'para', text: 'Least count discipline belongs at the collection stage and nowhere else. The stopwatch reads to a tenth of a second, so a reading of 2.006 s is a fantasy \u2014 the instrument cannot deliver it \u2014 while a reading of 2.0 s is honest. Recording what the instrument actually delivers, and no more digits than it can support, is the discipline that makes the later graph and claim stages trustworthy. Every inflated digit at collection becomes a phantom precision at the claim, and the phantom is what chapter 2 teaches you to hunt.' },
    { kind: 'list', ordered: true, items: [
      'Collect — take the readings, with the instrument\u2019s least count respected and repeats taken where the reading can wobble.',
      'Table — order the readings with units in every header, so the record survives without the collector present.',
      'Graph — plot every point on honestly scaled axes, quantity and unit labelled on each.',
      'Pattern — read the shape: straight line, steady curve, scatter; the pattern is the candidate fact.',
      'Claim — state what the pattern supports, with the uncertainty the data itself shows; no more, no less.',
    ] },
    { kind: 'para', text: 'Two disciplines protect the cycle\\u2019s honesty. First, outliers are processed, not erased: an anomalous reading is either re-measured, kept and shown, or removed with the reason stated — silent deletion is data fraud, whatever the motive. Second, the claim matches the data\\u2019s own precision: five stopwatch readings to a tenth of a second support a rate to about a tenth of a metre per second, not five decimal places. Chapter 2 turns that matching into exact rules; the toolkit version is the professional habit — say what the data says, and stop there.' },
    { kind: 'callout', tone: 'exam', title: 'What examiners ask about graphs and rates', text: 'The reliable points are three. Slope questions: compute rise over run WITH units — a slope without units is half an answer. Area questions: the area under a rate graph accumulates the quantity — under a speed-time graph it is distance; this area meaning is named here and used for years. Reading questions: state the pattern (straight line through the origin, say) before any number, because the pattern is the claim the numbers only support. Practice the cycle, and the graph questions become free marks. One more habit scores quietly: when a question hands you a table, plot before you compute — the shape\u2019s verdict (straight or curving) tells you which machinery the answer needs, and on uniform data it tells you the slope is THE number.' },
    { kind: 'para', text: 'The toolkit\u2019s unity deserves a closing glance before the exercises put it to work. Trigonometry converts angles into lengths; graphs convert records into patterns; slopes convert patterns into rates; the cycle converts all three into honest claims. None of the four needs a laboratory, and together they are the difference between a person who reads physics and a person who does it. Every chapter that follows reaches into this kit without announcing it \u2014 a tangent here, a slope there, a table quietly cycled \u2014 and the reader who owns these tools will find the machinery of mechanics, heat and waves arriving not as new burdens but as new occasions to use what lesson 1.4 installed.' },
    { kind: 'terms', items: [
      { term: 'Tangent', def: 'The straight line that touches a curve at one point and matches its direction there; the tangent\\u2019s slope is the instantaneous rate.' },
      { term: 'Outlier', def: 'A reading far from the pattern\\u2019s company; processed by re-measurement, display, or justified removal — never by silence.' },
    ] },

    { kind: 'quiz', items: [
      { q: 'A sight angle measures 36.87 degrees and the observer stands 30 m from the tree. The height is', options: ['30 x 1.732 = 52.0 m', '30 x 0.866 = 26.0 m', '30 + 0.75 = 30.75 m', '30 x 0.75 = 22.5 m'], answer: 3, explain: 'The tangent pairs opposite (the wanted height) with adjacent (the paced 30 m), and $\\tan 36.87^{\\circ} = 0.75$ from the 3-4-5 triangle. Multiply: $30 \\times 0.75 = 22.5\\ \\text{m}$. The sine and tangent-of-60 options are ratio traps; the addition option is dimensionally absurd.' },
      { q: 'On a position-time graph, the slope of the line represents', options: ['the distance travelled', 'the rate of change of position, the speed', 'the acceleration always', 'the elapsed time'], answer: 0, explain: 'Slope is rise over run — metres over seconds on this graph — which is a speed, the rate at which position changes. Distance travelled is the line\u2019s height, not its steepness; acceleration is the rate of change of the SLOPE, not the slope itself; time is the axis.' },
      { q: 'For the curve x = 3t\u00b2, the average rate over 0 to 2 s and the instantaneous rate at 2 s are respectively', options: ['12 m/s and 12 m/s', '6 m/s and 6 m/s', '12 m/s and 6 m/s', '6 m/s and 12 m/s'], answer: 2, explain: 'A clean check: the average is $\\frac{x(2) - x(0)}{2} = \\frac{12}{2} = 6\\ \\text{m/s}$; the tangent at 2 s carries $6t = 12\\ \\text{m/s}$. The curve steepens, so the point rate exceeds the interval average — order fixed: 6 then 12. Swapping them is the classic error.' },
      { q: 'The rule for outliers in an honest data cycle is', options: ['delete them so the graph is clean', 're-measure, keep or justify removal — never silent deletion', 'average them away with neighbours', 'double their weight to be safe'], answer: 1, explain: 'An outlier is data until proven otherwise: re-measure it, keep and display it, or remove it with the reason stated. Silent deletion corrupts the record whatever the motive; averaging or reweighting hides the anomaly instead of investigating it.' },
      { q: 'The area under a speed-time graph carries the meaning of', options: ['acceleration', 'average speed', 'distance travelled', 'jerk'], answer: 2, explain: 'Speed multiplied by time gives distance, and the area of a graph region accumulates exactly that product — metres per second times seconds is metres. The slope of the same graph (not its area) is the acceleration; average speed would need a total-distance division; jerk belongs to later chapters.' },
    ] },
    { kind: 'para', text: 'The exercises that follow run the kit across its whole range: ratio selections from given sides, slope readings with their units carried honestly, interval averages held apart from point rates, and data-cycle judgments about outliers and claims. Work them with the tools beside you — the anchor table, the any-pair slope rule, the secant-tangent picture — and check every answer\u2019s units before its digits, because that habit is the kit\u2019s own first commandment.' },
    { kind: 'exercises', title: 'Graded exercises', sets: [
      { level: 'L1', questions: [
        { q: 'A wheelchair ramp rises 6 m over a base of 8 m. Show that it is a 3-4-5 triangle scaled, and find the ramp angle\u2019s tangent.', solution: ['Split: the ramp\\u2019s right triangle has legs 6 and 8.', 'Take: $\\frac{6}{8} = 0.75 = \\frac{3}{4}$ — the 3-4-5 ratio.', 'Scale: $\\times 2$ turns 3-4-5 into 6-8-10, so the hypotenuse is 10 m.', 'Hence $\\tan\\theta = 0.75$, the 3-4-5 angle, $36.87^{\\circ}$.'], answer: '$\\tan\\theta = 0.75$, the 6-8-10 scale of 3-4-5' },
        { q: 'State the three right-triangle ratios in words and symbols.', solution: ['Sine: opposite over hypotenuse.', 'Cosine: adjacent over hypotenuse.', 'Tangent: opposite over adjacent.', 'Now, one table row serves every triangle of that angle, whatever its size.', 'Hence each is fixed by the angle alone — size-independent, which is the tool\\u2019s whole power, and the reason one lesson of anchors lasts a whole subject.'], answer: '$\\sin\\theta = \\frac{\\text{opp}}{\\text{hyp}}$, $\\cos\\theta = \\frac{\\text{adj}}{\\text{hyp}}$, $\\tan\\theta = \\frac{\\text{opp}}{\\text{adj}}$' },
      ] },
      { level: 'L2', questions: [
        { q: 'A 1 m stick casts a 1.5 m shadow; a tree casts an 18 m shadow at the same instant. Find the tree\u2019s height.', solution: ['Split: same instant, same Sun angle, so the stick triangle and the tree triangle are similar.', 'Take: the ratio $\\frac{18}{1.5} = 12$ — the tree triangle is 12 times the stick\u2019s scale.', 'Now, height scales the same way: $1 \\times 12 = 12\\ \\text{m}$.', 'Hence the tree stands 12 m tall.'], answer: '12 m' },
        { q: 'From the runner\u2019s table (t = 0,1,2,3,4 s; x = 0,5,10,15,20 m), read the slope between the 2 s and 4 s points and state its units.', solution: ['Take: rise $= 20 - 10 = 10\\ \\text{m}$; run $= 4 - 2 = 2\\ \\text{s}$.', 'Now, $\\frac{10}{2} = 5$.', 'Attach the units: metres per second.', 'Hence the slope is $5\\ \\text{m/s}$ — the same at every interval, uniform motion.'], answer: '$5\\ \\text{m/s}$' },
      ] },
      { level: 'L3', questions: [
        { q: 'The curve x = 3t\u00b2 gives positions 0 m at 0 s, 3 m at 1 s, 12 m at 2 s, 27 m at 3 s. Find the average rate over 0 to 3 s.', solution: ['Take: total distance $= 27 - 0 = 27\\ \\text{m}$ over $3\\ \\text{s}$.', 'Now, $\\frac{27}{3} = 9$.', 'Hence the average rate is $9\\ \\text{m/s}$ — one secant\\u2019s slope over the whole interval.'], answer: '$9\\ \\text{m/s}$' },
        { q: 'Why does the same tangent ratio serve a backyard tree and a stellar parallax triangle alike?', solution: ['Split: the tangent ratio is fixed by the ANGLE alone.', 'Take: similar triangles scale every side equally, so the ratio $\\frac{\\text{opposite}}{\\text{adjacent}}$ survives any change of scale.', 'Now, the tree and the star differ only in baseline and scale, not in the ratio\u2019s logic.', 'Hence one small table of anchors serves all scales — the method is scale-free.'], answer: 'Because similar triangles keep the ratio fixed under scaling; only the baseline sets the size' },
      ] },
      { level: 'L4', questions: [
        { q: 'An observer 8 m from a flagpole sights its top at the 3-4-5 angle, 36.87 degrees. Find the pole\u2019s height and the sight-line length.', solution: ['Take: $\\tan 36.87^{\\circ} = 0.75$, so $h = 8 \\times 0.75 = 6\\ \\text{m}$.', 'Split: the sight line is the hypotenuse of the 8-6 triangle.', 'Now, $\\sqrt{8^{2} + 6^{2}} = \\sqrt{100} = 10\\ \\text{m}$ — the 6-8-10 triangle again.', 'Hence the pole is 6 m and the sight line 10 m.'], answer: 'Height 6 m; sight line 10 m' },
        { q: 'A graph\u2019s x-axis is stretched to double its honest division size. What does the stretching do to the visual slope, and what is the defence?', solution: ['Take: doubling the horizontal divisions compresses the same run into less paper.', 'Now, a shorter run under the same rise makes every line look steeper — the visual slope roughly doubles while the data is unchanged.', 'Hence the defence: fix the division size, label quantity and unit, and read slopes from the units\u2019 own scale, never from apparent steepness.'], answer: 'The same data looks steeper; honest fixed scales and unit-labelled axes are the defence' },
      ] },
      { level: 'L5', questions: [
        { q: 'Show the full similar-triangle scaling from the 3-4-5 anchor to the 8 m flagpole problem, with a diagram.', solution: ['Split: the anchor triangle is 3-4-5 with $\\tan\\theta = \\frac{3}{4} = 0.75$.', 'Take: the flagpole triangle has adjacent 8 m, so the scale factor is $\\frac{8}{4} = 2$.', 'Now, every side doubles: opposite $3 \\times 2 = 6\\ \\text{m}$, hypotenuse $5 \\times 2 = 10\\ \\text{m}$.', 'Hence the ratio survived the scaling untouched — $\\tan\\theta = 0.75$ still — and the height fell out as 6 m.'], answer: 'Scale factor 2: the 6-8-10 triangle, height 6 m, ratio 0.75 unchanged', figures: [{ caption: 'The similar-triangle scaling map: one anchor angle, two baselines, one unchanged ratio', svg: pf4Svg(520, 200, 'Similar triangles scaling map from the 3-4-5 anchor to the flagpole triangle', [
          pf4Line(60, 150, 200, 150, c4.ink, 1.8),
          pf4Line(200, 150, 200, 100, c4.green, 1.8),
          pf4Line(60, 150, 200, 100, c4.amber, 2),
          pf4Txt(130, 168, '3-4-5 anchor', 11, c4.ink, 'middle'),
          pf4Txt(240, 122, 'tan = 3/4 = 0.75', 11.5, c4.orange, 'middle', '700'),
          pf4Arrow(215, 138, 265, 138, c4.mid, 2),
          pf4Txt(240, 108, 'scale x2', 10, c4.mid, 'middle'),
          pf4Line(265, 170, 465, 170, c4.ink, 1.8),
          pf4Line(465, 170, 465, 70, c4.green, 1.8),
          pf4Line(265, 170, 465, 70, c4.amber, 1.8),
          pf4Txt(365, 188, '6-8-10 flagpole triangle', 11, c4.ink, 'middle'),
          pf4Txt(482, 120, '6 m', 11.5, c4.green, 'start', '700'),
          pf4Txt(365, 60, 'tan still 0.75', 11.5, c4.tealInk, 'middle', '700'),
        ]) }] },
        { q: 'A heating curve reads 21.0 degrees Celsius at 0 min, 24.0 at 2 min, 27.0 at 4 min. Compute the slope with units and state what physical quantity it carries.', solution: ['Take: rise $= 27.0 - 21.0 = 6.0$ degrees over run $= 4 - 0 = 4\\ \\text{min}$.', 'Now, $\\frac{6.0}{4} = 1.5$.', 'Attach units: degrees Celsius per minute.', 'Hence the slope is $1.5\\ \\text{deg/min}$ \\u2014 the heating rate; the same slope-logic as the runner, one quantity swapped.'], answer: '$1.5\\ \\text{deg/min}$, the rate of temperature rise' },
      ] },
      { level: 'L6', questions: [
        { q: 'On x = 3t\u00b2, argue from the pinned numbers why the tangent at 2 s is the better representative of the motion at that instant than the 0-to-2 secant.', solution: ['Split: the secant averages a whole interval; the tangent speaks for one instant.', 'Take: the interval\\u2019s average is $\\frac{12 - 0}{2} = 6\\ \\text{m/s}$, blending the slow start with the fast finish.', 'Now, at the 2 s mark itself the curve\\u2019s steepness is $6t = 12\\ \\text{m/s}$ \\u2014 twice the interval average.', 'Check: the average of 0-to-1 and 1-to-2 secants (3 and 9) is 6, confirming the blend.', 'Hence the tangent is the motion\u2019s truth AT the point; the secant is the interval\\u2019s bookkeeping \\u2014 12 versus 6, both honest, different questions.'], answer: 'The tangent carries the instant (12 m/s); the secant averages the interval (6 m/s)', figures: [{ caption: 'Secant versus tangent on x = 3t\u00b2: the interval average and the instant truth, 6 against 12', svg: pf4Svg(520, 210, 'Secant versus tangent mini graph on the 3t-squared curve', [
          pf4Line(60, 160, 480, 160, c4.ink, 2),
          pf4Line(60, 160, 60, 40, c4.ink, 2),
          pf4Line(60, 160, 140, 160, c4.orange, 2),
          pf4Line(140, 160, 175, 128, c4.orange, 2),
          pf4Line(175, 128, 210, 64, c4.orange, 2),
          pf4Txt(270, 145, 'x = 3t\u00b2', 12, c4.orange, 'middle', '700'),
          pf4Line(60, 160, 230, 112, c4.mid, 2, '6 4'),
          pf4Txt(205, 176, 'secant: avg 6 m/s', 10.5, c4.mid, 'middle'),
          pf4Line(158, 128, 305, 40, c4.amber, 1.8),
          pf4Circle(210, 64, 4.5, c4.amber),
          pf4Txt(330, 55, 'tangent: 12 m/s at 2 s', 10.5, c4.amber, 'middle'),
          pf4Txt(270, 195, 'both slopes honest \\u2014 different questions', 10.5, c4.tealInk, 'middle'),
        ]) }] },
        { q: 'A classmate reads the runner\u2019s graph and reports \u201cthe speed is 5\u201d. Repair the statement in the toolkit\u2019s terms.', solution: ['Split: a bare 5 is half a quantity \\u2014 no unit, no quantity named.', 'Take: the graph\\u2019s axes are position in metres against time in seconds, so the slope\u2019s units are m/s.', 'Now, the repaired claim: the runner\\u2019s speed is $5\\ \\text{m/s}$, constant across the recorded four seconds.', 'Hence the repair attaches quantity, value and unit \\u2014 the chapter\\u2019s first habit \\u2014 and the claim becomes testable.'], answer: 'The speed is $5\\ \\text{m/s}$ \\u2014 quantity, value and unit attached' },
      ] },
    ] },
  ],
}


/* ================================================================== */
/* lesson 1.5 — from docs/research/pf-ch01-wip/part-pf105.ts            */
/* ================================================================== */

const c05 = { ink: '#166534', mid: '#65a30d', teal: '#0d9488', tealInk: '#0f766e', amber: '#d97706', orange: '#ea580c', red: '#dc2626', green: '#16a34a', panel: '#fef3c7', panel2: '#ffedd5', sep: '#fcd34d', faint: '#5eead4', white: '#ffffff', paper: '#fffdf5' }
const f05 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

const pf05Svg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${Array.isArray(body) ? body.join('') : body}</svg>`
const pf05Txt = (x: number, y: number, s: string, size = 13, color = c05.ink, anchor = 'middle', weight = '600'): string =>
  `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${x}" y="${y}" font-family="${f05}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const pf05Line = (x1: number, y1: number, x2: number, y2: number, color = c05.ink, w = 1.8, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const pf05Box = (x: number, y: number, w: number, h: number, fill: string, stroke: string, r = 8): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`
const pf05Circle = (cx: number, cy: number, r: number, fill: string, stroke = 'none', sw = 0): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${stroke !== 'none' ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
const pf05Arrow = (x1: number, y1: number, x2: number, y2: number, color = c05.ink, w = 1.8): string =>
  pf05Line(x1, y1, x2, y2, color, w) + `<circle cx="${x2}" cy="${y2}" r="3.5" fill="${color}"/>`

export const lessonPf105: Lesson = {
  id: 'pf-laws-theories-and-guesses',
  number: '1.5',
  title: 'Laws, Theories and Guesses',
  concepts: ['physical law', 'hypothesis', 'falsifiability', 'theory', 'measurement uncertainty', 'pendulum inquiry', 'pattern to law', 'reproducibility'],
  objectives: [
    'Separate a hypothesis from a theory and from a physical law, and state what each may claim',
    'Run the falsifiability loop of hypothesis, prediction, measurement and verdict, and gate every claim with reproducibility',
    'Carry the pendulum inquiry from two stopwatch pairs to the square-root pattern, with the field set to 9.81 metres per second squared',
    'Quote every reading with its honest range and compute a fractional uncertainty as a percent',
    'Explain why laws get better rather than dead, and practice the ethics of the loop',
  ],
  prerequisites: ['pf-estimation-and-order-of-magnitude', 'pf-the-physicists-tool-kit'],
  sources: ['hrw-fop-measurement', 'ncert-keph101-units'],
  blocks: [
    { kind: 'heading', text: 'From Measurement to Law' },
    { kind: 'para', text: 'Every law in this book began as a column of readings. Someone measured carefully, wrote the numbers down, measured again the next day, and kept measuring until the columns stopped wandering — and only then looked for the pattern living inside them. The ascent from measurement to law has three landings. The first is the measurement itself: a quantity, an instrument, a unit, and an honest uncertainty riding along with every reading. The second is the reproducible pattern: a relation between the measured quantities that keeps reappearing whenever the measurement is repeated — by the same hands, then by different hands, then by different laboratories with different instruments. The third is the law: the pattern stated compactly, as a relation between quantities rather than a pile of tables, holding in every honest measurement anyone has managed to take. This lesson walks that ascent on the oldest laboratory bench in physics — a weight swinging on a string — and watches a guess harden into a pattern, and the pattern settle into a law.' },
    { kind: 'para', text: 'Three words name the stages of a claim\u2019s maturity, and physics keeps them sharply separated because each is allowed to claim something different. A hypothesis is a guess shaped so that a measurement could settle it: specific, falsifiable, and entitled to nobody\u2019s trust yet. A physical law is a pattern that has already survived: a compact relation among measured quantities, usually an equation, that no honest measurement has broken inside the domain where it was tested. A theory is something else again — not a pattern but an explanation, a deeper structure that says why the laws hold, connects them to one another, and predicts laws nobody has measured yet. The rungs are earned in order and can be lost in order: a hypothesis that fails its test is retired, a law that meets an honest counter-example is bounded by it, and a theory that mispredicts is revised while the readings that convicted it stand untouched. Explanation never outranks measurement; that ranking is the whole constitution of the subject. The discipline\u2019s pride is not in never guessing — every law in this chapter began as a guess — but in never trusting a guess past what its measurements have paid for.' },
    { kind: 'para', text: 'Between the pattern and the law stands a gate, and the gate is reproducibility. One laboratory\u2019s result, however careful, is a rumor until a second laboratory — different hands, different instruments, different habits and prejudices — recovers the same pattern within the stated uncertainties. More than one celebrated result has died at exactly this gate: announced by one group, and never seen again by any other. The gate only works because the traffic through it is honest, and honesty here has a precise meaning: every reading travels with its range, and the range is reported even when it is embarrassingly wide. No instrument reads nature exactly, so a measurement without an uncertainty is not a stronger claim — it is an incomplete one. This lesson uses only the simplest piece of the uncertainty craft, a stopwatch and its honest tenth of a second; chapter 2 will build the full machinery. What must be settled now is the habit: quote the range, expect the second laboratory, and call nothing a law until both have spoken.' },
    { kind: 'callout', tone: 'definition', title: 'Law, theory, hypothesis — three rungs, three claims', text: 'A hypothesis is a testable guess: a specific statement that some measurement could confirm or kill. It may claim attention, never trust. A physical law is a reproducible pattern stated compactly — a relation between measured quantities, often an equation — that has survived every honest test inside its domain; it may claim exactly the measurements it has survived, and nothing beyond them. A theory is an explanatory structure: a body of ideas that says why the laws hold, unifies patterns that looked separate, and predicts new ones; it may claim everything the laws claim plus the predictions that have themselves survived measurement. The three are collaborators, not competitors: hypotheses feed laws, theories explain laws, and laws anchor theories to the bench. A failed test retires a hypothesis; it never retires the readings that tested it.' },
    { kind: 'terms', items: [
      { term: 'physical law', def: 'A compact relation between measured quantities — usually an equation — that has held in every honest measurement within its stated domain. A law describes the pattern; it does not, by itself, explain why the pattern exists.' },
      { term: 'hypothesis', def: 'A specific, testable guess, phrased so that some conceivable measurement could prove it wrong. Hypotheses earn promotion by surviving the loop of prediction, measurement and verdict — and by being reproduced.' },
      { term: 'falsifiability', def: 'The property of being breakable by some honest measurement. A claim built so that no reading could ever refute it makes no contact with experiment, and the craft sets such claims outside physics. The demand costs nothing to meet — phrase the guess with a number and a setup — and pays everything, because only a breakable claim can be right.' },
      { term: 'reproducibility', def: 'The demand that an independent measurement — different hands, different instruments, a different laboratory — recover the same result within its stated uncertainty. One laboratory is a rumor; a second agreement makes it evidence.' },
      { term: 'uncertainty', def: 'The honest range that rides with every reading, set by the instrument and the method. Quoted as a plus-or-minus or as a percent, it is part of the measurement itself, not an apology attached afterward. A reading\u2019s range is the instrument\u2019s signature, as characteristic as its least count.' },
    ] },

    { kind: 'heading', text: 'The Test That Can Fail' },
    { kind: 'para', text: 'A claim earns the name scientific only if it can fail. That sounds like a weakness and is in fact the discipline\u2019s engine. A hypothesis must be phrased so that some measurement, honestly taken, could prove it wrong — otherwise no reading, however it lands, means anything, and the claim makes no contact with the world. The guess that bobs of different mass swing in different times on the same string is a real hypothesis: hang two bobs, time them, and nature answers. A claim shaped so that every conceivable outcome confirms it — each bob swings in its own way, in its own time — can never be tested, never be wrong, and therefore never be right in any useful sense. Falsifiability is not a threat held over a theory; it is the door through which evidence enters. The sharper the prediction, the wider that door swings, and the more the verdict can teach. That is why the bench prefers a bold hypothesis that risks a clean failure over a cautious one that merely restates what the instrument already shows: boldness buys information.' },
    { kind: 'para', text: 'The working grammar that turns guesses into laws is a loop of four moves, and working physicists run it so often it becomes invisible. State the hypothesis specifically enough to be broken. Derive from it a prediction for a case nobody has measured yet — a number with a unit, written down before the instrument is touched. Take the honest measurement, uncertainty included, under exactly the conditions the prediction described. Then deliver the verdict: does the reading land inside the predicted range or not? The loop then repeats, because one survival proves little and one failure proves a lot — and the order of the moves is not decorative. Prediction comes before measurement precisely so that the reading can contradict it; a prediction written after the data is not a prediction but a description, and the loop\u2019s whole power lives in that order. The list below is the loop in its official costume; run informally, it is simply the way a careful mind asks questions of nature.' },
    { kind: 'list', ordered: true, items: [
      'Hypothesis: state the guess specifically enough to be broken — name the quantities, the setup, and the result that would count against it.',
      'Prediction: compute what the hypothesis says a fresh measurement will give — a number with a unit, written down before the instrument is touched.',
      'Measurement: take the honest reading with its uncertainty, under the conditions the prediction described, and record what arrived rather than what was hoped for.',
      'Verdict: compare prediction and measurement within their ranges; survival earns trust and a sharper next prediction, failure forces repair or retirement — and both outcomes are progress.',
    ] },
    { kind: 'callout', tone: 'insight', title: 'A failed prediction is a gift', text: 'The loop pays whichever way the verdict lands. A hypothesis that survives has bought a little trust and the right to make a sharper prediction next; a hypothesis that fails has just revealed where the current picture of nature is wrong, which is the most valuable thing an experiment can hand over. The craft therefore records and reports failed verdicts rather than burying them, because a pattern of failures points directly at the repair. What the loop cannot forgive is a verdict arranged to save the claim — a reading discarded without cause, an outlier hidden, an uncertainty quietly shrunk until the prediction fits. That one dishonesty poisons the gate of reproducibility on which every law in this chapter stands.' },

    { kind: 'heading', text: 'The Pendulum Inquiry' },
    { kind: 'para', text: 'The inquiry that fills the rest of this lesson needs one stopwatch, one string, one small weight, and the patience to repeat readings until they deserve trust. Hang the weight from a 1.0 m string, pull it aside through a small angle, let it go, and time the swing — then time ten swings and divide by ten, so the reaction time of the thumb spreads thin across many periods. The timing trick matters more than it looks: one swing timed once mixes the pendulum\u2019s motion with the thumb\u2019s delays, while ten swings timed together spread those delays across ten periods, and the ratio work later in the lesson leans on that thinning. Shorten the string to 0.25 m and do it all again. Before any timing, the loop of the last section runs in full: the hypothesis is that the period depends only on the string length and the local gravitational field; the prediction, worked through in the example below, is that the longer string takes longer in a definite ratio; the measurements land in the table of the next section; and the verdict is delivered against the prediction, not against anyone\u2019s hopes. Figure 1 draws the loop as the bench actually experiences it — readings collected, tabulated, graphed, compressed into a pattern, and stated as a claim that must walk back to the bench for every fresh test.' },
    { kind: 'figure', caption: 'The inquiry loop: readings collected, tabulated, graphed, and compressed into a pattern, with a claim that returns to the bench — the dashed Test arrow — until it survives every honest retry.', svg: pf05Svg(640, 320, 'The inquiry loop with five boxes — collect, table, graph, pattern, claim — cycling clockwise, and a dashed test arrow returning from claim to collect', [
      pf05Txt(320, 26, 'The Inquiry Loop', 16, c05.tealInk, 'middle', '700'),
      pf05Box(265, 42, 110, 44, c05.paper, c05.tealInk, 7),
      pf05Txt(320, 60, 'Collect', 13, c05.ink, 'middle', '700'),
      pf05Txt(320, 76, 'many readings', 10, c05.tealInk, 'middle'),
      pf05Box(480, 118, 110, 44, c05.panel, c05.tealInk, 7),
      pf05Txt(535, 136, 'Table', 13, c05.ink, 'middle', '700'),
      pf05Txt(535, 152, 'rows of L and T', 10, c05.tealInk, 'middle'),
      pf05Box(415, 236, 110, 44, c05.paper, c05.tealInk, 7),
      pf05Txt(470, 254, 'Graph', 13, c05.ink, 'middle', '700'),
      pf05Txt(470, 270, 'T against L', 10, c05.tealInk, 'middle'),
      pf05Box(115, 236, 110, 44, c05.panel, c05.tealInk, 7),
      pf05Txt(170, 254, 'Pattern', 13, c05.ink, 'middle', '700'),
      pf05Txt(170, 270, 'a ratio appears', 10, c05.tealInk, 'middle'),
      pf05Box(50, 118, 110, 44, c05.paper, c05.tealInk, 7),
      pf05Txt(105, 136, 'Claim', 13, c05.ink, 'middle', '700'),
      pf05Txt(105, 152, 'T as sqrt L', 10, c05.tealInk, 'middle'),
      pf05Arrow(378, 76, 498, 112, c05.mid, 1.8),
      pf05Arrow(548, 166, 515, 230, c05.mid, 1.8),
      pf05Arrow(410, 258, 230, 258, c05.mid, 1.8),
      pf05Arrow(162, 232, 112, 168, c05.mid, 1.8),
      pf05Line(108, 114, 262, 68, c05.amber, 2, '5 4'),
      pf05Circle(262, 68, 3.5, c05.amber),
      pf05Txt(185, 82, 'Test', 11, c05.amber, 'middle', '700'),
      pf05Txt(320, 306, 'the dashed arrow is the test: every claim returns to the bench until it survives', 11, c05.tealInk, 'middle'),
    ]) },
    { kind: 'para', text: 'When the inquiry\u2019s ratios settle, they point at one compact statement, and the statement is the pendulum law: the period of a small swing equals two pi times the square root of the length divided by the local gravitational field. With the field set to $g = 9.81\\ \\text{m/s}^{2}$, the value this chapter\u2019s clocks use, the equation earns its numbers honestly — and its shape is what the data must test. Notice what the law does not contain: no mass, no push, no material of the string beyond its length. Those absences are not oversights; they are claims, each one falsifiable by a bench that can hold them. A heavier bob, a stronger push, a different string material — the law bets that none of them moves the period, and the bench is free to collect the winnings. The worked example below runs the inquiry\u2019s data chain from two stopwatch pairs to the square-root claim, and the derivation that follows shows why four times the length must give exactly twice the period — with no measuring at all, just the square root doing its work.' },
    { kind: 'equation', latex: 'T = 2\\pi\\sqrt{\\frac{L}{g}}', note: 'The small-swing pendulum law: T is the period of one full swing, L the string length, and g the local gravitational field, $9.81\\ \\text{m/s}^{2}$ where this chapter\u2019s clocks are set. The length sits under a square root — the feature every ratio in the inquiry must expose.' },
    { kind: 'example', title: 'From two stopwatch pairs to a square-root claim', steps: [
      'Split: two pendulums, one stopwatch — the 1.0 m string reads 2.006 s for its period and the 0.25 m string reads 1.003 s.',
      'Take the length ratio: $\\frac{1.0}{0.25} = 4$, so the long string is four times the short one.',
      'Take the period ratio: $\\frac{2.006}{1.003} = 2$, so the long pendulum takes twice as long per swing.',
      'Check the shape: a factor of 4 in length becoming a factor of 2 in period is the signature of a square root, because $\\sqrt{4} = 2$.',
      'Now, state the claim the pair supports: the period grows as the square root of the length, $T \\propto \\sqrt{L}$.',
      'Hence the data chain lands exactly where the pendulum law stands: put the length over g under a root, and the same factor of 2 falls out of $\\sqrt{L/g}$.',
    ], answer: 'The period is proportional to the square root of the length: $T \\propto \\sqrt{L}$' },
    { kind: 'derivation', title: 'Why four times the length gives twice the period', statement: 'The pendulum law puts the length under a square root, so the ratio of any two periods follows from the ratio of the lengths alone — the constants cancel before the square root is ever taken.', steps: [
      { label: 'Take the ratio of two periods', formula: '\\frac{T_{1}}{T_{2}} = \\frac{2\\pi\\sqrt{L_{1}/g}}{2\\pi\\sqrt{L_{2}/g}}', explanation: 'The same constant 2π and the same local g sit in numerator and denominator, so both are set to cancel.' },
      { label: 'Cancel and simplify', formula: '\\frac{T_{1}}{T_{2}} = \\sqrt{\\frac{L_{1}}{L_{2}}}', explanation: 'The ratio of two square roots is the square root of the ratio — the root keeps the ratio of lengths and discards everything universal.' },
      { label: 'Insert the measured lengths', formula: '\\frac{T_{1}}{T_{2}} = \\sqrt{\\frac{1.0}{0.25}} = \\sqrt{4} = 2', explanation: 'The 1.0 m string is four times the 0.25 m string, and the square root of 4 is exactly 2.' },
      { label: 'Check against the stopwatch', formula: 'T_{1} = 2 \\times T_{2} = 2 \\times 1.003\\ \\text{s} = 2.006\\ \\text{s}', explanation: 'The measured pair obeys the ratio the law demands — pattern and formula agree, which is what survival looks like.' },
    ], result: 'Quadrupling the length doubles the period: $\\sqrt{4} = 2$, and the pinned readings obey it — $1.003\\ \\text{s} \\times 2 = 2.006\\ \\text{s}$. The rule is pure structure; no constant is needed.' },

    { kind: 'heading', text: 'What the Data Said' },
    { kind: 'figure', caption: 'Left: the inquiry\u2019s two pendulums on strings of honest 4:1 ratio — the 1.0 m string swinging with period 2.006 s, the 0.25 m string with 1.003 s. Right: both readings on a T-versus-L graph, with the square-root curve passing through the two points.', svg: pf05Svg(680, 340, 'Two pendulums of length 1.0 metre and 0.25 metre with periods 2.006 and 1.003 seconds, beside a T-versus-L scatter with the square-root curve through both data points', [
      pf05Txt(340, 24, 'The Pendulum Pair and Its Graph', 15, c05.tealInk, 'middle', '700'),
      pf05Txt(150, 56, 'one stopwatch, two strings', 11, c05.ink, 'middle'),
      pf05Line(55, 78, 245, 78, c05.sep, 1.8),
      pf05Circle(110, 78, 3, c05.ink),
      pf05Circle(200, 78, 3, c05.ink),
      pf05Line(110, 78, 110, 258, c05.ink, 1.8),
      pf05Circle(110, 271, 13, c05.teal, c05.tealInk, 2),
      pf05Txt(98, 170, 'L = 1.0 m', 11.5, c05.ink, 'end', '700'),
      pf05Txt(110, 302, 'T = 2.006 s', 11.5, c05.tealInk, 'middle', '700'),
      pf05Line(200, 78, 200, 123, c05.ink, 1.8),
      pf05Circle(200, 131, 8, c05.teal, c05.tealInk, 2),
      pf05Txt(214, 100, 'L = 0.25 m', 11.5, c05.ink, 'start', '700'),
      pf05Txt(214, 136, 'T = 1.003 s', 11.5, c05.tealInk, 'start', '700'),
      pf05Txt(150, 324, '4x the string, 2x the period', 11, c05.amber, 'middle', '700'),
      pf05Line(365, 55, 365, 300, c05.sep, 1.5, '4 5'),
      pf05Line(428, 60, 428, 272, c05.ink, 2),
      pf05Line(428, 272, 652, 272, c05.ink, 2),
      pf05Txt(428, 50, 'T (s)', 11, c05.tealInk, 'middle', '700'),
      pf05Txt(540, 306, 'L (m)', 11, c05.tealInk, 'middle', '700'),
      pf05Line(423, 185, 428, 185, c05.ink, 2),
      pf05Txt(420, 189, '1.0', 10, c05.ink, 'end'),
      pf05Line(423, 97, 428, 97, c05.ink, 2),
      pf05Txt(420, 101, '2.0', 10, c05.ink, 'end'),
      pf05Txt(420, 276, '0', 10, c05.ink, 'end'),
      pf05Line(472, 272, 472, 278, c05.ink, 2),
      pf05Txt(472, 290, '0.25', 10, c05.ink, 'middle'),
      pf05Line(516, 272, 516, 278, c05.ink, 2),
      pf05Txt(516, 290, '0.5', 10, c05.ink, 'middle'),
      pf05Line(559, 272, 559, 278, c05.ink, 2),
      pf05Txt(559, 290, '0.75', 10, c05.ink, 'middle'),
      pf05Line(603, 272, 603, 278, c05.ink, 2),
      pf05Txt(603, 290, '1.0', 10, c05.ink, 'middle'),
      pf05Line(428, 96, 603, 96, c05.sep, 1.5, '3 4'),
      pf05Line(603, 96, 603, 272, c05.sep, 1.5, '3 4'),
      pf05Line(428, 184, 472, 184, c05.sep, 1.5, '3 4'),
      pf05Line(472, 184, 472, 272, c05.sep, 1.5, '3 4'),
      pf05Line(428, 272, 446, 217, c05.mid, 1.8),
      pf05Line(446, 217, 463, 194, c05.mid, 1.8),
      pf05Line(463, 194, 481, 176, c05.mid, 1.8),
      pf05Line(481, 176, 498, 161, c05.mid, 1.8),
      pf05Line(498, 161, 516, 148, c05.mid, 1.8),
      pf05Line(516, 148, 533, 136, c05.mid, 1.8),
      pf05Line(533, 136, 551, 125, c05.mid, 1.8),
      pf05Line(551, 125, 568, 115, c05.mid, 1.8),
      pf05Line(568, 115, 586, 106, c05.mid, 1.8),
      pf05Line(586, 106, 603, 96, c05.mid, 1.8),
      pf05Line(603, 96, 620, 88, c05.mid, 1.8),
      pf05Line(620, 88, 638, 80, c05.mid, 1.8),
      pf05Circle(603, 96, 5.5, c05.amber, c05.paper, 1.5),
      pf05Circle(472, 184, 5.5, c05.amber, c05.paper, 1.5),
      pf05Txt(596, 82, 'T = 2.006 s', 10.5, c05.amber, 'end', '700'),
      pf05Txt(484, 198, 'T = 1.003 s', 10.5, c05.amber, 'start', '700'),
    ]) },
    { kind: 'para', text: 'Put the two readings side by side and the pattern announces itself. The long string is four times the short one — $\\frac{1.0}{0.25} = 4$ — and the long period is exactly twice the short one — $\\frac{2.006}{1.003} = 2$. A factor of 4 in the length becoming a factor of 2 in the period is the square root\u2019s signature, and the graph on the right of Figure 2 shows why the eye believes it: the two points do not sit on a straight line, which would mean the period grows in step with the length, nor on a falling curve, which would mean the period shrinks as the string grows. They sit on the rising, flattening curve of a square root, and the curve drawn through them is the law\u2019s own shape. A straight line and a square root part ways gently near the origin, which is exactly why the inquiry reaches for the far point at 1.0 m instead of trusting a pair of nearby lengths: the farther the second point sits from the first, the harder it is for the wrong curve to hide between them. Two points do not make a law — but they pin the pattern\u2019s signature, and every fresh length the bench tries is a new point the pattern must catch.' },
    { kind: 'para', text: 'The table below records the pinned pair in the form the bench produced it, and the ratio row is the pattern\u2019s one-line summary: four times the length, two times the period. What the data said, said slowly, is this. The verdict of the loop was survival: the prediction derived from the square-root guess — double the period when the length quadruples — matched the stopwatch within its honest tenth of a second. The pattern then did what patterns must: it offered itself for reproducibility, and any second bench with the same two strings, the same field of 9.81 metres per second squared, and the same patience should recover the same ratio within the same ranges. Reproducibility, met properly, is not a formality but a second measurement with its own uncertainties, and the pattern is expected to survive it the same way it survived the first. A pattern only one bench can see is a rumor wearing a graph; a pattern every bench recovers is on its way to being a law. The loop does not end when the claim is stated — it ends, provisionally, when independent measurements stop being able to break it.' },
    { kind: 'callout', tone: 'historical', title: 'Galileo\u2019s swinging strings, 1602 era', text: 'In his pendulum work of the 1602 era, Galileo timed swings against his own pulse and against water clocks, and found the period ruled by the length of the string — not by the weight of the bob, and hardly at all by how far the swing travelled, so long as the angle stayed small. The mass result carried the surprise: heavy bobs and light bobs on the same string kept the same time, which no intuition of the day expected. Accounts of his demonstrations describe the claim being put to audiences as a puzzle rather than a formula — the pendulum as a piece of theatre with a measurement inside. The law this lesson states in one line was, in that era, a pattern won the hard way, from strings, pulses and patience.' },
    { kind: 'table', caption: 'The inquiry\u2019s pinned pair and its ratio: four times the length, two times the period.', head: ['Pendulum', 'L (m)', 'T (s)'], rows: [
      ['the 1.0 m string', '1.0', '2.006'],
      ['the 0.25 m string', '0.25', '1.003'],
      ['long string over short', '4x', '2x'],
    ] },

    { kind: 'heading', text: 'Every Reading Carries a Range' },
    { kind: 'para', text: 'Now look hard at the instrument, because the verdict of the loop is only as honest as the readings that feed it. A handheld stopwatch started and stopped by a human thumb is not a precision machine: the thumb reacts, the eye lags, and against a swing of about two seconds those delays are worth roughly a tenth of a second either way. So the reading written down — 2.0 s for the 1.0 m pendulum — is not a digit sitting on the true value; it is a band. The honest statement is $2.0 \\pm 0.1\\ \\text{s}$: the true period, whatever it is, lives somewhere between 1.9 s and 2.1 s, and the instrument cannot say where. The pendulum law, working from $g = 9.81\\ \\text{m/s}^{2}$, puts the 1.0 m period at 2.006 s — and the point is that 2.006 s sits comfortably inside the band. The reading and the law have not quarrelled; they have agreed as far as the instrument allows, which is the only agreement a bench ever promises. Note the bookkeeping: the band is symmetrical because the thumb\u2019s earliness and lateness cost about the same, and nothing in the reading suggests the true value prefers either edge.' },
    { kind: 'para', text: 'This is where the lesson\u2019s quiet miracle happens: the pattern survives uncertainty without any cleverness at all, because laws connect quantities rather than exact digits. The square-root claim was earned from a ratio — four times the length, two times the period — and ratios of bands are still bands: a 2.0 s reading against a 1.0 s reading carries its tenths on both sides, and the doubling still stands well within them. Precision is not needed to establish the shape of a pattern, only enough to exclude the rival shapes: a straight-line proportionality would demand a factor of 4 in the period, and no honest thumb-produced band can be stretched from 2 to 4. The size of the honest range matters, though, and it has a currency: percent. The worked example below prices one stopwatch digit — a tenth of a second on a 2.0 s reading — and the answer, about 5 percent, is the kind of number every bench should know about its own instrument before trusting any verdict it produces. The same pricing works on every instrument this chapter has met: the metre stick\u2019s millimetre, the balance\u2019s tenth of a gram — each carries its percent, and each percent depends on how large the measured quantity is.' },
    { kind: 'example', title: 'Pricing one stopwatch digit: 0.1 s on a 2.0 s reading', steps: [
      'Split: one period, one stopwatch, a reading of 2.0 s that can be off by $\\pm 0.1\\ \\text{s}$ either way.',
      'Take the band: the true period lies between $2.0 - 0.1 = 1.9\\ \\text{s}$ and $2.0 + 0.1 = 2.1\\ \\text{s}$.',
      'Form the fraction: $\\frac{0.1}{2.0} = 0.05$ — the uncertainty divided by the reading itself.',
      'Convert to percent: $0.05 \\times 100 = 5\\%$.',
      'Check against the law: the true period 2.006 s sits inside 1.9 to 2.1 s, so the band and the pendulum law agree.',
      'Hence every reading of this period carries about a 5 percent range, and the pattern survives because it connects quantities, not exact digits.',
    ], answer: 'About 5 percent — $\\pm 0.1\\ \\text{s}$ on a 2.0 s reading is a 5 percent range' },
    { kind: 'callout', tone: 'warn', title: 'No digits beyond the instrument', text: 'A stopwatch that can be off by a tenth of a second may report 2.0 s. It may not report 2.01 s, and it certainly may not report 2.006 s: each extra digit claims a precision the thumb never had, and the extra digits are not honesty — they are decoration. The same discipline runs in reverse: when the arithmetic produces 2.006 s and the instrument supports a tenth, the honest report is the band, not the trimmed digit. Chapter 2 builds the full error craft — least counts, significant figures, how uncertainties combine through a calculation — and every rule there is a sharpening of this one line: quote exactly the digits the instrument earns, and carry the range with every reading.' },

    { kind: 'heading', text: 'Laws That Got Better, Not Dead' },
    { kind: 'para', text: 'Laws do not usually die; they get better. The pattern that made Newton\u2019s mechanics the crown of physics — orbits, tides, falling bodies, all obeying a small set of relations — was not overturned when Einstein\u2019s relativity reframed motion and gravity in the twentieth century. What changed was the map\u2019s edges. At everyday speeds and everyday fields the new mechanics and the old one agree to beyond any school laboratory\u2019s power to distinguish, and the older relations keep every reading they ever survived: the school register, the bridge, the pendulum bench of this lesson. At the extremes — speeds approaching light, fields near very massive bodies — the two maps diverge, fresh measurements follow Einstein, and the domain of the older law is drawn around it honestly. A law, in this discipline, is a true map of its measured domain; refining the map where the domain ends is progress, not demolition. The refinements were won the same way this lesson\u2019s pattern was: predictions that diverged from the older map in a measurable region, instruments that finally reached that region, and verdicts that had no choice but to follow the readings.' },
    { kind: 'para', text: 'The same grammar protects the pendulum law of this lesson. Its domain is printed on its face: small swings, on strings long compared with the bob, in a uniform field — and inside that domain every honest bench recovers it. Step outside, to large angles where the small-swing description strains, and the period begins to drift from the formula; that drift is not the law\u2019s death but its boundary, and naming a boundary takes exactly the loop this lesson ran — a prediction, a measurement able to contradict it, and an honest verdict. Students who meet the phrase that Newton was proved wrong should hear the craft\u2019s correction: nothing in the school register\u2019s measurements was ever wrong; the map simply turns out to have edges, and better instruments found them. The mature response to a refined law is not embarrassment but curiosity about where the next edge lies — because an edge is always an invitation to the next inquiry. That is the emotional core of the section: a law with edges is not a disappointed hope but a finished map of an honest territory, waiting for a bigger atlas.' },
    { kind: 'callout', tone: 'insight', title: 'Newton holds for school registers; Einstein refines the extremes', text: 'The discipline\u2019s history, read through the loop, shows laws accumulating domains rather than being discarded. Newtonian mechanics holds wherever school registers, bridges and pendulum benches measure it — and it is used there today, without apology, because inside its domain it is so exact that no reading can tell the difference. Einstein\u2019s refinements take over at speeds and fields far outside that domain, and they do not erase the older map; they contain it as the limiting case every everyday measurement actually occupies. When this chapter\u2019s laws are used in later chapters, the same courtesy applies: state the domain, measure inside it, and treat an edge as the next inquiry\u2019s starting line.' },

    { kind: 'heading', text: 'The Ethics of the Loop' },
    { kind: 'para', text: 'The loop runs on trust, and trust has rules. Never discard a reading to fit the claim: a datum that looks wrong is reported, with the reason it looks wrong, and left in the table for the second laboratory to judge — history\u2019s quiet disasters begin with tidy tables. Report the uncertainty with every number, because a reading without its range invites the next reader to trust digits the instrument never earned. And treat reproducibility as the standing gate it is: the claim is not finished when one bench likes it, but when other benches, told exactly what was done, recover it within the stated ranges. A method that hides a step is the same offence as a table that hides a reading: the second laboratory cannot reproduce what it was never told. These are not manners; they are the load-bearing walls of the gate through which every law in this chapter passed. A student who practices them on a stopwatch and a string is practicing, in miniature, the same integrity that keeps the largest apparatus of science honest — and the habits cost nothing at the small scale, which is exactly when they should be built.' },
    { kind: 'callout', tone: 'exam', title: 'What examiners look for in a law-and-evidence answer', text: 'Name the loop\u2019s four stages in order, and keep prediction before measurement. Classify claims correctly: a testable guess is a hypothesis, a survived compact relation is a law, an explanatory structure is a theory — and a claim that cannot fail is none of them. Quote every reading with its uncertainty and compute a percent as the fraction uncertainty-over-reading times one hundred, so $\\pm 0.1\\ \\text{s}$ on 2.0 s is 5 percent. When a question invokes Galileo or Newton, keep dates and claims descriptive — the pendulum work of the 1602 era, the mass surprise, the refinement at the extremes — and never invent statistics. State a law\u2019s domain of validity when discussing refinements, and say explicitly what a failed prediction is good for: pointing at the repair.' },
    { kind: 'terms', items: [
      { term: 'empirical', def: 'Grounded in measurement rather than authority or argument. The loop\u2019s verdicts are empirical — they come from readings, and only readings, however eloquent the surrounding prose, can deliver them.' },
      { term: 'superseded', def: 'Replaced by a broader description covering a wider domain. A superseded law keeps its measured domain as a limiting case — Newton inside Einstein — rather than being erased by the successor.' },
      { term: 'domain of validity', def: 'The range of conditions inside which a law\u2019s predictions have actually been tested and hold. Stating the domain is part of stating the law, not a footnote to it.' },
    ] },

    { kind: 'quiz', items: [
      { q: 'A compact relation between measured quantities that has held in every honest measurement within its domain is called', options: ['a hypothesis', 'a physical law', 'a theory', 'an estimate'], answer: 1, explain: 'A physical law is the reproducible pattern itself — a compact statement connecting measured quantities that no honest measurement has yet broken inside its domain. A hypothesis is a guess still awaiting its test, a theory is the deeper structure that explains why the law holds, and an estimate is a bracket, not a claim about nature at all.' },
      { q: 'The inquiry clocked T = 2.006 s at L = 1.0 m and T = 1.003 s at L = 0.25 m. The pattern these two pairs point to is', options: ['$T \\propto L$', '$T \\propto 1/L$', '$T \\propto \\sqrt{L}$', '$T$ independent of $L$'], answer: 2, explain: 'Quadrupling the length from 0.25 m to 1.0 m doubled the period from 1.003 s to 2.006 s, and the square root of 4 is 2 — the signature of a square root. Direct proportion would have quadrupled the period, inverse proportion would have quartered it, and independence would have left it unmoved.' },
      { q: 'A stopwatch reading of 2.0 s carries an uncertainty of $\\pm 0.1\\ \\text{s}$ on every reading. The fractional uncertainty is', options: ['5 percent', '0.5 percent', '2 percent', '10 percent'], answer: 0, explain: 'The fraction is 0.1 over 2.0, which is 0.05, and 0.05 as a percent is 5 percent. The traps are dividing by the law\u2019s 2.006 s and rounding carelessly, or confusing the absolute 0.1 s with a percent — the fraction uses the reading itself, 2.0 s, and 0.1 over 2.0 is exactly one twentieth.' },
      { q: 'Exactly two quantities fix the period of a small swing. Which pair is it?', options: ['the bob mass and the string length', 'the bob mass and the local field', 'the initial push and the string length', 'the string length and the local field'], answer: 3, explain: 'Mass appears on both sides of the motion — the restoring pull proportional to m g and the inertia m — and cancels, so heavy and light bobs on the same string keep the same period. The length sits under the square root and g divides it, so both genuinely change T. This mass result was the surprise of the pendulum work of the 1602 era.' },
      { q: 'After Einstein\u2019s refinements at high speeds and strong fields, the Newtonian description of everyday motion is best described as', options: ['dead — its predictions were disproved', 'valid in its measured domain, refined at the extremes', 'demoted to a mere hypothesis', 'replaced by definition rather than by measurement'], answer: 1, explain: 'A law is a true map of its measured domain: Newtonian mechanics holds wherever school registers and everyday speeds measure it, and the refinements matter only at extremes far outside that domain. Better, not dead — what changed is the stated domain of validity, not the standing of the everyday measurements, which were always honest inside it.' },
    ] },
    { kind: 'exercises', title: 'Graded exercises', sets: [
      { level: 'L1', questions: [
        { q: 'Use the pendulum law $T = 2\\pi\\sqrt{L/g}$ to compute the period of a 1.0 m pendulum, taking $g = 9.81\\ \\text{m/s}^{2}$, and check the units of the result.', solution: ['Split: the law places the length over the field under one square root, with $2\\pi$ outside.', 'Take the root: $\\sqrt{\\frac{1.0}{9.81}} = \\sqrt{0.1019} = 0.3193$.', 'Multiply: $2\\pi \\times 0.3193 = 6.2832 \\times 0.3193 = 2.006$.', 'Check the units: metres over metres-per-second-squared leaves seconds squared, and the square root returns plain seconds.', 'Hence the 1.0 m pendulum swings with period $T = 2.006\\ \\text{s}$ at the chapter\u2019s field.'], answer: '$T = 2.006\\ \\text{s}$' },
        { q: 'Compute the period of the 0.25 m pendulum at the same field, and check the result against the 1.0 m period using the square-root rule.', solution: ['Split: same law, a quarter of the length under the root.', 'Take: $\\sqrt{\\frac{0.25}{9.81}} = \\sqrt{0.0255} = 0.1596$.', 'Multiply: $2\\pi \\times 0.1596 = 1.003$.', 'Check the shortcut: a quarter of the length under the root is half the result, and $\\frac{2.006}{2} = 1.003$.', 'Hence the pinned reading stands: $T = 1.003\\ \\text{s}$, exactly half the 1.0 m period.'], answer: '$T = 1.003\\ \\text{s}$ — half the 1.0 m period' },
      ] },
      { level: 'L2', questions: [
        { q: 'A pendulum swings with period 1.003 s on a 0.25 m string. Predict its period on a 1.0 m string without computing any square roots of g.', solution: ['Split: a ratio question needs only the square-root rule, not the constants.', 'Take the length ratio: $\\frac{1.0}{0.25} = 4$ — four times the string.', 'Now, the square root of 4 is 2, so the period doubles.', 'Check the rule\u2019s direction: a longer string can only slow the swing, so the period must grow, and doubling is growth.', 'Hence $1.003 \\times 2 = 2.006\\ \\text{s}$, the pinned long-string period.'], answer: '$2.006\\ \\text{s}$ — quadruple the length, double the period', figures: [{ caption: 'The pendulum-ratio map: four times the length enters the square root and the period doubles, 1.003 s to 2.006 s.', svg: pf05Svg(520, 170, 'Pendulum ratio map from 0.25 metre with 1.003 seconds to 1.0 metre with 2.006 seconds via the square root of 4', [
          pf05Box(30, 48, 150, 58, c05.paper, c05.tealInk, 7),
          pf05Txt(105, 66, 'pendulum 1', 11, c05.ink, 'middle', '700'),
          pf05Txt(105, 82, 'L = 0.25 m', 11.5, c05.tealInk, 'middle'),
          pf05Txt(105, 98, 'T = 1.003 s', 11.5, c05.tealInk, 'middle'),
          pf05Box(340, 48, 150, 58, c05.paper, c05.tealInk, 7),
          pf05Txt(415, 66, 'pendulum 2', 11, c05.ink, 'middle', '700'),
          pf05Txt(415, 82, 'L = 1.0 m', 11.5, c05.tealInk, 'middle'),
          pf05Txt(415, 98, 'T = 2.006 s', 11.5, c05.tealInk, 'middle'),
          pf05Arrow(185, 77, 335, 77, c05.mid, 1.8),
          pf05Txt(260, 64, 'length x 4', 10.5, c05.ink, 'middle'),
          pf05Txt(260, 94, 'period x 2', 10.5, c05.amber, 'middle', '700'),
          pf05Box(105, 120, 310, 42, c05.panel2, c05.amber, 7),
          pf05Txt(260, 136, 'sqrt(4) = 2, so the period doubles', 11.5, c05.amber, 'middle', '700'),
          pf05Txt(260, 152, '1.003 x 2 = 2.006 s', 11.5, c05.amber, 'middle'),
        ]) }] },
        { q: 'A pendulum reads 2.006 s on a 1.0 m string. Predict its period on a 0.25 m string, and state the ratio rule in both directions.', solution: ['Split: shortening the string runs the same rule backwards.', 'Take: $\\frac{0.25}{1.0} = \\frac{1}{4}$ of the length.', 'So, the square root of one quarter is one half, and the period halves: $\\frac{2.006}{2} = 1.003\\ \\text{s}$.', 'Check both directions: quadruple the length to double the period, quarter the length to halve it — one rule, two signs.'], answer: '$1.003\\ \\text{s}$; the square-root rule runs both ways' },
      ] },
      { level: 'L3', questions: [
        { q: 'The 1.003 s reading carries the same $\\pm 0.1\\ \\text{s}$ stopwatch range as the 2.0 s reading. Compute its fractional uncertainty as a percent and compare it with the 5 percent of the slower pendulum.', solution: ['Split: fraction equals uncertainty over reading, then times one hundred.', 'Take: $\\frac{0.1}{1.003} = 0.0997$.', 'So, the percent is $0.0997 \\times 100 \\approx 10\\%$.', 'Check: the same absolute tenth is a bigger fraction of a smaller reading, so the faster pendulum must cost more percent — and 10 percent is twice 5 percent, as expected.', 'Hence the short pendulum\u2019s readings carry about a 10 percent range, double the slower pendulum\u2019s 5 percent.'], answer: 'About 10 percent — twice the 5 percent carried by the 2.0 s reading' },
        { q: 'The 2.0 s reading spans 1.9 s to 2.1 s, and the pendulum law puts the true period at 2.006 s. Show that the reading never contradicts the law, and state the principle that makes this possible.', solution: ['Split: an honest reading is a band, not a digit.', 'Take the band: $2.0 \\pm 0.1\\ \\text{s}$ runs from 1.9 s to 2.1 s.', 'Now, $2.006\\ \\text{s}$ sits inside that band, so the stopwatch and the law agree as far as the instrument can speak.', 'Hence no reading of this period can contradict the law\u2019s value — laws connect quantities, and the band carries every digit the thumb actually earns.'], answer: 'The true 2.006 s lies inside the 1.9 to 2.1 s band, so reading and law agree', figures: [{ caption: 'The uncertainty band: a 2.0 s stopwatch reading honestly spans 1.9 s to 2.1 s, and the true period 2.006 s sits inside.', svg: pf05Svg(520, 176, 'Uncertainty band around a 2.0 second stopwatch reading spanning 1.9 to 2.1 seconds with the true 2.006 seconds inside', [
          pf05Txt(260, 24, 'One Reading, One Range', 13, c05.tealInk, 'middle', '700'),
          pf05Txt(260, 44, 'the stopwatch reads 2.0 s', 11.5, c05.ink, 'middle', '700'),
          pf05Box(160, 52, 200, 40, c05.panel, c05.amber, 4),
          pf05Line(260, 52, 260, 92, c05.amber, 1.8),
          pf05Circle(266, 72, 6, c05.green, c05.paper, 1.5),
          pf05Txt(280, 76, 'true 2.006 s', 11, c05.green, 'start', '700'),
          pf05Txt(152, 76, '\u00b1 0.1 s', 11, c05.amber, 'end', '700'),
          pf05Line(160, 92, 160, 104, c05.amber, 1.5, '3 3'),
          pf05Line(360, 92, 360, 104, c05.amber, 1.5, '3 3'),
          pf05Line(50, 110, 470, 110, c05.sep, 2),
          pf05Line(60, 104, 60, 116, c05.ink, 2),
          pf05Line(160, 104, 160, 116, c05.ink, 2),
          pf05Line(260, 104, 260, 116, c05.ink, 2),
          pf05Line(360, 104, 360, 116, c05.ink, 2),
          pf05Line(460, 104, 460, 116, c05.ink, 2),
          pf05Txt(60, 134, '1.8 s', 10.5, c05.ink, 'middle'),
          pf05Txt(160, 134, '1.9 s', 10.5, c05.ink, 'middle'),
          pf05Txt(260, 134, '2.0 s', 10.5, c05.ink, 'middle'),
          pf05Txt(360, 134, '2.1 s', 10.5, c05.ink, 'middle'),
          pf05Txt(460, 134, '2.2 s', 10.5, c05.ink, 'middle'),
          pf05Txt(260, 156, '0.1 / 2.0 = 0.05, so the honest range is 5 percent', 11, c05.tealInk, 'middle'),
        ]) }] },
      ] },
      { level: 'L4', questions: [
        { q: 'Classify each claim on the lesson\u2019s three rungs: (a) heavier bobs swing faster on the same string; (b) the period of a small swing is $2\\pi\\sqrt{L/g}$; (c) gravity\u2019s pull reflects the geometry of space around mass, refining Newton at the extremes.', solution: ['Split: the three claims sit at different rungs of maturity.', 'Take (a): a specific, testable guess — hang two bobs and time them. It is a hypothesis, and the loop retires it because the mass cancels.', 'Take (b): a compact relation between measured quantities that every honest small-swing measurement has obeyed. It is a physical law.', 'Take (c): an explanatory structure that says why the law holds and predicts refinements at extremes. It is a theory.', 'Hence hypothesis, law, theory — in the order the loop earns them.'], answer: '(a) hypothesis, (b) physical law, (c) theory' },
        { q: 'A student times the pendulum once, reads 2.0 s, and declares the square-root pattern proven. Name the two missing gates and state what each one demands.', solution: ['Split: the loop has four stages, and one reading clears barely one of them.', 'Take gate one, reproducibility: the pattern must reappear for other hands and other benches within the stated ranges — one lab is a rumor until a second agrees.', 'Take gate two, honest verdicts at scale: the claim must predict fresh cases — other lengths, other fields — that could break it, and every verdict must carry its $\\pm 0.1\\ \\text{s}$ range.', 'Check the loop\u2019s order: prediction before measurement is what lets any verdict mean anything at all.', 'Hence the student holds a hypothesis with one data point, not a law — the gates, not the enthusiasm, promote claims.'], answer: 'Reproducibility (independent benches recovering the pattern) and falsifiable predictions with honest ranges' },
      ] },
      { level: 'L5', questions: [
        { q: 'The 2.006 s reading carries $\\pm 0.1\\ \\text{s}$. Express that as a percent, then predict the period of a pendulum four times longer and the percent range of its readings on the same stopwatch.', solution: ['Split: two jobs — a percent now, a prediction after.', 'Take the percent: $\\frac{0.1}{2.006} = 0.0499$, so about 5 percent.', 'Now, four times the length doubles the period: $2 \\times 2.006 = 4.012\\ \\text{s}$.', 'Take the new percent: $\\frac{0.1}{4.012} = 0.0249$, about 2.5 percent.', 'Check the shape of the result: the percent falls as the reading grows — the same trade the short pendulum paid in reverse.', 'Hence the same thumb buys twice the precision on the slower pendulum — the absolute tenth stays put while the fraction shrinks.'], answer: 'About 5 percent at 2.006 s; the four-times pendulum runs 4.012 s with about a 2.5 percent range' },
        { q: 'A classmate claims the period is proportional to the length, reasoning that doubling 0.25 m to 0.5 m should obviously double the time. Diagnose the error and repair it with the law\u2019s own numbers.', solution: ['Split: the claim confuses a quantity with its square root.', 'Take the law: $T \\propto \\sqrt{L}$, so doubling the length multiplies the period by $\\sqrt{2} \\approx 1.414$, not by 2.', 'Now, the law\u2019s own numbers: the 0.25 m period is 1.003 s, so a 0.5 m string gives $1.003 \\times 1.414 \\approx 1.42\\ \\text{s}$, not 2.006 s.', 'Check: 2.006 s arrives only when the length has quadrupled, to 1.0 m.', 'Hence the repair: test ratios against the bench, not against what sounds obvious — the square root exists precisely to surprise that instinct.'], answer: 'T scales as the square root of L: doubling 0.25 m to 0.5 m gives about 1.42 s, not 2.006 s' },
      ] },
      { level: 'L6', questions: [
        { q: 'Explain, from the motion itself, why the bob\u2019s mass cancels out of the pendulum period — and say what the surviving law therefore contains.', solution: ['Split: the motion balances a pull against an inertia, and both sides must be written.', 'Take the pull: gravity restores the bob with a pull proportional to the mass times the field, $m g$.', 'Take the inertia: the same mass $m$ sets how reluctantly the bob accelerates.', 'Now, divide: the pull that speeds the bob up and the inertia that slows it down scale together, $\\frac{mg}{m}$, and the masses cancel — what remains is the field $g$ and the geometry of the string.', 'Check the consequence: swapping a brass bob for a wooden one on the same string changes nothing the stopwatch can see.', 'Hence heavy and light bobs on one string keep one period, which is why the law contains only $L$ and $g$ — and why the mass result was the surprise of the 1602 era.'], answer: 'The restoring pull m g and the inertia m scale together and cancel, so only L and g remain in the law' },
        { q: 'Two students time the same 1.0 m pendulum. One reports 2.0 s; the other reports 2.01 s. Which report does this lesson\u2019s honesty rules prefer, and why?', solution: ['Split: judge each report against the instrument, not against the other report.', 'Take the stopwatch: every reading carries $\\pm 0.1\\ \\text{s}$, so the first report honestly spans 1.9 s to 2.1 s.', 'Now, 2.01 s quotes a second decimal the thumb never measured — digits beyond the instrument, the failure this lesson warns against.', 'Check the law: the true period 2.006 s sits inside the first report\u2019s band, so nothing is lost by the honest form.', 'Hence the 2.0 s report wins: quote the digits the instrument earns, and carry the range with every reading.'], answer: 'The 2.0 s report — it quotes exactly what the $\\pm 0.1\\ \\text{s}$ stopwatch supports, and 2.006 s sits inside its band' },
      ] },
    ] },
  ],
}


/* ================================================================== */
/* lesson 1.R — from docs/research/pf-ch01-wip/part-pf1R.ts             */
/* ================================================================== */

// Seat pf1R — palette + SVG helpers (SPEC_CORE pattern, seat suffix R)
const cR = { ink: '#166534', mid: '#65a30d', teal: '#0d9488', tealInk: '#0f766e', amber: '#d97706', orange: '#ea580c', red: '#dc2626', green: '#16a34a', panel: '#fef3c7', panel2: '#ffedd5', sep: '#fcd34d', faint: '#5eead4', white: '#ffffff', paper: '#fffdf5' }
const fR = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

const pfRSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${Array.isArray(body) ? body.join('') : body}</svg>`
const pfRTxt = (x: number, y: number, s: string, size = 13, color = cR.ink, anchor = 'middle', weight = '600'): string =>
  `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${x}" y="${y}" font-family="${fR}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const pfRLine = (x1: number, y1: number, x2: number, y2: number, color = cR.ink, w = 1.8, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const pfRBox = (x: number, y: number, w: number, h: number, fill: string, stroke: string, r = 8): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`
const pfRCircle = (cx: number, cy: number, r: number, fill: string, stroke = 'none', sw = 0): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${stroke !== 'none' ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
const pfRArrow = (x1: number, y1: number, x2: number, y2: number, color = cR.ink, w = 1.8): string =>
  pfRLine(x1, y1, x2, y2, color, w) + `<circle cx="${x2}" cy="${y2}" r="3.5" fill="${color}"/>`

// F1 — the unit map: five lesson boxes converge on 1.R; one dashed arrow opens chapter 2
const unitMapSvg = pfRSvg(720, 360, 'Chapter 1 unit map: five lessons converge on the 1.R unit review, which opens the dashed door to chapter 2', [
  pfRTxt(360, 26, 'Unit 1 Map — Five Lessons, One Spine, One Doorway', 15, cR.tealInk, 'middle', '700'),
  pfRBox(24, 52, 200, 66, cR.panel, cR.tealInk, 8),
  pfRTxt(124, 74, '1.1 Scope', 12.5, cR.ink, 'middle', '700'),
  pfRTxt(124, 92, 'ladders of size', 11, cR.tealInk, 'middle'),
  pfRTxt(124, 108, '61 orders end to end', 10.5, cR.mid, 'middle'),
  pfRBox(260, 52, 200, 66, cR.paper, cR.tealInk, 8),
  pfRTxt(360, 74, '1.2 SI', 12.5, cR.ink, 'middle', '700'),
  pfRTxt(360, 92, 'constants define units', 11, cR.tealInk, 'middle'),
  pfRTxt(360, 108, 'seven exact constants', 10.5, cR.mid, 'middle'),
  pfRBox(496, 52, 200, 66, cR.panel, cR.tealInk, 8),
  pfRTxt(596, 74, '1.3 Estimation', 12.5, cR.ink, 'middle', '700'),
  pfRTxt(596, 92, 'estimate by decades', 11, cR.tealInk, 'middle'),
  pfRTxt(596, 108, 'ly, AU, pc, Fermi', 10.5, cR.mid, 'middle'),
  pfRBox(142, 136, 200, 66, cR.paper, cR.tealInk, 8),
  pfRTxt(242, 158, '1.4 Tool Kit', 12.5, cR.ink, 'middle', '700'),
  pfRTxt(242, 176, 'measure with triangles', 11, cR.tealInk, 'middle'),
  pfRTxt(242, 192, 'tangent, slope, rate', 10.5, cR.mid, 'middle'),
  pfRBox(378, 136, 200, 66, cR.panel, cR.tealInk, 8),
  pfRTxt(478, 158, '1.5 Laws', 12.5, cR.ink, 'middle', '700'),
  pfRTxt(478, 176, 'inquiry becomes law', 11, cR.tealInk, 'middle'),
  pfRTxt(478, 192, 'T proportional to sqrt(L)', 10.5, cR.mid, 'middle'),
  pfRLine(124, 118, 124, 251, cR.mid, 2),
  pfRArrow(124, 251, 246, 251, cR.mid, 2),
  pfRArrow(360, 118, 360, 218, cR.mid, 2),
  pfRLine(596, 118, 596, 251, cR.mid, 2),
  pfRArrow(596, 251, 474, 251, cR.mid, 2),
  pfRArrow(242, 202, 290, 218, cR.mid, 2),
  pfRArrow(478, 202, 430, 218, cR.mid, 2),
  pfRBox(250, 222, 220, 58, cR.panel2, cR.amber, 8),
  pfRTxt(360, 246, '1.R Unit Review', 14, cR.amber, 'middle', '700'),
  pfRTxt(360, 266, 'five lessons, one spine', 11, cR.ink, 'middle'),
  pfRLine(360, 280, 360, 306, cR.amber, 1.8, '6 4'),
  pfRCircle(360, 306, 3.5, cR.amber),
  pfRBox(230, 310, 260, 42, cR.white, cR.mid, 8),
  pfRTxt(360, 326, 'CHAPTER 2', 10, cR.mid, 'middle', '700'),
  pfRTxt(360, 344, 'Dimensions and Errors', 13, cR.ink, 'middle', '700'),
])

// Solution figure — the prefix-hop conversion map for the 45 nm exercise
const prefixHopSvg = pfRSvg(520, 190, 'Prefix hop conversion map: 45 nanometres walks three hops of one thousand down to the bare metre', [
  pfRTxt(260, 24, 'Prefix hops: 45 nm to metres', 13, cR.tealInk, 'middle', '700'),
  pfRTxt(260, 46, 'each hop to a bigger unit divides the number by 1000', 11, cR.amber, 'middle'),
  pfRBox(14, 62, 110, 40, cR.panel2, cR.amber, 6),
  pfRTxt(69, 80, 'nano', 12, cR.amber, 'middle', '700'),
  pfRTxt(69, 96, '1e-9 m', 11, cR.ink, 'middle'),
  pfRBox(140, 62, 110, 40, cR.paper, cR.tealInk, 6),
  pfRTxt(195, 80, 'micro', 12, cR.ink, 'middle', '700'),
  pfRTxt(195, 96, '1e-6 m', 11, cR.ink, 'middle'),
  pfRBox(266, 62, 110, 40, cR.paper, cR.tealInk, 6),
  pfRTxt(321, 80, 'milli', 12, cR.ink, 'middle', '700'),
  pfRTxt(321, 96, '1e-3 m', 11, cR.ink, 'middle'),
  pfRBox(392, 62, 110, 40, cR.panel, cR.tealInk, 6),
  pfRTxt(447, 80, 'metre', 12, cR.tealInk, 'middle', '700'),
  pfRTxt(447, 96, '1e0 m', 11, cR.ink, 'middle'),
  pfRArrow(126, 82, 138, 82, cR.mid, 2),
  pfRArrow(252, 82, 264, 82, cR.mid, 2),
  pfRArrow(378, 82, 390, 82, cR.mid, 2),
  pfRTxt(69, 124, '45', 12, cR.amber, 'middle', '700'),
  pfRTxt(195, 124, '0.045', 12, cR.ink, 'middle'),
  pfRTxt(321, 124, '4.5e-5', 12, cR.ink, 'middle'),
  pfRTxt(447, 124, '4.5e-8', 12, cR.tealInk, 'middle', '700'),
  pfRTxt(260, 152, '45 nm = 45 x 1e-9 m = 4.5e-8 m — three hops, nine orders of ten', 12, cR.ink, 'middle'),
])

// Solution figure — the ladder-rung comparison for the 61-orders exercise
const ladderSpanSvg = pfRSvg(520, 190, 'Length ladder floor and ceiling rungs sixty-one decades apart', [
  pfRTxt(260, 24, 'Counting the length ladder', 13, cR.tealInk, 'middle', '700'),
  pfRTxt(260, 46, '4.4e26 / 1.616e-35 = 2.72e61 -> log10 = 61.4', 11.5, cR.amber, 'middle'),
  pfRLine(50, 140, 470, 140, cR.sep, 2),
  pfRCircle(90, 140, 10, cR.teal),
  pfRTxt(90, 166, 'Planck 1.616e-35 m', 11, cR.ink, 'middle'),
  pfRCircle(430, 140, 10, cR.amber),
  pfRTxt(430, 166, 'universe 4.4e26 m', 11, cR.ink, 'middle'),
  pfRLine(104, 140, 416, 140, cR.mid, 2, '8 6'),
  pfRBox(212, 100, 96, 26, cR.panel, cR.tealInk, 6),
  pfRTxt(260, 118, '61 decades', 12, cR.tealInk, 'middle', '700'),
])

export const lessonPf1R: Lesson = {
  id: 'pf-unit-1-completion-review',
  number: '1.R',
  title: 'Unit 1 Completion Review',
  concepts: ['unit review', 'SI constants', 'order of magnitude', 'unit conversion', 'trigonometric measurement', 'inquiry loop', 'formula cards'],
  objectives: [
    'Recount what each lesson of chapter 1 contributed to the single spine of measurement',
    'Recite the seven SI defining constants with exact values and name the base unit each anchors',
    'Re-derive the astronomical conversions and count decades across the three ladders',
    'Redo the chapter\u2019s signature computations: the tangent height, the average-versus-instantaneous rates, and the pendulum law',
    'Preview honestly what chapter 2 will add: dimensions, significant figures and error craft',
  ],
  prerequisites: ['pf-the-scope-of-physics', 'pf-the-si-system', 'pf-estimation-and-order-of-magnitude', 'pf-the-physicists-tool-kit', 'pf-laws-theories-and-guesses'],
  sources: ['ncert-keph101-units', 'bipm-si-defining-constants'],
  blocks: [
    { kind: 'heading', text: 'What Unit 1 Built' },
    { kind: 'para', text: 'Lesson 1.1 set the territory: physics is the study of what can be measured, and its first survey was the three ladders of size. The length ladder runs from the Planck length $1.616 \\times 10^{-35}\\ \\text{m}$ to the observable universe at $4.4 \\times 10^{26}\\ \\text{m}$ — a ratio of $2.72 \\times 10^{61}$, which is about 61 orders of magnitude. The mass ladder climbs farther still, from the electron\u2019s $9.109 \\times 10^{-31}\\ \\text{kg}$ to the ordinary matter of the observable universe near $10^{53}\\ \\text{kg}$, about 83 orders in all. The time ladder reaches from the Planck time $5.39 \\times 10^{-44}\\ \\text{s}$ to the $4.35 \\times 10^{17}\\ \\text{s}$ age of the universe, which is about 61 orders again. One habit made all three climbable: state the unit, state the size, divide the larger by the smaller, and count the decades with a base-ten logarithm. That habit is the spine on which the rest of the chapter was hung, and every lesson after the first sharpened one edge of it. Notice also what the ladders do to intuition: they replace the adjectives big and small with a countable distance, so that any two objects, however different, can be compared by one division and one logarithm. Every cross-scale argument this book makes is that same walk wearing different clothes.' },
    { kind: 'para', text: 'Lesson 1.2 gave the ladders a shared ruler and rebuilt that ruler on rock. Seven base quantities — length, mass, time, electric current, thermodynamic temperature, amount of substance and luminous intensity — are now fixed by seven defining constants whose values are exact by agreement: the speed of light $c = 299792458\\ \\text{m/s}$, the cesium hyperfine frequency $\\Delta\\nu_{\\text{Cs}} = 9192631770\\ \\text{Hz}$, the Planck constant $h = 6.62607015 \\times 10^{-34}\\ \\text{J s}$, the elementary charge $e = 1.602176634 \\times 10^{-19}\\ \\text{C}$, the Boltzmann constant $k = 1.380649 \\times 10^{-23}\\ \\text{J/K}$, the Avogadro constant $N_{\\text{A}} = 6.02214076 \\times 10^{23}\\ \\text{mol}^{-1}$, and the luminous efficacy $K_{\\text{cd}} = 683\\ \\text{lm/W}$. Because the constants live wherever light, cesium and counted atoms live, the system can no longer be lost or worn the way the old artefact kilogram could. The prefix ladder then named the decades: from quecto at $10^{-30}$ up to quetta at $10^{30}$, sixty named orders that cover every ladder of lesson 1.1 with room to spare. The prefix ladder is also the conversion tool: because every prefix is a fixed power of ten, converting between prefixed units becomes a walk of hops, and the exercises will drill that walk on chip features and star distances alongside exact card factors such as the mile.' },
    { kind: 'para', text: 'Lesson 1.3 trained the sanity perimeter that guards every careful number: the estimation habit. It pinned the astronomical rungs precisely — the astronomical unit at $149597870700\\ \\text{m}$ exactly, the light-year at $9.4607 \\times 10^{15}\\ \\text{m}$ of one Julian year\u2019s light travel, and the parsec at $3.0857 \\times 10^{16}\\ \\text{m}$, which is $3.26\\ \\text{ly}$. It showed the habit\u2019s antiquity and power in Eratosthenes, whose $7.2^{\\circ}$ shadow angle returned an Earth circumference of $39375\\ \\text{km}$ against the modern $40075\\ \\text{km}$ — a shortfall of about 1.7 percent, earned with sticks, wells and shadows. And it showed the habit\u2019s everyday reach in the 40-tuner chain: a million people, 2.5 to a household, one piano in ten, one tuning a year, a thousand tunings per tuner — five soft factors whose product landed on about 40 piano tuners. Each factor was uncertain by roughly a factor of two, yet the estimate stayed inside its promised decade, because a Fermi chain\u2019s errors cancel more often than they stack. The habit\u2019s rule of reporting came with it: an estimate earns one or two significant figures and no more, because any digits beyond them are the soft factors\u2019 noise dressed up as knowledge.' },
    { kind: 'para', text: 'Lesson 1.4 packed the physicist\u2019s tool kit: three trigonometric ratios, graphs that read as rates, and the data cycle that turns readings into claims. The anchor triangle was the 3-4-5 triple, whose tangent is $\\frac{3}{4} = 0.75$; the angle owning that tangent is $36.87^{\\circ}$, and it measured an unclimbable tree exactly — from 30 m away on level ground, the sight gave $h = 30 \\times 0.75 = 22.5\\ \\text{m}$, closed by a hypotenuse check at $37.5\\ \\text{m}$. Graphs became instruments through the slope-with-units rule: the runner\u2019s straight position-time line carried $5\\ \\text{m/s}$ in every pair of its points. Curves taught the deeper distinction: on $x = 3t^{2}$ the average speed over the first two seconds is $\\frac{12 - 0}{2} = 6\\ \\text{m/s}$, while the tangent at the 2 s mark carries $12\\ \\text{m/s}$ — average and instantaneous, both true and different, because the curve bends. The data cycle — collect, tabulate, graph, pattern, claim — bound the tools into a method. Choosing among the three ratios had a rule as well: name the two sides the problem gives and the side it wants, then keep the ratio built from exactly those — tangent for opposite over adjacent, sine for opposite over hypotenuse, cosine for adjacent over hypotenuse.' },
    { kind: 'para', text: 'Lesson 1.5 closed the chapter with its philosophy: measurement, repeated honestly, hardens into law. The inquiry loop — hypothesis, prediction, measurement, verdict — ran its worked case on the pendulum, and two lengths sufficed. A string of $L = 1.0\\ \\text{m}$ swung with $T = 2.006\\ \\text{s}$, and $L = 0.25\\ \\text{m}$ swung with $T = 1.003\\ \\text{s}$ (at $g = 9.81\\ \\text{m/s}^2$); quadrupling the length doubled the period, because $\\sqrt{4} = 2$, so the data pointed to the law $T = 2\\pi\\sqrt{L/g}$, with the bob\u2019s mass entering nowhere at all. Every reading also carried its range: a stopwatch quoting 2.0 s against a 2.006 s period owns an uncertainty of $\\pm 0.1\\ \\text{s}$, a band of about 5 percent, and the pattern survived because laws connect quantities rather than exact digits. The loop\u2019s gate was falsifiability — a claim no measurement could fail is not physics — and its ethic was never to discard data to save a claim. The gate of reproducibility stood beside that ethic: one laboratory\u2019s reading is a rumor until a second laboratory\u2019s reading agrees, which is why the lesson insisted a pattern is real only when it repeats under independent hands.' },
    { kind: 'callout', tone: 'insight', title: 'One chapter, one spine', text: 'Read the five lessons in one breath and a single spine runs through all of them: every physical statement is a number with a unit, a symbol and a size; the units descend from seven exact constants; the sizes sit on countable ladders; the numbers carry honest ranges; and the patterns that survive every honest range become laws. Nothing in the chapter stands alone. The pendulum law of lesson 1.5 is readable because lesson 1.4 taught slope, lesson 1.2 fixed the second and the metre, and lesson 1.1 said what measuring is. A review is not repetition — it is the spine, seen whole for the first time. Hold the spine and the details stop being eleven disconnected facts: each card, each conversion and each band of uncertainty is one vertebra of the same structure, and the exercises that follow are its first real test under load.' },

    { kind: 'heading', text: 'The Formula Cards' },
    { kind: 'para', text: 'The eleven cards below are the chapter\u2019s whole formula load, and they split into two families. The first seven are the defining constants of the 2019 SI — exact by convention, each anchoring one base unit, none of them ever again carrying a measured uncertainty. The last four are the working formulas the chapter leaned on: the Julian year behind every astronomical conversion, the light-year and parsec that carry distances across the length ladder, and the pendulum law that lesson 1.5 earned from its own data. Learn them to the standard this review demands: recite the value, state the unit, and say in one sentence what each one pins down. A card you can use is worth more than a card you can glimpse, and the exercises at the end of the lesson test exactly that standard. Two of the cards also settle questions students often get backwards: the light-year is a distance, never a duration, and the parsec is the larger of the two by a factor of 3.26 — a pair the quiz and the exercises both revisit from different sides.' },
    { kind: 'formula', name: 'Speed of light', latex: 'c = 299792458\\ \\text{m/s}', note: 'defines the metre: one metre is the distance light travels in $\\frac{1}{299792458}$ of a second. The value is exact by agreement, never by measurement.' },
    { kind: 'formula', name: 'Cesium hyperfine frequency', latex: '\\Delta\\nu_{\\text{Cs}} = 9192631770\\ \\text{Hz}', note: 'defines the second: the duration of exactly 9192631770 periods of the cesium-133 ground-state hyperfine transition.' },
    { kind: 'formula', name: 'Planck constant', latex: 'h = 6.62607015 \\times 10^{-34}\\ \\text{J s}', note: 'defines the kilogram: a joule second spells as $\\text{kg}\\ \\text{m}^2\\ \\text{s}^{-1}$, so with the metre and second already fixed, the exact value of $h$ pins the unit of mass.' },
    { kind: 'formula', name: 'Elementary charge', latex: 'e = 1.602176634 \\times 10^{-19}\\ \\text{C}', note: 'defines the ampere: charge is counted in packets of the elementary charge, so the exact value fixes the coulomb — and one coulomb per second is one ampere.' },
    { kind: 'formula', name: 'Boltzmann constant', latex: 'k = 1.380649 \\times 10^{-23}\\ \\text{J/K}', note: 'defines the kelvin: one kelvin is the temperature change that shifts the thermal energy $k T$ by $1.380649 \\times 10^{-23}\\ \\text{J}$.' },
    { kind: 'formula', name: 'Avogadro constant', latex: 'N_{\\text{A}} = 6.02214076 \\times 10^{23}\\ \\text{mol}^{-1}', note: 'defines the mole: exactly that many elementary entities — atoms, molecules or ions — make one mole of a substance, by agreement rather than by counting.' },
    { kind: 'formula', name: 'Luminous efficacy', latex: 'K_{\\text{cd}} = 683\\ \\text{lm/W}', note: 'defines the candela: 683 lumens per watt of radiant intensity ties the candela to the watt — the one base unit defined through human vision.' },
    { kind: 'formula', name: 'Julian year', latex: '1\\ \\text{Julian year} = 365.25 \\times 86400\\ \\text{s} = 31557600\\ \\text{s}', note: 'the calendar of astronomy: exactly 365.25 days of 86400 seconds each — the year the light-year is built from.' },
    { kind: 'formula', name: 'Light-year', latex: '1\\ \\text{ly} = 9.4607 \\times 10^{15}\\ \\text{m}', note: 'the distance light covers in one Julian year — a distance unit, never a time unit, and the rung that carries the length ladder into the stars.' },
    { kind: 'formula', name: 'Parsec', latex: '1\\ \\text{pc} = 3.0857 \\times 10^{16}\\ \\text{m} = 3.26\\ \\text{ly}', note: 'the distance at which one astronomical unit subtends one arcsecond — larger than the light-year by a factor of 3.26, and the professional distance unit of astronomy.' },
    { kind: 'formula', name: 'Simple-pendulum period', latex: 'T = 2\\pi\\sqrt{\\frac{L}{g}}', note: 'the law the pendulum data earned: the period grows as $\\sqrt{L}$, so quadrupling the length doubles $T$, and the bob\u2019s mass enters nowhere.' },
    { kind: 'terms', items: [
      { term: 'Defining constant', def: 'One of the seven exact values fixed by the 2019 SI revision; each anchors one base unit and carries no uncertainty, by agreement of the metrology community.' },
      { term: 'Order of magnitude', def: 'One factor of ten on any ladder; the count of decades between two quantities is the base-ten logarithm of their ratio.' },
      { term: 'Parsec', def: 'The distance at which one astronomical unit subtends one arcsecond: $3.0857 \\times 10^{16}\\ \\text{m}$, about $3.26\\ \\text{ly}$.' },
      { term: 'Slope as rate', def: 'The reading rule for graphs: a line\u2019s slope carries units, and on a position-time graph the slope is a speed — the secant\u2019s slope averages an interval, the tangent\u2019s slope speaks for an instant.' },
      { term: 'Falsifiability', def: 'The gate of the inquiry loop: a claim belongs to physics only if some honest, repeatable measurement could fail it.' },
      { term: 'Uncertainty', def: 'The honest range attached to every reading — for the chapter\u2019s stopwatch, $\\pm 0.1\\ \\text{s}$ on a $2.0\\ \\text{s}$ period, a band of about 5 percent.' },
    ] },

    { kind: 'heading', text: 'The Unit Map' },
    { kind: 'figure', caption: 'The unit map: five lesson boxes with their three-word takeaways converge on the 1.R unit review, which opens the dashed doorway to chapter 2.', svg: unitMapSvg },
    { kind: 'para', text: 'The map in the figure shows the whole territory at a glance, and it rewards a slow read. Five lesson boxes sit above, each with its three-word takeaway, and their arrows converge on the review box: 1.1 supplied the ladders and the meaning of measurement, 1.2 the constants and prefixes that fix every unit, 1.3 the estimation habit that keeps careful numbers honest, 1.4 the tool kit of triangles, slopes and data cycles, and 1.5 the inquiry loop that turns surviving patterns into laws. The convergence is the point of a review — no lesson was a silo, the ladders lean on the prefixes, the pendulum law leans on the slope craft, and the exercises below deliberately mix them. One dashed arrow leaves the map, and it points at chapter 2, Dimensions and Errors: the first door of the rest of the book, about which this lesson will be scrupulously honest in a moment. Redrawing this map from memory is itself a review: if you can place the five boxes, their takeaways and the two arrows without looking, the chapter\u2019s architecture is yours, and the remaining sections only sharpen what the map already summarizes.' },

    { kind: 'heading', text: 'The Skill Census' },
    { kind: 'para', text: 'Before the exercises, take inventory. A review earns its keep by turning reading into skill, and skills are countable. The census below lists eight things a reader who has worked chapter 1 honestly can now do; each item traces back to the lessons that built it, and each maps onto at least one exercise in the final section. Test yourself against the list before attempting the exercises: anything you cannot yet do unaided points to the lesson worth a second visit, not to a vague need for more reading. Score yourself honestly: seven or eight confident ticks mean the exercises are revision; fewer means the visit comes first.' },
    { kind: 'list', ordered: true, items: [
      'Place any object, event or creature on the three ladders of lesson 1.1 and count the decades between rungs by dividing the larger value by the smaller and taking a base-ten logarithm.',
      'Convert any unit to any other through the prefix ladder of lesson 1.2, hopping by factors of one thousand and keeping the factor-label chain visible on the page.',
      'Recite the seven defining constants of the 2019 SI with their exact values and name the base unit each one anchors — metre, second, kilogram, ampere, kelvin, mole, candela.',
      'Derive the light-year from a Julian year of light travel and the parsec from the arcsecond geometry, and convert between the two by the factor 3.26.',
      'Run a Fermi chain of soft factors to an order-of-magnitude answer — the 40-tuner chain of lesson 1.3 — and round the result honestly to one or two significant figures.',
      'Measure an unclimbable height with a tangent sight: the 3-4-5 triangle\u2019s angle of 36.87 degrees, one paced baseline of 30 m, and a Pythagorean check that the triangle closes at 37.5 m.',
      'Read position-time graphs as rates with units, holding the interval average (a secant\u2019s $6\\ \\text{m/s}$) apart from the instantaneous rate (a tangent\u2019s $12\\ \\text{m/s}$) — the two truths of the chapter\u2019s signature curve.',
      'Run the inquiry loop of lesson 1.5 — hypothesis, prediction, measurement, verdict — and report every reading inside its honest range, as the pendulum\u2019s 5 percent band showed.',
    ] },
    { kind: 'callout', tone: 'warn', title: 'Three classic exam traps from this unit', text: 'Trap one: the prefix slip. Nano is $10^{-9}$ and micro is $10^{-6}$; one missed hop costs three full orders of magnitude, so count hops of one thousand and write the chain down instead of trusting memory. Trap two: degrees versus radians. The chapter\u2019s angles live in degrees — $36.87^{\\circ}$ is a tangent sight, not 36.87 radians — so check the calculator\u2019s mode before computing any trigonometric ratio, and quote every angle with its unit. Trap three: digits beyond the instrument. A stopwatch reading of 2.0 s owns one decimal place; reporting $T = 2.00607\\ \\text{s}$ from it manufactures digits no measurement ever bought. The honest band was $\\pm 0.1\\ \\text{s}$ on 2.0 s, about 5 percent, and every answer you write should stay inside the band its instrument paid for. Examiners set these three traps deliberately, because each one separates a student who understands measurement from one who merely computes.' },

    { kind: 'heading', text: 'The Doorway to Chapter 2' },
    { kind: 'para', text: 'One dashed arrow on the map leads out of chapter 1, and it deserves an honest signpost rather than a tease. Chapter 2, Dimensions and Errors, takes up the three crafts this chapter could only gesture at. It will show how dimensions keep equations honest, so that a claimed formula can be judged by its units before any number is substituted into it. It will formalize significant figures, turning the review\u2019s trap of digits beyond the instrument into an exact rule for which digits a measurement actually buys. And it will build the error craft — how reading ranges combine, propagate and get reported — so that the pendulum\u2019s 5 percent band becomes a computable quantity with rules of its own. The doorway names its cargo here; the cargo itself stays behind the door, to be unpacked lesson by lesson with the same patience chapter 1 used on its own. None of it is new in spirit: it is the same demand — say what you measured, in what unit, and how well — that has run through every lesson so far, now issued with rules precise enough to grade.' },
    { kind: 'para', text: 'Why the review sits exactly at this boundary is the chapter\u2019s quiet argument. Everything chapter 2 will formalize was already practiced informally: the ladders were dimensional thinking in miniature, the 5 percent band was error craft with one instrument, and the prefix hops were unit algebra you can already do at speed. The next chapter does not replace these habits; it sharpens them into tools precise enough to survive examinations and laboratory notebooks alike. So close chapter 1 deliberately rather than absently: recite the eleven cards until each one arrives without hesitation, redraw the unit map from memory, run the census and mark the items that still wobble. The reader who arrives at the dashed arrow with the spine intact will find chapter 2 not a wall but a staircase — dimensions and errors are this same subject, held to a higher standard of honesty. The chapter you are leaving made measurement honest; the chapter you are entering makes that honesty checkable.' },

    { kind: 'quiz', title: 'Unit 1 checkpoint quiz', items: [
      { q: 'From the Planck length to the observable universe, how many orders of magnitude does the length ladder climb?', options: ['About 35 — the decades below the human rung', 'About 53 — matching the mass ceiling', 'About 61 — from $1.616 \\times 10^{-35}\\ \\text{m}$ to $4.4 \\times 10^{26}\\ \\text{m}$', 'About 83 — more than any other ladder'], answer: 2, explain: 'Divide the ceiling by the floor and take the base-ten logarithm: the ratio $4.4 \\times 10^{26} / 1.616 \\times 10^{-35}$ comes to $2.72 \\times 10^{61}$, whose logarithm is 61.4 — about 61 orders. The 83 figure belongs to the mass ladder from the electron to the universe\u2019s ordinary matter, the 53 figure is that ladder\u2019s ceiling exponent, and 35 counts only the decades below the human rung. The correct option carries both pinned endpoints.' },
      { q: 'Which defining constant is fixed at exactly $6.62607015 \\times 10^{-34}$ in units of $\\text{J s}$, and which base unit does it anchor?', options: ['The elementary charge e — it anchors the kelvin', 'The Boltzmann constant k — it anchors the mole', 'The Avogadro constant — it anchors the ampere', 'The Planck constant h — it anchors the kilogram'], answer: 3, explain: 'The Planck constant\u2019s unit, the joule second, spells as $\\text{kg}\\ \\text{m}^2\\ \\text{s}^{-1}$ — kilograms times metres squared per squared second — so once the metre and second stand, the exact value of $h$ pins the kilogram. The other options scramble the pairings: the elementary charge anchors the ampere through the coulomb, the Boltzmann constant anchors the kelvin, and the Avogadro constant anchors the mole.' },
      { q: 'A star sits $130\\ \\text{ly}$ from Earth. Using the card $1\\ \\text{pc} = 3.26\\ \\text{ly}$, roughly how far is it in parsecs?', options: ['About 4 parsecs', 'About 40 parsecs', 'About 130 parsecs', 'About 424 parsecs'], answer: 1, explain: 'Divide by the conversion factor: $\\frac{130}{3.26} = 39.9$, so about 40 parsecs — which is also about $1.2 \\times 10^{18}\\ \\text{m}$. The 4 option slips three decades, a classic prefix error; 130 parsecs forgets the conversion entirely; and 424 multiplies by 3.26 instead of dividing — the direction slip that a written factor-label chain catches.' },
      { q: 'A clinometer sight uses the 3-4-5 triangle, so the tangent of the elevation angle is 0.75. What is that angle?', options: ['About 36.87 degrees', 'Exactly 45 degrees', 'About 30.96 degrees', 'About 48.59 degrees'], answer: 0, explain: 'The 3-4-5 triangle\u2019s tangent is $\\frac{3}{4} = 0.75$, and the angle owning that tangent is $36.87^{\\circ}$ — the very angle the tree measurement of lesson 1.4 used to return a 22.5 m height from a 30 m pace. Exactly 45 degrees has tangent 1, not 0.75, and the remaining options are angles whose tangents are not three quarters; the ratio, not the look of the number, decides.' },
      { q: 'For a simple pendulum, $T = 2\\pi\\sqrt{L/g}$. The period at $L = 0.25\\ \\text{m}$ is $1.003\\ \\text{s}$. What happens when the length is quadrupled to $1.0\\ \\text{m}$?', options: ['It stays the same — the bob\u2019s mass, not the length, sets the period', 'It quadruples — the period grows in step with the length', 'It halves — a longer string swings faster', 'It doubles — the period grows as the square root of the length'], answer: 3, explain: 'Quadrupling the length multiplies the square root by $\\sqrt{4} = 2$, so the period becomes $2 \\times 1.003\\ \\text{s} = 2.006\\ \\text{s}$ — the pinned value for the 1.0 m pendulum. Mass never enters the law at all, which makes the first option half-true and fully wrong, and the growth follows the square root of the length, not the length itself.' },
    ] },

    { kind: 'exercises', title: 'Graded exercises', sets: [
      { level: 'L1', questions: [
        { q: 'Which is the longer rung: one light-year, $9.4607 \\times 10^{15}\\ \\text{m}$, or one parsec, $3.0857 \\times 10^{16}\\ \\text{m}$ — and by what factor?', solution: [
          'Compare in the same unit: both values are in metres, so the units may cancel in a ratio.',
          'Take the ratio: $\\frac{3.0857 \\times 10^{16}}{9.4607 \\times 10^{15}} = 3.26$.',
          'So, the comparison reduces to one division, and the units drop out of the ratio.',
          'Check: the light-year fits into the parsec 3.26 times, matching the formula card $1\\ \\text{pc} = 3.26\\ \\text{ly}$.',
          'Hence the parsec is the larger rung, by a factor of 3.26.',
        ], answer: 'The parsec, larger than the light-year by a factor of 3.26' },
        { q: 'Name the two defining constants that anchor the metre and the second, stating each constant\u2019s exact value.', solution: [
          'The metre rests on the speed of light: $c = 299792458\\ \\text{m/s}$, exact by agreement.',
          'The second rests on the cesium hyperfine frequency: $\\Delta\\nu_{\\text{Cs}} = 9192631770\\ \\text{Hz}$, exact by agreement.',
          'Now, the pair works as a chain: the cesium frequency fixes the second, and the fixed second together with the fixed $c$ fixes the metre.',
          'Hence $c$ defines the metre and $\\Delta\\nu_{\\text{Cs}}$ defines the second — two of the seven constants of the 2019 SI.',
        ], answer: 'c = 299792458 m/s defines the metre; 9192631770 Hz defines the second' },
      ] },
      { level: 'L2', questions: [
        { q: 'A road sign in a border town reads 2.5 miles to the station. Using the card $1\\ \\text{mile} = 1609.344\\ \\text{m}$, convert the distance to metres, then sanity-check it in kilometres.', solution: [
          'Multiply by the exact factor: $2.5 \\times 1609.344 = 4023.36\\ \\text{m}$.',
          'Check the order: $4023.36\\ \\text{m} = 4.02\\ \\text{km}$, a walk of roughly fifty minutes — a sensible suburban distance.',
          'Now, the mile is exactly 1609.344 m by definition, so no rounding was lost on the way.',
          'So, the arithmetic and the sanity perimeter agree, and the digits are the factor\u2019s own.',
          'Hence 2.5 miles is $4023.36\\ \\text{m}$, about 4 km.',
        ], answer: '4023.36 m (about 4 km)' },
        { q: 'A chip feature is 45 nm wide. Convert 45 nm to metres by walking the prefix ladder hop by hop.', solution: [
          'The feature sits on the nano rung: $1\\ \\text{nm} = 10^{-9}\\ \\text{m}$.',
          'Hop to micro: $45\\ \\text{nm} = 0.045\\ \\mu\\text{m}$ — the number divides by 1000.',
          'Hop to milli: $0.045\\ \\mu\\text{m} = 4.5 \\times 10^{-5}\\ \\text{mm}$.',
          'Hop to the bare metre: $4.5 \\times 10^{-5}\\ \\text{mm} = 4.5 \\times 10^{-8}\\ \\text{m}$.',
          'Hence 45 nm is $4.5 \\times 10^{-8}\\ \\text{m}$ — three hops of one thousand, nine orders of ten below the metre.',
        ], answer: '$4.5 \\times 10^{-8}\\ \\text{m}$', figures: [{ caption: 'The prefix-hop conversion map: 45 nm walks three hops of one thousand from the nano rung down to the bare metre.', svg: prefixHopSvg }] },
      ] },
      { level: 'L3', questions: [
        { q: 'Eratosthenes\u2019 shadow argument gave an Earth circumference of 39375 km against the modern value of 40075 km. Compute the percentage shortfall, and state it the way lesson 1.3 taught.', solution: [
          'Split: the shortfall is the difference over the modern value, times one hundred.',
          'Take the difference: $40075 - 39375 = 700\\ \\text{km}$.',
          'Now, $\\frac{700}{40075} \\times 100 = 1.75\\%$.', 
          'Check: 1.75 percent of 40075 is about 701 km, closing the round trip.',
          'Hence the shortfall is 1.75 percent — quoted honestly as about 1.7 percent, one digit beyond what the method\u2019s own soft factors support.',
        ], answer: '1.75 percent — quoted as about 1.7 percent' },
        { q: 'Count the orders of magnitude from the Planck length $1.616 \\times 10^{-35}\\ \\text{m}$ to the observable universe $4.4 \\times 10^{26}\\ \\text{m}$.', solution: [
          'Divide the ceiling by the floor: $\\frac{4.4 \\times 10^{26}}{1.616 \\times 10^{-35}} = 2.72 \\times 10^{61}$.',
          'Now, take the base-ten logarithm: $\\log_{10}(2.72 \\times 10^{61}) = 61 + 0.435 = 61.4$.',
          'Check: sixty-one decades reach $10^{61}$, and the mantissa 2.72 supplies the extra 0.4 of a decade.',
          'So, the honest answer keeps one digit beyond the leading decade: 61, with the 0.4 carried as the mantissa\u2019s remainder.',
          'Hence the length ladder spans about 61 orders of magnitude — the figure the unit map pins to lesson 1.1.',
        ], answer: 'About 61 orders of magnitude', figures: [{ caption: 'The ladder-rung comparison: floor and ceiling rungs sixty-one decades apart, with the ratio 2.72e61 giving a logarithm of 61.4.', svg: ladderSpanSvg }] },
      ] },
      { level: 'L4', questions: [
        { q: 'From 30 m away on level ground, a sight line to a treetop makes an elevation angle whose tangent is 0.75. How tall is the tree, and what check closes the triangle?', solution: [
          'Split: the wanted height is the opposite side; the paced 30 m is the adjacent side; so keep the tangent.',
          'Take: $\\tan 36.87^{\\circ} = 0.75 = \\frac{h}{30}$, the 3-4-5 ratio doing the work.',
          'Now, $h = 30 \\times 0.75 = 22.5\\ \\text{m}$.',
          'Check: the sight line is the hypotenuse, and $\\sqrt{30^{2} + 22.5^{2}} = \\sqrt{1406.25} = 37.5\\ \\text{m}$ — the 3-4-5 triangle scaled by 7.5, so the triangle closes.',
          'So, three inputs — a pace, an angle and a ratio — returned a height no ladder could reach.',
          'Hence the tree stands 22.5 m tall, with the 37.5 m sight line as the closing check.',
        ], answer: '22.5 m (hypotenuse check: 37.5 m)' },
        { q: 'On the curve $x = 3t^{2}$, compute the average speed over the first two seconds and the instantaneous speed at the 2 s mark, and say why they differ.', solution: [
          'Average over the interval: $\\frac{x(2) - x(0)}{2 - 0} = \\frac{12 - 0}{2} = 6\\ \\text{m/s}$.',
          'Instantaneous at the point: the tangent\u2019s slope there, which on this curve carries $6t$ — so at $t = 2\\ \\text{s}$ the rate is $12\\ \\text{m/s}$.',
          'Check: the 0-to-1 secant gives 3 m/s and the 1-to-2 secant gives 9 m/s; their average is 6, confirming the blend.',
          'Hence average 6 m/s against instantaneous 12 m/s — different because the curve steepens, so the point outruns the interval\u2019s blend.',
        ], answer: 'Average 6 m/s; instantaneous 12 m/s' },
      ] },
      { level: 'L5', questions: [
        { q: 'A laboratory pendulum has $L = 0.25\\ \\text{m}$. Taking $g = 9.81\\ \\text{m/s}^2$, compute its period.', solution: [
          'Split: the law is $T = 2\\pi\\sqrt{L/g}$, so the length-over-gravity ratio comes first.',
          'Take the ratio: $\\frac{0.25}{9.81} = 0.02548$.',
          'Now, $\\sqrt{0.02548} = 0.1596$.',
          'So, $T = 2\\pi \\times 0.1596 \\approx 1.003\\ \\text{s}$.',
          'Hence the 0.25 m pendulum completes one swing in 1.003 s — the pinned value of lesson 1.5.',
        ], answer: 'T = 1.003 s' },
        { q: 'Using the result that the 0.25 m pendulum\u2019s period is 1.003 s, predict the period of a 1.0 m pendulum from the proportion $T$ against $\\sqrt{L}$, and verify against the law.', solution: [
          'The ratio of lengths is $\\frac{1.0}{0.25} = 4$.',
          'Since $T$ grows as $\\sqrt{L}$, the period scales by $\\sqrt{4} = 2$.',
          'So, the predicted period is $2 \\times 1.003\\ \\text{s} = 2.006\\ \\text{s}$.',
          'The prediction leans on nothing but the proportion and the pinned 1.003 s — no new measurement is needed.',
          'Verify by the law: $2\\pi\\sqrt{1.0/9.81} = 2\\pi \\times 0.3193 \\approx 2.006\\ \\text{s}$ — the same answer, as a law must give.',
          'Hence quadrupling the length doubles the period: 1.003 s becomes 2.006 s.',
        ], answer: 'T = 2.006 s — twice the 1.003 s of the 0.25 m pendulum' },
      ] },
      { level: 'L6', questions: [
        { q: 'Argue from the architecture of the 2019 SI why exactly seven defining constants suffice to define all seven base units.', solution: [
          'Split: one constant per base unit, each constant\u2019s own unit tying it to its anchor.',
          'Take the chain in order: the cesium frequency fixes the second; $c$ with that fixed second fixes the metre; $h$ — a joule second, spelling $\\text{kg}\\ \\text{m}^2\\ \\text{s}^{-1}$ — fixes the kilogram once metre and second stand.',
          'Now, $e$ fixes the coulomb and with it the ampere; $k$ fixes the kelvin; $N_{\\text{A}}$ fixes the mole; $K_{\\text{cd}}$ ties the candela to the watt.',
          'So, the architecture is a chain, not a list: each later constant assumes the units the earlier ones fixed.',
          'Check the count: second, metre, kilogram, ampere, kelvin, mole, candela — seven constants, seven units, none spare and none missing.',
          'Hence seven fixed constants define all seven base units — exact, everywhere realizable, and immune to loss or wear.',
        ], answer: 'Seven exact constants, one per base unit: second, metre, kilogram, ampere, kelvin, mole, candela' },
        { q: 'A student builds a pendulum clock on the 1.0 m design but strings it at 1.01 m — one percent too long. Does the period error breach the plus-or-minus 5 percent reading band of lesson 1.5?', solution: [
          'The law scales the period as $\\sqrt{L}$, so the period ratio is $\\sqrt{1.01}$.',
          'Now, $\\sqrt{1.01} = 1.0050$ to four decimals — a period error of about 0.5 percent.',
          'Check against the band: the stopwatch\u2019s own band was $\\pm 0.1\\ \\text{s}$ on 2.0 s, about 5 percent, and 0.5 percent sits ten times inside it.',
          'Hence the length slip does not breach the band — the clock keeps time within the honesty its instrument paid for, and chapter 2\u2019s error craft will formalize exactly this kind of combination.',
        ], answer: 'No — the period shifts by about 0.5 percent, well inside the 5 percent band' },
      ] },
    ] },
  ],
}


export const chapter1: Chapter = {
  number: 1,
  slug: 'what-physics-measures',
  title: 'What Physics Measures',
  summary:
    'The subject defined by what it measures: length, time, mass and the SI system built on them; the order-of-magnitude craft of estimation; and how a physical law differs from a guess. The reader leaves able to describe any quantity by unit, symbol and size.',
  status: 'complete',
  lessons: [lessonPf101, lessonPf102, lessonPf103, lessonPf104, lessonPf105, lessonPf1R],
}
