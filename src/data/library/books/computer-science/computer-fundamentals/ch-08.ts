import type { Chapter, Lesson } from '../../../types'

/**
 * Computer Fundamentals — chapter 8 "The Synthesis and the Doorstep"
 * * (CLOSED COMPLETE by the CS RUN 15 swarm, 2026-11-29, under the
 * whole-chapter cadence — and with it the BOOK completes: 8/8 chapters,
 * 38 written lessons, the CS shelf's first book done). All four seats
 * shipped whole: 8.1 'Security Basics for Every User' (V-CF81 139/139,
 * 12,588 words), 8.2 'The Computer in Society: an Honest Look'
 * (V-CF82 149/149, 11,678 words), 8.3 'The Whole-Machine Map and the
 * Shelf Doorstep' (V-CF83 134/134, 12,801 words), 8.R 'Unit 8
 * Completion Review' (V-CF8R 167/167, 13,342 words). 50,409 chapter
 * words; 14 body + 21 solution figures; quiz keys [3,2,0,1,4] /
 * [0,4,3,2,1] / [2,1,0,4,3] / [1,3,4,0,2] pairwise distinct.
 *
 * PROVENANCE: ground = the RUN 15 reference scans banked under citation
 * key `cs-cf-web-ground-ch08`, docs/project/SOURCE_LOG.md — the banked
 * CBSE IT-402 IX + CBSE Computer Applications 165 IX + NCERT Class XI
 * IP ch.6 'Societal Impacts' (real books, cbseacademic.nic.in /
 * ncert.nic.in), APWG Phishing Activity Trends Q1-Q4 2024 + Q2 2025,
 * ITU Facts and Figures 2024 + 2025, Global E-waste Monitor 2024
 * (UNITAR/ITU), WEF Future of Jobs Report 2025, 'Attention Is All You
 * Need' (NeurIPS 2017) + the ChatGPT launch record, and the library's
 * own shipped chs 1-7 (the census witnesses the synthesis re-derives).
 * STUDY-NEVER-REPRODUCE absolute: every roster, figure, Illustration,
 * quiz item and exercise below is OUR OWN, engine-pinned in the four
 * seat harnesses (docs/research/cf-ch08-wip/v-cf8*.ts) and closed by
 * the Z census (scripts/verify-cs-book2-ch08.ts).
 */

/**
 * part-cf81.ts — CS RUN 15 seat cf81.
 *
 * Lesson 8.1 'Security Basics for Every User' of Computer Fundamentals
 * chapter 8 'The Synthesis and the Doorstep'. Lesson 7.3 gave the reader
 * the arithmetic of protection (entropy, 3-2-1, the malware census of
 * six); this lesson is the USER'S side of the war: how attacks actually
 * arrive - phishing and social engineering, observed by APWG at
 * 963,994 / 877,536 / 932,923 / 989,123 attacks across Q1-Q4 2024
 * (3,763,576 for the year, every 2024 quarter below one million), then
 * 1,130,393 in Q2 2025, up 13 per cent (126,469 attacks) on Q1 2025's
 * 1,003,924; the red-flag census (our own five: sender mismatch,
 * urgency pressure, generic greeting, unexpected link or attachment,
 * lookalike domain); the homoglyph witness (rn for m turns modern into
 * modem) and the hidden extension invoice.pdf.exe that displays as
 * invoice.pdf (MITRE T1036.007 ground from 7.2); the entropy law
 * E = L log2 N carried forward with the verdict LENGTH BEATS COMPLEXITY
 * (16 lowercase 75.21 bits beats 8 full-mix 47.63 bits; rows 71.45 /
 * 75.21 / 94.01 / 95.27 bits); the attack-time ladder at honestly
 * labelled illustrative rates (the 4-digit PIN at 500 s = 8.3 minutes;
 * 8-char full-mix 62^8 = 218,340,105,584,896 at 109,170 s = 30.3 hours
 * and 109 s; 16 lowercase 691 years; 16 full-mix 755 million years; the
 * ~66-bit bar from 2 x 10^12 x 31,557,600); NIST SP 800-63B (minimum 8,
 * at least 64, no forced composition or rotation without reason); the
 * factor census (knowledge, possession, inherence) and why 2FA breaks
 * the phishing economics, with the SMS/SIM-swap honesty; patching and
 * the exposure window; 3-2-1 backup as the ransomware answer
 * (resilience, not prevention); and the safe-habits census (our own
 * five). The deep threat theory belongs to 'Cybersecurity' on this
 * shelf and the plaintext-to-ciphertext machinery to 'Cryptography' -
 * this lesson is the every-user meeting.
 *
 * Every number printed here is pinned green by v-cf81.ts (84 engine
 * checks ran GREEN before this prose was written; the pin block closes
 * the ring). All figures are self-contained computed SVGs in the house
 * palette; every geometry constant is derived, never eyeballed.
 * Study-never-reproduce: every roster, witness, figure, Illustration,
 * quiz item and exercise is OUR OWN.
 */

/* palette (vivid set; never blue/indigo) — SPEC_CORE */
const c81 = {
  struct: '#2563eb', ink: '#1e293b', mid: '#64748b', teal: '#059669',
  tealInk: '#334155', conn: '#d97706', accent: '#7c3aed', warn: '#dc2626',
  panelA: '#e2e8f0', panelB: '#e2e8f0', faint: '#94a3b8', white: '#ffffff',
  paper: '#ffffff',
}
const f81 = 'ui-sans-serif, system-ui, sans-serif'

/* text helper — one canonical attribute order (x, y, weight, size,
   fill, anchor) so the engine's clip audit can parse every label */
function cf81T(x: number, y: number, size: number, fill: string, anchor: 'start' | 'middle' | 'end', txt: string, bold = false): string {
  return `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${x}" y="${y}"${bold ? ' font-weight="bold"' : ''} font-size="${size}" fill="${fill}" text-anchor="${anchor}">${txt}</text>`
}

/* small numbered badge — the flag/gate counter used across the figures */
const cf81Badge = (bx: number, by: number, n: number): string =>
  `<circle cx="${bx}" cy="${by}" r="11" fill="${c81.teal}" stroke="${c81.tealInk}" stroke-width="1.5"/>` +
  cf81T(bx, by + 3.5, 10, c81.white, 'middle', String(n), true)

/* ================================================================== */
/* BODY FIGURE A — THE ATTACK-TIME LADDER: five rungs on one honest    */
/* log10 scale (bar lengths computed from the seconds, never eyeballed) */
/* ================================================================== */
const cf81LadderSvg = (): string => {
  const W = 760
  const H = 360
  const s: string[] = []
  const YEAR = 365.25 * 86400 /* 31,557,600 s */
  const rungs = [
    { name: '4-digit PIN', sub: 'space 10⁴ - rate 10/s', secs: 500, time: '8.3 minutes', col: c81.conn },
    { name: '8-char full-mix', sub: 'space 62⁸ - rate 10⁹/s', secs: 109170, time: '30.3 hours', col: c81.accent },
    { name: '8-char full-mix', sub: 'space 62⁸ - rate 10¹²/s', secs: 109, time: '109 seconds', col: c81.accent },
    { name: '16 lowercase', sub: 'space 26¹⁶ - rate 10¹²/s', secs: 691 * YEAR, time: '691 years', col: c81.teal },
    { name: '16 full-mix', sub: 'space 62¹⁶ - rate 10¹²/s', secs: 755e6 * YEAR, time: '755 million years', col: c81.struct },
  ]
  const logs = rungs.map((r) => Math.log10(r.secs))
  const minLog = Math.min(...logs)
  const maxLog = Math.max(...logs)
  const barX = 220
  const barBase = 40
  const barSpan = 310
  s.push(`<svg viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg" font-family="${f81}" role="img" aria-label="The attack-time ladder: five horizontal bars on a logarithmic scale of seconds. A four-digit PIN falls in 8.3 minutes at ten guesses per second; an eight-character full-mix password in 30.3 hours at a billion guesses per second but only 109 seconds at a trillion; sixteen lowercase letters hold out 691 years; sixteen full-mix characters 755 million years. Rates are illustrative and the expected time is half the search space.">`)
  s.push(cf81T(W / 2, 24, 12, c81.teal, 'middle', 'THE ATTACK-TIME LADDER - FIVE RUNGS ON ONE LOG SCALE', true))
  s.push(cf81T(W / 2, 42, 9.5, c81.tealInk, 'middle', 'bar length tracks log10 of the expected seconds - rates are illustrative, expected = half the search space'))
  for (let i = 0; i < rungs.length; i++) {
    const r = rungs[i]
    const rowTop = 66 + i * 50
    const bw = barBase + ((logs[i] - minLog) / (maxLog - minLog)) * barSpan
    s.push(cf81Badge(32, rowTop + 15, i + 1))
    s.push(cf81T(205, rowTop + 13, 10, c81.ink, 'end', r.name, true))
    s.push(cf81T(205, rowTop + 27, 9, c81.tealInk, 'end', r.sub))
    s.push(`<rect x="${barX}" y="${rowTop}" width="${bw.toFixed(1)}" height="30" rx="4" fill="${c81.panelB}" stroke="${r.col}" stroke-width="2"/>`)
    s.push(cf81T(barX + bw + 10, rowTop + 20, 10, c81.ink, 'start', r.time, true))
  }
  s.push(cf81T(360, 185, 9, c81.accent, 'start', 'faster rig: 10⁹ to 10¹² per second'))
  s.push(cf81T(barX, 312, 9, c81.tealInk, 'start', 'log10 of expected seconds - each rung labelled with its space and rate'))
  s.push(`<rect x="16" y="324" width="${W - 32}" height="34" rx="8" fill="${c81.panelB}" stroke="${c81.conn}" stroke-width="2"/>`)
  s.push(cf81T(W / 2, 345, 9.5, c81.ink, 'middle', 'the year = 31,557,600 seconds (365.25 days) - the ladder is illustrative, honestly labelled', true))
  s.push('</svg>')
  return s.join('')
}

/* ================================================================== */
/* BODY FIGURE B — THE PHISHING ANATOMY BOARD: one composed message     */
/* panel carrying all five flags, each annotated to a numbered card     */
/* ================================================================== */
const cf81AnatomySvg = (): string => {
  const W = 760
  const H = 430
  const s: string[] = []
  s.push(`<svg viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg" font-family="${f81}" role="img" aria-label="The phishing anatomy board: a composed message on the left carries all five red flags - a sender whose display name and address disagree, a 24-hour urgency threat, a generic greeting, a verify button and an invoice dot pdf dot exe attachment, and a lookalike domain - each annotated by an arrow to a numbered flag card on the right.">`)
  s.push(cf81T(W / 2, 24, 12, c81.teal, 'middle', 'THE PHISHING ANATOMY BOARD - ONE MESSAGE, FIVE FLAGS', true))
  s.push(cf81T(W / 2, 42, 9.5, c81.tealInk, 'middle', 'a composed witness - our own drawing, no real brand names'))
  /* the message panel */
  s.push(`<rect x="20" y="62" width="400" height="330" rx="10" fill="${c81.white}" stroke="${c81.struct}" stroke-width="2"/>`)
  s.push(`<rect x="20" y="62" width="400" height="26" rx="10" fill="${c81.tealInk}"/>`)
  s.push(cf81T(220, 79, 9.5, c81.white, 'middle', 'NEW MESSAGE - composed witness', true))
  s.push(cf81T(32, 106, 9.5, c81.ink, 'start', 'From: Your Bank &lt;billing@yourbank-secure.net&gt;', true))
  s.push(cf81T(32, 126, 9.5, c81.ink, 'start', 'Subject: ACT NOW - account closes in 24 hours'))
  s.push(`<line x1="32" y1="136" x2="408" y2="136" stroke="${c81.teal}" stroke-width="1"/>`)
  s.push(cf81T(32, 154, 9.5, c81.ink, 'start', 'Dear Customer,'))
  s.push(cf81T(32, 174, 9.5, c81.ink, 'start', 'We detected unusual sign-in activity on your account.'))
  s.push(cf81T(32, 190, 9.5, c81.ink, 'start', 'Verify your details within 24 hours to avoid closure.'))
  s.push(`<rect x="32" y="204" width="150" height="24" rx="5" fill="${c81.accent}" stroke="${c81.warn}" stroke-width="1.5"/>`)
  s.push(cf81T(107, 220, 9.5, c81.white, 'middle', 'Verify account now', true))
  s.push(`<rect x="200" y="204" width="160" height="24" rx="5" fill="${c81.white}" stroke="${c81.warn}" stroke-width="1.8"/>`)
  s.push(cf81T(280, 220, 9.5, c81.warn, 'middle', 'invoice.pdf.exe', true))
  s.push(cf81T(200, 242, 9, c81.tealInk, 'start', 'displays as invoice.pdf'))
  s.push(`<rect x="32" y="258" width="376" height="64" rx="6" fill="${c81.panelB}" stroke="${c81.conn}" stroke-width="1.8"/>`)
  s.push(cf81T(44, 278, 9.5, c81.ink, 'start', 'the real domain: yourbank.com'))
  s.push(cf81T(44, 296, 9.5, c81.ink, 'start', 'the sender: yourbank-secure.net'))
  s.push(cf81T(44, 314, 9, c81.warn, 'start', 'hyphen added, tail swapped - lookalike', true))
  s.push(cf81T(32, 344, 9, c81.tealInk, 'start', 'the link inside points somewhere else again'))
  s.push(cf81T(32, 362, 9, c81.tealInk, 'start', 'anatomy complete - every flag has an anchor here'))
  /* the five flag cards */
  const cards = [
    { name: 'SENDER MISMATCH', cue: 'the display name and the address disagree' },
    { name: 'URGENCY PRESSURE', cue: 'a clock is doing the convincing' },
    { name: 'GENERIC GREETING', cue: 'they do not know your name' },
    { name: 'UNEXPECTED LINK OR ATTACHMENT', cue: 'you did not ask for either' },
    { name: 'LOOKALIKE DOMAIN', cue: 'yourbank-secure.net is not yourbank.com' },
  ]
  for (let i = 0; i < cards.length; i++) {
    const y0 = 62 + i * 66
    s.push(`<rect x="446" y="${y0}" width="294" height="56" rx="8" fill="${c81.white}" stroke="${c81.struct}" stroke-width="2"/>`)
    s.push(cf81Badge(466, y0 + 18, i + 1))
    s.push(cf81T(486, y0 + 22, 10, c81.ink, 'start', cards[i].name, true))
    s.push(cf81T(486, y0 + 40, 9, c81.tealInk, 'start', cards[i].cue))
  }
  /* the annotation arrows: panel anchor -> flag card */
  const arrows: Array<[number, number]> = [
    [102, 80], [122, 146], [150, 212], [220, 278], [290, 344],
  ]
  for (const a of arrows) {
    s.push(`<line x1="424" y1="${a[0]}" x2="438" y2="${a[1]}" stroke="${c81.teal}" stroke-width="2" stroke-dasharray="5 4"/>`)
    s.push(`<polygon points="438,${a[1] - 5} 438,${a[1] + 5} 446,${a[1]}" fill="${c81.teal}"/>`)
  }
  s.push(`<rect x="16" y="402" width="${W - 32}" height="24" rx="6" fill="${c81.panelB}" stroke="${c81.conn}" stroke-width="2"/>`)
  s.push(cf81T(W / 2, 418, 9, c81.ink, 'middle', 'triage rule: any one flag earns suspicion; verify out-of-band before acting', true))
  s.push('</svg>')
  return s.join('')
}

/* ================================================================== */
/* BODY FIGURE C — THE THREE FACTORS: a triangle of knowledge,          */
/* possession and inherence, everyday examples at every vertex          */
/* ================================================================== */
const cf81FactorsSvg = (): string => {
  const W = 760
  const H = 360
  const s: string[] = []
  s.push(`<svg viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg" font-family="${f81}" role="img" aria-label="The three factors triangle: knowledge at the top vertex (something you know - password, PIN, security answer), possession at the lower left (something you have - phone code, hardware key), and inherence at the lower right (something you are - fingerprint, face, voice). Any two different kinds make two-factor authentication.">`)
  s.push(cf81T(W / 2, 24, 12, c81.teal, 'middle', 'THE THREE FACTORS - WHAT A LOGIN CAN ASK OF YOU', true))
  s.push(cf81T(W / 2, 42, 9.5, c81.tealInk, 'middle', 'knowledge, possession, inherence - any two different kinds make two-factor'))
  /* the triangle skeleton, vertex-to-vertex between the cards */
  s.push(`<line x1="380" y1="132" x2="190" y2="258" stroke="${c81.teal}" stroke-width="2"/>`)
  s.push(`<line x1="380" y1="132" x2="570" y2="258" stroke="${c81.teal}" stroke-width="2"/>`)
  s.push(`<line x1="300" y1="290" x2="460" y2="290" stroke="${c81.teal}" stroke-width="2"/>`)
  /* the three vertex cards */
  const cards = [
    { cx: 380, cy: 100, title: 'KNOWLEDGE', gloss: 'something you know', ex: 'password, PIN, security answer', fill: c81.panelB, stroke: c81.conn },
    { cx: 190, cy: 290, title: 'POSSESSION', gloss: 'something you have', ex: 'phone code, hardware key', fill: c81.panelA, stroke: c81.accent },
    { cx: 570, cy: 290, title: 'INHERENCE', gloss: 'something you are', ex: 'fingerprint, face, voice', fill: c81.white, stroke: c81.teal },
  ]
  for (const card of cards) {
    s.push(`<rect x="${card.cx - 110}" y="${card.cy - 32}" width="220" height="64" rx="8" fill="${card.fill}" stroke="${card.stroke}" stroke-width="2"/>`)
    s.push(cf81T(card.cx, card.cy - 10, 10.5, c81.ink, 'middle', card.title, true))
    s.push(cf81T(card.cx, card.cy + 6, 9.5, c81.tealInk, 'middle', card.gloss))
    s.push(cf81T(card.cx, card.cy + 22, 9, c81.tealInk, 'middle', card.ex))
  }
  /* the centre verdict */
  s.push(cf81T(380, 200, 10, c81.ink, 'middle', 'any TWO different kinds', true))
  s.push(cf81T(380, 216, 9.5, c81.tealInk, 'middle', '= two-factor authentication'))
  s.push(`<rect x="16" y="336" width="${W - 32}" height="18" rx="4" fill="${c81.panelB}" stroke="${c81.conn}" stroke-width="1.5"/>`)
  s.push(cf81T(W / 2, 349, 9, c81.ink, 'middle', 'the census: 3 kinds - knowledge (know), possession (have), inherence (are)', true))
  s.push('</svg>')
  return s.join('')
}

/* ================================================================== */
/* BODY FIGURE D — DEFENCE IN DEPTH: four concentric rings around your  */
/* data, each mapped by a legend card to what it stops                  */
/* ================================================================== */
const cf81RingsSvg = (): string => {
  const W = 760
  const H = 380
  const s: string[] = []
  const cx = 196
  const cy = 208
  const radii = [40, 74, 108, 142]
  s.push(`<svg viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg" font-family="${f81}" role="img" aria-label="Defence in depth: four concentric rings around your data - the password ring blunts remote guessing, the two-factor ring blunts stolen passwords, the patch ring closes known holes, and the outermost backup ring answers ransomware. A legend on the right names each ring and what it stops.">`)
  s.push(cf81T(W / 2, 24, 12, c81.teal, 'middle', 'DEFENCE IN DEPTH - FOUR RINGS AROUND YOUR DATA', true))
  s.push(cf81T(W / 2, 42, 9.5, c81.tealInk, 'middle', 'no single wall: each ring blunts what slips past the last'))
  const ringCols = [c81.teal, c81.conn, c81.accent, c81.struct]
  for (let i = 0; i < radii.length; i++) {
    s.push(`<circle cx="${cx}" cy="${cy}" r="${radii[i]}" fill="${i === 0 ? c81.paper : 'none'}" stroke="${ringCols[i]}" stroke-width="1.8"/>`)
  }
  s.push(cf81T(cx, cy - 4, 10, c81.ink, 'middle', 'YOUR', true))
  s.push(cf81T(cx, cy + 10, 10, c81.ink, 'middle', 'DATA', true))
  /* the legend cards */
  const legend = [
    { name: 'PASSWORD - innermost ring', cue: 'blunts remote guessing: length beats complexity', col: c81.teal },
    { name: 'TWO-FACTOR - second ring', cue: 'blunts stolen passwords: the absent second factor', col: c81.conn },
    { name: 'PATCHES - third ring', cue: 'closes the KNOWN holes: the exposure window', col: c81.accent },
    { name: 'BACKUP - outermost ring', cue: 'answers ransomware: 3-2-1, one copy offline', col: c81.struct },
  ]
  for (let i = 0; i < legend.length; i++) {
    const y0 = 66 + i * 66
    s.push(`<rect x="396" y="${y0}" width="348" height="52" rx="8" fill="${c81.white}" stroke="${legend[i].col}" stroke-width="2"/>`)
    s.push(`<rect x="408" y="${y0 + 16}" width="24" height="20" rx="4" fill="${c81.panelB}" stroke="${legend[i].col}" stroke-width="2"/>`)
    s.push(cf81T(444, y0 + 22, 10, c81.ink, 'start', legend[i].name, true))
    s.push(cf81T(444, y0 + 40, 9, c81.tealInk, 'start', legend[i].cue))
  }
  s.push(cf81T(396, 344, 9.5, c81.tealInk, 'start', 'four habits, four rings - the deep'))
  s.push(cf81T(396, 358, 9.5, c81.tealInk, 'start', 'theory lives in the Cybersecurity book'))
  s.push('</svg>')
  return s.join('')
}

/* ================================================================== */
/* SOLUTION FIGURE S1 — THE HOMOGLYPH COMPARE BOARD: two pairs, one     */
/* trick; per-character boxes computed from the glyph advance           */
/* ================================================================== */
const cf81HomoglyphSvg = (): string => {
  const W = 760
  const H = 310
  const s: string[] = []
  const fs = 22
  const adv = 1.2 * fs /* per-character layout advance: clears the audit's widest lowercase glyph ('m' ~0.98em) with 4px+ spacing */
  const realX = 120
  const fakeX = 470
  s.push(`<svg viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg" font-family="${f81}" role="img" aria-label="The homoglyph compare board: two pairs of near-identical strings. The real word modern, six characters ending in the letter cluster r n, against the impostor modem, five characters ending in a single m; and the real word paypal against the impostor paypa1, where the letter l is replaced by the digit one.">`)
  s.push(cf81T(W / 2, 24, 12, c81.teal, 'middle', 'THE HOMOGLYPH COMPARE BOARD - TWO PAIRS, ONE TRICK', true))
  s.push(cf81T(W / 2, 42, 9.5, c81.tealInk, 'middle', 'near-identical glyphs in sans-serif: read character by character, never by glance'))
  /* pair 1: modern vs modem, the rn cluster highlighted against the single m */
  s.push(cf81T(realX, 64, 9.5, c81.tealInk, 'start', 'THE REAL BRAND', true))
  s.push(cf81T(fakeX, 64, 9.5, c81.warn, 'start', 'THE IMPOSTOR', true))
  s.push(`<rect x="${(realX + 4 * adv).toFixed(1)}" y="67" width="${(2 * adv).toFixed(1)}" height="24" rx="3" fill="${c81.faint}" stroke="${c81.teal}" stroke-width="1.5"/>`)
  s.push(`<rect x="${(fakeX + 4 * adv).toFixed(1)}" y="67" width="${adv.toFixed(1)}" height="24" rx="3" fill="${c81.panelA}" stroke="${c81.warn}" stroke-width="1.5"/>`)
  const real1 = 'modern'
  const fake1 = 'modem'
  for (let i = 0; i < real1.length; i++) s.push(cf81T(realX + i * adv, 86, fs, c81.ink, 'start', real1[i]))
  for (let i = 0; i < fake1.length; i++) s.push(cf81T(fakeX + i * adv, 86, fs, c81.ink, 'start', fake1[i]))
  s.push(cf81T(355, 80, 9.5, c81.accent, 'middle', 'rn collapses to m'))
  s.push(cf81T(realX, 112, 9, c81.tealInk, 'start', 'modern - 6 characters'))
  s.push(cf81T(fakeX, 112, 9, c81.tealInk, 'start', 'modem - 5 characters'))
  /* pair 2: paypal vs paypa1, the letter l against the digit 1 */
  s.push(cf81T(realX, 148, 9.5, c81.tealInk, 'start', 'THE REAL BRAND', true))
  s.push(cf81T(fakeX, 148, 9.5, c81.warn, 'start', 'THE IMPOSTOR', true))
  s.push(`<rect x="${(realX + 5 * adv).toFixed(1)}" y="151" width="${adv.toFixed(1)}" height="24" rx="3" fill="${c81.faint}" stroke="${c81.teal}" stroke-width="1.5"/>`)
  s.push(`<rect x="${(fakeX + 5 * adv).toFixed(1)}" y="151" width="${adv.toFixed(1)}" height="24" rx="3" fill="${c81.panelA}" stroke="${c81.warn}" stroke-width="1.5"/>`)
  const real2 = 'paypal'
  const fake2 = 'paypa1'
  for (let i = 0; i < real2.length; i++) s.push(cf81T(realX + i * adv, 170, fs, c81.ink, 'start', real2[i]))
  for (let i = 0; i < fake2.length; i++) s.push(cf81T(fakeX + i * adv, 170, fs, c81.ink, 'start', fake2[i]))
  s.push(cf81T(355, 164, 9.5, c81.accent, 'middle', 'the letter l becomes the digit 1'))
  s.push(cf81T(realX, 196, 9, c81.tealInk, 'start', 'paypal - 6 characters'))
  s.push(cf81T(fakeX, 196, 9, c81.tealInk, 'start', 'paypa1 - the digit 1 (0x31)'))
  /* the verdict strip */
  s.push(`<rect x="16" y="226" width="${W - 32}" height="60" rx="8" fill="${c81.panelB}" stroke="${c81.conn}" stroke-width="2"/>`)
  s.push(cf81T(W / 2, 248, 10, c81.ink, 'middle', 'the glyphs are near-identical; the strings are not', true))
  s.push(cf81T(W / 2, 268, 9.5, c81.tealInk, 'middle', 'check: zoom in, read aloud, or type the address fresh - never trust a glance'))
  s.push('</svg>')
  return s.join('')
}

/* ================================================================== */
/* SOLUTION FIGURE S2 — THE ENTROPY-VERSUS-TIME GRID: two fresh cells   */
/* recomputed end to end (E, space, rate, expected time)                */
/* ================================================================== */
const cf81GridSvg = (): string => {
  const W = 760
  const H = 310
  const s: string[] = []
  s.push(`<svg viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg" font-family="${f81}" role="img" aria-label="The entropy-versus-time grid: two computed cells. A ten-lowercase password carries 47.00 bits over a space of 1.41 times ten to the 14, falling in 70.6 seconds at a trillion guesses per second; a twelve-character full-mix carries 71.45 bits over 3.23 times ten to the 21, holding out 51.1 years.">`)
  s.push(cf81T(W / 2, 24, 12, c81.teal, 'middle', 'THE ENTROPY-VERSUS-TIME GRID - TWO FRESH CELLS', true))
  s.push(cf81T(W / 2, 42, 9.5, c81.tealInk, 'middle', 'E = L x log2 N first, then the ladder arithmetic at 10¹² guesses per second'))
  /* the grid: computed column edges */
  const x0 = 24
  const gw = 712
  const fr = [0.24, 0.14, 0.24, 0.16, 0.22]
  const colX: number[] = [x0]
  for (const f of fr) colX.push(colX[colX.length - 1] + f * gw)
  const head = ['password', 'E in bits', 'space', 'rate', 'expected time']
  const rows = [
    ['10 lowercase', '47.00', '1.41 x 10¹⁴', '10¹²/s', '70.6 seconds'],
    ['12 full-mix', '71.45', '3.23 x 10²¹', '10¹²/s', '51.1 years'],
  ]
  s.push(`<rect x="${x0}" y="64" width="${gw}" height="28" rx="4" fill="${c81.tealInk}"/>`)
  for (let c = 0; c < 5; c++) s.push(cf81T((colX[c] + colX[c + 1]) / 2, 82, 9.5, c81.white, 'middle', head[c], true))
  for (let r = 0; r < 2; r++) {
    s.push(`<rect x="${x0}" y="${92 + r * 34}" width="${gw}" height="34" fill="${r === 0 ? c81.white : c81.paper}" stroke="${c81.teal}" stroke-width="1.5"/>`)
    for (let c2 = 0; c2 < 5; c2++) s.push(cf81T((colX[c2] + colX[c2 + 1]) / 2, 113 + r * 34, 9.5, c2 === 1 ? c81.ink : c81.tealInk, 'middle', rows[r][c2], c2 === 1))
  }
  /* the worked arithmetic strip */
  s.push(`<rect x="${x0}" y="176" width="${gw}" height="76" rx="8" fill="${c81.panelB}" stroke="${c81.conn}" stroke-width="2"/>`)
  s.push(cf81T(40, 198, 9.5, c81.ink, 'start', 'expected seconds = space / 2 / rate', true))
  s.push(cf81T(40, 218, 9, c81.tealInk, 'start', '26¹⁰ / 2 / 10¹² = 70.6 s  (26¹⁰ = 141,167,095,653,376)'))
  s.push(cf81T(40, 238, 9, c81.tealInk, 'start', '62¹² / 2 / 10¹² = 1.61 x 10⁹ s = 51.1 years'))
  s.push(cf81T(W / 2, 276, 9.5, c81.tealInk, 'middle', 'rates illustrative; expected = half the search space; year = 31,557,600 s'))
  s.push('</svg>')
  return s.join('')
}

/* ================================================================== */
/* SOLUTION FIGURE S3 — THE PHISHING TRIAGE FLOW: the five census       */
/* flags run as decision gates, any single NO stops the show            */
/* ================================================================== */
const cf81TriageSvg = (): string => {
  const W = 760
  const H = 340
  const s: string[] = []
  s.push(`<svg viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg" font-family="${f81}" role="img" aria-label="The phishing triage flow: five gate boxes run in order - the sender agrees with the display name, no clock is doing the convincing, the greeting knows your name, the link or attachment was expected, and the domain is real character by character. Any single no means stop and verify out-of-band; the panel on the right carries the verdict.">`)
  s.push(cf81T(W / 2, 24, 12, c81.teal, 'middle', 'THE PHISHING TRIAGE - FIVE GATES BEFORE YOU CLICK', true))
  s.push(cf81T(W / 2, 42, 9.5, c81.tealInk, 'middle', 'run the census in order; any single NO stops the show'))
  const gates = [
    { q: 'Does the sender address agree with the display name?', sub: 'flag 1 - sender mismatch' },
    { q: 'Is a clock doing the convincing?', sub: 'flag 2 - urgency pressure' },
    { q: 'Does the greeting know your name?', sub: 'flag 3 - generic greeting' },
    { q: 'Did you ask for this link or attachment?', sub: 'flag 4 - the unexpected payload' },
    { q: 'Is the domain real, character by character?', sub: 'flag 5 - lookalike domain' },
  ]
  for (let i = 0; i < gates.length; i++) {
    const y0 = 62 + i * 50
    s.push(`<rect x="40" y="${y0}" width="540" height="40" rx="7" fill="${c81.white}" stroke="${c81.struct}" stroke-width="2"/>`)
    s.push(cf81Badge(62, y0 + 20, i + 1))
    s.push(cf81T(84, y0 + 18, 10, c81.ink, 'start', gates[i].q, true))
    s.push(cf81T(84, y0 + 33, 9, c81.tealInk, 'start', gates[i].sub))
    if (i < gates.length - 1) {
      s.push(`<line x1="310" y1="${y0 + 40}" x2="310" y2="${y0 + 48}" stroke="${c81.teal}" stroke-width="2"/>`)
      s.push(`<polygon points="305,${y0 + 48} 315,${y0 + 48} 310,${y0 + 50}" fill="${c81.teal}"/>`)
    }
  }
  /* the verdict panel */
  s.push(`<rect x="600" y="62" width="140" height="240" rx="8" fill="${c81.panelA}" stroke="${c81.accent}" stroke-width="2"/>`)
  s.push(cf81T(670, 90, 10, c81.warn, 'middle', 'ANY NO', true))
  s.push(cf81T(670, 106, 10, c81.warn, 'middle', 'means STOP', true))
  s.push(cf81T(670, 136, 9, c81.ink, 'middle', 'do not click'))
  s.push(cf81T(670, 152, 9, c81.ink, 'middle', 'do not reply'))
  s.push(cf81T(670, 170, 9, c81.ink, 'middle', 'verify out-of-band:'))
  s.push(cf81T(670, 186, 9, c81.ink, 'middle', 'a number you'))
  s.push(cf81T(670, 202, 9, c81.ink, 'middle', 'already trust'))
  s.push(cf81T(670, 230, 10, c81.ink, 'middle', 'ALL FIVE YES', true))
  s.push(cf81T(670, 246, 9, c81.tealInk, 'middle', 'still think'))
  s.push(cf81T(670, 262, 9, c81.tealInk, 'middle', 'before you click'))
  s.push(cf81T(W / 2, 328, 9.5, c81.tealInk, 'middle', 'the flags raise suspicion - they do not convict; verification out-of-band settles it'))
  s.push('</svg>')
  return s.join('')
}

/* ================================================================== */
/* SOLUTION FIGURE S4 — THE 3-2-1 AUDIT for the Sharma household:       */
/* three copy cards, the audit strip, the plugged-in drive caution      */
/* ================================================================== */
const cf81AuditSvg = (): string => {
  const W = 760
  const H = 330
  const s: string[] = []
  s.push(`<svg viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg" font-family="${f81}" role="img" aria-label="The 3-2-1 audit for the Sharma household: copy one on the laptop, copy two on an external drive that stays plugged in, copy three synced to the cloud offsite. The strip counts three copies on three media with one offsite, and the caution notes that the attached drive could be reached by ransomware until it is unplugged.">`)
  s.push(cf81T(W / 2, 24, 12, c81.teal, 'middle', 'THE 3-2-1 AUDIT - THE SHARMA HOUSEHOLD', true))
  s.push(cf81T(W / 2, 42, 9.5, c81.tealInk, 'middle', 'three copies on three media, one offsite - and one caution'))
  const cards = [
    { cx: 136, title: 'COPY 1 - THE LAPTOP', sub: 'the original - internal disk', kind: 'laptop' },
    { cx: 380, title: 'COPY 2 - EXTERNAL DRIVE', sub: 'nightly copy - STAYS PLUGGED IN', kind: 'drive' },
    { cx: 624, title: 'COPY 3 - THE CLOUD', sub: 'synced copy - the offsite one', kind: 'cloud' },
  ]
  for (const card of cards) {
    s.push(`<rect x="${card.cx - 116}" y="62" width="232" height="96" rx="8" fill="${c81.white}" stroke="${c81.struct}" stroke-width="2"/>`)
    s.push(cf81T(card.cx, 84, 10, c81.ink, 'middle', card.title, true))
    if (card.kind === 'laptop') {
      s.push(`<rect x="${card.cx - 30}" y="100" width="60" height="34" rx="3" fill="${c81.paper}" stroke="${c81.teal}" stroke-width="2"/>`)
      s.push(`<rect x="${card.cx - 38}" y="138" width="76" height="6" rx="2" fill="${c81.panelA}" stroke="${c81.conn}" stroke-width="1.5"/>`)
    } else if (card.kind === 'drive') {
      s.push(`<rect x="${card.cx - 32}" y="106" width="64" height="26" rx="4" fill="${c81.paper}" stroke="${c81.teal}" stroke-width="2"/>`)
      s.push(`<circle cx="${card.cx + 22}" cy="119" r="3" fill="${c81.warn}"/>`)
      s.push(`<line x1="${card.cx - 22}" y1="132" x2="${card.cx + 22}" y2="132" stroke="${c81.conn}" stroke-width="1.5"/>`)
    } else {
      s.push(`<ellipse cx="${card.cx - 12}" cy="118" rx="18" ry="12" fill="${c81.paper}" stroke="${c81.teal}" stroke-width="2"/>`)
      s.push(`<ellipse cx="${card.cx + 12}" cy="120" rx="20" ry="14" fill="${c81.paper}" stroke="${c81.teal}" stroke-width="2"/>`)
    }
    s.push(cf81T(card.cx, 150, 9, c81.tealInk, 'middle', card.sub))
  }
  s.push(`<rect x="20" y="172" width="720" height="44" rx="8" fill="${c81.panelB}" stroke="${c81.conn}" stroke-width="2"/>`)
  s.push(cf81T(380, 192, 10, c81.ink, 'middle', 'copies: 3 of 3 - media: 3 kinds (2 needed) - offsite: 1 (the cloud)', true))
  s.push(cf81T(380, 210, 9.5, c81.tealInk, 'middle', 'the rule is met on paper - now the caution below'))
  s.push(`<rect x="20" y="228" width="720" height="58" rx="8" fill="${c81.white}" stroke="${c81.warn}" stroke-width="2"/>`)
  s.push(cf81T(380, 248, 9.5, c81.warn, 'middle', 'CAUTION - the external drive stays attached', true))
  s.push(cf81T(380, 266, 9, c81.ink, 'middle', 'ransomware on the laptop could reach it; unplugged between backups it becomes'))
  s.push(cf81T(380, 282, 9, c81.ink, 'middle', 'the offline copy - the one the malware cannot reach'))
  s.push(cf81T(380, 310, 9.5, c81.tealInk, 'middle', 'backup is resilience, not prevention - the data survives even when the attack lands'))
  s.push('</svg>')
  return s.join('')
}

/* ================================================================== */
/* SOLUTION FIGURE S5 — THE FACTOR BOARD: one login classified across   */
/* the three kinds, everyday items beside each scenario entry           */
/* ================================================================== */
const cf81FactorBoardSvg = (): string => {
  const W = 760
  const H = 290
  const s: string[] = []
  s.push(`<svg viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg" font-family="${f81}" role="img" aria-label="The factor board for one login: the password is a knowledge factor, the code on your phone is a possession factor, and your fingerprint is an inherence factor. Each card also lists other everyday items of its kind, and the strip notes that any two different kinds already make two-factor authentication.">`)
  s.push(cf81T(W / 2, 24, 12, c81.teal, 'middle', 'THE FACTOR BOARD - ONE LOGIN, THREE KINDS', true))
  s.push(cf81T(W / 2, 42, 9.5, c81.tealInk, 'middle', 'the login asks a password, then a phone code, then (on newer phones) a fingerprint'))
  const cards = [
    { cx: 136, title: 'KNOWLEDGE', gloss: 'something you know', item: 'your password', also1: 'your PIN', also2: 'a security answer' },
    { cx: 380, title: 'POSSESSION', gloss: 'something you have', item: 'the code on your phone', also1: 'a hardware key', also2: 'your bank card' },
    { cx: 624, title: 'INHERENCE', gloss: 'something you are', item: 'your fingerprint', also1: 'a face scan', also2: 'your voice' },
  ]
  for (const card of cards) {
    s.push(`<rect x="${card.cx - 116}" y="62" width="232" height="170" rx="8" fill="${c81.white}" stroke="${c81.struct}" stroke-width="2"/>`)
    s.push(`<rect x="${card.cx - 116}" y="62" width="232" height="24" rx="8" fill="${c81.tealInk}"/>`)
    s.push(cf81T(card.cx, 79, 10, c81.white, 'middle', card.title, true))
    s.push(cf81T(card.cx, 100, 9.5, c81.tealInk, 'middle', card.gloss))
    s.push(cf81T(card.cx, 122, 9, c81.tealInk, 'middle', 'IN THIS LOGIN', true))
    s.push(cf81T(card.cx, 142, 10, c81.ink, 'middle', card.item, true))
    s.push(cf81T(card.cx, 164, 9, c81.tealInk, 'middle', 'ALSO THIS KIND'))
    s.push(cf81T(card.cx, 182, 9, c81.ink, 'middle', card.also1))
    s.push(cf81T(card.cx, 200, 9, c81.ink, 'middle', card.also2))
  }
  s.push(`<rect x="16" y="246" width="${W - 32}" height="32" rx="6" fill="${c81.panelB}" stroke="${c81.conn}" stroke-width="2"/>`)
  s.push(cf81T(W / 2, 266, 10, c81.ink, 'middle', 'three items, three different kinds - any two would already be two-factor', true))
  s.push('</svg>')
  return s.join('')
}

/* ================================================================== */
/* THE LESSON                                                           */
/* ================================================================== */

export const lesson81: Lesson = {
  id: 'cf-security-basics-for-every-user',
  number: '8.1',
  title: 'Security Basics for Every User',
  concepts: [
    'phishing and social engineering: hacking the human, not the machine',
    'the red-flag census: five warnings printed on every suspicious message',
    'homoglyphs, lookalike domains and the hidden extension',
    'the entropy law carried forward: length beats complexity',
    'the attack-time ladder and the honest rates behind it',
    'the factor census and why two-factor breaks the phishing economics',
    'patching, the exposure window and 3-2-1 as the ransomware answer',
  ],
  objectives: [
    'By the end of this lesson you can read the APWG phishing ladder honestly. That means the 2024 quarters - 963,994 / 877,536 / 932,923 / 989,123 attacks - and their sum, 3,763,576, with every 2024 quarter below one million. It also means you can place Q2 2025 in context: 1,130,393 attacks, up 13 per cent (126,469 attacks) on Q1 2025\'s 1,003,924.',
    'By the end of this lesson you can check any incoming message against the red-flag census - sender mismatch, urgency pressure, generic greeting, unexpected link or attachment, lookalike domain - and you can say what to do when any one flag appears: stop, and verify out-of-band.',
    'By the end of this lesson you can catch a homoglyph before your glance is fooled - the rn-for-m swap that turns modern into modem, the digit 1 standing in for the letter l - and you can unmask the hidden extension invoice.pdf.exe that displays as invoice.pdf (MITRE T1036.007 ground).',
    'By the end of this lesson you can carry the entropy law $E = L \\times \\log_2 N$ forward. You can compute rows such as 47.63 / 71.45 / 75.21 / 94.01 / 95.27 bits. You can defend the verdict LENGTH BEATS COMPLEXITY - 16 lowercase at 75.21 bits beats 8 full-mix at 47.63 bits. And you can place any password on the attack-time ladder at honestly labelled illustrative rates.',
    'By the end of this lesson you can say the factor census - knowledge, possession, inherence - and sort any login\'s checks against it. You can explain why two-factor authentication breaks the phishing economics. And you can say honestly why SMS codes are the weakest common channel (SIM swap risk).',
    'By the end of this lesson you can run a 3-2-1 backup audit - 3 copies, 2 media, 1 offsite, with the offline copy being the one the malware cannot reach. You can explain the exposure window between disclosure and your update. And you can name the five habits of the safe-habits census.',
  ],
  prerequisites: ['cf-unit-7-completion-review'],
  sources: ['cs-cf-web-ground-ch08'],
  blocks: [
    // ================================================================
    // 1. THE USER'S SIDE OF THE WAR
    // ================================================================
    { kind: 'heading', text: 'Your Side of the Fight' },
    { kind: 'para', text: 'Think back to lesson 7.3. It handed you the arithmetic of protection. The entropy law $E = L \\times \\log_2 N$ prices a password in bits. The 3-2-1 backup rule survives a disk disaster. And the malware census of six counted the bad programs - virus, worm, trojan, ransomware, spyware, adware - each named, each counted. That arithmetic described the *locks*. This lesson describes the *doors*. Why doors? Because in the real world almost nobody kicks a door down. Attacks arrive dressed as messages. They wear the coat of your bank, your courier, even your own colleague. Then they ask you - politely, urgently - to open the door yourself. Lesson 8.1 is your side of the fight: how attacks actually arrive, and the four habits that blunt nearly all of them.' },
    { kind: 'para', text: 'Meet the cast list early, because the chapter keeps returning to it. The four habits are these. One: a long, unique password for every account, kept by a **password manager** - a little locked box that remembers passwords for you. Two: **two-factor authentication** - a second proof of a different kind - wherever it is offered. Three: updates applied promptly, so known holes close. Four: the 3-2-1 backup that answers ransomware when everything else fails. Does any of the four need you to understand cryptography? No. Does any of them need money? No. Each is a habit in the plain sense - a small repeated act whose power adds up, day after day. And each attacks a different link in the chain an intruder must climb. Around them sit five daily practices, the **safe-habits census** - our list of small daily moves - which close the gaps the big four leave open.' },
    { kind: 'para', text: 'One piece of honesty before we begin. It sets the method for the whole chapter. This lesson is the **every-user meeting** with security. The full threat theory - attacker models, defence economics, the taxonomy of intrusions, the mathematics of trust - belongs to the **Cybersecurity** book on this shelf. We will name that doorstep every time we approach it. The machinery that turns plaintext into ciphertext properly belongs to **Cryptography**. Below the backup habit lies the file-system machinery that **Operating Systems** owns. And the offsite copy rides the cloud transport that **Computer Networks** owns. So here you learn what a user must *do* and *notice*. The why-in-full lives next door. Learn this lesson the way a driver learns the controls: thoroughly, honestly, and without pretending to be the engine.' },
    { kind: 'callout', tone: 'insight', title: 'Why a user lesson at all?', text: 'Here is a puzzle. Lesson 7.3\'s arithmetic says a 16-lowercase password holds out 691 years against an attacker burning a trillion guesses per second. Yet accounts fall by the million every quarter. How can both be true? The gap is not a flaw in the arithmetic. The gap is the human being - the one who reuses the password, clicks the link, and approves the prompt. Security failures are rarely failures of mathematics. They are failures of habit at the point of arrival. And the point of arrival is almost always a person. That is why this lesson exists. It is why its census of habits matters as much as any formula.' },

    // ================================================================
    // 2. HOW ATTACKS ARRIVE: PHISHING AND SOCIAL ENGINEERING
    // ================================================================
    { kind: 'heading', text: 'How Attacks Arrive: Phishing and Social Engineering' },
    { kind: 'para', text: 'Start with the shape of the modern problem. Machines have grown hard to break head-on. Operating systems patch themselves. Browsers warn. Disks encrypt by default. And the naive network attack of the 1990s? A defence team can smother it in an afternoon. So the intruder\'s attention moved to the one part of every system that cannot be patched on a Tuesday night. That part is the person at the keyboard. **Social engineering** is the name for this turn - hacking the human, not the machine. Instead of finding a flaw in your software, the attacker finds a flaw in your routine. He uses your trust in a logo. He uses your wish to obey a hurry. He even uses your fear of seeming rude. Then he walks right through it.' },
    { kind: 'callout', tone: 'definition', title: 'Definition — social engineering', text: '*Social engineering* is said to be the manipulation of a person, rather than a machine, into breaking a normal security procedure - revealing a credential, approving a payment, or opening a payload they would not otherwise touch. In five-year-old words: it is a trick played on a person, not on a machine. A stranger at your door talks you out of the house key, instead of breaking a window. In symbols: the attacker attacks $\\text{person} \\times \\text{procedure}$, not $\\text{software} \\times \\text{bug}$ - the flaw exploited is trust, and the payload rides on your own authority.' },
    { kind: 'para', text: '**Phishing** is social engineering\'s most successful child. It is also the arrival vector - the road the bad things ride in on - for a large share of everything else in this lesson. A phishing message is a forgery. It impersonates a trusted institution - a bank, a tax office, a courier, an employer. Then it asks you to do one of three things. Hand over a credential. Approve a movement of money. Or open an attachment that quietly installs something. The word itself is a respelling of *fishing*. The picture is exact. Bait is cast in bulk. A hook waits in whichever mouth happens to close on it.' },
    { kind: 'para', text: 'Consider three arrivals. All ordinary. All composed for this lesson. (i) A message claiming to be your bank says unusual activity was detected. It asks you to verify your account through a link. The link leads somewhere else entirely. (ii) A finance clerk receives an email that appears to be from the managing director. It asks for an urgent vendor payment before a deadline. The address, examined raw, belongs to nobody in the company. (iii) A text message says a parcel is held at customs and a small fee is due. The fee page asks for card details and a one-time code. Can you see the shared skeleton? Three costumes: impersonation, a pretext, and a payload.' },
    { kind: 'list', marker: 'roman', items: [
      'Impersonation: the message wears the name tag of an institution you already trust.',
      'Pretext: it tells a story - fraud, deadline, fee - that makes acting feel urgent and normal.',
      'Payload: it ends in a harvested credential, a payment, or an attachment that runs code.',
    ] },
    { kind: 'para', text: 'How big is this in practice? The Anti-Phishing Working Group (APWG) is the industry body that has tallied phishing reports for two decades. Below are its quarterly counts. The numbers deserve a careful read - a careful read is the whole point of a table. Every quarter of 2024 stayed below one million attacks. Q1 2025 crossed the line narrowly, at 1,003,924. Q2 2025 climbed further, to 1,130,393. That is up 126,469 on the quarter before - a rise APWG rounds to 13 per cent. One more note of honesty. These are counts of *observed attacks* - the ones industry sensors catch. Treat them as a floor, not a ceiling.' },
    { kind: 'table', caption: 'The APWG phishing ladder, as observed. Read the last two rows against the million line. 2024 never crossed it. 2025 crossed it in the first quarter and climbed in the second.', head: ['Quarter', 'Phishing attacks observed', 'How to read it'], rows: [
      ['Q1 2024', '963,994', 'the year opens high, below the million line'],
      ['Q2 2024', '877,536', 'the year\'s dip - and its weakest quarter'],
      ['Q3 2024', '932,923', 'the climb resumes'],
      ['Q4 2024', '989,123', 'the year\'s peak, 10,877 short of a million'],
      ['2024 total', '3,763,576', 'the sum of the four quarters'],
      ['Q1 2025', '1,003,924', 'the million line crossed, narrowly'],
      ['Q2 2025', '1,130,393', 'up 126,469 on Q1 2025 - 13 per cent'],
    ] },
    { kind: 'para', text: 'Sit with the shape of that ladder before moving on. The four 2024 quarters average 940,894 attacks - the mean of 3,763,576 over four. They swing across a range of 111,587, from the dip of 877,536 in Q2 to the peak of 989,123 in Q4. Then the character changes. Q2 2025 stands 141,270 above the strongest quarter of 2024. And the trend it continues has no natural ceiling. Why does volume work so well? Each attack is nearly free to send. Each needs only one recipient to be tired, rushed, or trusting. Volume is the strategy. So the defence cannot be to out-spend it. The defence is to make each attempt fail on arrival. That is exactly what the red-flag census in the next section trains you to do.' },
    { kind: 'example', title: 'Illustration 1. Read the APWG ladder: add up the four quarters of 2024, find the weakest and the strongest, and place Q2 2025 against the million line.', steps: [
      'Take the four 2024 counts: 963,994 + 877,536 + 932,923 + 989,123.',
      'So, the sum is $3{,}763{,}576$ attacks for the year - the number to say when one number must stand for 2024.',
      'Now, the mean: $3{,}763{,}576 / 4 = 940{,}894$ per quarter, with a range of $989{,}123 - 877{,}536 = 111{,}587$.',
      'And, check the million line: all four 2024 quarters sit below it, Q4 missing by just $1{,}000{,}000 - 989{,}123 = 10{,}877$.',
      'Hence 2024 totalled 3,763,576, with every quarter below one million. Q1 2025 crossed at 1,003,924, and Q2 2025 climbed to 1,130,393 - 141,270 above Q4 2024, and 126,469 (13 per cent) above Q1 2025.',
    ] },
    { kind: 'callout', tone: 'historical', title: 'A note on the word — phishing', text: 'The term appeared in the mid-1990s. Attackers harvested credentials from users of America Online with messages about expired cards and overdue bills. The odd spelling is generally traced to the older *phone phreaking* tradition, whose practitioners respelled "f" as "ph". As with most slang etymologies, the primary sources are folklore and the retellings disagree. We pass the story on as a legend - that is how the dictionaries treat it too. One part is not legend. The technique worked then. It works now. And it has grown from a nuisance into the arrival vector for most of the intrusion chain that the Cybersecurity book dissects.' },
    { kind: 'callout', tone: 'insight', title: 'Why they send so many', text: 'A phishing campaign costs almost nothing to run. The messages are scripted. The mailing lists are bought or scraped. The forged page is a copy of a real one. Against that near-zero cost stands a fat tail of payoffs. One harvested credential can empty an account. One ransomware foothold can idle a hospital. So when a crime costs nothing to attempt and sometimes pays enormously, the rational strategy is volume. Cast 3,763,576 times in a year, as the 2024 ladder shows, and let probability do the rest. Your counter-strategy is the mirror image. No message, however ordinary, gets to act on your authority without passing the census.' },

    // ================================================================
    // 3. THE RED-FLAG CENSUS
    // ================================================================
    { kind: 'heading', text: 'The Red-Flag Census: Five Warnings' },
    { kind: 'para', text: 'You do not need to smell a forgery. You do not need forensics either. Nearly every phishing message - whatever its costume - raises at least one of five warnings. Our census teaches them as questions you put to the message. The census is ours, built for this lesson. It is deliberately short: five flags you can run in ten seconds, in order, every time a message asks you to do anything. One flag earns suspicion. Two or more, and you treat the message as hostile until verified.' },
    { kind: 'table', caption: 'The red-flag census: five warnings, each phrased as the question you ask of the message. Any one flag earns suspicion; verify out-of-band before you act.', head: ['Flag', 'What it looks like', 'The question to ask'], rows: [
      ['sender mismatch', 'display name says Your Bank, address says billing@yourbank-secure.net', 'does the raw address agree with the claimed sender?'],
      ['urgency pressure', 'account closes in 24 hours; act now; final notice', 'who benefits from my hurry?'],
      ['generic greeting', 'Dear Customer, Dear User, Dear Account Holder', 'does the sender know me by name?'],
      ['unexpected link or attachment', 'a Verify button; an invoice.pdf.exe you never asked for', 'did I ask for this?'],
      ['lookalike domain', 'yourbank-secure.net standing in for yourbank.com', 'is the domain real, read character by character?'],
    ] },
    { kind: 'para', text: 'Take the flags one at a time. **Sender mismatch** is the gap between the friendly name your mail app displays and the raw address underneath it. Think of a name tag. Anyone can write any name on a name tag - and the sender wrote "Your Bank" on his. Declaring a name costs nothing. Learn to expand the address and read it. The name tag is marketing. The address is fact. **Urgency pressure** is the oldest tool in the catalogue. A deadline collapses your judgement window - and that collapse is precisely its purpose. Institutions that genuinely need urgent action - a real fraud team, a real hospital - accept a call back on the number you already hold. Con men do not. **Generic greeting** flags the message that addresses a *population*, not a person. Your bank knows your name. So does your courier. "Dear Customer" is the tell of a net cast wide.' },
    { kind: 'para', text: 'The remaining two flags concern the payload. **Unexpected link or attachment** asks the simplest question in the census - did I ask for this? An invoice you never discussed. A parcel fee for a parcel you never ordered. A "secure message" from a service you do not use. The unexpectedness itself is the warning, before you even look at what the thing is. **Lookalike domain** is the subtlest flag, and it deserves its own section. The domain in the address - or in the link behind the button - may differ from the real one. By a single character. By a hyphen. By a swapped tail. It differs by precisely as much as it must to pass a glance. When the flags point at a link, hover before you click, and read the true destination. When they point at an attachment, remember lesson 7.2\'s hidden extension - it returns below with its own witness.' },
    { kind: 'figure', caption: 'The phishing anatomy board: one composed message carrying all five flags, each anchored and annotated. The display name disagrees with the address (1). A 24-hour clock does the convincing (2). The greeting knows no name (3). A verify button and an invoice.pdf.exe attachment arrive unasked (4). And the domain yourbank-secure.net masquerades as yourbank.com (5). Our own drawing - no real brand names.', svg: cf81AnatomySvg() },
    { kind: 'example', title: 'Illustration 2. Check the composed message from the anatomy board: name every red flag it raises, and say what to do next.', steps: [
      'Take the message line by line, in the order the census gives.',
      'So, the From line reads Your Bank, but the address is billing@yourbank-secure.net - flag 1, sender mismatch. And flag 5 is already stirring: the domain adds a hyphen and swaps the tail.',
      'Now, the subject: account closes in 24 hours - flag 2, urgency pressure, a clock doing the convincing.',
      'And, the greeting: Dear Customer - flag 3, generic; the sender does not know your name.',
      'Hence all five flags: sender mismatch, urgency pressure, generic greeting, the unexpected verify link and invoice.pdf.exe attachment, and the lookalike domain - treat the message as hostile, and verify out-of-band before acting on anything it asks.',
    ] },
    { kind: 'callout', tone: 'warn', title: 'Caution — urgency is the con man\'s clock', text: 'Every pressure technique - the 24-hour closure, the final notice, the "your account will be suspended" - exists for one job. It shrinks the time you spend thinking. The defence is a single rule: **the more urgent the message, the more slowly you move**. A genuine institution survives a phone call on the number you already hold. It survives a delay of an hour. It survives a second reading. A forgery often does not survive even one of those. So when a message insists that you hurry, treat the push itself as the first fact about it.' },
    { kind: 'para', text: 'Because the census is short, it can be run as a procedure. The same five questions, in the same order, every time. The block below is that procedure written down. Run it until it is reflex, the way 7.2 taught you to read a file\'s extension before opening it. Note the last two lines. The census ends in a stop, not a verdict. Flags raise suspicion. They do not convict. A real bank fraud alert genuinely is urgent, and honest messages can be clumsy. What settles the question is always verification out-of-band. That means a channel you chose, a number you already hold - untouched by the message that prompted you.' },
    { kind: 'algorithm', title: 'THE PHISHING TRIAGE (run before acting on any message that asks for anything)', lines: [
      { code: 'read the RAW sender address, not the display name', note: 'the display name is a declaration; the address is a fact.' },
      { code: 'ask who benefits from the hurry', note: 'urgency is a technique, not information - slow down exactly when pushed.' },
      { code: 'check whether the greeting knows your name', note: 'an institution that holds your account holds your name.' },
      { code: 'confirm you ASKED for every link and attachment', note: 'the unexpected payload is the fourth flag - unexpectedness is itself the warning.' },
      { code: 'read the domain character by character', note: 'lookalikes differ by one glyph, one hyphen, one swapped tail - glance is not reading.' },
      { code: 'any NO  ->  stop; verify out-of-band', note: 'use a number or channel you already hold, never one the message supplies.' },
      { code: 'all YES ->  proceed, still thinking', note: 'the census clears suspicion, it does not certify honesty - stay awake while you act.' },
    ], note: 'Five gates, one habit: the triage runs in seconds once practised, and its stop rule is verification out-of-band - the one move the forger cannot forge.' },

    // ================================================================
    // 4. LOOKALIKES AND HIDDEN EXTENSIONS: THE HOMOGLYPH WITNESS
    // ================================================================
    { kind: 'heading', text: 'Lookalikes and Hidden Extensions: The Homoglyph Witness' },
    { kind: 'para', text: 'The fifth flag deserves its own machinery, because it attacks your *eyes* rather than your judgement. A **homoglyph** is a character - or a small cluster of characters - whose printed shape is nearly identical to another\'s. In many sans-serif typefaces, the two-letter cluster "rn" and the single letter "m" are close to indistinguishable. So are the digit "1" and the lowercase "l". So are "0" and "O". An attacker who wants a domain that survives a glance does not need to hack anything. He only registers the lookalike and waits. The witness of this lesson: swap "rn" for "m" and the word **modern** becomes **modem**. Six characters become five. And in ordinary print the two words look like twins.' },
    { kind: 'callout', tone: 'definition', title: 'Definition — homoglyph', text: 'A *homoglyph* is a character or character-cluster whose visual shape is nearly identical to that of a different character or cluster - "rn" against "m", the digit 1 (code 0x31) against the letter l (code 0x6C), zero against capital O - such that two *different* strings print as near-twins. In five-year-old words: it is one letter wearing another letter\'s costume - and the costume fits so well that a quick look cannot tell them apart. In symbols: $\\text{modern} \\neq \\text{modem}$ while their glyphs satisfy $\\text{glyphs}(rn) \\approx \\text{glyphs}(m)$ - the strings differ, the pictures barely do.' },
    { kind: 'para', text: 'Run the witness both ways, because the direction is the lesson. The real brand **modern**-billing.com ends its first word in the cluster "rn". The impostor registers **modem**-billing.com, whose first word ends in a single "m". Read either at reading speed and your eye delivers the same word. That is the point. Your eye is a pattern-matcher, not a comparator. Our second pair works the same trick with a different glyph: **paypal** against **paypa1**, where the final letter l (code 0x6C) is replaced by the digit 1 (code 0x31). One character in six differs. The codes differ by a wide margin. The printed shapes, in the fonts this page uses, do not. Domain registration is cheap. Character-by-character inspection is free. That is exactly why the fifth gate of the triage asks you to pay the free cost.' },
    { kind: 'example', title: 'Illustration 3. The homoglyph hunt: for each pair - modern/modem and paypal/paypa1 - say which member is the impostor, and why.', steps: [
      'Take the first pair and count: modern runs 6 characters, modem runs 5 - they are not even the same length.',
      'So, the swap site: modern ends in the cluster "rn", modem ends in a single "m", and in sans-serif those glyphs are near-identical - the impostor is modem.',
      'Now, the second pair: paypal and paypa1 both run 6 characters and differ in exactly one position.',
      'And, that position is the last: the letter l (code 0x6C) against the digit 1 (code 0x31) - the impostor is paypa1.',
      'Hence both impostors win only at a glance. Read character by character - or type the address fresh - and the disguise fails.',
    ] },
    { kind: 'callout', tone: 'warn', title: 'Caution — your eye completes patterns, it does not compare strings', text: 'Human reading is prediction. The eye samples a word, and the brain supplies the rest. That is why "rn" reads as "m". That is why a lookalike domain survives. The counter-habit is mechanical, and there are three. Zoom in until single characters are separate. Read the address aloud, one character at a time. Or best of all, never click through - type the address yourself, or use a bookmark you made earlier. The glance that serves you well all day is exactly the instrument the homoglyph attacks.' },
    { kind: 'para', text: 'The hidden extension is the homoglyph\'s partner in the file system. You met it in lesson 7.2\'s census of deceptions. A file named **invoice.pdf.exe** is a program whose name wears a document\'s costume. Desktop systems hide the final extension by default. So the file displays as **invoice.pdf**. The double extension - the classic trojan trick, catalogued in MITRE\'s technique T1036.007 as ground we banked in chapter 7 - does the rest. The red-flag census catches this at the fourth gate. An attachment you did not ask for is suspicious, whatever it claims to be. An attachment whose visible name hides its true type is doubly so. Where the homoglyph attacks the reading of a *domain*, the hidden extension attacks the reading of a *filename*. The defence is identical in both. Read character by character. And refuse to act on the unasked-for.' },
    // ================================================================
    // 5. PASSWORDS CARRIED FORWARD: LENGTH BEATS COMPLEXITY
    // ================================================================
    { kind: 'heading', text: 'Passwords, Again: Length Beats Complexity' },
    { kind: 'para', text: 'Lesson 7.3 priced a password with one line of arithmetic. That price is worth carrying forward word for word, because every habit in this lesson buys either bits or second factors. **Entropy** - the guess-count price of a password - counts the guesses. Say your password runs $L$ characters. Say every character is drawn from an alphabet of $N$ symbols. Then the space of possibilities is $N^L$ strings. And the brute-force hardness of the password is the base-2 logarithm of that space. Equation (1) is the law restated. The whole of this section is its corollaries - the things that follow from it.' },
    { kind: 'equation', latex: 'E = L \\log_2 N \\tag{1}', note: 'The entropy law, carried from lesson 7.3: $L$ characters from an alphabet of $N$ symbols carry $E$ bits of brute-force resistance.' },
    { kind: 'para', text: 'The two levers sit in plain view, and their unequal pricing is the point. Length $L$ multiplies the whole answer. Alphabet size $N$ sits inside a logarithm - and logarithms grow stingy. Doubling $N$ from 26 to 52 adds only one bit per character. Doubling $L$ adds the whole per-character value a second time. Put numbers on it. $\\log_2 26 = 4.7004$ bits per lowercase character, against $\\log_2 62 = 5.9542$ bits per full-mix character - that is 26 lower plus 26 upper plus 10 digits. So richness buys at most 1.25 bits a character. But four extra lowercase characters buy $4 \\times 4.7004$ - nearly 19 bits. Hold that ratio in your head. Then the table below becomes inevitable, before you compute a single row.' },
    { kind: 'derivation', title: 'Pricing an eight-character full-mix password', statement: 'A password uses all 62 mixed symbols and runs 8 characters - the classic forced-composition policy. Price it in bits, then price a 16-character all-lowercase password against it.', steps: [
      { label: 'Count the alphabet', formula: 'N = 26 + 26 + 10 = 62', explanation: 'Lowercase and uppercase letters, plus the ten digits. That is the full mix an 8-character composition rule demands.' },
      { label: 'Apply the entropy law', formula: 'E = 8 \\log_2 62', explanation: 'Length 8 against alphabet 62: the law multiplies the two.' },
      { label: 'Evaluate the logarithm', formula: 'E = 8 \\times 5.9542 = 47.63 \\text{ bits}', explanation: 'Each mixed character carries 5.9542 bits of space. So eight of them carry just under 48 bits in all.' },
      { label: 'Price the lowercase rival', formula: 'E = 16 \\log_2 26 = 16 \\times 4.7004 = 75.21 \\text{ bits}', explanation: 'Twice the length, at the smaller alphabet. Sixteen plain lowercase letters - no digits, no symbols.' },
    ], result: 'Hence $E_{62}(8) = 47.63$ bits while $E_{26}(16) = 75.21$ bits: sixteen plain lowercase letters beat eight fully mixed characters by more than 27 bits.' },
    { kind: 'table', caption: 'The entropy rows, every one recomputed from the law. The teaching rows (10 to 15 lowercase) show the one-year bar of the next section being climbed rung by rung.', head: ['Password', 'Alphabet N', 'Length L', 'Bits per char', 'Entropy E'], rows: [
      ['8-char full-mix', '62', '8', '5.9542', '47.63 bits'],
      ['10 lowercase (teaching row)', '26', '10', '4.7004', '47.00 bits'],
      ['12 lowercase (teaching row)', '26', '12', '4.7004', '56.41 bits'],
      ['12-char full-mix', '62', '12', '5.9542', '71.45 bits'],
      ['14 lowercase (teaching row)', '26', '14', '4.7004', '65.81 bits'],
      ['15 lowercase (teaching row)', '26', '15', '4.7004', '70.51 bits'],
      ['16 lowercase', '26', '16', '4.7004', '75.21 bits'],
      ['20 lowercase', '26', '20', '4.7004', '94.01 bits'],
      ['16-char full-mix', '62', '16', '5.9542', '95.27 bits'],
    ] },
    { kind: 'callout', tone: 'theorem', title: 'Length beats complexity', text: 'Under the entropy law $E = L \\log_2 N$, two passwords demand equal brute-force effort whenever their $L \\log_2 N$ values are equal. The split between length and alphabet is free to vary. In particular $16 \\log_2 26 = 75.21$ bits exceeds $8 \\log_2 62 = 47.63$ bits. So the longer password, with the *smaller* alphabet, is the stronger one. Composition rules that trade length for symbol variety move the bits the wrong way. This is the verdict LENGTH BEATS COMPLEXITY - the single most quotable line of chapter 7, carried into chapter 8.' },
    { kind: 'example', title: 'Illustration 4. Price two passwords with the law - a 12-character full-mix and a 16-character all-lowercase - then compare both with the 8-character full-mix baseline of 47.63 bits.', steps: [
      'Take the full-mix alphabet first: $26 + 26 + 10 = 62$ symbols, so each character carries $\\log_2 62 = 5.9542$ bits.',
      'So, the 12-character row: $E = 12 \\times 5.9542 = 71.45$ bits.',
      'Now, the lowercase alphabet: 26 symbols, each carrying $\\log_2 26 = 4.7004$ bits.',
      'And, the 16-character row: $E = 16 \\times 4.7004 = 75.21$ bits.',
      'Hence 71.45 bits and 75.21 bits - both clear the 47.63-bit baseline, and the longer all-lowercase password is the stronger of the two: length beats complexity.',
    ], answer: '71.45 bits and 75.21 bits; the 16-character lowercase password is the stronger.' },
    { kind: 'para', text: 'Modern guidance agrees with this arithmetic, and its shape is worth quoting because examinations ask for it. NIST SP 800-63B - the digital-identity guideline we banked as chapter 7 ground - sets a minimum length of 8 characters. But it also requires that sites allow up to at least 64. Why? So that a **passphrase** - several words strung together - is never rejected by a maxlength box. The same guidance retires two old rituals. Forced composition rules - one uppercase, one digit, one symbol - are dropped. They shrink the space users actually draw from. And they push real passwords toward predictable shapes like P@ssw0rd1. Scheduled rotation without reason is dropped too. A password changed under monthly pressure becomes a predictable walk, not a fresh draw. None of this is licence for laziness. It is a redirect of effort: away from ritual, and towards the two things that actually move bits - length and uniqueness.' },
    { kind: 'callout', tone: 'insight', title: 'The passphrase habit', text: 'Four uncommon words run 20 to 25 characters. They clear every bar in this lesson. And they stay typeable and memorable - the cheapest security you will ever buy. But the words must be genuinely chosen. No song lyrics. No film quotes. No famous first lines. To an attacker, those are dictionary material. And inside the 64-character allowance that NIST SP 800-63B demands, a passphrase is simply the entropy law used the way it wants to be used. You buy length with words you can remember.' },
    { kind: 'para', text: 'Uniqueness is the other half of the habit, and its failure mode has a name this chapter keeps: the **reuse domino**. Stand the dominoes up. One password, five sites, one breach - and five accounts fall in a line. The mechanics are unforgiving. A site is breached. The stolen password file is cracked offline at hardware speed. Then the harvested strings are replayed at every other site where the same email address signed up. No amount of length survives that arithmetic. A 95-bit password reused on five sites has the effective security of the least careful of those five sites. The cure is mechanical. A password manager holds one strong master credential - the single thing you memorise. For every site you register at, it generates a unique, full-length, full-mix string. The domino is never stood up in the first place.' },
    { kind: 'callout', tone: 'warn', title: 'Caution - a substituted password is not a new password', text: 'Swapping a for @, s for the dollar glyph, o for 0 does not really create a new password. It creates a new habit - and every cracking wordlist encodes the habit already. The mutated dictionary is a standard tool. What looks like 62-symbol richness in your head is, to the attacker, a short dictionary word wearing a small number of standard disguises. A few extra bits, not a new alphabet. So lengthen instead of decorating. Four random words beat one decorated word by an order of magnitude of bits.' },

    // ================================================================
    // 6. THE ATTACK-TIME LADDER AND THE BAR
    // ================================================================
    { kind: 'heading', text: 'The Attack-Time Ladder and the One-Year Bar' },
    { kind: 'para', text: 'Bits are an honest currency, but an abstract one. Users reasonably ask the question in *time* instead. How long would the bad guy need? The bridge is a rate. Say an attacker tries $r$ guesses per second and walks the space evenly. Then the expected time to hit your password is half the space divided by the rate. Why half? Because on average the winner sits midway through the search. Equation (2) is the entire bridge. Every rung of the ladder below is one substitution into it.' },
    { kind: 'equation', latex: 'T_{\\text{expected}} = \\frac{N^L}{2r} \\tag{2}', note: 'Expected time to a brute-force hit: half the space, divided by the guess rate. The rates in this lesson are illustrative, and every time on the ladder is an expectation, not a guarantee.' },
    { kind: 'para', text: 'Two honest labels before the numbers. First, the rates are ours - illustrative classroom rates, chosen round - 10, $10^9$ and $10^{12}$ guesses per second - so that the arithmetic stays transparent. A real rig is faster or slower. GPU farms press against the top of the range for fast hashes. Second, the ONLINE/OFFLINE distinction decides which rate applies to you. An online attack guesses at a live login form. It meets throttling - the server clamps the guess rate. Lockouts, delays and CAPTCHAs drag the effective rate toward the slow end. That is why a bank can safely accept a 4-digit PIN at a cash machine. An offline attack - a stolen password file cracked on the attacker\'s own hardware - runs at hardware speed, with no server in the loop. That is the rate a password must be built to survive. The ladder shows both kinds, and says which is which.' },
    { kind: 'figure', caption: 'The attack-time ladder: five rungs on one logarithmic scale, bar lengths computed from the expected seconds. The 4-digit PIN falls in 8.3 minutes at 10 guesses per second (an online-style rate). The 8-character full-mix falls in 30.3 hours at a billion guesses per second, but only 109 seconds at a trillion - the rate changed, not the password, and the rung moved. 16 lowercase letters hold out 691 years, and 16 full-mix characters 755 million years, at the fast rate. Rates illustrative; expected = half the search space.', svg: cf81LadderSvg() },
    { kind: 'derivation', title: 'The eight-character rung, end to end', statement: 'An 8-character full-mix password faces an offline rig at $10^9$ guesses per second. Compute the expected time, then repeat the same password at $10^{12}$ guesses per second.', steps: [
      { label: 'Write the space', formula: '62^8 = 218{,}340{,}105{,}584{,}896', explanation: 'The full-mix alphabet to the eighth power: every possible 8-character string, a number just past two hundred trillion.' },
      { label: 'Halve it for the expectation', formula: '\\frac{62^8}{2} = 109{,}170{,}052{,}792{,}448', explanation: 'The expected winner sits midway through an evenly walked space, so the expected run is half of it.' },
      { label: 'Divide by the slow rig', formula: 'T = \\frac{109{,}170{,}052{,}792{,}448}{10^9} \\approx 109{,}170 \\text{ s}', explanation: 'At a billion guesses per second the expectation is a hundred and nine thousand seconds and change.' },
      { label: 'Convert to hours', formula: 'T = \\frac{109{,}170}{3600} = 30.3 \\text{ hours}', explanation: 'A day and a quarter of unattended cracking - one working week of a rig left running over a long weekend.' },
      { label: 'Repeat at the fast rig', formula: 'T = \\frac{109{,}170{,}052{,}792{,}448}{10^{12}} \\approx 109 \\text{ s}', explanation: 'A thousandfold rise in rate divides the time by a thousand: under two minutes.' },
    ], result: 'Hence the 8-character full-mix rung reads 109,170 seconds - 30.3 hours - at the slow rig, and 109 seconds at the fast one: the password did not change, the hardware did.' },
    { kind: 'table', caption: 'The attack-time ladder in full, every cell from equation (2). Note the two PIN rows: online-style rates, throttled by the very machine being attacked. And note how the 8-character row moves a thousandfold when the rate does.', head: ['Rung', 'Space', 'Rate', 'Expected time'], rows: [
      ['4-digit PIN', '10,000', '10/s (online-style)', '500 s = 8.3 minutes'],
      ['4-digit PIN, fast rig', '10,000', '10⁴/s', '0.5 s'],
      ['6-digit PIN', '1,000,000', '10⁴/s', '50 s'],
      ['8-char full-mix', '218,340,105,584,896', '10⁹/s', '109,170 s = 30.3 hours'],
      ['8-char full-mix, fast rig', '218,340,105,584,896', '10¹²/s', '109 seconds'],
      ['16 lowercase', 'about 4.36 x 10²²', '10¹²/s', '691 years'],
      ['16 full-mix', 'about 4.77 x 10²⁸', '10¹²/s', '755 million years'],
    ] },
    { kind: 'example', title: 'Illustration 5. Place a 4-digit PIN on the ladder twice: at 10 guesses per second, then against a faster rig at 10,000 guesses per second.', steps: [
      'Take the 4-digit space: $10^4 = 10{,}000$ codes, so the expected run is half of it, 5,000 guesses.',
      'So, at 10 guesses per second: $5{,}000 / 10 = 500$ seconds, which is $500 / 60 = 8.3$ minutes.',
      'Now, the faster rig: the same expected 5,000 guesses at $10^4$ per second take $5{,}000 / 10^4 = 0.5$ seconds.',
      'Hence 500 seconds, that is 8.3 minutes, at the slow rate and half a second at the fast one - a PIN is a convenience lock for a throttled channel, never a defence against a machine.',
    ], answer: '500 seconds = 8.3 minutes at 10 per second; 0.5 seconds at 10,000 per second.' },
    { kind: 'para', text: 'A rate and a deadline fix a bar, and the bar is the number to carry out of this section. Say you want a password whose expected survival against a $10^{12}$-per-second rig is one full year. The honest year is 365.25 days - 31,557,600 seconds. The expected run must fill it. So the space must satisfy $N^L = 2 \\times 10^{12} \\times 31{,}557{,}600$, which works out to $6.31152 \\times 10^{19}$. Taking base-2 logs gives 65.77 bits. We round that and quote it as about 66 bits. That is the bar. Now read the entropy table against it, and the lesson\'s advice falls out in one sweep. 8 full-mix at 47.63 and 12 lowercase at 56.41 fall short. 14 lowercase at 65.81 grazes the line. 16 lowercase at 75.21, 20 lowercase at 94.01 and 16 full-mix at 95.27 clear it comfortably.' },
    { kind: 'equation', latex: 'E_{\\text{bar}} = \\log_2\\!\\left(2 \\times 10^{12} \\times 31{,}557{,}600\\right) = 65.77 \\text{ bits} \\approx 66 \\text{ bits} \\tag{3}', note: 'The one-year bar: the entropy whose expected cracking time, at $10^{12}$ guesses per second, equals one 365.25-day year.' },
    { kind: 'example', title: 'Illustration 6. Set the bar: an attacker burns $10^{12}$ guesses per second for one full year of 365.25 days. Find the space swept, take its base-2 log, and check four rows of the entropy table against the result.', steps: [
      'Take the honest year: $365.25 \\times 86{,}400 = 31{,}557{,}600$ seconds.',
      'So, for the expected run to last the year, the space must satisfy $N^L / 2 = 10^{12} \\times 31{,}557{,}600$, hence $N^L = 2 \\times 10^{12} \\times 31{,}557{,}600 = 6.31152 \\times 10^{19}$.',
      'Now, take the logarithm: $E = \\log_2(6.31152 \\times 10^{19}) = 65.77$ bits, quoted as about 66 bits.',
      'Check the rows: 8 full-mix at 47.63 bits and 12 lowercase at 56.41 bits fall short; 14 lowercase at 65.81 bits grazes the line; 16 lowercase at 75.21 bits and 16 full-mix at 95.27 bits clear it.',
      'Hence about 66 bits is the bar - any password at or above it expects to survive a full year of a trillion guesses every second.',
    ], answer: 'The bar is 65.77 bits, quoted as about 66 bits.' },
    { kind: 'callout', tone: 'warn', title: 'Caution - the ladder is a model, and attackers know it', text: 'Real crackers do not walk the space evenly. They run dictionaries, mutated wordlists, and patterns harvested from previous breaches. So a human-chosen 16-character password can fall far faster than its 691 years. Entropy prices a uniformly random string. Habit prices the human. This is exactly why NIST SP 800-63B asks for length AND screening against lists of known-breached passwords. And it is why the password manager - which draws uniformly at random - is the honest way to collect the bits the formula promises.' },
    { kind: 'formula', name: 'The entropy law', latex: 'E = L \\log_2 N', note: 'Length times the base-2 log of the alphabet: the brute-force price of a uniformly random password, in bits.' },
    { kind: 'formula', name: 'Expected attack time', latex: 'T_{\\text{expected}} = \\frac{N^L}{2r}', note: 'Half the space over the guess rate; the honest year is 31,557,600 seconds of 365.25 days.' },
    { kind: 'formula', name: 'The one-year bar', latex: 'E \\ge \\log_2\\!\\left(2r \\times 31{,}557{,}600\\right)', note: 'The entropy that expects to survive a full year at rate r; at 10¹² per second this is 65.77 bits, about 66.' },
    { kind: 'para', text: 'One more reading of the ladder - the most important one. Every rung priced a uniformly random string. But every real password is chosen by a person. And people are the weak alphabet. So the honest conclusion is not "75 bits makes you safe". It is this: no single ring ever makes you safe. The password is one ring. The next section adds a second, made of a completely different material. Not more bits in your head - a factor the phisher cannot type.' },

    // ================================================================
    // 7. TWO-FACTOR AUTHENTICATION: THE FACTOR CENSUS
    // ================================================================
    { kind: 'heading', text: 'Two-Factor Authentication: The Factor Census' },
    { kind: 'para', text: 'Suppose the worst happens anyway. A phisher harvests your password. Or a breach leaks it. The second ring exists for exactly that day. Two-factor authentication - 2FA - asks the login to demand a second proof, of a *different kind* from the first. Then owning one factor is not enough to open the account. The word to hold is *different*. Two passwords, however strong, are one factor twice. The census below is the complete list of what a proof can be made of. The difference between its members is where the security lives.' },
    { kind: 'callout', tone: 'definition', title: 'Definition - two-factor authentication', text: 'A login is said to use *two-factor authentication* if it requires proofs from two different kinds of factor - knowledge, possession or inherence, the census of three below. In five-year-old words: the door asks for two different kinds of proof - like a secret handshake AND the key from your pocket. Two handshakes would not count. In symbols: the set of checks must span two distinct kinds; repeating one kind, however strong, leaves the login single-factor.' },
    { kind: 'para', text: 'THE FACTOR CENSUS. Authentication proofs come in exactly three kinds, and every scheme you will ever meet is a draw from this census. **Knowledge** is something you know: a password, a PIN, the answer to a security question. **Possession** is something you have: the phone a code arrives on, a bank card in your wallet, a hardware key in your pocket. **Inherence** is something you are: your fingerprint, the geometry of your face, the sound of your voice. The census is short enough to memorise - know, have, are - and complete enough to classify anything. Classification is all this section asks of you.' },
    { kind: 'table', caption: 'The factor census of three: everyday examples, plus what it costs an attacker who would steal each kind.', head: ['Kind', 'Gloss', 'Everyday examples', 'What stealing it costs'], rows: [
      ['knowledge', 'something you know', 'password, PIN, security answer', 'a copy - typeable, transmissible, leakable'],
      ['possession', 'something you have', 'SMS code, app code, hardware key, bank card', 'the object itself, or a route to it'],
      ['inherence', 'something you are', 'fingerprint, face scan, voice', 'your body, or a convincing forgery of it'],
    ] },
    { kind: 'figure', caption: 'The three factors: knowledge (something you know - password, PIN, security answer), possession (something you have - phone code, hardware key) and inherence (something you are - fingerprint, face, voice) at the three corners. The verdict at the centre: any two different kinds make two-factor authentication.', svg: cf81FactorsSvg() },
    { kind: 'para', text: 'For example, walk one ordinary login through the census. (i) The site first asks your password - a string you know, drawn from the knowledge census. (ii) It then sends a six-digit code to your phone. The proof is not the digits. The proof is the *arrival* of the digits on a device registered to you - a possession. (iii) On a phone with a fingerprint reader, the app finally asks for your thumb - inherence. Three checks, three different kinds. Any two of them would already have made the login two-factor. The third simply deepens the pile.' },
    { kind: 'list', marker: 'roman', items: [
      'Knowledge - the password, the PIN, the security answer: whatever lives in your memory and can be typed to a stranger.',
      'Possession - the code on your phone, the bank card, the hardware key: whatever proves a registered object is present.',
      'Inherence - the fingerprint, the face, the voice: whatever proves the body registered is the body present.',
    ] },
    { kind: 'example', title: 'Illustration 7. Sort a login that asks your password, then a code sent to your phone, then your thumb on a reader: name the factor of each check, and say whether the login is two-factor.', steps: [
      'Take the checks one at a time, in the order the login asks them.',
      'So, the password is something you know - a knowledge factor.',
      'Now, the code on your phone is something you have - a possession factor; the proof is the arrival, not the digits.',
      'And, the thumb on the reader is something you are - an inherence factor.',
      'Hence knowledge, possession and inherence all appear; any two different kinds would already make the login two-factor, and this one runs all three.',
    ], answer: 'knowledge, possession and inherence - three kinds, so certainly two-factor.' },
    { kind: 'para', text: 'Why does the second factor break the phishing economics? Because the phisher\'s product is a string. The forged page exists to collect what you can type - a knowledge factor. And a knowledge factor is exactly the thing that copies perfectly. A possession does not copy. The code refreshes on a device the phisher does not hold. The hardware key answers a challenge from the *real* site, which the forged page cannot issue. So the stolen password fails when the second factor is absent, and the account holds. Now run the campaign economics. A million messages cost nothing. But a million SIM swaps, a million stolen phones, a million forged fingerprints do not. The bulk campaign stops paying - and that is the whole reason it stops.' },
    { kind: 'callout', tone: 'insight', title: 'The SMS honesty', text: 'A code sent by SMS is a possession factor - the proof is your phone. But it rides the weakest common channel, and we say so plainly. A SIM swap moves your number to the attacker\'s SIM. The codes then arrive on the attacker\'s device. App-based codes are stronger: they generate on the phone itself, with no message to intercept. Hardware keys are stronger still: they cannot be relayed at all. So where an app code or a key is offered beside the SMS option, take it. The full analysis of channel strength is the Cybersecurity book\'s ground. This lesson only asks you to know the ranking and the reason.' },
    { kind: 'example', title: 'Illustration 8. A phisher harvests your password from a forged page. Why does the account still hold when the second factor is a code on your phone? And what changes if the second factor is nothing at all?', steps: [
      'Take what the phisher actually owns after the harvest: one string you typed - a single knowledge factor.',
      'So, at the real login the server asks for the second factor: a fresh code generated on or sent to your phone, a possession the phisher does not hold.',
      'Now, run the economics: converting one phished account now needs a SIM swap, a stolen phone, or a prompt you can be tricked into approving - extra work, extra cost, extra risk on every single account.',
      'Hence the stolen password alone cannot pass the second factor, and the cheap bulk campaign stops paying; with no second factor, the single harvested string opens the account outright.',
    ], answer: 'the stolen password alone cannot pass the second factor - and with no second factor, it opens the account outright.' },
    { kind: 'para', text: 'Two honest limits, so the ring is not oversold. First, an attacker who controls the *channel* can relay a code. And attackers who bombard you with approval prompts hope you will tap Accept out of fatigue. So: never approve a prompt you did not trigger. Second, 2FA protects the login, not the session. A device already logged in stays logged in. That is why the final habit of this lesson is to log out when you are done. Neither limit undoes the ring. Both are reasons to wear it knowingly. The deeper theory - attacker models, channel analysis, the economics of relay attacks - is the Cybersecurity doorstep, named and left open.' },

    // ================================================================
    // 8. UPDATES AND PATCHING: THE EXPOSURE WINDOW
    // ================================================================
    { kind: 'heading', text: 'Updates and Patching: The Exposure Window' },
    { kind: 'para', text: 'The third habit is the least glamorous, and among the most effective: when an update is offered, take it. Software does not wear out. But it *leaks*. Researchers and attackers both keep finding flaws in code that was already shipped. And every flaw, once public, has a shelf life measured in the time it takes you to click Install. A **patch** closes a known hole - nothing more romantic than that, and nothing more important. The alternative is a door whose key is already circulating.' },
    { kind: 'callout', tone: 'definition', title: 'Definition - patch', text: 'A *patch* is a vendor-issued repair that closes a known vulnerability in software you already run. In five-year-old words: it is the plumber coming to fix a pipe that was found dripping - you already own the house; the patch just stops the leak. Patching adds no new wall. It shuts a door that was discovered standing open. In symbols: the flaw set of your machine is the known flaws of the shipped version minus the flaws the patch closes, plus whatever remains undiscovered.' },
    { kind: 'callout', tone: 'definition', title: 'Definition - exposure window', text: 'The *exposure window* is the span between a vulnerability\'s public disclosure and the moment your own machine is updated - the period during which the hole is known, its exploit may be circulating, and your copy of the software is still open. In five-year-old words: it is the gap between everyone learning the door is broken and you fixing it at home. Your window, not the vendor\'s: the clock keeps running on your side of the fence.' },
    { kind: 'para', text: 'Fix the arithmetic with a timeline you can reuse in any examination. A flaw is disclosed on 2026-11-02. The vendor studies it, builds the repair, and ships the patch on 2026-11-16 - a vendor lag of 14 days. During those days the hole is public, and no repair exists at all. The update lands on your machine on 2026-11-29 - a further 13 days of user lag. During those days the repair existed, and you had not taken it. The total exposure window is 14 + 13 = 27 days. And here is the sobering read: only the final 13 were ever under your control. You cannot compress the vendor\'s lag. Your own lag you can compress to nearly zero. That is the whole habit.' },
    { kind: 'example', title: 'Illustration 9. A flaw is disclosed on 2026-11-02, the vendor patches it on 2026-11-16, and you apply the update on 2026-11-29. Compute the vendor lag, your lag, and your total exposure window.', steps: [
      'Take the vendor lag first: from 2026-11-02 to 2026-11-16 is $16 - 2 = 14$ days.',
      'So, your own lag: from 2026-11-16 to 2026-11-29 is $29 - 16 = 13$ days.',
      'Now, check the total: disclosure to your update is $29 - 2 = 27$ days, and the parts agree, $14 + 13 = 27$.',
      'Hence the exposure window is 27 days - 14 of them the vendor\'s, 13 of them yours, and only the last 13 were ever yours to shorten.',
    ], answer: '14 days vendor lag + 13 days user lag = 27 days of exposure.' },
    { kind: 'callout', tone: 'warn', title: 'Caution - unpatched is a door with a known key circulating', text: 'Between disclosure and your update, the flaw is public knowledge. Researchers write it up. Exploit code spreads to the same forums the defenders watch. An unpatched machine is not merely weak. It is weak in a way that has been *published*, with the attack pre-written. Worms that sweep the internet hours after a patch ships are aimed at exactly this population: the machines whose owners pressed Remind me tomorrow.' },
    { kind: 'para', text: 'The practice is small enough to state in three lines. Turn on automatic updates for the operating system, the browser, and the phone - the three surfaces attackers touch most. Restart when asked, because many patches finish installing only at the restart. An update pending is an update absent. And extend the habit to the forgotten boxes - the router, the television, the old tablet in a drawer. Each is a door on the same corridor. Nothing here costs money or skill. All of it costs only the surrender of a little convenience - the recurring price of every habit in this lesson.' },

    // ================================================================
    // 9. BACKUP AS THE RANSOMWARE ANSWER
    // ================================================================
    { kind: 'heading', text: 'Backup: the Answer to Ransomware' },
    { kind: 'para', text: 'When every other ring fails, the fourth habit answers. **Ransomware** lands, encrypts the files it can reach, and demands payment for the key. The demand is only as strong as your alternatives are weak. Lesson 7.3 taught the rule that removes the alternative problem. Chapter 8 carries it forward word for word, because it is the single sentence of **resilience** - the art of standing back up after a fall. Ready? Keep 3 copies of your data, on 2 different media, with 1 copy offsite - the 3-2-1 rule.' },
    { kind: 'list', marker: 'roman', items: [
      'Three copies of the data - the working copy plus two more, so no single failure is the end of the file.',
      'Two different media - disk and drive, drive and cloud - so one medium\'s failure mode cannot take both spare copies.',
      'One copy offsite - another building, another city, a cloud region - so one fire, one flood, one burglary is not the end of the archive.',
    ] },
    { kind: 'callout', tone: 'definition', title: 'Definition - ransomware', text: '*Ransomware* is malware that encrypts a victim\'s files and demands payment for the decryption key. In five-year-old words: it is a burglar who locks your toys in a box and charges you for the key. Its lever is the absence of a second copy: pay, or lose the data. The 3-2-1 rule removes the lever - and the offline copy is the one the malware cannot reach.' },
    { kind: 'para', text: 'Read the rule against the attack, and see which clause earns its keep. Ransomware encrypts everything it can *reach*. The working copy, certainly. Any attached drive. Any cloud sync folder mounted like a local disk. What it cannot reach is a copy that is offsite and offline: the drive you unplugged after the last backup, the vault that syncs only when you open it. That offline copy is the ransomware answer. And it is worth saying precisely why. Not because it prevents the attack - because it survives it. Backup is resilience, not prevention. The attack still lands. The machine still must be cleaned. The week is still lost. But the data walks out of the fire, and the ransom note has nothing to stand on.' },
    { kind: 'callout', tone: 'insight', title: 'Resilience is not prevention', text: 'The four habits split into two families, and confusing them is a classic examination slip. The password ring, the two-factor ring and the patch ring are *prevention* - they try to stop the attack succeeding. The backup ring is *resilience* - it assumes the attack succeeds and answers the morning after. Picture two houses. One has perfect locks and no spare key anywhere: it is one clever phish away from losing everything. The other has imperfect locks but a spare key at grandma\'s house: it is one bad week away from losing nothing that matters. Prevention protects the machine. Resilience protects the data.' },
    { kind: 'example', title: 'Illustration 10. Audit a student\'s backups. Priya keeps her coursework on her laptop, copies it to a USB stick that travels in the same backpack, and syncs it to a cloud drive. Run the 3-2-1 audit and name the weakness.', steps: [
      'Take the copies first: laptop, USB stick, cloud - three copies, so the first rule reads 3 of 3.',
      'So, the media: internal disk, flash stick, cloud service - three kinds, where only two were needed.',
      'Now, the offsite count: the cloud copy is offsite, so the third rule is met on paper.',
      'And, the weakness: the USB stick rides in the same backpack as the laptop - one lost bag takes both local copies at once, which is a location failure, not a media failure.',
      'Hence 3 copies, 3 media, 1 offsite on paper - but the two local copies share a single fate in that backpack, so keep the stick somewhere else and the audit is honest.',
    ], answer: '3 copies on 3 media with 1 offsite, but the USB stick shares the laptop\'s bag - one theft destroys two copies.' },

    // ================================================================
    // 10. THE SAFE-HABITS CENSUS
    // ================================================================
    { kind: 'heading', text: 'The Safe-Habits Census: Five Daily Habits' },
    { kind: 'para', text: 'Around the big four sit five daily practices - our own closing census. It is small enough to run every day. It is complete enough to close the gaps the rings leave open. Each habit answers a specific carelessness. The unlocked screen. The unexamined click. The open network. The abandoned session. The unverified sender. None costs money. None needs training. All five need exactly the thing this lesson has been trying to install - a pause between the impulse and the act.' },
    { kind: 'table', caption: 'The safe-habits census: five daily practices, each with the failure it prevents. Run them until they are reflex - reflex is what survives a tired Tuesday.', head: ['Habit', 'What it prevents'], rows: [
      ['lock your screen', 'the passer-by, the colleague, the thief - anyone who can touch an unattended machine'],
      ['think before you click', 'the unexamined link, the attachment opened on autopilot'],
      ['treat public Wi-Fi as shared paper', 'reading your logins off an open network like a noticeboard'],
      ['log out when you are done', 'the next user of the shared or borrowed device inheriting your session'],
      ['verify the sender out-of-band', 'acting on any message whose identity you have not confirmed on a channel you hold'],
    ] },
    { kind: 'para', text: 'Three of the five deserve a sentence of machinery. **Lock your screen** - because a logged-in machine is an open door with your name on it. The password ring protects the login. This habit protects the session - the same thing on a different clock. **Treat public Wi-Fi as shared paper**: an open network is a noticeboard. Anything sent in the clear can be read by anyone on it. So avoid sensitive logins there, or trust only the site\'s own encrypted transport - the padlock in the address bar. Its machinery is the Computer Networks doorstep. **Log out when you are done**, because 2FA guards the door, not the room. A session left open is a room left occupied.' },
    { kind: 'para', text: 'The last two are attitudes rather than actions. **Think before you click** is the red-flag census compressed to three words - the pause in which all five questions get asked. It is the habit this entire lesson exists to build. **Verify the sender out-of-band** is the stop rule of the triage. When any message asks for anything, confirm it on a channel the message did not give you. The number printed on the card. The desk down the corridor. The address in your own contacts. The forger can type anything into a From field. But the forger cannot answer your phone call to the real number. That asymmetry is the strongest move a user owns.' },
    { kind: 'callout', tone: 'insight', title: 'The census fits on a card', text: 'Lock, think, treat, log out, verify - five words for five habits. And beside them, the big four: unique long passwords in a manager, two-factor everywhere it is offered, updates taken promptly, and 3-2-1 backup with the offline copy. Nine lines on a card in your wallet. A household that runs them is harder to rob than most banks were in 1990. This is the entire lesson, folded up small.' },

    // ================================================================
    // 11. DEFENCE IN DEPTH AND THE DOORSTEPS
    // ================================================================
    { kind: 'heading', text: 'Defence in Depth and the Doorsteps' },
    { kind: 'para', text: 'Gather the four habits and they draw a picture the professionals have a name for: **defence in depth**. No single ring is trusted to hold. Each ring is placed so that what slips past the last is met by the next. The password ring blunts remote guessing - length beats complexity, unique per site, held by a manager. The two-factor ring blunts the stolen password: the phished string alone cannot pass the second, differently-kindred check. The patch ring closes the known holes before their keys circulate. And the outermost ring, backup, answers the attack that lands anyway - ransomware meets the offline copy. Four independent materials, one wall of overlapping arcs.' },
    { kind: 'figure', caption: 'Defence in depth: four concentric rings around your data. The password ring blunts remote guessing; the two-factor ring blunts stolen passwords; the patch ring closes known holes; the outermost backup ring answers ransomware. No single wall is trusted to hold - each ring covers what slips past the last, and the deep theory lives in the Cybersecurity book on this shelf.', svg: cf81RingsSvg() },
    { kind: 'para', text: 'And now the doorsteps, because chapter 8 is the synthesis chapter and this is where the shelf opens. The full threat theory - attacker models, the taxonomy of intrusions, defence economics, the mathematics of trust - belongs to the **Cybersecurity** book. We have named its ground every time we approached it. How plaintext becomes ciphertext properly - not the padlock icon, but the mathematics inside - is **Cryptography**\'s ground. The file-system machinery beneath every backup - inodes, allocation, journalling - is **Operating Systems**\' ground. And the cloud transport that carries the offsite copy is **Computer Networks**\' ground. This lesson was the every-user meeting. It said what a user must do and notice, honestly, with the arithmetic to back it. The doors are open. Walk through them.' },
    { kind: 'callout', tone: 'exam', title: 'Where this lesson is examined', text: 'Every item below is exam-style - our own wording, honestly labelled, never a quotation from a real paper. Banking and SSC computer-awareness papers ask this vocabulary directly: cyber security basics, phishing and its red flags, one-time passwords as the possession factor in action, and strong-password practice. Expect one-mark definitions (What is phishing?) and match-the-following items on factor kinds. CBSE classes IX-X Information Technology carry safe browsing and cyber safety as a named unit: the red-flag census, password hygiene and the safe-habits list are the scoring core. And the NCERT Societal Impacts chapters (classes XI-XII) examine the same register - digital footprint, cyber safety, identity protection - at greater length. Cambridge 9618 candidates meet phishing and social engineering among the AS data-security outcomes. There, a two-mark explain-why is best answered with our factor logic: a stolen knowledge factor cannot pass the second check of a different kind. Learn the census language verbatim; examiners reward exact terms.' },
    { kind: 'para', text: 'A closing word on method, because this chapter keeps a promise chapter 7 made. Every number you have met - the APWG ladder, the entropy rows, the rungs of the attack-time ladder, the 27-day window - was computed before it was written. An engine brute-forced the arithmetic and checked it. Only then was the number trusted to prose. That is the discipline of the whole shelf: mathematics first, honesty always, and the doorstep books named when the ground is theirs. The synthesis continues in lesson 8.2.' },

    // ================================================================
    // 12. TERMS BANK
    // ================================================================
    { kind: 'terms', items: [
      { term: 'phishing', def: 'A fake message dressed as a trusted institution, out to harvest a credential, approve a payment, or open a payload - social engineering\'s main arrival vector.' },
      { term: 'social engineering', def: 'Tricking a person, not a machine, into breaking a security procedure; the flaw used is trust, not a software bug.' },
      { term: 'two-factor authentication', def: 'Asking for proofs from two different factor kinds - knowledge, possession or inherence - so that stealing one kind alone cannot open the account.' },
      { term: 'knowledge factor', def: 'Something you know: a password, a PIN, a security answer - it can be copied by typing, and so it can leak.' },
      { term: 'possession factor', def: 'Something you have: a code arriving on your phone, a bank card, a hardware key - proof that a registered object is right there with you.' },
      { term: 'inherence factor', def: 'Something you are: a fingerprint, a face scan, your voice - proof that the registered body is the body standing right there.' },
      { term: 'patch', def: 'A repair from the vendor that closes a known hole in software you already run; it adds no new wall, it shuts a door found standing open.' },
      { term: 'exposure window', def: 'The stretch between a flaw\'s public disclosure and the moment your own machine is updated - the days the known hole stays open on your side.' },
      { term: 'ransomware', def: 'Malware that encrypts a victim\'s files and demands payment for the key; its lever is having no second copy, so the 3-2-1 rule - and the offline copy - removes the lever.' },
      { term: 'password manager', def: 'A tool that holds one strong master password and makes up a unique, full-length password for every site - the cure for the reuse domino.' },
      { term: 'homoglyph', def: 'A character or cluster whose printed shape nearly matches a different one - rn against m, the digit 1 against the letter l - so different strings print as near-twins.' },
      { term: 'passphrase', def: 'A long password built from several truly chosen words - length bought with words you can remember; NIST SP 800-63B allows it at least 64 characters.' },
      { term: 'defence in depth', def: 'Stacking several independent defences so a failure of one is caught by the next: password, two-factor, patches, backup - four rings, no single wall trusted.' },
    ] },

    // ================================================================
    // 13. QUIZ
    // ================================================================
    { kind: 'quiz', title: 'Check yourself', items: [
      { q: 'A password database at one site is breached. Which single habit, already in place, keeps the damage smallest?',
        options: [
          'Reusing one long password everywhere, so it is easy to remember',
          'Changing every password on the first of each month',
          'Keeping all passwords in a notes file on the phone',
          'A password manager holding a strong, unique password for every site',
        ],
        answer: 3,
        explain: 'Option D is right. The manager gives every site its own unguessable string. So the breached site leaks one string, and nothing replays anywhere else. Option A fails because reuse turns one breach into every account falling at once - the reuse domino. Option B fails because scheduled rotation without reason was retired by NIST SP 800-63B: it adds cost without adding strength, and it pushes users toward predictable patterns. Option C fails because a notes file is one more plaintext copy. A stolen phone then opens every account - it is storage, not a manager.' },
      { q: 'A message from "Your Bank" <billing@yourbank-secure.net> says your account will close in 24 hours unless you click Verify. Which pair of red flags does it raise?',
        options: [
          'sender mismatch and generic greeting only',
          'urgency pressure and unexpected link only',
          'lookalike domain and urgency pressure',
          'no flags: the display name says Your Bank',
        ],
        answer: 2,
        explain: 'Option C is right. The address yourbank-secure.net is a lookalike of yourbank.com - a hyphen added, and the tail swapped. And the 24-hour closure is a clock doing the convincing. Option A fails because it names two real flags but misses the loudest one: the domain, the strongest single clue in the raw address. Option B fails because it names the urgency correctly but ignores the lookalike domain entirely. Option D fails because a display name is a free-text declaration anyone can type into a From field. Only the raw address is evidence.' },
      { q: 'Put these passwords in strength order by entropy. Which one is the strongest?',
        options: [
          'sixteen lowercase letters, at 75.21 bits',
          'eight full-mix characters, at 47.63 bits',
          'twelve full-mix characters, at 71.45 bits',
          'a four-digit PIN, at about 13.3 bits',
        ],
        answer: 0,
        explain: 'Option A is right: sixteen lowercase letters carry E = 16 x log2 26 = 75.21 bits, and the verdict LENGTH BEATS COMPLEXITY says the longest row wins even with the smallest alphabet. Option B fails because eight full-mix characters stop at 47.63 bits - far below the lowercase winner, despite the bigger alphabet. Option C fails because twelve full-mix characters reach only 71.45 bits: four characters short of the winner, and below the one-year bar neighbourhood. Option D fails because a four-digit PIN has a space of just 10,000 codes, about 13.3 bits, and falls to a machine in minutes.' },
      { q: 'A phisher has harvested your password. Why does two-factor authentication still protect the account?',
        options: [
          'The second factor encrypts the password in transit',
          'The stolen password alone cannot pass the second factor',
          'Two-factor lengthens the password automatically',
          'Two-factor hides the login page from the attacker',
        ],
        answer: 1,
        explain: 'Option B is right. The password is only the knowledge factor. The login still demands a possession or inherence the phisher does not hold - so the cheap bulk campaign stops paying. Option A fails because encryption in transit protects the channel, not the account; the phisher already owns the string. Option C fails because two-factor adds a second check of a different kind, not length. A short password stays short. Option D fails because the attacker never needed to see the real login page. The forged page already collected the first factor. Only the missing second factor stops the replay.' },
      { q: 'State the 3-2-1 backup rule.',
        options: [
          'Three passwords, two factor, one manager',
          'Three scans, two firewalls, one update',
          'Three copies, two media, one copy online at all times',
          'Three copies, two media, one copy encrypted',
          'Three copies of the data, on two media, with One copy kept offsite',
        ],
        answer: 4,
        explain: 'Option E is right. Three copies of the data, on two different media, with one copy offsite - and the strongest form keeps that copy offline between backups, where ransomware cannot reach it. Option A fails because it mixes up three separate habits; the 3-2-1 rule counts copies, not passwords. Option B fails because scans and firewalls are prevention, not backup - the rule is about surviving an attack that lands. Option C fails because the offsite copy is the point, yet an always-online copy is reachable by ransomware too. Offsite means another location; offline means unreachable. Option D fails because encryption is worth having, but the rule counts locations and media, not ciphers.' },
    ] },

    // ================================================================
    // 14. EXERCISES
    // ================================================================
    { kind: 'exercises', title: 'Exercises', sets: [
      {
        level: 'L1',
        questions: [
          { q: 'A message reads: From "Parcel Service" <updates@parcel-track-secure.net>, subject "Delivery failed - confirm address today or the parcel returns", body "Dear Customer, open the attached label.pdf.exe to reprint your label". Name every red flag it raises.', solution: [
            'Take the census in order, flag by flag.',
            'So, the display name says Parcel Service but the raw address is updates@parcel-track-secure.net - flag 1, sender mismatch.',
            'Now, "today or the parcel returns" is a clock doing the convincing - flag 2, urgency pressure.',
            'And, "Dear Customer" addresses a population, not a person - flag 3, generic greeting - while the attachment was never asked for - flag 4, unexpected attachment.',
            'Hence the domain parcel-track-secure.net against the real parcel-track service also raises flag 5, the lookalike domain - all five flags at once.',
          ], answer: 'all five flags: sender mismatch, urgency pressure, generic greeting, unexpected attachment, lookalike domain' },
          { q: 'Classify each check against the factor census: (a) the PIN you type at a cash machine, (b) the bank card you insert, (c) the face scan at an airport e-gate.', solution: [
            'Take each item against the census question: something you know, have, or are?',
            'So, the PIN is something you know - a knowledge factor.',
            'Now, the card is something you have - a possession factor.',
            'And, your face is something you are - an inherence factor.',
            'Hence knowledge, possession, inherence - and notice the cash machine already runs two-factor: the card plus the PIN.',
          ], answer: 'the PIN is knowledge, the card is possession, the face scan is inherence', figures: [
            { caption: 'The factor board for one login: the three checks sorted into knowledge, possession and inherence, with everyday neighbours of each kind - and the verdict that any two different kinds already make two-factor.', svg: cf81FactorBoardSvg() },
          ] },
          { q: 'Spot the fake in each pair and say which glyph does the work: (a) modern-billing.com against modem-billing.com, (b) paypal-login against paypa1-login.', solution: [
            'Take pair (a) first: modern runs 6 characters and ends in the cluster rn; modem runs 5 and ends in a single m.',
            'So, in (a) the impostor is modem-billing.com - the rn-for-m swap, six glyphs passing as five.',
            'Now, pair (b): both strings run the same length and differ in exactly one position, the last.',
            'And, that position holds the letter l (code 0x6C) in the real string and the digit 1 (code 0x31) in the fake.',
            'Hence the fakes are modem-billing.com and paypa1-login - one cluster collapse (rn to m), one digit-for-letter swap (the digit 1 for the letter l).',
          ], answer: 'modem-billing.com (rn collapsed to m) and paypa1-login (the digit 1 for the letter l)', figures: [
            { caption: 'The homoglyph compare board: modern against modem (the rn cluster collapsing to a single m) and paypal against paypa1 (the digit 1 standing in for the letter l) - read character by character, never by glance.', svg: cf81HomoglyphSvg() },
          ] },
          { q: 'State the 3-2-1 backup rule, and say which copy answers ransomware and why.', solution: [
            'Take the rule as it reads: 3 copies of the data, on 2 different media, with 1 copy offsite.',
            'So, the copies count includes the working copy: the original plus two more.',
            'Now, the ransomware answer is the copy the malware cannot reach - the offline copy, disconnected between backups.',
            'Hence 3 copies, 2 media, 1 offsite - and the offline copy is the copy the malware cannot reach, which is why it answers ransomware.',
          ], answer: '3 copies, 2 media, 1 offsite - the offline copy answers ransomware' },
          { q: 'Match each arrival to the habit that blunts it: (a) a bulk phishing campaign harvesting passwords, (b) an attacker replaying a password stolen from another site, (c) ransomware that lands anyway, (d) a worm walking through a known, unpatched hole.', solution: [
            'Take (a) first: the census and the out-of-band habit blunt the harvest - think before you click, verify the sender.',
            'So, (b) falls to unique passwords per site: the replay finds nothing to replay, which is the password manager\'s job.',
            'Now, (c) is answered by the 3-2-1 backup: the data survives even when the attack lands.',
            'And, (d) is closed by patching: the known hole stops being open.',
            'Hence (a) triage, (b) unique passwords, (c) backup, (d) updates - four arrivals, four habits, one ring each.',
          ], answer: 'a - triage; b - unique passwords; c - backup; d - updates' },
          { q: 'A file arrives named invoice.pdf.exe. Say what the desktop displays by default, what the file truly is, and which census flag catches it.', solution: [
            'Take the name apart at the dots: invoice, pdf, exe - three parts.',
            'So, the desktop hides the final extension by default, and the file displays as invoice.pdf - a document\'s costume.',
            'Now, the true payload is the last part: exe, a program - the classic trojan double extension, MITRE technique T1036.007, ground banked in lesson 7.2.',
            'And, the census gate that catches it is the fourth: an attachment you never asked for is suspicious whatever it claims to be.',
            'Hence it displays as invoice.pdf, is truly a program, and falls at the unexpected link or attachment flag.',
          ], answer: 'displays as invoice.pdf; truly a program (an exe); caught by the unexpected link or attachment flag' },
        ],
      },
      {
        level: 'L2',
        questions: [
          { q: 'Compute the entropy of (a) a 12-character all-lowercase password and (b) a 16-character all-lowercase password, using log2 26 = 4.7004. Then say which clears the one-year bar of about 66 bits.', solution: [
            'Take the law: $E = L \\times \\log_2 N$ with $N = 26$.',
            'So, (a): $E = 12 \\times 4.7004 = 56.41$ bits.',
            'Now, (b): $E = 16 \\times 4.7004 = 75.21$ bits.',
            'And, against the bar of 65.77 bits: 56.41 falls short while 75.21 clears it.',
            'Hence 56.41 bits and 75.21 bits; only the 16-character password clears the bar - four more lowercase letters buy nearly twenty more bits.',
          ], answer: '56.41 bits and 75.21 bits - only the 16-character password clears the bar' },
          { q: 'An 8-character full-mix password has a space of $62^8$ strings. Compute its expected cracking time at (a) $10^9$ guesses per second and (b) $10^{12}$ guesses per second, giving (a) in hours.', solution: [
            'Take the expected run as half the space: $62^8 / 2 = 109{,}170{,}052{,}792{,}448$ guesses.',
            'So, (a): at $10^9$ per second that is about 109,170 seconds, and $109{,}170 / 3600 = 30.3$ hours.',
            'Now, (b): at $10^{12}$ per second the same expected run is 109 seconds - the rate climbed a thousandfold and the time fell a thousandfold.',
            'Hence at $10^9$ per second the password expects to fall in 109,170 seconds = 30.3 hours, and at $10^{12}$ per second in 109 seconds - a thousandfold rise in rate buying a thousandfold fall in time.',
          ], answer: 'at $10^9$ per second: 109,170 seconds = 30.3 hours; at $10^{12}$ per second: 109 seconds' },
          { q: 'Order the four rings of defence in depth from innermost to outermost - password, two-factor, patches, backup - and say what each ring blunts.', solution: [
            'Take the rings as the intruder meets them: the password first, at the door itself.',
            'So, the password ring blunts remote guessing - length beats complexity, and unique per site it also blunts replay.',
            'Now, the two-factor ring blunts the stolen password: the phished string alone cannot pass the second, differently-kindred check.',
            'And, the patch ring closes the known holes before their keys circulate, while the backup ring answers what lands anyway - ransomware meets the offline copy.',
            'Hence password, then two-factor, then patches, then backup - innermost to outermost, each ring covering what slips past the last.',
          ], answer: 'password, then two-factor, then patches, then backup - innermost to outermost' },
          { q: 'A reader uses one 8-character password, P@ssw0rd!, on five sites, and changes it every month by incrementing the final digit. Repair the practice using the entropy law and NIST SP 800-63B.', solution: [
            'Take the audit first: one shared string means one breach opens five doors - the reuse domino.',
            'So, the string itself: 8 full-mix characters cap at 47.63 bits, below the one-year bar of about 66 bits.',
            'Now, the monthly rotation-with-an-increment is exactly the ritual NIST SP 800-63B retired. Rotation without reason adds cost, not strength. And an incrementing digit is a predictable walk.',
            'And, the repair: a passphrase of several genuinely chosen words - well over the 8-character minimum, inside the 64-character allowance - unique per site, held by a password manager.',
            'Hence drop the shared rotated string; keep long, unique, manager-held passphrases, and turn on two-factor everywhere it is offered.',
          ], answer: 'long unique passphrases in a manager (drop rotation and reuse); two-factor on top' },
          { q: 'A flaw is disclosed on 2026-11-02. The vendor ships a patch on 2026-11-16. You read the news on 2026-11-29 and update the same evening. Compute both lags and the total exposure window.', solution: [
            'Take the vendor lag: from 2026-11-02 to 2026-11-16 is $16 - 2 = 14$ days.',
            'So, your own lag: from 2026-11-16 to 2026-11-29 is $29 - 16 = 13$ days.',
            'Now, check the total: disclosure to your update is $29 - 2 = 27$ days, and the parts agree, $14 + 13 = 27$.',
            'Hence the exposure window is 27 days - 14 of them the vendor\'s, 13 of them yours, and only the final 13 were ever yours to shorten.',
          ], answer: 'vendor lag 14 days, user lag 13 days, total exposure window 27 days' },
        ],
      },
      {
        level: 'L3',
        questions: [
          { q: 'A message arrives from your real colleague\'s actual address - correct domain, correct name, personal greeting - reading: "I\'m locked out of the invoicing portal before today\'s cut-off - can you approve the attached transfer batch? I\'ll explain on Monday." Triage it: which flags rise, what is the honest verdict, and what do you do?', solution: [
            'Take the census in order: the sender address is genuinely the colleague\'s, so flag 1 is clear and flag 5 (the lookalike domain) never arises.',
            'So, the greeting is personal and an invoicing attachment could be ordinary work - flags 3 and 4 pass on their face.',
            'Now, the clock: "before today\'s cut-off" beside "I\'ll explain on Monday" - flag 2 rises, urgency paired with a reason not to check.',
            'And, the context: an uncharacteristic request (approve a transfer batch) from a colleague who has arranged to be unreachable - the classic shape of a compromised or spoofed account.',
            'Hence one certain flag and a telling context. Do not act on the message. Verify out-of-band - walk to the desk, or call the number you already hold - and let the verdict come from the channel the forger cannot touch.',
          ], answer: 'urgency rises and the request is uncharacteristic - verify out-of-band before approving anything', figures: [
            { caption: 'The phishing triage flow: the five census gates run in order, with the stop rule - any single no means stop and verify out-of-band before acting, and even five yeses still deserve a thinking click.', svg: cf81TriageSvg() },
          ] },
          { q: 'Recompute two fresh cells of the ladder at $10^{12}$ guesses per second: (a) a 10-character all-lowercase password, (b) a 12-character full-mix password. Give entropy, space and expected time - seconds for (a), years for (b), taking the year as 31,557,600 seconds.', solution: [
            'Take (a) first: $E = 10 \\times \\log_2 26 = 10 \\times 4.7004 = 47.00$ bits.',
            'So, the space is $26^{10} = 141{,}167{,}095{,}653{,}376$, and the expected run is half of it.',
            'Now, the time: $141{,}167{,}095{,}653{,}376 / 2 / 10^{12} = 70.6$ seconds.',
            'And, (b): $E = 12 \\times \\log_2 62 = 12 \\times 5.9542 = 71.45$ bits, over a space of about $3.23 \\times 10^{21}$ strings.',
            'Hence (b) expects $3.23 \\times 10^{21} / 2 / 10^{12} = 1.61 \\times 10^{9}$ seconds, which is 51.1 years: cell (a) reads 47.00 bits and 70.6 seconds, cell (b) reads 71.45 bits and 51.1 years.',
          ], answer: '(a) 47.00 bits, 70.6 seconds; (b) 71.45 bits, 51.1 years', figures: [
            { caption: 'The entropy-versus-time grid: the two fresh cells recomputed end to end - from E = L log2 N through the space to the expected time at a trillion guesses per second, with the arithmetic strip showing every division.', svg: cf81GridSvg() },
          ] },
          { q: 'Audit the Sharma household: the family keeps the photo library on the laptop, an external drive that stays plugged in for nightly copies, and a cloud sync. Count copies, media and offsite copies; then name the ransomware weakness and its repair.', solution: [
            'Take the copies: laptop, external drive, cloud - three copies, so the first rule reads 3 of 3.',
            'So, the media: internal disk, external drive, cloud service - three kinds, where only two were required.',
            'Now, the offsite count: the cloud copy is the offsite one - 1, exactly as the rule asks.',
            'And, the weakness: the external drive stays attached, so ransomware on the laptop can reach it - two of the three copies share the machine\'s fate.',
            'Hence the audit reads 3 copies, 3 media, 1 offsite - met on paper; the repair is to unplug the drive between backups, making it the offline copy the malware cannot reach.',
          ], answer: '3 copies, 3 media, 1 offsite on paper; repair: unplug the drive so it becomes the offline copy', figures: [
            { caption: 'The 3-2-1 audit for the Sharma household: three copies on three media with the cloud copy offsite - and the caution that the attached drive is reachable by ransomware until it is unplugged.', svg: cf81AuditSvg() },
          ] },
          { q: 'Exam-style, our own wording (banking computer-awareness pattern): (a) name the three kinds of authentication factor with one everyday example each; (b) state the 3-2-1 backup rule; (c) explain in one sentence why a one-time code sent by SMS is still called a possession factor even though you can read the digits.', solution: [
            'Take (a) against the census: knowledge - something you know, for example a password; possession - something you have, for example the phone the code arrives on; inherence - something you are, for example a fingerprint.',
            'So, (b): 3 copies of the data, on 2 different media, with 1 copy offsite - the offline copy being the ransomware answer.',
            'Now, (c): the code is a possession factor because the proof is the arrival of the code on your registered device. The secret is not what you memorised. It is what your phone holds.',
            'And, the honest tail: SMS is the weakest common channel for exactly this factor, because a SIM swap moves your number to another phone - app codes and hardware keys are the stronger choices.',
            'Hence (a) knowledge, possession, inherence with one example each; (b) 3 copies, 2 media, 1 offsite; (c) the code proves the phone, not the memory.',
          ], answer: '(a) knowledge, possession, inherence; (b) 3 copies, 2 media, 1 offsite; (c) the code proves the phone is in your hand' },
        ],
      },
    ] },
  ],
}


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


/**
 * part-cf83.ts — CS RUN 15 seat cf83 (the book-completing LESSON).
 *
 * Lesson 8.3 'The Whole-Machine Map and the Shelf Doorstep' of
 * Computer Fundamentals chapter 8 'The Synthesis and the Doorstep'.
 * Seven chapters ago the reader met a machine they could only switch on;
 * this lesson puts the WHOLE machine back together in one map they can
 * redraw from memory — THE WHOLE-MACHINE MAP, a vertical 8-stop stack,
 * one stop per chapter, every stop carrying a witness number re-derived
 * at the bench (I-P-O-S; the I-O census with the QWERTY rows 10+9+7=26;
 * one hex digit = 4 bits and ASCII's 128 codes; the plot census 12 plots
 * and the 24+8=32 power pins; system vs application under the manager
 * layer; the byte-vs-bit rate witness 4 x 8 = 32 Mbps; the 5-file
 * 6-folder tree, the 8 families holding 37 extensions, the magic numbers
 * 89 50 4E 47 / FF D8 FF / 25 50 44 46, the 1024 rung 2^10..2^40, the
 * 3-2-1 rule, the six-member malware census and the entropy law
 * E = L log2 N with its six rows). Then the VERTICAL SLICE: one photo
 * followed from camera card to cloud, 4000 x 3000 = 12 megapixels,
 * 36,000,000 raw bytes, JPEG-stored at 4 MiB = 4,194,304 bytes =
 * 33,554,432 bits = 1.05 seconds on a 32 Mbps line — all eight stops,
 * one artefact. Then THE SHELF DOORSTEP: the corridor of 9 named doors
 * each labelled with its feeding chapter, the maths-shelf door
 * Arithmetic and Number Systems, the registry order with Digital Logic
 * Design next, the three honest reader paths (registry default,
 * interest-led fuel, exam-led checkpoint), the 44-book CS shelf and the
 * 8-chapter / 38-lesson census 4+4+9+5+4+4+4+4 — and the book-complete
 * ritual: the map redrawn in five sentences.
 *
 * The carried-witness law of this seat: this lesson INVENTS nothing; it
 * re-derives the book at bench speed. Every number printed here is
 * pinned green by v-cf83.ts (79 engine checks ran GREEN before this
 * prose was written; the pin block closes the ring). All figures are
 * self-contained computed SVGs in the house palette; every geometry
 * constant is derived, never eyeballed. Study-never-reproduce: every
 * roster, witness, figure, Illustration, quiz item and exercise is
 * OUR OWN.
 */

/* palette (vivid set; never blue/indigo) — SPEC_CORE */
const c83 = {
  struct: '#2563eb', ink: '#1e293b', mid: '#64748b', teal: '#059669',
  tealInk: '#334155', conn: '#d97706', accent: '#7c3aed', warn: '#dc2626',
  panelA: '#e2e8f0', panelB: '#e2e8f0', faint: '#94a3b8', white: '#ffffff',
  paper: '#ffffff',
}
const f83 = 'ui-sans-serif, system-ui, sans-serif'

/* text helper — one canonical attribute order (x, y, weight, size,
   fill, anchor) so the engine's clip audit can parse every label */
function cf83T(x: number, y: number, size: number, fill: string, anchor: 'start' | 'middle' | 'end', txt: string, bold = false): string {
  return `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${x}" y="${y}"${bold ? ' font-weight="bold"' : ''} font-size="${size}" fill="${fill}" text-anchor="${anchor}">${txt}</text>`
}

/* small numbered badge — the stop counter used across the figures */
const cf83Badge = (bx: number, by: number, n: number, r = 12): string =>
  `<circle cx="${bx}" cy="${by}" r="${r}" fill="${c83.teal}" stroke="${c83.tealInk}" stroke-width="1.5"/>` +
  cf83T(bx, by + r * 0.32, 10.5, c83.white, 'middle', String(n), true)

/* horizontal arrow with a computed triangular head */
function cf83ArrowH(x1: number, x2: number, y: number, color: string): string {
  const dir = x2 >= x1 ? 1 : -1
  const hx = x2 - dir * 9
  return `<line x1="${x1}" y1="${y}" x2="${hx}" y2="${y}" stroke="${color}" stroke-width="2"/>` +
    `<polygon points="${x2},${y} ${hx},${y - 5} ${hx},${y + 5}" fill="${color}"/>`
}

/* vertical arrow with a computed triangular head */
function cf83ArrowV(x: number, y1: number, y2: number, color: string): string {
  const dir = y2 >= y1 ? 1 : -1
  const hy = y2 - dir * 9
  return `<line x1="${x}" y1="${y1}" x2="${x}" y2="${hy}" stroke="${color}" stroke-width="2"/>` +
    `<polygon points="${x},${y2} ${x - 5},${hy} ${x + 5},${hy}" fill="${color}"/>`
}

/* rounded panel — the standard box of every figure in this lesson */
function cf83Panel(x: number, y: number, w: number, h: number, fill: string, stroke: string, sw = 1.5, rx = 8): string {
  return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`
}

/* ================================================================== */
/* BODY FIGURE A — THE WHOLE-MACHINE MAP: the chapter's flagship.      */
/* A vertical 8-stop stack, one row per chapter, each row carrying     */
/* its numbered badge, its stop name, its chapter title and the        */
/* witness pair (what to recite + the pinned number). Generous pitch   */
/* so no label can collide; every coordinate computed from constants.  */
/* ================================================================== */
const cf83MapSvg = (): string => {
  const W = 780
  const rows: Array<[string, string, string, string]> = [
    ['STOP 1 - THE CYCLE', 'Ch.1 The Computing Machine', 'I-P-O-S', 'input, process, output, storage'],
    ['STOP 2 - THE DEVICES', 'Ch.2 Interacting with Your Computer', 'the I-O census', 'QWERTY letters 10 + 9 + 7 = 26'],
    ['STOP 3 - THE BITS', 'Ch.3 Data Representation: a First Meeting', 'one hex digit = 4 bits', 'ASCII 7-bit = 128 codes'],
    ['STOP 4 - THE BOX', 'Ch.4 Inside the Box', 'the plot census', '12 plots; 24 + 8 = 32 power pins'],
    ['STOP 5 - THE SOFTWARE', 'Ch.5 Software Families', 'system vs application', 'the OS is the manager layer'],
    ['STOP 6 - THE NETWORK', 'Ch.6 Connecting Computers', 'the byte-vs-bit rate', '1 byte = 8 bits; 4 x 8 = 32 Mbps'],
    ['STOP 7 - THE FILES', 'Ch.7 Files and Your Digital Space', '8 families, 37 extensions', '5 files + 6 folders; 3-2-1; 6 malware'],
    ['STOP 8 - THE STEWARD', 'Ch.8 The Synthesis and the Doorstep', 'the steward', 'the user completes the machine'],
  ]
  const y0 = 58
  const pitch = 56
  const rowH = 46
  const lastBottom = y0 + (rows.length - 1) * pitch + rowH
  const stripY = lastBottom + 10
  const H = stripY + 32 + 12
  const s: string[] = []
  s.push(`<svg viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg" font-family="${f83}" role="img" aria-label="The whole-machine map: a vertical stack of eight stops, one row per chapter of the book. Stop 1 the cycle, chapter 1 The Computing Machine, witness I-P-O-S for input, process, output, storage. Stop 2 the devices, chapter 2 Interacting with Your Computer, the input-output census with QWERTY letters 10 plus 9 plus 7 equals 26. Stop 3 the bits, chapter 3 Data Representation, one hex digit equals 4 bits and ASCII 7-bit equals 128 codes. Stop 4 the box, chapter 4 Inside the Box, the plot census of 12 plots and 24 plus 8 equals 32 power pins. Stop 5 the software, chapter 5 Software Families, system versus application under the manager layer. Stop 6 the network, chapter 6 Connecting Computers, one byte equals 8 bits and 4 times 8 equals 32 Mbps. Stop 7 the files, chapter 7 Files and Your Digital Space, 8 families holding 37 extensions, 5 files plus 6 folders, 3-2-1 and 6 malware. Stop 8 the steward, chapter 8, the user completes the machine. A census strip closes: 8 stops, 8 chapters, 1 machine, every witness re-derived at the bench.">`)
  s.push(cf83T(W / 2, 24, 12.5, c83.teal, 'middle', 'THE WHOLE-MACHINE MAP - EIGHT STOPS, ONE MACHINE', true))
  s.push(cf83T(W / 2, 42, 9.5, c83.tealInk, 'middle', 'one stop per chapter; every witness a number you can re-derive from zero'))
  /* the spine: one corridor joining all eight badges */
  s.push(`<line x1="44" y1="${y0 + 23}" x2="44" y2="${y0 + (rows.length - 1) * pitch + 23}" stroke="${c83.teal}" stroke-width="2"/>`)
  rows.forEach((r, i) => {
    const top = y0 + i * pitch
    const fill = i % 2 === 0 ? c83.panelA : c83.panelB
    s.push(cf83Panel(16, top, W - 32, rowH, fill, c83.teal, 1.5, 8))
    s.push(cf83Badge(44, top + 23, i + 1))
    s.push(cf83T(66, top + 19, 11, c83.ink, 'start', r[0], true))
    s.push(cf83T(66, top + 36, 9.5, c83.tealInk, 'start', r[1]))
    s.push(cf83T(W - 28, top + 19, 10.5, c83.conn, 'end', r[2], true))
    s.push(cf83T(W - 28, top + 36, 9, c83.tealInk, 'end', r[3]))
  })
  s.push(cf83Panel(16, stripY, W - 32, 32, c83.white, c83.tealInk, 1, 16))
  s.push(cf83T(W / 2, stripY + 20, 9.5, c83.ink, 'middle', 'THE CENSUS: 8 stops = 8 chapters = 1 machine; every witness re-derived at the bench', true))
  s.push('</svg>')
  return s.join('')
}

/* ================================================================== */
/* BODY FIGURE B — THE DOORSTEP CORRIDOR: 9 doors in a computed 3x3    */
/* grid, each labelled with its name and its feeding chapter(s); the   */
/* registry ribbon sits on the Digital Logic Design door; the maths-   */
/* shelf door rides its own annex strip below the grid.                */
/* ================================================================== */
const cf83CorridorSvg = (): string => {
  const W = 780
  const doors: Array<{ name: string[]; fed: string; extra?: string; next?: boolean }> = [
    { name: ['Digital Logic Design'], fed: 'fed by ch.3: the bits and bases', next: true },
    { name: ['Computer Organization', 'and Architecture'], fed: 'fed by ch.4: the box' },
    { name: ['Assembly and', 'Microprocessors'], fed: 'fed by ch.4: processor + registers' },
    { name: ['Operating Systems'], fed: 'fed by ch.5 + ch.7: manager + files' },
    { name: ['Database Management', 'Systems'], fed: 'fed by ch.7: the data files' },
    { name: ['Computer Networks'], fed: 'fed by ch.6: the network idea' },
    { name: ['Cybersecurity'], fed: 'fed by ch.7 + 8.1: protection' },
    { name: ['Cryptography'], fed: 'fed by 8.1: keys and ciphertexts' },
    { name: ['The AI family'], fed: 'fed by 8.2: the honest register', extra: '6 books: AI, ML, DL, NLP, CV, GenAI' },
  ]
  const gx = 16
  const gy = 66
  const cellW = 240
  const cellH = 118
  const gapX = 14
  const gapY = 14
  const gridBottom = gy + 2 * (cellH + gapY) + cellH
  const annexY = gridBottom + 12
  const H = annexY + 46 + 10
  const s: string[] = []
  s.push(`<svg viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg" font-family="${f83}" role="img" aria-label="The shelf doorstep corridor: nine doors arranged in a three by three grid, each labelled with its name and its feeding chapter. Digital Logic Design, fed by chapter 3, carries the ribbon marking it as the next book in the registry order. Computer Organization and Architecture, fed by chapter 4. Assembly and Microprocessors, fed by chapter 4. Operating Systems, fed by chapters 5 and 7. Database Management Systems, fed by chapter 7. Computer Networks, fed by chapter 6. Cybersecurity, fed by chapter 7 and lesson 8.1. Cryptography, fed by lesson 8.1. The AI family, fed by lesson 8.2, holding six books: artificial intelligence, machine learning, deep learning, natural language processing, computer vision, and generative AI with LLMs. An annex strip names the maths-shelf door, Arithmetic and Number Systems, fed by chapter 3, and counts 9 doors with 11 feed arrows, or 12 counting the maths shelf.">`)
  s.push(cf83T(W / 2, 24, 12.5, c83.teal, 'middle', 'THE SHELF DOORSTEP - NINE DOORS, EACH WITH ITS FEEDING CHAPTER', true))
  s.push(cf83T(W / 2, 44, 9.5, c83.tealInk, 'middle', 'the corridor the shelf has been naming all along; the ribbon marks the registry\'s next book'))
  doors.forEach((d, i) => {
    const col = i % 3
    const row = Math.floor(i / 3)
    const x = gx + col * (cellW + gapX)
    const y = gy + row * (cellH + gapY)
    const fill = d.next ? c83.panelB : c83.white
    s.push(cf83Panel(x, y, cellW, cellH, fill, d.next ? c83.conn : c83.teal, d.next ? 2 : 1.5, 6))
    /* the door's knob: a small circle at the right edge, the one detail
       that makes a panel read as a door */
    s.push(`<circle cx="${x + cellW - 20}" cy="${y + cellH / 2 + (d.name.length === 2 ? 4 : 10)}" r="3.5" fill="${c83.conn}"/>`)
    const nx = x + cellW / 2
    if (d.next) {
      s.push(cf83Panel(x + 12, y + 8, cellW - 24, 18, c83.conn, c83.accent, 1, 9))
      s.push(cf83T(nx, y + 21, 9, c83.white, 'middle', 'NEXT IN THE REGISTRY ORDER', true))
    }
    const ty = d.next ? y + 42 : y + 34
    d.name.forEach((ln, k) => {
      s.push(cf83T(nx, ty + k * 14, 10.5, c83.ink, 'middle', ln, true))
    })
    s.push(cf83T(nx, y + cellH - 30, 9, c83.conn, 'middle', d.fed))
    if (d.extra) s.push(cf83T(nx, y + cellH - 14, 9, c83.tealInk, 'middle', d.extra))
  })
  s.push(cf83Panel(16, annexY, W - 32, 46, c83.panelA, c83.tealInk, 1, 10))
  s.push(cf83T(W / 2, annexY + 19, 9.5, c83.ink, 'middle', 'THE MATHS-SHELF DOOR: Arithmetic and Number Systems - fed by ch.3, the base-conversion theory the first meeting borrowed', true))
  s.push(cf83T(W / 2, annexY + 36, 9, c83.tealInk, 'middle', 'the census: 9 doors, 11 feed arrows in the corridor (+1 to the maths shelf = 12)'))
  s.push('</svg>')
  return s.join('')
}

/* ================================================================== */
/* BODY FIGURE C — THE VERTICAL SLICE: one photo's journey as a snake  */
/* path visiting all 8 stops in order. Top row left-to-right (stops    */
/* 1-4), one computed drop, bottom row right-to-left (stops 5-8); one  */
/* waypoint card per stop with the event, the pinned number and the    */
/* chapters the leg belongs to.                                        */
/* ================================================================== */
const cf83SliceSvg = (): string => {
  const W = 780
  const cardW = 150
  const cardH = 104
  const centersX = [100, 288, 476, 664]
  const topY = 104
  const botY = 308
  const legs: Array<{ t: string; ev: string[]; num: string; ref: string }> = [
    { t: 'THE CARD', ev: ['shutter press;', 'the sensor census'], num: '4000 x 3000 = 12 MP', ref: 'ch.2 + ch.7' },
    { t: 'THE CONTRACT', ev: ['the extension .jpg', 'meets its magic'], num: 'head: FF D8 FF', ref: 'ch.7' },
    { t: 'THE BITS', ev: ['the raw bitmap', 'priced in bytes'], num: '36,000,000 bytes', ref: 'ch.3' },
    { t: 'THE APP', ev: ['an editor opens it;', 'the OS manages'], num: '4 MiB into RAM', ref: 'ch.5 + ch.4' },
    { t: 'THE LINE', ev: ['the upload rides', '32 Mbps'], num: '1.05 s for 2²⁵ bits', ref: 'ch.6' },
    { t: 'THE COPIES', ev: ['offsite backup', 'by the rule'], num: '3-2-1 holds', ref: 'ch.7' },
    { t: 'THE SHARE', ev: ['link checked,', 'screen locked'], num: 'the steward acts', ref: 'ch.8' },
    { t: 'THE FRAME', ev: ['stored results', 're-enter as input'], num: 'I-P-O-S closes', ref: 'ch.1' },
  ]
  const H = botY + cardH / 2 + 44
  const s: string[] = []
  s.push(`<svg viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg" font-family="${f83}" role="img" aria-label="The vertical slice: one photograph's journey through all eight stops of the whole-machine map, drawn as a snake path of eight waypoint cards. The card: the shutter press and sensor census, 4000 by 3000 equals 12 megapixels, chapters 2 and 7. The contract: the extension dot jpg meets its magic head FF D8 FF, chapter 7. The bits: the raw bitmap priced at 36,000,000 bytes, chapter 3. The app: an editor opens it, the operating system manages, 4 mebibytes into memory, chapters 5 and 4. The line: the upload rides a 32 Mbps link, 1.05 seconds for 2 to the 25 bits, chapter 6. The copies: offsite backup by the 3-2-1 rule, chapter 7. The share: link checked and screen locked, the steward acts, chapter 8. The frame: stored results re-enter as input, the I-P-O-S cycle closes, chapter 1. One photo, all eight stops, the map made concrete.">`)
  s.push(cf83T(W / 2, 24, 12.5, c83.teal, 'middle', 'THE VERTICAL SLICE - ONE PHOTO, ALL EIGHT STOPS', true))
  s.push(cf83T(W / 2, 44, 9.5, c83.tealInk, 'middle', 'a file on the card becomes a share in the cloud; every leg names the chapter that owns it'))
  /* the connecting arrows first, so cards sit on top */
  for (let i = 0; i < 3; i++) {
    s.push(cf83ArrowH(centersX[i] + cardW / 2 + 4, centersX[i + 1] - cardW / 2 - 4, topY, c83.conn))
  }
  s.push(cf83ArrowV(centersX[3], topY + cardH / 2 + 4, botY - cardH / 2 - 4, c83.conn))
  for (let i = 3; i > 0; i--) {
    s.push(cf83ArrowH(centersX[i] - cardW / 2 - 4, centersX[i - 1] + cardW / 2 + 4, botY, c83.conn))
  }
  legs.forEach((leg, i) => {
    const isTop = i < 4
    const cx = isTop ? centersX[i] : centersX[7 - i]
    const cy = isTop ? topY : botY
    const x = cx - cardW / 2
    const y = cy - cardH / 2
    s.push(cf83Panel(x, y, cardW, cardH, i === 7 ? c83.panelB : c83.white, c83.teal, 1.5, 8))
    s.push(cf83Badge(x + 20, y + 20, i + 1, 10.5))
    s.push(cf83T(x + 36, y + 24, 9.5, c83.ink, 'start', leg.t, true))
    s.push(cf83T(cx, y + 46, 9, c83.ink, 'middle', leg.ev[0]))
    s.push(cf83T(cx, y + 59, 9, c83.ink, 'middle', leg.ev[1]))
    s.push(cf83T(cx, y + 79, 10, c83.conn, 'middle', leg.num, true))
    s.push(cf83T(cx, y + 94, 9, c83.tealInk, 'middle', leg.ref))
  })
  s.push(cf83T(W / 2, botY + cardH / 2 + 28, 9.5, c83.teal, 'middle', 'ONE ARTEFACT, EIGHT CHAPTERS - THE MAP MADE CONCRETE AT BENCH SPEED', true))
  s.push('</svg>')
  return s.join('')
}

/* ================================================================== */
/* SOLUTION FIGURE 1 - THE WITNESS GRID: the carried census as a       */
/* table-figure, two columns of four stop cells, every witness number  */
/* printed beside its stop (feeds the L1 placement exercise).          */
/* ================================================================== */
const cf83WitnessGridSvg = (): string => {
  const W = 760
  const cells: Array<[string, string]> = [
    ['STOP 1 - THE CYCLE', 'witness: I-P-O-S - input, process, output, storage'],
    ['STOP 2 - THE DEVICES', 'witness: the I-O census - QWERTY 10 + 9 + 7 = 26'],
    ['STOP 3 - THE BITS', 'witness: hex digit = 4 bits; ASCII = 128 codes'],
    ['STOP 4 - THE BOX', 'witness: 12 plots; 24 + 8 = 32 power pins'],
    ['STOP 5 - THE SOFTWARE', 'witness: system vs application; the manager'],
    ['STOP 6 - THE NETWORK', 'witness: 4 x 8 = 32 Mbps; 6-rung tier ladder'],
    ['STOP 7 - THE FILES', 'witness: 5 files + 6 folders; 37 extensions'],
    ['STOP 8 - THE STEWARD', 'witness: 8.1 habits + 8.2 register - the user'],
  ]
  const cellW = 356
  const cellH = 62
  const gx = 16
  const gy = 66
  const gapX = 12
  const gapY = 14
  const gridBottom = gy + 3 * (cellH + gapY) + cellH
  const stripY = gridBottom + 12
  const H = stripY + 32 + 10
  const s: string[] = []
  s.push(`<svg viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg" font-family="${f83}" role="img" aria-label="The witness grid: eight stop cells in two columns, each printing the carried witness of its chapter. Stop 1 the cycle carries I-P-O-S. Stop 2 the devices carries the input-output census with QWERTY rows 10 plus 9 plus 7 equals 26 letters. Stop 3 the bits carries one hex digit equals 4 bits and ASCII 128 codes. Stop 4 the box carries 12 plots and 24 plus 8 equals 32 power pins. Stop 5 the software carries system versus application under the manager. Stop 6 the network carries 4 times 8 equals 32 Mbps and the six-rung tier ladder. Stop 7 the files carries 5 files plus 6 folders and 37 extensions. Stop 8 the steward carries the habits of 8.1 and the register of 8.2.">`)
  s.push(cf83T(W / 2, 24, 12, c83.teal, 'middle', 'THE WITNESS GRID - EVERY NUMBER WITH ITS HOME STOP', true))
  s.push(cf83T(W / 2, 44, 9.5, c83.tealInk, 'middle', 'place the fact, then re-derive it - the grid is the map compressed to its census'))
  cells.forEach((cell, i) => {
    const col = i % 2
    const row = Math.floor(i / 2)
    const x = gx + col * (cellW + gapX)
    const y = gy + row * (cellH + gapY)
    s.push(cf83Panel(x, y, cellW, cellH, i % 2 === 0 ? c83.panelA : c83.panelB, c83.teal, 1.5, 6))
    s.push(cf83Badge(x + 22, y + 31, i + 1, 11))
    s.push(cf83T(x + 42, y + 27, 10, c83.ink, 'start', cell[0], true))
    s.push(cf83T(x + 42, y + 46, 9, c83.tealInk, 'start', cell[1]))
  })
  s.push(cf83Panel(16, stripY, W - 32, 32, c83.white, c83.tealInk, 1, 16))
  s.push(cf83T(W / 2, stripY + 20, 9.5, c83.ink, 'middle', 'the bench rule: a fact without its stop is a floating fact - pin it, then re-derive it', true))
  s.push('</svg>')
  return s.join('')
}

/* ================================================================== */
/* SOLUTION FIGURE 2 - THE I-P-O-S ROUND TRIP for a named action       */
/* (saving an essay): four stations on one closed loop, the storage    */
/* station feeding the next input (feeds the L1 round-trip exercise).  */
/* ================================================================== */
const cf83IposSvg = (): string => {
  const W = 760
  const boxW = 160
  const boxH = 82
  const xs = [24, 212, 400, 588]
  const y = 92
  const retY = 226
  const H = 268
  const s: string[] = []
  const stations: Array<[string, string, string]> = [
    ['INPUT', 'the Ctrl+S keystroke', 'ch.2 owns the device'],
    ['PROCESS', 'the app asks the OS to write', 'ch.5 and ch.4 own it'],
    ['OUTPUT', 'bytes stream to the SSD', 'ch.4 owns the channel'],
    ['STORAGE', 'the essay sits in the tree', 'ch.7 owns the file'],
  ]
  s.push(`<svg viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg" font-family="${f83}" role="img" aria-label="The I-P-O-S round trip for saving an essay: four stations on one closed loop. Input: the Ctrl+S keystroke arrives, chapter 2 owns the device. Process: the application asks the operating system to write, chapters 5 and 4 own the machinery. Output: bytes stream to the SSD, chapter 4 owns the channel. Storage: the essay sits in the tree, chapter 7 owns the file. A return arrow carries storage back to input, because the stored file re-enters as tomorrow's input when you reopen it.">`)
  s.push(cf83T(W / 2, 24, 12, c83.teal, 'middle', 'THE I-P-O-S ROUND TRIP - SAVING AN ESSAY', true))
  s.push(cf83T(W / 2, 44, 9.5, c83.tealInk, 'middle', 'one ordinary action, four stations, four chapters of this book doing the work'))
  for (let i = 0; i < 3; i++) {
    s.push(cf83ArrowH(xs[i] + boxW + 4, xs[i + 1] - 4, y + boxH / 2, c83.conn))
  }
  s.push(`<line x1="${xs[3] + boxW / 2}" y1="${y + boxH + 4}" x2="${xs[3] + boxW / 2}" y2="${retY}" stroke="${c83.conn}" stroke-width="2"/>`)
  s.push(`<line x1="${xs[3] + boxW / 2}" y1="${retY}" x2="${xs[0] + boxW / 2}" y2="${retY}" stroke="${c83.conn}" stroke-width="2"/>`)
  s.push(cf83ArrowV(xs[0] + boxW / 2, retY, y + boxH + 6, c83.conn))
  stations.forEach((st, i) => {
    const x = xs[i]
    const cx = x + boxW / 2
    s.push(cf83Panel(x, y, boxW, boxH, i === 3 ? c83.panelB : c83.white, c83.teal, 1.5, 8))
    s.push(cf83T(cx, y + 24, 11, c83.ink, 'middle', st[0], true))
    s.push(cf83T(cx, y + 44, 9, c83.ink, 'middle', st[1]))
    s.push(cf83T(cx, y + 60, 9, c83.tealInk, 'middle', st[2]))
  })
  s.push(cf83T(W / 2, retY - 8, 9, c83.accent, 'middle', 'STORAGE FEEDS THE NEXT INPUT - the stored essay is tomorrow\'s reopened file'))
  s.push('</svg>')
  return s.join('')
}

/* ================================================================== */
/* SOLUTION FIGURE 3 - THE 1024 RUNG: four bars on a computed log      */
/* scale, each labelled with its power, its byte count and its gap     */
/* to the decimal neighbour (feeds the L2 rung exercise).              */
/* ================================================================== */
const cf83LadderSvg = (): string => {
  const W = 760
  const rungs = [
    { name: 'the KiB rung', pow: '2¹⁰', val: '1,024 bytes', gap: '2.34% above the decimal kB', bytes: 1024 },
    { name: 'the MiB rung', pow: '2²⁰', val: '1,048,576 bytes', gap: '4.63% above the decimal MB', bytes: 1048576 },
    { name: 'the GiB rung', pow: '2³⁰', val: '1,073,741,824 bytes', gap: '6.87% above the decimal GB', bytes: 1073741824 },
    { name: 'the TiB rung', pow: '2⁴⁰', val: '1,099,511,627,776 bytes', gap: '9.05% above the decimal TB', bytes: 1099511627776 },
  ]
  const logs = rungs.map((r) => Math.log10(r.bytes))
  const minLog = Math.min(...logs)
  const maxLog = Math.max(...logs)
  const barX = 168
  const barSpan = 320
  const H = 330
  const s: string[] = []
  s.push(`<svg viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg" font-family="${f83}" role="img" aria-label="The 1024 rung drawn as four bars on a logarithmic scale: the KiB rung at 2 to the 10, 1,024 bytes, 2.34 per cent above the decimal kilobyte; the MiB rung at 2 to the 20, 1,048,576 bytes, 4.63 per cent above the decimal megabyte; the GiB rung at 2 to the 30, 1,073,741,824 bytes, 6.87 per cent above the decimal gigabyte; the TiB rung at 2 to the 40, 1,099,511,627,776 bytes, 9.05 per cent above the decimal terabyte. The gap widens on every rung because the binary ladder multiplies by 1024 while the decimal names multiply by 1000.">`)
  s.push(cf83T(W / 2, 24, 12, c83.teal, 'middle', 'THE 1024 RUNG - THE BINARY LADDER AGAINST THE DECIMAL NAMES', true))
  s.push(cf83T(W / 2, 44, 9.5, c83.tealInk, 'middle', 'bar length tracks log10 of the byte count; every rung multiplies by 1024, not 1000'))
  rungs.forEach((r, i) => {
    const top = 72 + i * 54
    const bw = 80 + ((logs[i] - minLog) / (maxLog - minLog)) * barSpan
    s.push(cf83T(150, top + 14, 10, c83.ink, 'end', r.name, true))
    s.push(cf83T(150, top + 28, 9, c83.tealInk, 'end', r.pow))
    s.push(`<rect x="${barX}" y="${top}" width="${bw.toFixed(1)}" height="32" rx="4" fill="${c83.panelB}" stroke="${i === 3 ? c83.accent : c83.teal}" stroke-width="2"/>`)
    s.push(cf83T(barX + bw + 12, top + 14, 10, c83.ink, 'start', r.val, true))
    s.push(cf83T(barX + bw + 12, top + 28, 9, c83.conn, 'start', r.gap))
  })
  s.push(cf83Panel(16, 292, W - 32, 30, c83.white, c83.tealInk, 1, 15))
  s.push(cf83T(W / 2, 311, 9.5, c83.ink, 'middle', 'the gap widens every rung: 2.34, 4.63, 6.87, 9.05 per cent - the decimal names lie more as they climb', true))
  s.push('</svg>')
  return s.join('')
}

/* ================================================================== */
/* SOLUTION FIGURE 4 - THE DOOR-CHOICE FLOW: three named curiosities   */
/* on the left, computed arrows to their doors on the right            */
/* (feeds the L2 curiosity-mapping exercise).                          */
/* ================================================================== */
const cf83DoorFlowSvg = (): string => {
  const W = 760
  const rows = [
    { q: '"I want to build the gates that add two bits"', door: 'Digital Logic Design', fed: 'fed by ch.3: the bits and bases' },
    { q: '"how does the OS pick the program for .odt?"', door: 'Operating Systems', fed: 'fed by ch.5 + ch.7: manager + files' },
    { q: '"where does my uploaded photo travel?"', door: 'Computer Networks', fed: 'fed by ch.6: the network idea' },
  ]
  const cardX = 16
  const cardW = 316
  const chipX = 470
  const chipW = 274
  const y0 = 70
  const pitch = 84
  const stripY = y0 + 2 * pitch + 62 + 12
  const H = stripY + 32 + 10
  const s: string[] = []
  s.push(`<svg viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg" font-family="${f83}" role="img" aria-label="The door-choice flow: three named curiosities on the left, each with a computed arrow to the door it feeds on the right. Wanting to build the gates that add two bits leads to Digital Logic Design, fed by chapter 3. Asking how the operating system picks the program for an odt file leads to Operating Systems, fed by chapters 5 and 7. Asking where an uploaded photo travels leads to Computer Networks, fed by chapter 6.">`)
  s.push(cf83T(W / 2, 24, 12, c83.teal, 'middle', 'THE DOOR-CHOICE FLOW - FROM A NAMED CURIOSITY TO ITS DOOR', true))
  s.push(cf83T(W / 2, 44, 9.5, c83.tealInk, 'middle', 'name the stop that made you curious; the corridor has a door waiting for it'))
  rows.forEach((r, i) => {
    const y = y0 + i * pitch
    s.push(cf83Panel(cardX, y, cardW, 62, c83.panelA, c83.teal, 1.5, 8))
    s.push(cf83T(cardX + 14, y + 26, 9.5, c83.ink, 'start', 'the curiosity', true))
    s.push(cf83T(cardX + 14, y + 46, 9, c83.tealInk, 'start', r.q))
    s.push(cf83ArrowH(cardX + cardW + 4, chipX - 4, y + 31, c83.conn))
    s.push(cf83Panel(chipX, y + 9, chipW, 44, c83.white, c83.conn, 2, 8))
    s.push(cf83T(chipX + chipW / 2, y + 27, 10, c83.ink, 'middle', r.door, true))
    s.push(cf83T(chipX + chipW / 2, y + 44, 9, c83.tealInk, 'middle', r.fed))
  })
  s.push(cf83Panel(16, stripY, W - 32, 32, c83.panelB, c83.conn, 1.5, 15))
  s.push(cf83T(W / 2, stripY + 20, 9.5, c83.ink, 'middle', 'the honest test: name the chapter that fed the curiosity first - the door is its feeding chapter\'s neighbour', true))
  s.push('</svg>')
  return s.join('')
}

/* ================================================================== */
/* SOLUTION FIGURE 5 - THE CHAPTER-TO-DOOR WIRING: 8 chapter chips on  */
/* the left, 9 door chips on the right, 11 computed feed arrows        */
/* between them (feeds the L3 wiring exercise).                       */
/* ================================================================== */
const cf83WiringSvg = (): string => {
  const W = 780
  const chapters = ['ch.1 the cycle', 'ch.2 the devices', 'ch.3 the bits', 'ch.4 the box', 'ch.5 the software', 'ch.6 the network', 'ch.7 the files', 'ch.8 the steward']
  const doors: Array<{ name: string[] }> = [
    { name: ['Digital Logic Design'] },
    { name: ['Computer Organization', 'and Architecture'] },
    { name: ['Assembly and', 'Microprocessors'] },
    { name: ['Operating Systems'] },
    { name: ['Database Management', 'Systems'] },
    { name: ['Computer Networks'] },
    { name: ['Cybersecurity'] },
    { name: ['Cryptography'] },
    { name: ['The AI family'] },
  ]
  /* feed arrows as [chapterIndex, doorIndex] pairs - 11 in the corridor */
  const feeds: Array<[number, number]> = [
    [2, 0], [3, 1], [3, 2], [4, 3], [5, 5], [6, 3], [6, 4], [6, 6], [7, 6], [7, 7], [7, 8],
  ]
  const chX = 16
  const chW = 170
  const chH = 28
  const chPitch = 44
  const dX = 570
  const dW = 194
  const dH = 34
  const dPitch = 40
  const stripY = 56 + 8 * dPitch + dH + 8
  const H = stripY + 34 + 10
  const s: string[] = []
  s.push(`<svg viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg" font-family="${f83}" role="img" aria-label="The chapter-to-door wiring diagram: eight chapter chips on the left wired to nine door chips on the right by eleven computed feed arrows. Chapter 3 feeds Digital Logic Design. Chapter 4 feeds Computer Organization and Architecture and Assembly and Microprocessors. Chapter 5 and chapter 7 feed Operating Systems. Chapter 7 also feeds Database Management Systems and Cybersecurity. Chapter 6 feeds Computer Networks. Chapter 8 feeds Cybersecurity, Cryptography and the AI family. Chapters 1 and 2 stand as the frame every door rests on. A strip notes that chapter 7 is the busiest feeder with three doors, and that the maths shelf takes one more arrow from chapter 3.">`)
  s.push(cf83T(W / 2, 24, 12, c83.teal, 'middle', 'THE CHAPTER-TO-DOOR WIRING - ELEVEN FEED ARROWS', true))
  s.push(cf83T(W / 2, 42, 9.5, c83.tealInk, 'middle', 'each arrow is a feeding chapter pointing at the door it equips you for'))
  for (const [ci, di] of feeds) {
    const y1 = 56 + ci * chPitch + chH / 2
    const y2 = 56 + di * dPitch + dH / 2
    s.push(`<line x1="${chX + chW + 2}" y1="${y1}" x2="${dX - 2}" y2="${y2}" stroke="${c83.teal}" stroke-width="1.5"/>`)
  }
  chapters.forEach((c, i) => {
    const y = 56 + i * chPitch
    s.push(cf83Panel(chX, y, chW, chH, i === 6 ? c83.panelB : c83.panelA, c83.tealInk, 1.5, 6))
    s.push(cf83T(chX + 12, y + 18.5, 9, c83.ink, 'start', c, true))
  })
  doors.forEach((d, i) => {
    const y = 56 + i * dPitch
    s.push(cf83Panel(dX, y, dW, dH, c83.white, c83.conn, 1.5, 6))
    if (d.name.length === 1) {
      s.push(cf83T(dX + dW / 2, y + 21.5, 9.5, c83.ink, 'middle', d.name[0], true))
    } else {
      s.push(cf83T(dX + dW / 2, y + 15, 9.5, c83.ink, 'middle', d.name[0], true))
      s.push(cf83T(dX + dW / 2, y + 28, 9.5, c83.ink, 'middle', d.name[1], true))
    }
  })
  s.push(cf83Panel(16, stripY, W - 32, 34, c83.white, c83.tealInk, 1, 16))
  s.push(cf83T(W / 2, stripY + 15, 9.5, c83.ink, 'middle', 'the census: 11 feed arrows; ch.7 feeds 3 doors (OS, DBMS, Cybersecurity); ch.3 and ch.4 feed 2 each', true))
  s.push(cf83T(W / 2, stripY + 28, 9, c83.tealInk, 'middle', 'the maths shelf takes one more arrow from ch.3 (12 in all); ch.1 and ch.2 are the frame every door stands on'))
  s.push('</svg>')
  return s.join('')
}

/* ================================================================== */
/* SOLUTION FIGURE 6 - THE SONG SLICE: the vertical slice completed    */
/* for a different artefact - a 180-second track - as four numbered    */
/* cards with the pinned arithmetic (feeds the L3 song exercise).      */
/* ================================================================== */
const cf83SongSvg = (): string => {
  const W = 760
  const cardW = 170
  const cardH = 100
  const xs = [16, 202, 388, 574]
  const y = 66
  const stripY = y + cardH + 14
  const H = stripY + 32 + 10
  const s: string[] = []
  const cards: Array<[string, string, string, string]> = [
    ['THE RAW RATE', '44,100 x 2 x 2', '= 176,400 B/s', 'ch.3 owns the arithmetic'],
    ['THE TRACK', '176,400 x 180', '= 31,752,000 B', '30.28 MiB raw'],
    ['THE MP3', '128 kbps = 16,000 B/s', '= 2,880,000 B', '2.75 MiB, about 11 to 1'],
    ['THE LINE', '23,040,000 bits', 'at 32 Mbps', '0.72 s to upload'],
  ]
  s.push(`<svg viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg" font-family="${f83}" role="img" aria-label="The song slice: the vertical slice completed for a different artefact, a 180-second music track, as four numbered cards. The raw rate: 44,100 samples per second times 2 bytes times 2 channels equals 176,400 bytes a second. The track: 176,400 times 180 equals 31,752,000 bytes, or 30.28 mebibytes raw. The MP3: 128 kilobits per second equals 16,000 bytes a second, so 2,880,000 bytes, 2.75 mebibytes, about 11 to 1. The line: 23,040,000 bits at 32 Mbps takes 0.72 seconds to upload.">`)
  s.push(cf83T(W / 2, 24, 12, c83.teal, 'middle', 'THE SONG SLICE - THE MAP RUN ON A SECOND ARTEFACT', true))
  s.push(cf83T(W / 2, 44, 9.5, c83.tealInk, 'middle', 'the same eight stops the photo visited, one different file at the bench'))
  for (let i = 0; i < 3; i++) {
    s.push(cf83ArrowH(xs[i] + cardW + 4, xs[i + 1] - 4, y + cardH / 2, c83.conn))
  }
  cards.forEach((c, i) => {
    const x = xs[i]
    const cx = x + cardW / 2
    s.push(cf83Panel(x, y, cardW, cardH, i === 3 ? c83.panelB : c83.white, c83.teal, 1.5, 8))
    s.push(cf83Badge(x + 20, y + 20, i + 1, 10.5))
    s.push(cf83T(x + 38, y + 24, 9.5, c83.ink, 'start', c[0], true))
    s.push(cf83T(cx, y + 48, 9.5, c83.ink, 'middle', c[1]))
    s.push(cf83T(cx, y + 66, 10, c83.conn, 'middle', c[2], true))
    s.push(cf83T(cx, y + 86, 9, c83.tealInk, 'middle', c[3]))
  })
  s.push(cf83Panel(16, stripY, W - 32, 32, c83.white, c83.tealInk, 1, 16))
  s.push(cf83T(W / 2, stripY + 20, 9.5, c83.ink, 'middle', 'the lossy step is honest: the discarded detail never returns - the same lesson the photo taught', true))
  s.push('</svg>')
  return s.join('')
}

/* ================================================================== */
/* THE LESSON                                                           */
/* ================================================================== */

export const lesson83: Lesson = {
  id: 'cf-the-whole-machine-map-and-the-shelf-doorstep',
  number: '8.3',
  title: 'The Whole-Machine Map and the Shelf Doorstep',
  concepts: [
    'the whole-machine map: eight stops, one per chapter, redrawn from memory',
    'the carried-witness law: every number restated and re-derived at the bench',
    'the vertical slice: one photo followed through all eight stops',
    'the shelf doorstep: nine doors, each labelled with its feeding chapter',
    'the reader\'s three honest paths: registry order, interest-led, exam-led',
    'the 1024 rung and the binary ladder it anchors',
    'the entropy law as the steward\'s arithmetic',
    'the book-complete ritual: every layer named, with a number attached',
  ],
  objectives: [
    'By the end of this lesson you can draw THE WHOLE-MACHINE MAP again from memory - eight stops, one per chapter, and every stop carrying its witness. You can say I-P-O-S at the cycle, the input-output census with the QWERTY rows $10 + 9 + 7 = 26$ at the devices, one hex digit as 4 bits and ASCII\'s 128 codes at the bits, the plot census of 12 and the $24 + 8 = 32$ power pins at the box, system versus application at the software, the $4 \\times 8 = 32$ Mbps rate witness at the network, the 5-file 6-folder tree with 8 families holding 37 extensions and the 3-2-1 rule at the files - and you can name the steward who completes the machine.',
    'By the end of this lesson you can re-derive the book\'s carried witnesses at bench speed - that means fast, with the book closed. You can run the byte arithmetic, climb the 1024 rung from $2^{10}$ to $2^{40}$ with its widening gap ladder, recite the six entropy rows of $E = L \\log_2 N$, and call the magic-number census and the format census - and you can say, for any number this book taught, which chapter owns it and how the derivation runs.',
    'By the end of this lesson you can follow the vertical slice for one photograph, all the way from camera card to cloud - 12 megapixels as $4000 \\times 3000$ photosites, 36,000,000 raw bytes, 34.33 MiB on the binary ladder, 4 MiB stored as 4,194,304 bytes, 33,554,432 bits on the line, 1.05 seconds at 32 Mbps - and run the same eight-leg journey on a different artefact, such as a song file.',
    'By the end of this lesson you can read the shelf doorstep - the corridor of doors at the end of the shelf. You can name all nine CS doors with their feeding chapters, place the maths-shelf door Arithmetic and Number Systems beside them, say why the registry order names Digital Logic Design as the next book, and choose honestly among the three reader paths.',
    'By the end of this lesson you can perform the book-complete ritual - the little closing ceremony of the whole book. At any moment you can name every layer of the machine you are touching, in order, with a number attached to each - and you can close with the map redrawn in five sentences.',
  ],
  prerequisites: ['cf-security-basics-for-every-user', 'cf-the-computer-in-society-an-honest-look'],
  sources: ['cs-cf-web-ground-ch08'],
  blocks: [
    // ================================================================
    // 1. THE MACHINE YOU NOW OWN
    // ================================================================
    { kind: 'heading', text: 'The Machine You Now Own' },
    { kind: 'para', text: 'Seven chapters ago you met a machine you could only switch on. It had a keyboard you typed on. It had a screen that answered. And it had a mystery inside the case - one we agreed to open slowly. Chapter by chapter, the mystery gave way. First you met the cycle that every computer runs, the devices that shake hands with you, and the bits that carry everything. Then came the box that holds the working parts, the software that commands them, and the network that joins them. And finally the files that outlive them all. This chapter added the steward who keeps the whole thing honest. Now this lesson puts the WHOLE machine back together. Picture a treasure map of your whole house, with every room drawn and every hiding place marked. That is what we will draw for the machine: one map you can redraw from memory, any time, with no peeking. Then we open the corridor of doors the shelf has been naming all along.' },
    { kind: 'para', text: 'The lesson makes three moves, and each move is a test of everything before it. First move: THE WHOLE-MACHINE MAP. Eight stops, one per chapter. Each stop carries a **witness** - our word for a number or a law you can rebuild from zero, not merely recite. Second move: the **vertical slice** - one cut straight down through the whole machine. We take one ordinary photograph and follow it from camera card to cloud, visiting all eight stops in order. The map stops being a picture and becomes a journey you have really taken - a photo travelling through every room of the house. Third move: THE SHELF DOORSTEP - the corridor of nine named doors, each labelled with the chapter that feeds it. And then the honest question every finishing reader asks: which door next, and why?' },
    { kind: 'para', text: 'One word about method, because this lesson is mostly method. Unit reviews gather. This lesson *re-derives* - it builds every number again. The difference matters. Gathering means listing what was said. Re-deriving means rebuilding each number from its law, right in front of you. You count the alphabet. You multiply the pixels. You divide the bits by the rate. Then the number is never just a memory - it is a consequence; it had to come out that way. Throughout this lesson, every restated number from chapters 1 to 7 is re-derived at the **bench** - our name for the working table where you sit, book closed, and rebuild numbers fast. At speed, the way you would rebuild it in an examination hall or at a help desk. That is the discipline the map is drawn in. It is the discipline we ask you to keep as you walk through the doors.' },
    { kind: 'callout', tone: 'definition', title: 'Definition — witness', text: 'A *witness* is said to be a number, census or law that a chapter of this book established and that you can re-derive from its first principles without looking it up - the QWERTY rows summing $10 + 9 + 7 = 26$ letters, or ASCII\'s seven bits yielding $2^7 = 128$ codes. In five-year-old words: a witness is a number you can grow back from a seed. You do not just remember "26 letters". You count the three rows, and the 26 falls out all by itself. In symbols: witness = statement + derivation, and the derivation is the part that makes it yours. A number you can only recite is heavy baggage. A number you can rebuild is a witness. The map that follows carries one witness per stop. And the bench rule is that you should be able to produce each of them, on demand, from nothing.' },
    { kind: 'callout', tone: 'insight', title: 'Why we rebuild the book instead of just summarising it', text: 'A summary squashes a book so you can revise it faster. A **synthesis** - all the pieces put back together into one working thing - rebuilds the book so you can *use* it as one machine. And using it as one machine is the only honest proof that you learned it. Try this test. Follow one photograph from its sensor to its offsite backup. At every leg, name the chapter that owns the machinery doing the work. Can you do that? Then the eight chapters stop being eight folders of facts. They become one working whole. That is why this lesson refuses to teach new ground. Its whole job is to make the old ground hold weight - all at once, under one artefact.' },

    // ================================================================
    // 2. THE WHOLE-MACHINE MAP
    // ================================================================
    { kind: 'heading', text: 'The Whole-Machine Map: Eight Stops, One Machine' },
    { kind: 'para', text: 'Here is the map. You should be able to redraw it on the back of an envelope. Eight stops run down the page, one per chapter, in the order you met them. Each stop has a name. Each has the chapter that owns it. And each has a carried witness - the number or law that stands for everything the chapter taught. Now read it twice. Top to bottom is the order you *learned* the machine. Bottom to top is the order the machine *answers to you*: the steward\'s habits guard the files, the files ride the network, the software commands the box - and the bits, always the bits, sit underneath everything.' },
    { kind: 'figure', caption: 'THE WHOLE-MACHINE MAP - the chapter\'s flagship picture. A vertical stack of eight stops, one row per chapter, every row carrying its numbered badge, its stop name, its chapter title and its witness pair. The census strip at the foot states the discipline: 8 stops = 8 chapters = 1 machine, every witness re-derived at the bench.', svg: cf83MapSvg() },
    { kind: 'table', caption: 'The whole-machine map as a table. Play the little game: read a row, cover the witness column with your hand, and say the witness out loud before you uncover it. That cover-and-recite pass, run at speed, is the whole revision method of this lesson.', head: ['Stop', 'Chapter that owns it', 'The carried witness'], rows: [
      ['1 - the cycle', 'ch.1 The Computing Machine', 'I-P-O-S: input, process, output, storage - the loop every chapter refined'],
      ['2 - the devices', 'ch.2 Interacting with Your Computer', 'the input-output census; the QWERTY rows $10 + 9 + 7 = 26$ letters'],
      ['3 - the bits', 'ch.3 Data Representation: a First Meeting', 'one hex digit $= 4$ bits, two hex digits $= 1$ byte; ASCII 7-bit $= 128$ codes'],
      ['4 - the box', 'ch.4 Inside the Box', 'the plot census of 12; the $24 + 8 = 32$ power pins; $4 \\times 288 = 1{,}152$ DIMM pins'],
      ['5 - the software', 'ch.5 Software Families', 'system versus application; the OS as the manager layer'],
      ['6 - the network', 'ch.6 Connecting Computers', 'the byte-versus-bit rate: $4 \\times 8 = 32$ Mbps; the 6-rung tier ladder'],
      ['7 - the files', 'ch.7 Files and Your Digital Space', 'the 5-file 6-folder tree; 8 families holding 37 extensions; 3-2-1; the malware census of 6; $E = L \\log_2 N$'],
      ['8 - the steward', 'ch.8 The Synthesis and the Doorstep', 'the security habits of 8.1 and the honest register of 8.2 - the user completes the machine'],
    ] },
    { kind: 'example', title: 'Illustration 1. Say the map out loud: name the eight stops in order, each with its chapter and the witness you would rebuild first.', steps: [
      'Take the stops in order, book closed, one breath per stop: the cycle, the devices, the bits, the box, the software, the network, the files, the steward.',
      'So, stop 1 is chapter 1\'s information processing cycle - I-P-O-S. The witness to rebuild first is the loop itself: input, process, output, storage.',
      'Now, stops 2 to 7 each carry a number: the QWERTY census $10 + 9 + 7 = 26$, the hex-digit fit of 4 bits, the plot census of 12, the manager layer, the rate witness $4 \\times 8 = 32$, and the 5-plus-6 tree with its 37 extensions.',
      'And, stop 8 is the chapter you are reading right now: the habits of 8.1 and the register of 8.2, held together by one sentence - the user completes the machine.',
      'Hence the map says itself in one breath: cycle, devices, bits, box, software, network, files, steward - eight stops, eight chapters, one machine, each stop carrying a witness you can rebuild.',
    ], answer: 'cycle, devices, bits, box, software, network, files, steward - each with its chapter and one witness you can rebuild' },
    { kind: 'para', text: 'Now we walk the stops one at a time. At each stop we do exactly one thing: re-derive the witness. This is not rereading. It is the bench work of the next section, done in miniature, eight times over.' },

    /* ---------------- STOP 1 ---------------- */
    { kind: 'para', text: '**Stop 1 - the cycle (chapter 1, The Computing Machine).** Think of a kitchen. Flour goes in. Mixing and baking happen. Warm bread comes out. And the recipe book stores the trick, so you can bake again tomorrow. The first chapter said a computer runs the same four steps - the frame everything else hung on: the **information processing cycle**, I-P-O-S for short. A computer takes **input** - the things you give it. It **processes** them - it does the work. It produces **output** - the answer you see. And - the stage that makes it a machine rather than a calculator - it **stores** results, so they can re-enter as input later. Every chapter of this book was one more stop on that loop. Input was chapter 2\'s ground. Processing was chapter 4\'s box and chapter 5\'s software. Output returned to chapter 2\'s screens and printers. Storage became chapter 7\'s files and, offsite, chapter 6\'s cloud. The witness at this stop is the four-stage loop itself. And the re-derivation is a question you can ask of any action you take: which part is the input, where does the processing happen, what is the output, and where does it get stored?' },
    { kind: 'para', text: 'Notice what the loop says about this very lesson. You are reading on a machine. It is inputting these words through its screen and keyboard. It is processing your scrolling in a browser. It is outputting light from a panel. And it is storing your progress in the library\'s files. The cycle is not a baby simplification from the opening chapter, to be outgrown later. It is the honest description of what is happening right now. That is why the map puts it at the top and lets every other stop hang from it.' },

    /* ---------------- STOP 2 ---------------- */
    { kind: 'para', text: '**Stop 2 - the devices (chapter 2, Interacting with Your Computer).** The second chapter took the two ends of the cycle - input and output - and counted them. A **census** is a careful count of who is there. The input side: the keyboards, mice, touchscreens, microphones, scanners and cameras that feed the machine. The output side: the monitors, printers and speakers that answer it. The same census taught the first usability instincts: a good screen forgives, tells you what happened, and never makes you memorise. And it named the assistive devices too, honestly: screen readers for eyes that cannot see a panel, switch access for hands that cannot hold a mouse, eye trackers that turn a gaze into a pointer. The usability instincts and the assistive census are one lesson taught twice: the machine adapts to the human, not the other way round.' },
    { kind: 'example', title: 'Illustration 2. The QWERTY count: rebuild the letter count of the keyboard under your fingers, and say why a census counts as a witness.', steps: [
      'Take the three letter rows of a QWERTY keyboard and count each one: the top row Q to P, the middle row A to L, the bottom row Z to M.',
      'So, the counts are 10, 9 and 7 - and the sum is $10 + 9 + 7 = 26$ letters.',
      'Now, check the claim against the alphabet you already own: the English alphabet has exactly 26 letters, and the keyboard must carry each one exactly once.',
      'Hence the census holds: $10 + 9 + 7 = 26$, once each. And it is a witness because you can rebuild it on any keyboard in front of you, from nothing but counting.',
    ], answer: 'rows of 10, 9 and 7 letters, summing to 26 - the whole alphabet, once each' },
    { kind: 'para', text: 'The QWERTY census is the smallest witness in the book. It is the best one to practise on, because the re-derivation is literally at your fingertips. Run it now. Count the top row. Count the middle. Count the bottom. Confirm the 26. That is the bench method in three seconds: statement, derivation, check. And every larger witness in this lesson is the same method with bigger numbers.' },

    /* ---------------- STOP 3 ---------------- */
    { kind: 'para', text: '**Stop 3 - the bits (chapter 3, Data Representation: a First Meeting).** The third chapter opened the box\'s deepest secret. Everything - text, images, sound, this lesson itself - is patterns of two symbols. Picture a row of tiny light switches, each one on or off. That is all the machine has. Its witnesses are the conversion ladders. One **hexadecimal** digit - a hex digit, one of sixteen possible symbols - carries exactly 4 bits, because the hex alphabet has $2^4 = 16$ symbols and four bits name exactly 16 patterns. Two hex digits make one **byte**: $16^2 = 256 = 2^8$ patterns, the full byte. **ASCII**, the first great code, used 7 bits per character, so its census is $2^7 = 128$ codes. **Unicode** then did what the chapter\'s title promised: it named every character, in every script, by giving each a code point of its own. And when the same bits had to shrink, the chapter taught the fork every user meets. **Lossless compression** packs the same information smaller and unpacks it identical - a sponge you squeeze and let go. **Lossy compression** throws away what the eye or ear will not miss - and never gives it back, like a haircut. Meet the fork knowing that.' },
    { kind: 'derivation', title: 'Why one hex digit is exactly four bits', statement: 'Chapter 3 claimed the hex fit. Rebuild the claim from the size of the hexadecimal alphabet.', steps: [
      { label: 'Count the alphabet', formula: '16 = 2 \\times 2 \\times 2 \\times 2', explanation: 'Hexadecimal uses the digits 0 to 9 and the letters A to F. That is sixteen symbols in all. And sixteen factors as two multiplied by itself four times.' },
      { label: 'Take logarithms base two', formula: '\\log_2 16 = 4', explanation: 'Four bits tell apart exactly sixteen patterns - every symbol of the alphabet gets its own private pattern of switches.' },
      { label: 'Pair the digits against the byte', formula: '16^2 = 256 = 2^8', explanation: 'So two hex digits name 256 patterns. That is exactly a byte\'s worth - the fit that memory addresses and colour codes rely on.' },
    ], result: 'One hex digit carries $4$ bits, and two hex digits - $16^2 = 256 = 2^8$ patterns - are exactly one byte: $\\text{hex digit} \\to 4$ bits, $\\text{hex pair} \\to 1$ byte.' },
    { kind: 'example', title: 'Illustration 3. The bits ladder in one move: take the colour code 2D - say how many bits and patterns it names, and how many codes 7-bit ASCII owns.', steps: [
      'Take the code 2D: two hexadecimal digits, so it names one byte.',
      'So, each digit carries $\\log_2 16 = 4$ bits, and the pair carries $4 + 4 = 8$ bits - one byte, $2^8 = 256$ patterns.',
      'Now, the ASCII side of the ladder: 7 bits per character give $2^7 = 128$ codes - the census chapter 3 fixed.',
      'Hence 2D names 8 bits and 256 patterns - one byte - while ASCII\'s 7-bit code owns 128 codes. Unicode then stepped past both by naming every character outright.',
    ], answer: '2D is one byte: 8 bits, 256 patterns; ASCII owns 2⁷ = 128 codes' },

    /* ---------------- STOP 4 ---------------- */
    { kind: 'para', text: '**Stop 4 - the box (chapter 4, Inside the Box).** The fourth chapter opened the case and drew the board. Picture a tiny city. The **motherboard** is the city plan - the big board everything plugs into. The **processor** is its busiest citizen, running the fetch-decode-execute beat under the command of the clock. The **memory hierarchy** is the ladder of waiting rooms - registers, then cache, then RAM, then the drives - each rung bigger and slower than the one above it. The **buses** are the roads between them, and the **ports** are the city gates. The chapter\'s witnesses were drawn on one board. A plot census of 12: one socket, four DIMM slots, three PCIe slots, one chipset, one firmware chip, one coin cell, one VRM block. And a power census of $24 + 8 = 32$ pins - the 24-pin ATX main feed plus the 8-pin CPU feed, a 3:1 split. Deeper in the hierarchy sat the cloth census. **SRAM** spends six transistors on one bit. **DRAM** spends one transistor and one capacitor. That is why cache is small and fast, while RAM is large and slower.' },
    { kind: 'example', title: 'Illustration 4. The box census at the bench: rebuild the plot census, the power census and the DIMM pin count as one arithmetic run.', steps: [
      'Take the plot census first: $1 + 4 + 3 + 1 + 1 + 1 + 1 = 12$ plots, across 7 plot families - socket, DIMM slots, PCIe slots, chipset, firmware, coin cell, VRM.',
      'So, the power census: the 24-pin ATX main feed plus the 8-pin CPU feed gives $24 + 8 = 32$ power pins - and the split is exactly 3:1, because $24 = 3 \\times 8$.',
      'Now, the DIMM census: 4 slots at 288 pins each give $4 \\times 288 = 1{,}152$ memory pins on the board.',
      'And, the cloth census behind the hierarchy: SRAM\'s 6 transistors a bit cost $6 \\times 8 = 48$ parts a byte, against DRAM\'s transistor-plus-capacitor at $(1 + 1) \\times 8 = 16$ parts a byte - three times the parts for the same byte.',
      'Hence the box carries 12 plots, 32 power pins and 1,152 DIMM pins - and the memory ladder\'s speed is bought with SRAM\'s 48-parts-a-byte price.',
    ], answer: '12 plots across 7 families; 24 + 8 = 32 power pins; 4 x 288 = 1,152 DIMM pins' },

    /* ---------------- STOP 5 ---------------- */
    { kind: 'para', text: '**Stop 5 - the software (chapter 5, Software Families).** The fifth chapter sorted the programs into two families, and the map still turns on them. **System software** manages the machine - the **operating system** above all. Think of a teacher keeping the whole classroom fair: she schedules the processor among programs, shares the memory among them, owns the file system\'s machinery, and stands between every application and the hardware. **Application software** does your work inside the machine the system manages - the writing, the drawing, the games. The chapter closed with licensing taught honestly: proprietary, open-source and freemium, as they actually are. And it left one economy witness that survives to this lesson.' },
    { kind: 'example', title: 'Illustration 5. The licence economy: four single programs at 1,000 each, against one office suite at 2,400 - work out the saving and its percentage.', steps: [
      'Take the singles: 4 programs at 1,000 each cost $4 \\times 1{,}000 = 4{,}000$.',
      'So, the suite alternative: the bundled office suite costs 2,400 for the same four tools.',
      'Now, the saving: $4{,}000 - 2{,}400 = 1{,}600$, and as a percentage of the singles, $1{,}600 / 4{,}000 = 0.4 = 40$ per cent.',
      'Hence the suite saves 1,600 - 40 per cent. And the honest caveat rides along with the number: the arithmetic only counts money, never fit. A suite is a bargain exactly when you would use its parts.',
    ], answer: 'the suite saves 1,600 of 4,000 - 40 per cent, money only, never fit' },

    /* ---------------- STOP 6 ---------------- */
    { kind: 'para', text: '**Stop 6 - the network (chapter 6, Connecting Computers).** Two friends can pass notes only if they agree on the rules first - who speaks, when, and in what shape. The sixth chapter started right there: two machines agreeing on a **protocol** - a shared set of rules. Then it built the internet as a network of networks, in six honest rungs: your device, the modem, the local ISP, the regional network, the national network, and the backbone - all speaking one protocol family, **TCP/IP**. On that ladder it taught the browsing vocabulary: the **URL**, the address; the **browser**, the window; the **search engine**, the helper that finds pages. And it fixed the rate witness this map carries. Networks sell themselves in **bits** per second, while files are measured in **bytes** - and one byte is 8 bits. So a plan that moves 4 MB per second is a $4 \\times 8 = 32$ Mbps plan. The ISP\'s favourite direction of quotation is exposed too: a 100 Mbps plan moves at most $100/8 = 12.5$ MB/s. Six rungs, one protocol family, and the one conversion every user must do without being told.' },
    { kind: 'para', text: 'Hold the rate witness a moment longer, because it is the easiest one to say out loud. The seller quotes bits because the number is eight times bigger. The file system reports bytes because that is what it stores. And the user who cannot convert between them is at the mercy of whichever number is louder. $4 \\times 8 = 32$ and $100/8 = 12.5$ are the two directions of one law. By the end of this lesson you will have used both - the first in the map, the second in the vertical slice\'s honest upload arithmetic.' },

    /* ---------------- STOP 7 ---------------- */
    { kind: 'para', text: '**Stop 7 - the files (chapter 7, Files and Your Digital Space).** The seventh chapter is the busiest stop on the map. Why? Because files are where the machine keeps its promises. Think of a family tree drawn on paper: grandparents at the top, children below, each child with exactly one parent. Computer folders work the same way. Its witnesses: the pinned tree /home/mira with 5 files in 6 folders - 11 nodes, 10 edges, one root, and every other node with exactly one parent. The format census of 8 families holding 37 extensions, from documents and spreadsheets through images, audio, video, archives and data. The **magic numbers** that make a file\'s bytes confess what they are - PNG\'s 89 50 4E 47, JPEG\'s FF D8 FF, PDF\'s 25 50 44 46. The 1024 rung, $2^{10} = 1024$, climbing to $2^{40}$, on which every honest file size is priced. The 3-2-1 backup rule - 3 copies, 2 media, 1 offsite. The malware census of 6 - virus, worm, trojan, ransomware, spyware, adware. And the entropy law $E = L \\log_2 N$ that prices a password in bits. Six witnesses at one stop. Every one of them is re-derived in the bench section below.' },

    /* ---------------- STOP 8 ---------------- */
    { kind: 'para', text: '**Stop 8 - the steward (chapter 8, The Synthesis and the Doorstep).** The last stop is you. Lesson 8.1 taught the security habits: the long unique passwords, the two-factor demand, the prompt updates, the 3-2-1 answer to ransomware. Lesson 8.2 kept the honest register of the computer in society: the work it displaces and creates, the divide it widens and narrows, the footprint you leave whether you chose to or not. Together they close the map\'s circuit. And the sentence this lesson pins at the bottom of the figure is the chapter\'s thesis: **the user completes the machine**. A machine with no steward is a shop-window display model. A steward who cannot name the machine\'s layers is at its mercy. The map you are drawing exists so that you are neither.' },
    { kind: 'callout', tone: 'theorem', title: 'Theorem — the carried-witness law', text: 'Every number restated in this lesson is a *carried witness*: it was established by a shipped chapter of this book, and it is re-derived in the verifying engine of this seat before it is printed here. This lesson invents nothing. Where a number appears below - a census, a ratio, a rate, a rung of the binary ladder - you may treat it as the book\'s own, restated at bench speed; and where you doubt it, the derivation beside it is the court of appeal. In five-year-old words: no number here is new or made up. Every one was already taught somewhere in this book - and every one is checked again before it is printed. Formally: restated number $\\Rightarrow$ pinned chapter $\\wedge$ re-derivation present - the two halves a witness needs to travel.' },

    // ================================================================
    // 3. THE BENCH RITUAL
    // ================================================================
    { kind: 'heading', text: 'The Bench Ritual: Re-deriving the Whole Book' },
    { kind: 'para', text: 'Every unit review in this book ended with a little ceremony - a **ritual**: take the witnesses of the chapter and re-derive them, one by one, at speed. That is the 7.R ritual, run at the end of every unit since the first. This lesson promotes the ritual to a whole-book lesson, because at the end of the book it has to run on the *whole* book. The bench is where you sit when you do it: closed book, blank page, and a clock you do not fear. The ritual has a fixed shape. It is worth writing down as a procedure once, here. Then you can run it on any number this book ever taught you - and on many numbers it did not.' },
    { kind: 'algorithm', title: 'THE BENCH RE-DERIVATION (run it on any number this book taught)', lines: [
      { code: 'NAME the number and the chapter that taught it', note: 'a witness without a home stop is a floating fact - pin it to its chapter first, before anything else.' },
      { code: 'RESTATE the number in one sentence, closed book', note: 'if the sentence will not come, the number is baggage, not a witness - note it and keep going.' },
      { code: 'RE-DERIVE it from zero: the law, the arithmetic, the units', note: 'count the alphabet, multiply the pixels, divide the bits by the rate - the number must fall out all by itself.' },
      { code: 'CHECK the units: bytes against bits, MiB against MB', note: 'most wrong answers in computing are right numbers wearing the wrong units.' },
      { code: 'IF the derivation disagrees, the derivation wins', note: 're-learn the fact, not the derivation - this is the engine\'s law, and it is yours too.' },
      { code: 'PLACE the witness back on the map at its stop', note: 'the map is the index of your witnesses - a re-derived number earns its row.' },
      { code: 'REPEAT at bench speed until the map redraws itself', note: 'speed is the examination condition and the help-desk condition alike.' },
    ], note: 'Seven lines, one habit: name, restate, re-derive, check, concede, place, repeat - the same loop the engine of this lesson runs on every number it prints.' },
    { kind: 'para', text: 'The rest of this section runs the ritual on stop 7\'s six witnesses - the busiest stop, and the one an examiner or a help desk is most likely to probe. Play each table the bench way: cover the right-hand column with your hand, re-derive, then uncover.' },

    { kind: 'para', text: '**First witness: the 1024 rung.** File sizes are priced on a binary ladder - a ladder of steps, each one 1024 times bigger than the last. $2^{10} = 1024$, and each further rung multiplies by 1024 again. The decimal names - kilo, mega, giga, tera - were borrowed to *approximate* these rungs. The borrowing is honest only when you know the gap. Re-derive the gap for the first rung yourself: $1024 - 1000 = 24$ spare patterns, and $24/1024 = 2.34$ per cent. The gap widens at every rung, because the binary ladder multiplies by 1024 while the decimal names multiply by 1000 - the spare 2.4 per cent compounds.' },
    { kind: 'equation', latex: '2^{10} = 1024, \\qquad 2^{20} = 1{,}048{,}576, \\qquad 2^{30} = 1{,}073{,}741{,}824, \\qquad 2^{40} = 1{,}099{,}511{,}627{,}776 \\tag{1}', note: 'The binary ladder, which the decimal names only approximate. Each rung is the last one multiplied by 1024, not 1000.' },
    { kind: 'table', caption: 'The 1024 rung with its widening gap ladder. Cover the last two columns with your hand, re-derive, uncover - the percentage is always (binary minus decimal) over binary.', head: ['Rung', 'Binary truth', 'Decimal name', 'The gap'], rows: [
      ['$2^{10}$', '1,024 bytes (the KiB)', 'the kB, 1,000', '2.34 per cent'],
      ['$2^{20}$', '1,048,576 bytes (the MiB)', 'the MB, $10^6$', '4.63 per cent'],
      ['$2^{30}$', '1,073,741,824 bytes (the GiB)', 'the GB, $10^9$', '6.87 per cent'],
      ['$2^{40}$', '1,099,511,627,776 bytes (the TiB)', 'the TB, $10^{12}$', '9.05 per cent'],
    ] },
    { kind: 'example', title: 'Illustration 6. Climb the rung: rebuild the four rungs of the binary ladder and the gap each one opens over its decimal name.', steps: [
      'Take the first rung: $2^{10} = 1024$, and the gap over the decimal kB is $(1024 - 1000)/1024 = 24/1024 = 2.34$ per cent.',
      'So, the second: $2^{20} = 1024^2 = 1{,}048{,}576$, and $(1{,}048{,}576 - 1{,}000{,}000)/1{,}048{,}576 = 4.63$ per cent over the MB.',
      'Now, the third: $2^{30} = 1{,}073{,}741{,}824$, standing 6.87 per cent over the decimal GB.',
      'And, the fourth: $2^{40} = 1{,}099{,}511{,}627{,}776$, standing 9.05 per cent over the TB - the gap widens on every rung because 1024 out-multiplies 1000.',
      'Hence the ladder reads 1,024 / 1,048,576 / 1,073,741,824 / 1,099,511,627,776 bytes, with gaps 2.34, 4.63, 6.87 and 9.05 per cent - which is why a "500 GB" drive holds 500,000,000,000 bytes and the system reports about 466 GiB.',
    ], answer: '1,024 / 1,048,576 / 1,073,741,824 / 1,099,511,627,776 bytes; gaps 2.34, 4.63, 6.87, 9.05 per cent' },
    { kind: 'derivation', title: 'The gap between the two ladders', statement: 'Show that the percentage gap between the binary and decimal ladders widens all the way up, and compute it for the first rung.', steps: [
      { label: 'Write the gap as a fraction', formula: '\\frac{2^{10} - 10^3}{2^{10}} = \\frac{24}{1024}', explanation: 'The honest gap is measured against the binary truth, not the decimal guess - the binary ladder is what the machine really counts.' },
      { label: 'Convert to a percentage', formula: '\\frac{24}{1024} = 0.0234 = 2.34\\%', explanation: 'The first rung is close: twenty-four spare patterns in every thousand and twenty-four.' },
      { label: 'Generalise to the k-th rung', formula: '\\frac{2^{10k} - 10^{3k}}{2^{10k}} = 1 - \\left(\\tfrac{1000}{1024}\\right)^{k}', explanation: 'Each rung multiplies the ratio 1000/1024 by itself once more, so the shortfall compounds - it can only grow.' },
    ], result: 'The gap is $1 - (1000/1024)^{k}$ at rung $k$: it widens monotonically, from 2.34 per cent at the KiB to 9.05 per cent at the TiB.' },
    { kind: 'formula', name: 'The 1024 rung', latex: '2^{10} = 1024', note: 'Each further rung multiplies by 1024: MiB $= 1024^2$, GiB $= 1024^3$, TiB $= 1024^4$. Price file sizes on this ladder first, then translate to the decimal names with the gap in mind.' },
    { kind: 'formula', name: 'The byte-bit conversion', latex: '\\text{bytes} \\times 8 = \\text{bits}', note: 'The megabyte trap: sellers quote bits per second because that number is eight times bigger. 4 MB/s is 32 Mbps; a 100 Mbps plan is at best 12.5 MB/s.' },

    { kind: 'para', text: '**Second witness: the format census.** Chapter 7 counted the extension contracts - the three- or four-letter promises at the end of every file name - in eight families: documents, spreadsheets, presentations, images, audio, video, archives, and data and code. Together they hold 37 extensions. The census carries one honesty footnote, and you must never drop it: .jpg and .jpeg are two spellings of one format. So the 37 extensions name 36 distinct formats. Run the ritual on the census: list the eight families, count each one\'s members, and sum. The total must land on 37, or a member has escaped.' },
    { kind: 'table', caption: 'The format census of chapter 7: eight families, 37 extensions, one honesty footnote. Images is the biggest family; five families tie at five members each.', head: ['Family', 'Members', 'The family\'s work'], rows: [
      ['documents', '5', 'the page and its prose - .txt, .odt, .docx and kin'],
      ['spreadsheets', '3', 'the grid and its sums'],
      ['presentations', '2', 'the slide and its talk'],
      ['images', '7', 'the picture - the largest family in the census'],
      ['audio', '5', 'the sound wave, sampled'],
      ['video', '5', 'the moving frame'],
      ['archives', '5', 'the bundle, zipped for travel'],
      ['data and code', '5', 'the machine\'s own reading - .csv, .json, source and kin'],
    ] },
    { kind: 'para', text: 'Check the sum: $5 + 3 + 2 + 7 + 5 + 5 + 5 + 5 = 37$ extensions across 8 families. The largest family is images at 7. The smallest is presentations at 2. And five families tie at five members each. The census is a witness because you can audit it on your own machine. Open any folder of ordinary files. Every extension you see should find its family row here.' },
    { kind: 'para', text: '**Third witness: the magic numbers.** The extension is a file\'s *label* - its name badge. The leading bytes are its *signature* - its fingerprint. A well-formed file begins with a fixed pattern written by the creating program itself. And the machine that matters - the antivirus, the upload filter, the file manager drawing its honest preview - reads the signature first and treats the label as just a claim. Three signatures carry the map:' },
    { kind: 'table', caption: 'The magic-number census. Read the head bytes aloud in hex; then read them as characters where they let you - the readings teach more than the bare numbers.', head: ['Format', 'Leading bytes (hex)', 'How to read the witness'], rows: [
      ['PNG', '89 50 4E 47', 'byte 137, then the letters P, N, G - the head byte stands deliberately beyond ASCII\'s 128-code ceiling'],
      ['JPEG', 'FF D8 FF', 'three bytes, all above the ASCII boundary - no letters, pure signature'],
      ['PDF', '25 50 44 46', 'the four printable characters % P D F, in order'],
      ['ZIP', '50 4B', 'the letters P K - the head the office formats share when they travel zipped'],
    ] },
    { kind: 'para', text: 'The PNG row rewards a second look, because it joins two chapters of this book into one sentence. Byte 137 is bigger than 127. So it cannot be an ASCII character at all - chapter 3\'s census, used as a detector. And the three bytes after it spell P, N, G in ASCII: the format signing its own name. That is the two-identity law of chapter 7, made visible. A file renamed photo.txt still begins 89 50 4E 47. The machine that reads the head is not fooled by the tail of the name.' },
    { kind: 'para', text: '**Fourth witness: the tree.** Picture a family tree drawn on paper: grandparents at the top, children below, each child with exactly one parent. That is how your files are organised. The pinned /home/mira tree holds 5 files in 6 folders - home, mira, Documents, school, Pictures and Music - giving 11 nodes and, by the one-parent law, 10 edges. Re-derive the edge count instead of recalling it: every node except the root has exactly one parent, so edges = nodes - 1 = 10. The two school files, essay.odt and data.csv, sit at depth 5. notes.txt, picnic.png and song.mp3 sit at depth 4. The tree laws - one root, one parent each, unique sibling names - are the file system\'s whole constitution. They are the ground the Operating Systems door on the doorstep inherits.' },
    { kind: 'para', text: '**Fifth witness: 3-2-1 and the malware census.** The backup rule counts: 3 copies of the data - the original plus two more - on 2 different kinds of media, with 1 copy kept offsite. Think: one on the laptop, one on the little external drive, one at a friend\'s house. The malware census counts 6: virus, worm, trojan, ransomware, spyware, adware - each named by how it arrives and what it wants. Both censuses were carried into chapter 8: the rule as ransomware\'s answer, the census as the threat list the steward reads. Re-derive neither by memory alone. *Count* your own copies tonight. Name the six aloud. A census you cannot run on your own machine is only a rumour.' },
    { kind: 'para', text: '**Sixth witness: the entropy law.** How many guesses does a password cost a burglar? That price is measured in bits, and its name is **entropy**. A password of $L$ characters drawn from an alphabet of $N$ symbols carries $E = L \\log_2 N$ bits of entropy - the steward\'s arithmetic, carried from chapter 7 through lesson 8.1. The two logarithms to own: $\\log_2 26 = 4.7004$ for lowercase letters, $\\log_2 62 = 5.9542$ for the full mix of letters and digits. With those two numbers in your pocket, every row of the table below is one multiplication.' },
    { kind: 'equation', latex: 'E = L \\log_2 N \\tag{2}', note: 'The entropy law: L characters from an alphabet of N equally likely symbols. Lowercase letters give 4.7004 bits each; the full mix gives 5.9542.' },
    { kind: 'table', caption: 'The entropy rows, restated from chapter 7 and lesson 8.1. Cover the last column with your hand, compute $L \\times \\log_2 N$, uncover. The verdict sits in the last two rows.', head: ['The password', 'The arithmetic', 'Entropy'], rows: [
      ['8 lowercase', '$8 \\times 4.7004$', '37.60 bits'],
      ['8 full-mix', '$8 \\times 5.9542$', '47.63 bits'],
      ['12 lowercase', '$12 \\times 4.7004$', '56.41 bits'],
      ['16 lowercase', '$16 \\times 4.7004$', '75.21 bits'],
      ['16 full-mix', '$16 \\times 5.9542$', '95.27 bits'],
      ['20 lowercase', '$20 \\times 4.7004$', '94.01 bits'],
    ] },
    { kind: 'example', title: 'Illustration 7. The entropy bench: work out 16 lowercase against 8 full-mix from the two logarithms, and state the verdict with numbers.', steps: [
      'Take the law: $E = L \\log_2 N$, with $\\log_2 26 = 4.7004$ and $\\log_2 62 = 5.9542$.',
      'So, 16 lowercase: $E = 16 \\times 4.7004 = 75.21$ bits.',
      'Now, 8 full-mix: $E = 8 \\times 5.9542 = 47.63$ bits.',
      'And, the comparison: 75.21 beats 47.63 by 27.58 bits - doubling the length beat doubling the alphabet\'s richness, and the length was not even doubled.',
      'Hence LENGTH BEATS COMPLEXITY: 16 lowercase at 75.21 bits beats 8 full-mix at 47.63 bits - and 20 lowercase (94.01) stands within 1.26 bits of 16 full-mix (95.27).',
    ], answer: '16 lowercase = 75.21 bits beats 8 full-mix = 47.63 bits - length beats complexity' },
    { kind: 'formula', name: 'The entropy law', latex: 'E = L \\times \\log_2 N', note: 'L characters from N equally likely symbols. Own the two logarithms - 26 gives 4.7004, 62 gives 5.9542 - and every entropy row is just one multiplication.' },
    { kind: 'callout', tone: 'warn', title: 'Caution — the megabyte trap, twice over', text: 'Two confusions travel with this section, and both are exam favourites. First, MB against Mb: the big letter is a byte, the small letter is a bit, and the ratio is 8 - so 4 MB/s is 32 Mbps, never 4 Mbps. Second, MiB against MB: the binary ladder runs 1,024 bytes to the KiB while the decimal name says 1,000 - a gap of 2.34 per cent at the first rung, 9.05 per cent by the TiB. Quote the unit with the number, every time. A bare number in computing is a sentence with the verb removed.' },

    // ================================================================
    // 4. THE VERTICAL SLICE
    // ================================================================
    { kind: 'heading', text: 'The Vertical Slice: One Photo Visits All Eight Stops' },
    { kind: 'para', text: 'A map is a promise. A journey is the proof. So take one artefact - a single ordinary photograph - and follow it from the camera card to the cloud. It is like a photo travelling through every room of your house: the hall, the kitchen, the study, all the way to the attic. At every leg we name the chapter that owns the machinery at work. This is the vertical slice. *Vertical* because it cuts straight down through all eight stops of the map at once. And *ours* because we compose the journey ourselves, from the book\'s own witnesses, at bench speed. By the end you should be able to run the same slice on any file you own.' },
    { kind: 'figure', caption: 'THE VERTICAL SLICE - one photo\'s journey through all eight stops, drawn as a snake path of eight waypoint cards. The card: the shutter press. The contract: the extension meeting its magic number. The bits: the raw bitmap priced. The app: the editor the OS manages. The line: the upload. The copies: the 3-2-1 audit. The share: the steward acts. The frame: I-P-O-S closes. Every leg names the chapter that owns it.', svg: cf83SliceSvg() },
    { kind: 'list', marker: 'roman', items: [
      '(i) The card - the shutter press writes a file onto removable storage: chapter 2\'s input device at the front, chapter 7\'s file appearing at the back.',
      '(ii) The contract - the file lands as .jpg, and its first bytes read FF D8 FF: the extension\'s claim checked against the signature. That is chapter 7\'s two-identity law.',
      '(iii) The bits - the sensor census and the size arithmetic: 4000 x 3000 photosites, 24-bit colour, megapixels priced as bytes - all of it chapter 3\'s ground.',
      '(iv) The app - an editor opens the file because the OS hands it over, and the memory it fills climbs the hierarchy - chapters 5 and 4 together.',
      '(v) The line - the upload rides the network at a rate quoted in bits per second, through the six-rung tier ladder - chapter 6\'s ground.',
      '(vi) The copies - the offsite backup is placed by the 3-2-1 discipline - chapter 7\'s rule, run by chapter 8\'s steward.',
      '(vii) The share - a link is checked before it is sent, and the screen is locked when you stand up - lesson 8.1\'s habits, doing their quiet work.',
      '(viii) The frame - the stored photo re-enters as tomorrow\'s input: the cycle of chapter 1, closed by the act of sharing it.',
    ] },
    { kind: 'para', text: 'Now run the arithmetic of the middle legs - that is where the numbers live. Begin at the sensor, because everything downstream is priced there. A 12-megapixel camera - ordinary, mid-range, honest - carries a sensor of $4000 \\times 3000 = 12{,}000{,}000$ photosites. A **photosite** is one tiny light-measuring dot on the sensor. At 24-bit colour, each photosite\'s reading costs 3 bytes - one byte per channel, red, green and blue. So the raw bitmap this camera produces weighs $12{,}000{,}000 \\times 3 = 36{,}000{,}000$ bytes. Priced on the binary ladder of the last section, that is $36{,}000{,}000 / 1{,}048{,}576 = 34.33$ MiB. Hold that number. Thirty-four mebibytes. For one photograph. Before any compression has touched it.' },
    { kind: 'example', title: 'Illustration 8. The raw photo at the bench: from 12 megapixels to 34.33 MiB, in three moves.', steps: [
      'Take the sensor: $4000 \\times 3000 = 12{,}000{,}000$ photosites - 12 megapixels, by the definition that counts them.',
      'So, the colour: 24 bits per photosite is $24/8 = 3$ bytes - one per channel.',
      'Now, the raw weight: $12{,}000{,}000 \\times 3 = 36{,}000{,}000$ bytes.',
      'And, on the binary ladder: $36{,}000{,}000 / 1{,}048{,}576 = 34.33$ MiB.',
      'Hence one 12-megapixel photograph costs 36,000,000 raw bytes - 34.33 MiB - before compression, which is why nobody stores raw bitmaps by the thousand.',
    ], answer: '4000 x 3000 = 12 megapixels; x 3 bytes = 36,000,000 bytes = 34.33 MiB raw' },
    { kind: 'para', text: 'Nobody, in fact, stores the raw ones at all. The camera applies JPEG compression the instant the shutter closes. The photo that lands on the card weighs 4 MiB - $4 \\times 1{,}048{,}576 = 4{,}194{,}304$ bytes, exactly $2^{22}$. The compression ratio is therefore $36{,}000{,}000 / 4{,}194{,}304 = 8.58$ to 1. And the word for what bought that saving is *lossy*: the detail JPEG judged your eye would not miss was thrown away at the shutter, and it never comes back. Every later copy - the editor\'s working file, the upload, the backup - carries forward the 4 MiB, not the 34.33 MiB. The raw sensor reading existed for a moment and was let go. That is chapter 3\'s compression fork, paid for in the field.' },
    { kind: 'example', title: 'Illustration 9. The stored photo and the line: from 4 MiB on the card to seconds on a 32 Mbps upload.', steps: [
      'Take the stored weight: 4 MiB $= 4 \\times 1{,}048{,}576 = 4{,}194{,}304$ bytes - exactly $2^{22}$.',
      'So, the compression it cost: $36{,}000{,}000 / 4{,}194{,}304 = 8.58$ to 1, lossy - the discarded detail never returns.',
      'Now, the line\'s units: the plan is sold as 32 Mbps - bits per second - so convert the file: $4{,}194{,}304 \\times 8 = 33{,}554{,}432$ bits, exactly $2^{25}$.',
      'And, the time on the line: $33{,}554{,}432 / 32{,}000{,}000 = 1.05$ seconds at the theoretical best.',
      'Hence the upload takes 1.05 seconds - and the simple form runs the same arithmetic in the head: 4 MB $\\times 8 = 32$ Mb, so about one second on a 32 Mbps line.',
    ], answer: '4 MiB = 4,194,304 bytes = 33,554,432 bits; 1.05 seconds at 32 Mbps (simple form: 4 x 8 = 32, about a second)' },
    { kind: 'derivation', title: 'The upload time of the pinned photograph', statement: 'Derive, from the stored size and the sold rate, how long the photo takes to upload - first exactly, then as the head-form you can run in your mind.', steps: [
      { label: 'State the stored size', formula: 'S = 4{,}194{,}304 \\text{ bytes}', explanation: 'Four mebibytes, as JPEG left it - the weight every later leg carries.' },
      { label: 'Convert to the line\'s units', formula: '8S = 33{,}554{,}432 \\text{ bits}', explanation: 'The rate is sold in bits per second, so the cargo must be priced in bits - one byte is 8 bits, chapter 6\'s law.' },
      { label: 'Divide cargo by rate', formula: '\\frac{33{,}554{,}432}{32{,}000{,}000} = 1.05 \\text{ s}', explanation: 'Thirty-two megabits each second, so the seconds are the bits divided by the rate - and real lines add overhead, so 1.05 is the floor, not the promise.' },
      { label: 'Run the simple form', formula: '4 \\times 8 = 32', explanation: 'Four megabytes become thirty-two megabits - one second\'s worth on a 32 Mbps line, the estimate you can carry in your head.' },
    ], result: 'The photo uploads in $1.05$ seconds at best - and the head-form says: $4 \\times 8 = 32$, so one second, near enough, per 4 MB on a 32 Mbps line.' },
    { kind: 'equation', latex: '\\frac{33{,}554{,}432 \\ \\text{bits}}{32{,}000{,}000 \\ \\text{bits per second}} = 1.05 \\ \\text{seconds} \\tag{3}', note: 'The slice\'s upload line: cargo in bits over rate in bits per second. The simple head-form is 4 x 8 = 32 - one second per 4 MB on a 32 Mbps line.' },
    { kind: 'formula', name: 'The upload time', latex: 't = \\frac{8S}{R}', note: 'S bytes over a line of R bits per second: convert the cargo with 8, then divide. Try it in the head-form first - 4 MB on 32 Mbps is about a second.' },
    { kind: 'para', text: 'Two legs of the slice remain, and both belong to the steward. First, the offsite copy. The photo now exists on the laptop\'s SSD, on the external drive, and in the cloud - 3 copies, on 3 different kinds of media where the rule asks for 2, with 1 copy offsite. That is 3-2-1 passed with a medium to spare. And the audit took one sentence, because the census was already in your head. Second, the share. You send a link, having checked it points where you think it points - lesson 8.1\'s out-of-band instinct. And you lock the screen when you stand up. The photo\'s journey ends inside someone else\'s machine, where it becomes their input. The cycle closes. The slice is complete. The map, followed once, is yours.' },
    { kind: 'para', text: 'Notice what the slice did *not* need. No new facts. No new formulas. No chapter you have not met. It needed only one thing: that the eight stops hold together in one mind, all at once, applied to one artefact. That is the difference between knowing a book and having learned it. And it is why the slice - not the table - is the examination you should set yourself before walking to the doorstep.' },
    { kind: 'callout', tone: 'insight', title: 'The slice works on any file - run it on anything', text: 'The vertical slice is not a photograph\'s special trick. It belongs to every file. A song, a spreadsheet, a program update - every artefact in your digital life makes the same eight-leg journey. And at each leg, a chapter of this book owns the machinery. When you can run the slice unprompted on the next file you touch - name the input device, the format contract, the size arithmetic, the managing OS, the line\'s rate, the backup count, the sharing habit, the closing cycle - the map has become a reflex. The exercises close this lesson by asking you to run it on a song.' },

    // ================================================================
    // 5. THE SHELF DOORSTEP
    // ================================================================
    { kind: 'heading', text: 'The Shelf Doorstep: A Corridor of Nine Doors' },
    { kind: 'para', text: 'Every lesson in this book that stopped at a border named the book that owned the ground beyond it. Collect those names, and a corridor appears. Picture a long hallway in your house - a corridor of doors, nine of them, each with a label on it. Each label names its feeding chapter: the chapter whose ground equips you to walk through that door. This section opens the corridor. It teaches no new computer science. It teaches the *layout of the next few years* - which is knowledge of a different, and equally honest, kind.' },
    { kind: 'figure', caption: 'THE SHELF DOORSTEP - the corridor of nine doors in a computed grid, each labelled with its name and its feeding chapter. The ribbon marks Digital Logic Design as the registry\'s next book. The annex strip names the maths-shelf door and counts the corridor: 9 doors, 11 feed arrows, 12 with the maths shelf.', svg: cf83CorridorSvg() },
    { kind: 'table', caption: 'The doorstep census: nine doors, each with its feeding chapter - the ground of this book that stands you at its door. Chapter 7 is the busiest feeder; the maths shelf takes one more arrow from chapter 3.', head: ['The door', 'Fed by'], rows: [
      ['Digital Logic Design', 'ch.3 - the bits and the bases'],
      ['Computer Organization and Architecture', 'ch.4 - the box'],
      ['Assembly and Microprocessors', 'ch.4 - the processor and its registers'],
      ['Operating Systems', 'ch.5 - the manager layer; ch.7 - the files'],
      ['Database Management Systems', 'ch.7 - the data files'],
      ['Computer Networks', 'ch.6 - the whole ladder'],
      ['Cybersecurity', 'ch.7 - the protection census; lesson 8.1 - the habits'],
      ['Cryptography', 'lesson 8.1 - the key-and-ciphertext meeting'],
      ['The AI family', 'lesson 8.2 - the honest register'],
    ] },
    { kind: 'para', text: 'Walk the corridor in order. At each door, say what this book left on its threshold. **Digital Logic Design** takes chapter 3\'s bits and bases and builds with them: the gates that compute, the adders assembled from gates, the circuits that make arithmetic physical. **Computer Organization and Architecture** takes chapter 4\'s box and asks how the parts are *organised* - the datapaths, the control, the trade-offs a designer makes. **Assembly and Microprocessors** takes the processor and its registers from the same chapter and teaches the language the chip actually speaks, instruction by instruction. These three are the hardware spine of the shelf. And this book is their common front garden - the forecourt they all stand on.' },
    { kind: 'para', text: '**Operating Systems** takes the manager layer of chapter 5 and the file system of chapter 7, and opens both to their full depth. Scheduling in earnest. Memory management in earnest. And the file-system machinery - journals, permissions, allocation - that this book only pointed at. The lesson you are reading has leaned on that door again and again. It leans once more: the tree laws you re-derived at the bench are the OS book\'s opening ground. **Database Management Systems** takes chapter 7\'s data files and teaches what happens when data outgrows files: the table, the query, the transaction. **Computer Networks** takes chapter 6 whole - the protocols in full, the routing that carries a packet, the cloud transport your offsite backup rides. That is ground this book named every time an upload crossed it.' },
    { kind: 'para', text: '**Cybersecurity** takes chapter 7\'s protection census and lesson 8.1\'s habits into full threat theory: attacker models, defence economics, the taxonomy of intrusions. This book taught you to *act* securely. That book teaches why the acts work. **Cryptography** takes lesson 8.1\'s meeting with keys and ciphertexts and builds the mathematics of that meeting - the ciphers, the hashes, the protocols that let strangers trust a wire. And **the AI family** takes lesson 8.2\'s honest register - the optimism and the duty in equal measure - into the machines that learn. First Artificial Intelligence, then Machine Learning, Deep Learning, Natural Language Processing, Computer Vision, and Generative AI and LLMs. Six books in that family. And 8.2\'s register - what these systems are, what they promise, what they owe - is the passport every one of them will demand.' },
    { kind: 'para', text: 'One door stands outside the corridor, because it stands on another shelf. Chapter 3 borrowed the theory of positional number systems - the base-conversion ladders, the arithmetic of bases. And every borrow named its creditor: the maths-shelf book **Arithmetic and Number Systems** owns that theory. This book taught conversions as a working tool. That book teaches the number theory underneath. And the reader who loves the 1024 rung for its own sake will feel that door pull.' },
    { kind: 'example', title: 'Illustration 10. The door census: count the corridor - the doors, the feed arrows, the busiest feeder, and the AI family\'s books.', steps: [
      'Take the doors one by one and count the feeding arrows each one carries: 1, 1, 1, 2, 1, 1, 2, 1, 1.',
      'So, the sum: the corridor carries $1 + 1 + 1 + 2 + 1 + 1 + 2 + 1 + 1 = 11$ feed arrows, and the maths shelf takes one more from ch.3 - 12 in all.',
      'Now, the busiest feeder: ch.7 feeds 3 doors - Operating Systems, Database Management Systems, and Cybersecurity - because files touch everything.',
      'And, the family count: the AI family holds 6 books - Artificial Intelligence, Machine Learning, Deep Learning, Natural Language Processing, Computer Vision, Generative AI and LLMs.',
      'Hence the census reads 9 doors, 11 feed arrows (12 with the maths shelf), ch.7 the busiest feeder at 3 doors, and a 6-book AI family waiting at the corridor\'s end.',
    ], answer: '9 doors; 11 feed arrows (12 with maths); ch.7 feeds 3 doors; the AI family holds 6 books' },
    { kind: 'callout', tone: 'historical', title: 'A note on the registry — our own corridor', text: 'The corridor you have just walked is not a map of computer science as the universities drew it. It is a map of *this library\'s* computer-science shelf, which holds 44 planned books, with this one first. The **registry** - our own ordering list, and we say so openly - orders the shelf so that the hardware spine comes before the software arc: Digital Logic Design, then Computer Organization and Architecture, then Assembly, before Operating Systems and the rest. Other curricula order the same ground differently. Honest ones say why they chose as they did. We chose the registry order because a steward who knows what the bits are standing on reads every later book with better questions. When this chapter closes, the registry names the next book: Digital Logic Design.' },
    { kind: 'callout', tone: 'insight', title: 'Why a doorstep at the end of a book', text: 'A book that ends without naming its borders trains readers to think the borders are the book\'s failure. They are not. They are the book\'s *design*. Computer Fundamentals set out to make the whole machine nameable by a beginner. It stops exactly where the naming is complete - at nine doors, each needing a book of its own. Standing on the doorstep is not being turned away. It is being told, precisely, what you are now ready to begin. The corridor is the graduation certificate.' },

    // ================================================================
    // 6. THE READER'S THREE HONEST PATHS
    // ================================================================
    { kind: 'heading', text: 'Your Three Honest Paths' },
    { kind: 'para', text: 'Nine doors, one reader - so which door first? The honest answer: there are three defensible orders through the corridor, and every real learner walks a blend of all three. Name them. Weigh them. Choose on purpose, not by drifting.' },
    { kind: 'list', marker: 'roman', items: [
      '(i) The registry order - follow the shelf as the library laid it out: Digital Logic Design next, then the rest of the hardware spine, then the software arc. This is the default, and the one this book recommends.',
      '(ii) The interest-led path - start at the door your own curiosity keeps tugging you towards, whichever stop of the map lit it up. This is the fuel; no course survives without it.',
      '(iii) The exam-led path - order the ground by what your examinations demand, and bank the syllabus first. This is the checkpoint: honest, unglamorous, and needed now and then.',
    ] },
    { kind: 'table', caption: 'The three paths, side by side. Our recommendation stands: (i) as the default, (ii) as the fuel, (iii) as the checkpoint - in that order of authority.', head: ['The path', 'Its claim', 'Its honest risk', 'Our word'], rows: [
      ['the registry order', 'each book stands on the last; the hardware spine before the software arc', 'discipline needed when a topic does not thrill you', 'the default'],
      ['the interest-led path', 'curiosity is the strongest engine a learner has', 'gaps, if interest alone decides the sequence', 'the fuel'],
      ['the exam-led path', 'examinations are real and their syllabi are public', 'learning to the test, and stopping there', 'the checkpoint'],
    ] },
    { kind: 'para', text: 'Weigh the three honestly. The registry order is the default because it is the only one with no structural gaps. Digital Logic Design\'s gates feed Computer Organization\'s datapaths. Those feed Assembly\'s instructions. And the Operating Systems book schedules them all - each book reads best standing on the last one\'s shoulders. The interest-led path is the fuel, because no reader finishes a shelf on discipline alone. Did one stop of the map set you alight - the entropy law, say, or the network ladder? Then walk that door early, and let the momentum pay for the rest. The exam-led path is the checkpoint, not the route. Examinations reward exactly the ground this book covered. So use their syllabi to audit yourself, not to choose your education.' },
    { kind: 'para', text: 'One honesty the exam-led path deserves in full. School boards, banking papers and SSC computer-awareness papers draw most directly from THIS book - the fundamentals of computers, whole. Not from the nine doors. From the eight stops. The census questions, the conversion questions, the abbreviations, the full forms, the "which of the following" - they all live in ground you have already covered. That is why this lesson\'s exercises are built as mixed revision across all eight stops. The doorstep books take you beyond the examinations. This book is what the examinations examine. Say it plainly. Plan accordingly. And do not let the tail wag the dog.' },
    { kind: 'callout', tone: 'exam', title: 'Examinations this lesson feeds (honestly labelled)', text: 'Banking and SSC computer-awareness papers ask fundamentals-of-computers questions as end-of-book mixed asks: the information processing cycle, the byte-bit conversion, the ASCII census, the storage ladder, the 3-2-1 rule, full forms and abbreviations. Our own wording, exam-style, never a claimed past paper. CBSE classes IX-X IT fundamentals ask the same ground at school depth: devices, software families, the network vocabulary, safe habits. Cambridge 9618-style synthesis asks are the closest in spirit to this lesson\'s method - "explain, from first principles, why..." - and the bench ritual is exactly the training for them. Revise with the cover-and-recite tables above. Every number they test is a witness you can re-derive.' },

    // ================================================================
    // 7. THE BOOK-COMPLETE RITUAL
    // ================================================================
    { kind: 'heading', text: 'The Book-Complete Ritual' },
    { kind: 'para', text: 'Count what you are holding. This book, Computer Fundamentals, runs 8 chapters holding 38 written lessons. Chapters 1 and 2 have 4 lessons each. Chapter 3 has 9. Chapter 4 has 5. And chapters 5, 6, 7 and 8 have 4 each. So $4 + 4 + 9 + 5 + 4 + 4 + 4 + 4 = 38$, with this lesson among the last three body lessons, and the unit review still to close the chapter. The book completes with this chapter. On the shelf it belongs to - the computer-science shelf\'s 44 planned books - it is the first: the forecourt every other book assumes. That is not a small thing to have finished. It is the whole machine, named.' },
    { kind: 'para', text: 'So perform the ritual. Look at the machine in front of you - the one you will touch next, phone or laptop or terminal. Name every layer of it, in order, with a number attached to each. You press a key: 26 letters on three rows of 10, 9 and 7. The keystroke becomes bits: one byte is 8 bits, one hex digit is 4 bits, and ASCII would have named it from 128 codes. The processor runs it on a board carrying 12 plots, fed by $24 + 8 = 32$ power pins, through a memory hierarchy where SRAM spends 6 transistors on a single bit. An operating system - the manager layer - decided which program deserved the response. The file you opened lives in a tree with one root and one parent per node. Its format is one of 8 families among 37 extensions. Its bytes began with a magic number, and its size is priced on the rung $2^{10} = 1024$. If it travelled, it rode a 6-rung ladder at so many bits per second - and $4 \\times 8 = 32$ tells you what the seller\'s number means. Behind it stand 3 copies on 2 media with 1 offsite, against a malware census of 6. And every step of that naming was *your* stewardship: the user completes the machine. Eight chapters ago you could switch it on. Now you can name it - number by number, layer by layer.' },
    { kind: 'para', text: 'Then close the book with the map redrawn - five sentences, no more, the whole machine in one breath. Here is ours. Write yours where you can see it:' },
    { kind: 'list', items: [
      'The machine runs a cycle - input, process, output, storage - and every chapter of this book was one more stop on that loop.',
      'You reach it through devices - a census of inputs and outputs, 26 letters on three rows - and it answers in bits: 4 to a hex digit, 8 to a byte, 128 codes in ASCII\'s seven.',
      'Inside the box, a processor on a 12-plot board climbs a memory hierarchy under a manager layer - the operating system - that schedules everything and owns the files.',
      'The files live in trees, sign their names in magic numbers, price their sizes on the 1024 rung, and travel a 6-rung network at 4 x 8 = 32 Mbps to a cloud copy that completes the 3-2-1 rule.',
      'And over the whole machine stands the steward - habits against a malware census of 6, entropy E = L log2 N for the passwords, and the honest register of what the machine does to the society around it - because the user completes the machine.',
    ] },
    { kind: 'callout', tone: 'warn', title: 'Caution — the map is not the machine', text: 'The whole-machine map is a practice tool, not a trophy. Skills fade quietly. The re-derivation that runs at bench speed today stumbles in a month and fails in a season. The repair is the ritual itself: run the bench re-derivation on a handful of witnesses each week, and run one full vertical slice on one real file each month. A map you redraw regularly stays true. A map you framed and hung on the wall stops describing the territory the day the territory moves. The doorstep is for walking through. And the ritual is what keeps you standing once you have.' },
    { kind: 'callout', tone: 'insight', title: 'What you can do now that you could not eight chapters ago', text: 'Eight chapters ago you could name the machine\'s parts only from an advertisement - the gigahertz, the gigabytes, the brand. Now you can name them from the inside: the cycle they serve, the census they belong to, the ladder they are priced on, the laws they answer to. Each with a number attached, and a derivation behind the number. That difference - advertised knowledge against owned knowledge - is the entire product of this book. It is the only credential the nine doors will actually ask to see. Walk through any of them, and the first question is always the same: show me you know what you are standing on. You do.' },

    // ================================================================
    // 8. TERMS
    // ================================================================
    { kind: 'heading', text: 'Terms of This Lesson' },
    { kind: 'terms', items: [
      { term: 'information processing cycle', def: 'The four-stage loop chapter 1 fixed and every later chapter made finer: input, process, output, storage. Stored results re-enter as the next input - that is what makes the cycle a loop.' },
      { term: 'memory hierarchy', def: 'The ladder of storage chapter 4 opened: registers, cache, RAM, drives, offsite. Each rung is cheaper per byte and slower than the rung above it, so the machine keeps what it uses most on the highest rung it can afford.' },
      { term: 'operating system', def: 'The manager layer of chapter 5: the system software that schedules the processor, shares out the memory, owns the file system\'s machinery, and stands between every application and the hardware.' },
      { term: 'file system', def: 'The tree discipline of chapter 7: one root, every other node with exactly one parent, unique sibling names. Folders and files are the nodes, paths are their addresses, and edges = nodes - 1.' },
      { term: 'magic number', def: 'The leading bytes a format writes into every well-formed file - PNG 89 50 4E 47, JPEG FF D8 FF, PDF 25 50 44 46. It is the signature the machine trusts over the extension\'s claim.' },
      { term: 'digital divide', def: 'The gap between those with ready access to computing and the network, and those without. It is the honest register of 8.2, and the reason the assistive census and the usability instincts of chapter 2 are public questions, not luxuries.' },
      { term: 'doorstep', def: 'The named next book a lesson points to when its ground stops: the shelf\'s corridor of 9 CS doors plus the maths-shelf door, each labelled with its feeding chapter. It is the layout of what you are ready to begin.' },
    ] },

    // ================================================================
    // 9. QUIZ
    // ================================================================
    { kind: 'heading', text: 'Check Yourself' },
    { kind: 'quiz', title: 'Check yourself', items: [
      { q: 'Which order names the four stages of the information processing cycle as chapter 1 fixed them?',
        options: [
          'Storage, process, input, output',
          'Output, input, process, storage',
          'Input, process, output, storage',
          'Process, input, output, storage',
          'Input, output, storage, process',
        ],
        answer: 2,
        explain: 'Option C is right: chapter 1 fixed the loop as input, process, output, storage - I-P-O-S. Stored results re-enter as the next input, and that is what makes it a cycle. Option A fails because storage cannot open the loop - nothing has been made yet to store. Option B fails because output cannot come first - there is nothing yet to show. Option D fails because processing has nothing to process until input has arrived. Option E fails because output cannot come before process - the order is I-P-O-S, and the map pins it at stop 1.' },
      { q: 'A mobile plan is advertised at 4 MB/s. Using the byte-versus-bit law of chapter 6, what is that same rate in bits per second?',
        options: [
          '4 Mbps',
          '32 Mbps',
          '8 Mbps',
          '0.5 Mbps',
          '64 Mbps',
        ],
        answer: 1,
        explain: 'Option B is right: one byte is 8 bits, so 4 MB per second is 4 x 8 = 32 Mbps - the rate witness carried at stop 6 of the whole-machine map. Option A fails because it changes the letter but not the number; the conversion multiplies by 8, not by 1. Option C fails because 8 is the number of bits in one byte - the conversion factor itself, not the converted rate. Option D fails because it divides by 8 instead of multiplying, running the law backwards. Option E fails because 64 would be the rate of an 8 MB/s plan, double the one on sale.' },
      { q: 'What exactly did chapter 7\'s format census count?',
        options: [
          '8 format families holding 37 extensions',
          '6 format families holding 30 extensions',
          '9 format families holding 44 extensions',
          '8 format families holding 36 extensions',
          '10 format families holding 40 extensions',
        ],
        answer: 0,
        explain: 'Option A is right: chapter 7 counted 8 families - documents, spreadsheets, presentations, images, audio, video, archives, and data and code - holding 37 extensions between them. Option B fails on both numbers: the census holds two more families and seven more extensions than that. Option C fails because 44 is the CS shelf\'s planned-book count, not a format count - and no 9-family census was taught. Option D fails because it puts the honesty footnote\'s 36 distinct formats in the extension count\'s place - 37 extensions name 36 formats, but the census itself holds 37 extensions. Option E fails on both numbers again; no such census exists in this book.' },
      { q: 'A file\'s leading bytes read 25 50 44 46. Which format\'s magic number have you just met?',
        options: [
          'PNG',
          'JPEG',
          'ZIP',
          'MP3',
          'PDF',
        ],
        answer: 4,
        explain: 'Option E is right: 25 50 44 46 spells the four printable characters % P D F - the signature every well-formed PDF begins with. Option A fails because PNG\'s magic is 89 50 4E 47, which signs the name P N G after a head byte standing beyond ASCII. Option B fails because JPEG\'s magic is FF D8 FF - three bytes, all above the ASCII boundary, spelling nothing. Option C fails because a ZIP begins 50 4B, the letters P K - two bytes, not four. Option D fails because this book met no MP3 magic number, and the four bytes given belong to the PDF in any case.' },
      { q: 'The registry order names the next book on the CS shelf after this one. Which door does it open first?',
        options: [
          'Computer Networks',
          'Operating Systems',
          'Cybersecurity',
          'Digital Logic Design',
          'Cryptography',
        ],
        answer: 3,
        explain: 'Option D is right: the registry lays the hardware spine before the software arc, and Digital Logic Design - fed by chapter 3\'s bits and bases - is the first door beyond this book. Option A fails because Computer Networks, fed by chapter 6, stands further down the corridor. Option B fails because Operating Systems follows the hardware spine, fed by chapters 5 and 7. Option C fails because Cybersecurity builds on chapter 7\'s protection census and lesson 8.1\'s habits, later in the order. Option E fails because Cryptography follows the key-and-ciphertext meeting of 8.1, not the bits of chapter 3.' },
    ] },

    // ================================================================
    // 10. EXERCISES
    // ================================================================
    { kind: 'heading', text: 'Exercises' },
    { kind: 'exercises', title: 'Exercises', sets: [
      {
        level: 'L1',
        questions: [
          { q: 'Give each named fact its home stop on the whole-machine map: (a) the QWERTY rows 10 + 9 + 7; (b) one hex digit = 4 bits; (c) the 24 + 8 power-pin census; (d) the 4 x 8 = 32 Mbps rate witness; (e) the 3-2-1 rule; (f) the sentence "the user completes the machine".', solution: [
            'Take each fact and ask which chapter established it - that chapter is the stop it lives at.',
            'So, (a) is chapter 2\'s keyboard census - stop 2; (b) is chapter 3\'s hex fit - stop 3; (c) is chapter 4\'s drawn board - stop 4.',
            'Now, (d) is chapter 6\'s rate law - stop 6; (e) is chapter 7\'s backup rule - stop 7.',
            'And, (f) is this chapter\'s own thesis - stop 8, the steward.',
            'Hence (a) belongs to stop 2, (b) to stop 3, (c) to stop 4, (d) to stop 6, (e) to stop 7 and (f) to stop 8 - chapters 2, 3, 4, 6, 7 and 8, one home per witness.',
          ], answer: 'stops 2, 3, 4, 6, 7 and 8 - chapters 2, 3, 4, 6, 7 and 8', figures: [
            { caption: 'The witness grid for the placement exercise: eight stop cells, each carrying the chapter\'s name and its witness line - place the fact first, then re-derive it before trusting the placement.', svg: cf83WitnessGridSvg() },
          ] },
          { q: 'Run the cover-and-recite pass on the map table: how many stops does the whole-machine map hold, how many chapters is that, and what must every stop\'s witness have in common?', solution: [
            'Take the map as drawn: one stop per chapter, and the book holds eight chapters.',
            'So, the census: 8 stops for 8 chapters - the cycle, the devices, the bits, the box, the software, the network, the files, the steward.',
            'Now, the common thread: every witness is a number or law you can re-derive from zero - count it, multiply it, or derive it from its law.',
            'Hence the census is 8 stops for 8 chapters, and the thread is re-derivability - every witness is a number or law you can rebuild from nothing.',
          ], answer: '8 stops, one per chapter, 8 chapters - and every witness is a number or law you can re-derive from zero' },
          { q: 'Name the four stages of the information processing cycle for the action "you press Ctrl+S and the essay is saved to Documents", and say which chapter owns each stage\'s machinery.', solution: [
            'Take the action apart at the cycle\'s four stations.',
            'So, input: the Ctrl+S keystroke arrives through the keyboard - chapter 2\'s device ground.',
            'Now, process: the word processor asks the operating system to write the file, and the OS manages the request - chapter 5\'s manager layer, on chapter 4\'s machinery.',
            'And, output: the bytes stream out to the drive - chapter 4\'s buses and ports; storage: the essay lands in the tree as a file - chapter 7\'s ground.',
            'Hence input is the keystroke (ch.2), process is the write request the OS manages (ch.5 on ch.4\'s machinery), output is the bytes reaching the drive (ch.4), and storage is the essay filed in the tree (ch.7) - and tomorrow\'s reopening makes it input again.',
          ], answer: 'input the keystroke (ch.2); process the write request under the OS (ch.5 on ch.4); output the bytes to the drive (ch.4); storage the file in the tree (ch.7)', figures: [
            { caption: 'The I-P-O-S round trip for saving an essay: four stations on one closed loop, each marked with the chapter that owns its machinery - and the return arrow showing storage feeding the next input.', svg: cf83IposSvg() },
          ] },
          { q: 'Match each door of the corridor to its feeding chapter or lesson: Operating Systems, Database Management Systems, Cybersecurity, Cryptography, the AI family.', solution: [
            'Take the doors one at a time and ask which ground of this book stands at each threshold.',
            'So, Operating Systems is fed by the manager layer of ch.5 and the files of ch.7; Database Management Systems is fed by ch.7\'s data files.',
            'Now, Cybersecurity is fed by ch.7\'s protection census and lesson 8.1\'s habits; Cryptography is fed by 8.1\'s key-and-ciphertext meeting.',
            'And, the AI family is fed by lesson 8.2\'s honest register.',
            'Hence Operating Systems is fed by ch.5 + ch.7, Database Management Systems by ch.7, Cybersecurity by ch.7 + lesson 8.1, Cryptography by lesson 8.1, and the AI family by lesson 8.2.',
          ], answer: 'Operating Systems: ch.5 + ch.7; Database Management Systems: ch.7; Cybersecurity: ch.7 + 8.1; Cryptography: 8.1; the AI family: 8.2' },
          { q: 'Chapter 7 counted 8 families holding 37 extensions, yet the honesty footnote says the census names 36 distinct formats. Make the two numbers agree.', solution: [
            'Take the two numbers as stated: 37 extensions in the census, 36 distinct formats in the footnote.',
            'So, look for the duplicate: .jpg and .jpeg are two spellings of the one JPEG format - the camera\'s three-letter limit and the wider world\'s four-letter name, naming the very same thing.',
            'Now, the reconciliation: 37 extensions minus the one duplicated format gives $37 - 1 = 36$ distinct formats.',
            'Hence the census holds: 8 families, 37 extensions, 36 distinct formats - the difference is the one format wearing two spellings.',
          ], answer: '37 extensions name 36 formats, because .jpg and .jpeg are two spellings of one format' },
        ],
      },
      {
        level: 'L2',
        questions: [
          { q: 'Byte arithmetic at the bench: (a) turn a 4 MB/s plan into megabits per second; (b) turn a 100 Mbps plan into megabytes per second; (c) say which direction of quotation the seller prefers, and why.', solution: [
            'Take the law first: one byte is 8 bits, so bytes per second become bits per second by multiplying by 8.',
            'So, (a): $4 \\times 8 = 32$ - the plan is a 32 Mbps plan, the rate witness of stop 6.',
            'Now, (b): the conversion runs the other way, dividing: $100/8 = 12.5$ MB/s at the theoretical best.',
            'And, (c): the seller quotes bits per second because the number is eight times bigger - 32 sounds faster than 4, and 100 sounds faster than 12.5.',
            'Hence the plan is 32 Mbps, the 100 Mbps plan is at best 12.5 MB/s, and the seller quotes bits because the bigger number sells.',
          ], answer: '(a) 32 Mbps; (b) 12.5 MB/s; (c) sellers quote bits - the number is eight times bigger' },
          { q: 'Climb the 1024 rung: write the four rungs of the binary ladder in bytes, and work out the gap each one opens over its decimal name.', solution: [
            'Take the ladder one rung at a time, multiplying by 1024 - not 1000 - at each step.',
            'So, rung one: $2^{10} = 1{,}024$ bytes, standing $(1024 - 1000)/1024 = 2.34$ per cent over the decimal kB.',
            'Now, rung two: $2^{20} = 1{,}048{,}576$ bytes, 4.63 per cent over the MB; rung three: $2^{30} = 1{,}073{,}741{,}824$ bytes, 6.87 per cent over the GB.',
            'And, rung four: $2^{40} = 1{,}099{,}511{,}627{,}776$ bytes, 9.05 per cent over the TB - the gap widens because 1024 out-multiplies 1000 on every rung.',
            'Hence the rungs read 1,024 / 1,048,576 / 1,073,741,824 / 1,099,511,627,776 bytes, and the gaps run 2.34, 4.63, 6.87 and 9.05 per cent - widening on every rung.',
          ], answer: '1,024 / 1,048,576 / 1,073,741,824 / 1,099,511,627,776 bytes; gaps 2.34, 4.63, 6.87 and 9.05 per cent', figures: [
            { caption: 'The 1024 rung as four bars on a logarithmic scale, each labelled with its power, its byte count and its gap over the decimal name - the widening gap is the decimal ladder\'s compounding white lie.', svg: cf83LadderSvg() },
          ] },
          { q: 'The entropy bench: using log2 26 = 4.7004 and log2 62 = 5.9542, work out the entropy of (a) 8 lowercase, (b) 8 full-mix, (c) 12 lowercase, (d) 16 lowercase, (e) 16 full-mix, (f) 20 lowercase characters - then state the verdict with numbers.', solution: [
            'Take the law: $E = L \\log_2 N$, one multiplication per row.',
            'So, the 8-character rows: $8 \\times 4.7004 = 37.60$ bits lowercase, $8 \\times 5.9542 = 47.63$ bits full-mix.',
            'Now, the longer rows: $12 \\times 4.7004 = 56.41$, $16 \\times 4.7004 = 75.21$, $16 \\times 5.9542 = 95.27$, and $20 \\times 4.7004 = 94.01$ bits.',
            'And, the verdict: doubling length (8 to 16) added 37.61 bits to the lowercase row, while doubling the alphabet\'s richness at 8 characters added only 10.03.',
            'Hence the rows read 37.60, 47.63, 56.41, 75.21, 95.27 and 94.01 bits, and the verdict follows: 16 lowercase at 75.21 beats 8 full-mix at 47.63 - length beats complexity.',
          ], answer: '37.60, 47.63, 56.41, 75.21, 95.27 and 94.01 bits; 16 lowercase (75.21) beats 8 full-mix (47.63) - length beats complexity' },
          { q: 'The magic-number census: a folder holds photo.png, holiday.jpg, report.pdf and songs.zip. Write the leading bytes each file should carry if it is well formed, and say what the first byte of the PNG proves about ASCII.', solution: [
            'Take each file to its signature - the fixed head its format writes.',
            'So, photo.png begins 89 50 4E 47, holiday.jpg begins FF D8 FF, and report.pdf begins 25 50 44 46 - the characters % P D F.',
            'Now, songs.zip begins 50 4B - the letters P K, the head the zipped office formats share.',
            'And, the PNG\'s first byte: 89 in hexadecimal is 137 in decimal, and 137 is greater than 127 - beyond the ceiling of ASCII\'s 7-bit, 128-code census.',
            'Hence photo.png opens 89 50 4E 47, holiday.jpg FF D8 FF, report.pdf 25 50 44 46 and songs.zip 50 4B - and the PNG head byte 137 stands beyond ASCII\'s 128-code ceiling, so no renaming can hide what the file is.',
          ], answer: 'photo.png: 89 50 4E 47; holiday.jpg: FF D8 FF; report.pdf: 25 50 44 46; songs.zip: 50 4B - and PNG\'s first byte, 137, stands beyond ASCII\'s 128-code ceiling' },
          { q: 'Map each curiosity to its door, naming the feeding chapter first: (a) "I want to build the gates that add two bits"; (b) "how does the OS decide which program opens an .odt?"; (c) "where does my uploaded photo actually travel?"; (d) "how would a scrambler keep my notes secret?".', solution: [
            'Take each curiosity back to the stop of the map that lit it - the feeding chapter names the door.',
            'So, (a) burns to build with bits - chapter 3\'s ground, and the door is Digital Logic Design.',
            'Now, (b) asks who chooses the program for an extension - chapters 5 and 7\'s ground, and the door is Operating Systems.',
            'And, (c) follows the upload - chapter 6\'s ground, the door is Computer Networks; (d) wants the machinery of secrets - lesson 8.1\'s meeting, and the door is Cryptography.',
            'Hence (a) Digital Logic Design, (b) Operating Systems, (c) Computer Networks and (d) Cryptography - each door found by naming the feeding chapter first.',
          ], answer: '(a) Digital Logic Design; (b) Operating Systems; (c) Computer Networks; (d) Cryptography', figures: [
            { caption: 'The door-choice flow for the four curiosities: each curiosity card on the left, a computed arrow to the door its feeding chapter equips - name the chapter first, and the door is never a guess.', svg: cf83DoorFlowSvg() },
          ] },
        ],
      },
      {
        level: 'L3',
        questions: [
          { q: 'Draw or describe the chapter-to-door wiring of the corridor: which chapters feed which doors, how many feed arrows does the corridor carry in all, and which chapter is the busiest feeder?', solution: [
            'Take the doors in corridor order and list their feeders: DLD is fed by ch.3; COA and Assembly by ch.4; Operating Systems by ch.5 and ch.7.',
            'So, continue the listing: Database Management Systems by ch.7; Computer Networks by ch.6; Cybersecurity by ch.7 and 8.1\'s ground; Cryptography and the AI family by 8.1 and 8.2 - the lessons of ch.8.',
            'Now, count the arrows: $1 + 1 + 1 + 2 + 1 + 1 + 2 + 1 + 1 = 11$ feed arrows in the corridor, and the maths shelf takes one more from ch.3.',
            'And, the busiest feeder: ch.7 feeds three doors - Operating Systems, Database Management Systems and Cybersecurity - because files touch everything.',
            'Hence the corridor carries 11 feed arrows, and ch.7 is the busiest feeder with 3 doors - Operating Systems, Database Management Systems and Cybersecurity.',
          ], answer: '11 feed arrows; ch.7 is the busiest feeder, with 3 doors (Operating Systems, Database Management Systems, Cybersecurity)', figures: [
            { caption: 'The chapter-to-door wiring: eight chapter chips wired to nine door chips by eleven computed feed arrows - chapter 7\'s three arrows make it the corridor\'s busiest feeder, and the maths shelf takes one more from chapter 3.', svg: cf83WiringSvg() },
          ] },
          { q: 'Spot the intruder - honestly labelled: four of these five statements were carried by this book; one is a plausible fact this book never taught. (a) one hex digit carries 4 bits; (b) $2^{10} = 1024$; (c) the smallest machine instructions occupy a single byte; (d) the pinned tree holds 5 files in 6 folders; (e) the malware census counts 6. Name the intruder and say where its home is.', solution: [
            'Take each statement to its chapter: (a) is chapter 3\'s hex fit, taught and re-derived at the bench this lesson.',
            'So, (b) is the 1024 rung - chapter 3\'s ladder, priced again in chapter 7; (d) is the pinned /home/mira tree of chapter 7; (e) is the malware census of chapter 7, carried into 8.1.',
            'Now, (c): instruction sizes - the lengths of the processor\'s own commands - were never taught in this book; chapter 4 named the processor and its registers, but never measured an instruction.',
            'And, the honesty: (c) is true in the world, and it is exactly the kind of fact a finishing reader half-believes the book said - but its home is a doorstep door.',
            'Hence the intruder is (c) - true, plausible, and never taught here; its home is the Assembly and Microprocessors door, where instruction encoding is the opening ground.',
          ], answer: '(c) is the intruder - true in the world, never taught in this book; its home is the Assembly and Microprocessors door' },
          { q: 'Complete the vertical slice for a different artefact - a song: a 180-second track at CD quality (44,100 samples a second, 2 bytes a sample, 2 channels) is compressed to MP3 at 128 kbps and uploaded on the 32 Mbps line. Compute the raw rate, the raw size, the MP3 size, the compression ratio and the upload time.', solution: [
            'Take the raw rate first: $44{,}100 \\times 2 \\times 2 = 176{,}400$ bytes a second - samples, bytes a sample, channels.',
            'So, the 180-second track raw: $176{,}400 \\times 180 = 31{,}752{,}000$ bytes, which is $31{,}752{,}000 / 1{,}048{,}576 = 30.28$ MiB on the binary ladder.',
            'Now, the MP3: 128 kbps is $128{,}000/8 = 16{,}000$ bytes a second, so 180 seconds cost $16{,}000 \\times 180 = 2{,}880{,}000$ bytes - 2.75 MiB, a ratio of about 11 to 1, lossy.',
            'And, the upload: $2{,}880{,}000 \\times 8 = 23{,}040{,}000$ bits, which at 32 Mbps takes $23{,}040{,}000 / 32{,}000{,}000 = 0.72$ seconds.',
            'Hence the song slice reads 176,400 bytes a second, 31,752,000 raw bytes, 2,880,000 bytes as MP3 (2.75 MiB), about 11 to 1, and 0.72 seconds on the 32 Mbps line - the same eight stops the photo visited.',
          ], answer: 'raw rate 176,400 B/s; raw size 31,752,000 bytes; MP3 2,880,000 bytes (2.75 MiB); ratio about 11 to 1; upload 0.72 s', figures: [
            { caption: 'The song slice: the vertical slice run on a second artefact - the raw rate, the 180-second track, the MP3 at 128 kbps and the upload line, each card carrying the arithmetic of its leg.', svg: cf83SongSvg() },
          ] },
          { q: 'Exam-style, our own wording (banking computer-awareness pattern, end-of-book mixed revision): (a) state the information processing cycle; (b) how many bits in one byte; (c) what is the ASCII census; (d) state the 3-2-1 backup rule; (e) name the registry\'s next CS book after this one.', solution: [
            'Take the five asks one at a time, each from its stop of the map.',
            'So, (a) the cycle of chapter 1: input, process, output, storage - I-P-O-S, with stored results re-entering as input.',
            'Now, (b) one byte is 8 bits - the conversion behind every rate and size question; (c) ASCII\'s 7 bits give $2^7 = 128$ codes.',
            'And, (d) the rule of chapter 7: 3 copies of the data, on 2 media, with 1 offsite; (e) the registry names Digital Logic Design as the next book.',
            'Hence the answers run: input, process, output, storage; one byte is 8 bits; ASCII owns 128 codes; 3 copies on 2 media with 1 offsite; and Digital Logic Design stands next in the registry order.',
          ], answer: 'input, process, output, storage; 8 bits; 128 codes; 3 copies, 2 media, 1 offsite; Digital Logic Design' },
          { q: 'Order the reader\'s three honest paths, defend the ordering, and say what each path is called in this lesson\'s register.', solution: [
            'Take the three paths as the lesson named them: the registry order, the interest-led path, the exam-led path.',
            'So, the registry order comes first - the default, because it is the only ordering with no structural gaps: the hardware spine stands under the software arc.',
            'Now, the interest-led path is the fuel: no reader finishes a shelf on discipline alone, and curiosity earned at a stop of the map should be spent at its door.',
            'And, the exam-led path is the checkpoint, not the route: examinations reward this book\'s ground, so use their syllabi to audit yourself, never to choose your education.',
            'Hence the order stands: the registry order as the default, the interest-led path as the fuel, and the exam-led path as the checkpoint - in that order of authority.',
          ], answer: '(i) the registry order - the default; (ii) the interest-led path - the fuel; (iii) the exam-led path - the checkpoint' },
        ],
      },
    ] },
  ],
}

/* part-cf8R - lesson 8.R 'Unit 8 Completion Review' (the book-closing review).
   Harvest numbers carried VERBATIM from the three content seats (8.1-8.3)
   and from the seven chapters behind them; the review invents no numbers,
   it restates the chapter - and the whole book - at bench speed (every value
   below was re-derived in v-cf8R.ts before this prose was written).
   Helpers prefixed cf8R so the four chapter parts never collide. */

/* palette (vivid set; never blue/indigo) */
const c8R = {
  struct: '#2563eb', ink: '#1e293b', mid: '#64748b', teal: '#059669',
  tealInk: '#334155', conn: '#d97706', accent: '#7c3aed', warn: '#dc2626',
  panelA: '#e2e8f0', panelB: '#e2e8f0', faint: '#94a3b8', white: '#ffffff',
  paper: '#ffffff',
}
const f8R = 'ui-sans-serif, system-ui, sans-serif'

/* ---------- SVG fragment helpers (all geometry computed) ---------- */
function cf8REsc(s: string): string {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
}
function cf8RT(x: number, y: number, s: string, size: number, fill: string, anchor: string, weight = '400'): string {
  return `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${x}" y="${y}" font-family="${f8R}" font-size="${size}" fill="${fill}" text-anchor="${anchor}" font-weight="${weight}">${cf8REsc(s)}</text>`
}
function cf8RBox(x: number, y: number, w: number, h: number, fill: string, stroke: string, rx = 8): string {
  return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}" stroke="${stroke}" stroke-width="1.5"/>`
}
function cf8RLine(x1: number, y1: number, x2: number, y2: number, stroke: string, w = 1.5): string {
  return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${stroke}" stroke-width="${w}"/>`
}
function cf8RArrow(x1: number, y1: number, x2: number, y2: number, stroke: string): string {
  const a = Math.atan2(y2 - y1, x2 - x1)
  const h = 7
  const p1x = x2 - h * Math.cos(a - 0.45), p1y = y2 - h * Math.sin(a - 0.45)
  const p2x = x2 - h * Math.cos(a + 0.45), p2y = y2 - h * Math.sin(a + 0.45)
  return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${stroke}" stroke-width="2"/>` +
    `<polygon points="${x2},${y2} ${p1x.toFixed(1)},${p1y.toFixed(1)} ${p2x.toFixed(1)},${p2y.toFixed(1)}" fill="${stroke}"/>`
}

/* ---------- FIG A (body): THE CHAPTER IN ONE MAP - four quadrants ---------- */
function cf8RMapSvg(): string {
  const W = 960, H = 680
  const quads = [
    {
      x: 24, y: 72, head: '8.1  Security Basics for Every User', hf: c8R.panelA, hs: c8R.conn, hi: c8R.accent,
      lines: [
        'the arrival vectors: phishing is social',
        'engineering as a trustworthy-looking message;',
        'APWG 2024: 3,763,576 attacks in four quarters;',
        'Q2 2025: 1,130,393, up 13% on Q1 2025',
        'the censuses: 5 red flags, 3 factor kinds,',
        '4 defence rings, 5 safe habits',
        'the attack-time ladder: 500 s / 30.3 h /',
        '109 s / 691 years / 755 million years;',
        'the ~66-bit bar; 3-2-1 the ransomware answer',
      ],
      chip: 'CENSUS: 5 flags - 3 factors - 4 rings - 5 habits - 5 ladder rungs',
    },
    {
      x: 492, y: 72, head: '8.2  The Computer in Society', hf: c8R.faint, hs: c8R.teal, hi: c8R.tealInk,
      lines: [
        'the divide 2025: 6B online, 2.2B offline;',
        '2024: 5.5B online (68%), 2.6B offline',
        'the gaps: 93 vs 27 = 66 points; 84 vs 4 =',
        '80 points; ~8x the mobile data; 5G at 55%',
        'work by 2030: 170M created, 92M displaced,',
        'net +78M; churn 22%; ratio ~1.85',
        'AI ladder 1950 / 1956 / 1966 / 1997 / 2017 /',
        '2022; four limits named honestly',
        'e-waste: 62 Mt, 22.3% = 13.8 Mt, 82 Mt by 2030',
      ],
      chip: 'CENSUS: 4 registers, 6 milestones, 4 AI limits, 62 Mt',
    },
    {
      x: 24, y: 366, head: '8.3  The Whole-Machine Map', hf: c8R.panelB, hs: c8R.struct, hi: c8R.ink,
      lines: [
        'the 8-stop map: one stop per chapter,',
        'I-P-O-S the spine at the top',
        'the vertical slice: one photo through all',
        'eight stops, camera card to cloud',
        'the 9-door corridor plus the maths door;',
        'the shelf holds 44 planned books',
        'three honest paths: registry order,',
        'interest-led, exam-led',
      ],
      chip: 'CENSUS: 8 stops - 9 doors + maths door - 3 paths - 44 books',
    },
    {
      x: 492, y: 366, head: '8.R  Unit 8 Completion Review', hf: c8R.panelB, hs: c8R.ink, hi: c8R.ink,
      lines: [
        'the census re-run at bench speed:',
        'chapter map -> key families ->',
        'the book retrospective: 8 chapters,',
        '38 lessons = 4+4+9+5+4+4+4+4',
        'the mixed bench of fifteen questions',
        'across 8.1 / 8.2 / 8.3, graded L1-L4',
        'the whole-book exam corner, honestly',
        'labelled; the terms bank of ten',
      ],
      chip: 'CENSUS: 5 families - 15 bench questions - 10 terms - 8 chapters',
    },
  ]
  const QW = 444, QH = 270, HEAD_H = 32, LINE_H = 17
  let s = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="Chapter map of unit 8 as four quadrants: 8.1 security basics with the APWG register, the red-flag and factor censuses and the attack-time ladder; 8.2 the computer in society with the divide rows, the jobs triangle, the AI milestone ladder and the e-waste register; 8.3 the whole-machine map with its eight stops, the nine doors and the three reader paths; and 8.R this completion review with the book census and the mixed bench of fifteen questions.">`
  s += `<rect x="0" y="0" width="${W}" height="${H}" fill="${c8R.paper}"/>`
  s += cf8RT(W / 2, 30, 'THE CHAPTER IN ONE MAP: THE SYNTHESIS AND THE DOORSTEP', 17, c8R.ink, 'middle', '700')
  s += cf8RT(W / 2, 52, 'four quadrants - 8.1 the steward, 8.2 the honest register, 8.3 the map and the doors, 8.R this review', 11.5, c8R.tealInk, 'middle')
  quads.forEach((q) => {
    s += cf8RBox(q.x, q.y, QW, QH, c8R.white, q.hs, 10)
    s += `<path d="M ${q.x} ${q.y + 10} q 10 -10 20 -10 h ${QW - 40} q 10 0 20 10 v 22 h -${QW} z" fill="${q.hf}" stroke="none"/>`
    s += cf8RT(q.x + QW / 2, q.y + 22, q.head, 13, q.hi, 'middle', '700')
    q.lines.forEach((ln, i) => {
      s += cf8RT(q.x + QW / 2, q.y + 58 + i * LINE_H, ln, 11, c8R.ink, 'middle')
    })
    s += cf8RBox(q.x + 12, q.y + QH - 42, QW - 24, 28, q.hf, q.hs, 6)
    s += cf8RT(q.x + QW / 2, q.y + QH - 23, q.chip, 10, q.hi, 'middle', '700')
  })
  /* the teaching-chain arrows through the gutters */
  s += cf8RArrow(470, 207, 490, 207, c8R.accent)
  s += cf8RArrow(246, 344, 246, 364, c8R.accent)
  s += cf8RArrow(714, 344, 714, 364, c8R.tealInk)
  s += cf8RArrow(470, 501, 490, 501, c8R.struct)
  s += '</svg>'
  return s
}

/* ---------- FIG B (body, THE CLOSING FIGURE): THE BOOK IN ONE MAP ---------- */
function cf8RBookSvg(): string {
  const W = 960, H = 772
  const chapters: { n: number; title: string; lessons: number; wit: string }[] = [
    { n: 1, title: 'The Computing Machine', lessons: 4, wit: 'the I-P-O-S cycle - input, process, output, storage; the loop every later chapter walked' },
    { n: 2, title: 'Interacting with Your Computer', lessons: 4, wit: 'the I/O census - the devices, the usability instincts, the assistive ones the same census names' },
    { n: 3, title: 'Data Representation: a First Meeting', lessons: 9, wit: 'hex digit = 4 bits, two = one byte; ASCII 7-bit = 128 codes; the base-conversion ladders' },
    { n: 4, title: 'Inside the Box', lessons: 5, wit: 'the box census - motherboard, processor, the memory hierarchy, buses, ports, the clock' },
    { n: 5, title: 'Software Families', lessons: 4, wit: 'system vs application; the OS as the manager layer; licensing honestly' },
    { n: 6, title: 'Connecting Computers', lessons: 4, wit: 'the internet as a network of networks; the byte-vs-bit witness: 4 x 8 = 32 Mbps' },
    { n: 7, title: 'Files and Your Digital Space', lessons: 4, wit: '8 format families, 37 extensions; the 5+6 tree; the 1024 rung; 3-2-1; malware 6; entropy' },
    { n: 8, title: 'The Synthesis and the Doorstep', lessons: 4, wit: 'the steward: the habits of 8.1 + the honest register of 8.2; the 8-stop map + the 9 doors' },
  ]
  const Y0 = 106, RH = 64, GAP = 10
  let running = 0
  let s = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="The book in one map: the eight chapters of this book as a ladder of eight rungs, from The Computing Machine to The Synthesis and the Doorstep, each rung carrying its chapter number, its verbatim title, its lesson count of four or nine or five, and its one carried witness, with the I-P-O-S spine above and the closing census strip below reading four plus four plus nine plus five plus four plus four plus four plus four equals thirty-eight written lessons.">`
  s += `<rect x="0" y="0" width="${W}" height="${H}" fill="${c8R.paper}"/>`
  s += cf8RT(W / 2, 30, 'THE BOOK IN ONE MAP: EIGHT CHAPTERS, THIRTY-EIGHT LESSONS', 16, c8R.ink, 'middle', '700')
  s += cf8RT(W / 2, 52, 'one rung per chapter, one carried witness per rung - the ladder this book climbed, closed by this review', 11, c8R.tealInk, 'middle')
  s += cf8RBox(24, 66, 912, 28, c8R.faint, c8R.teal, 6)
  s += cf8RT(480, 85, 'THE SPINE: I-P-O-S - INPUT, PROCESS, OUTPUT, STORAGE - EVERY CHAPTER WALKED THE LOOP ONCE MORE', 11.5, c8R.tealInk, 'middle', '700')
  chapters.forEach((ch, i) => {
    const ry = Y0 + i * (RH + GAP)
    running += ch.lessons
    const stroke = i === 7 ? c8R.ink : (i % 2 === 0 ? c8R.conn : c8R.teal)
    const fill = i === 7 ? c8R.panelB : c8R.white
    s += cf8RBox(24, ry, 912, RH, fill, stroke, 8)
    s += cf8RBox(34, ry + 10, 58, 44, i === 7 ? c8R.ink : stroke, i === 7 ? c8R.ink : stroke, 6)
    s += cf8RT(63, ry + 37, `CH ${ch.n}`, 12.5, c8R.white, 'middle', '700')
    s += cf8RT(106, ry + 27, ch.title, 13, c8R.ink, 'start', '700')
    s += cf8RT(106, ry + 50, ch.wit, 10.5, c8R.tealInk, 'start')
    s += cf8RBox(816, ry + 9, 108, 22, c8R.panelA, c8R.conn, 5)
    s += cf8RT(870, ry + 24, `+${ch.lessons} lessons`, 10.5, c8R.accent, 'middle', '700')
    s += cf8RT(870, ry + 50, `running total ${running}`, 9.5, c8R.ink, 'middle')
  })
  s += cf8RBox(24, 700, 912, 58, c8R.panelB, c8R.ink, 8)
  s += cf8RT(480, 722, '4 + 4 + 9 + 5 + 4 + 4 + 4 + 4 = 38 WRITTEN LESSONS - THE FIRST BOOK OF THE CS SHELF CLOSES', 12.5, c8R.ink, 'middle', '700')
  s += cf8RT(480, 744, 'the shelf keeps 44 planned books - the next door in registry order is Digital Logic Design', 10.5, c8R.tealInk, 'middle')
  s += '</svg>'
  return s
}

/* ---------- FIG C (body): THE FIVE KEY FAMILIES - a strip map ---------- */
function cf8RFamSvg(): string {
  const W = 960, H = 430
  const fams = [
    {
      head: 'THE SECURITY FAMILY', hf: c8R.panelA, hs: c8R.conn, hi: c8R.accent,
      lines: ['5 red flags,', '3 factor kinds,', '4 defence rings', 'the attack-time', 'ladder, 5 rungs', 'the ~66-bit bar', 'APWG 3,763,576', 'attacks in 2024', 'Q2 2025: +13%', '3-2-1 backup'],
    },
    {
      head: 'THE SOCIETY FAMILY', hf: c8R.faint, hs: c8R.teal, hi: c8R.tealInk,
      lines: ['4 registers:', 'divide, work,', 'AI, e-waste', '6B / 2.2B in 2025', '93 vs 27 = 66 pts', '84 vs 4 = 80 pts', '170 / 92 / net 78', 'churn 22%, 1.85', '62 Mt, 7.8 kg', '82 Mt by 2030'],
    },
    {
      head: 'THE HONESTY FAMILY', hf: c8R.white, hs: c8R.warn, hi: c8R.warn,
      lines: ['4 AI limits:', 'hallucination,', 'training-data', 'cutoff, bias,', 'no guaranteed', 'understanding', 'estimate-labelling:', 'the 100M users', 'figure is a UBS', 'estimate; rates', 'are illustrative'],
    },
    {
      head: 'THE SYNTHESIS FAMILY', hf: c8R.panelB, hs: c8R.struct, hi: c8R.ink,
      lines: ['8 stops, one per', 'chapter', 'I-P-O-S the spine', '9 CS doors +', 'the maths door', '44 shelf books', '3 reader paths', 'one photo = all', 'eight stops'],
    },
    {
      head: 'THE CARRIED FAMILY', hf: c8R.white, hs: c8R.ink, hi: c8R.ink,
      lines: ['8 bits = a byte', 'the 1024 rung', '8 families /', '37 extensions', 'the 5+6 tree', '3-2-1', 'malware census 6', 'entropy rows', 'magic numbers'],
    },
  ]
  const PW = 176, PH = 268, GAPX = 14, X0 = 12, PY = 76, LINE_H = 16.5
  let s = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="The five key families of the chapter as a strip of five panels: the security family with five red flags, three factor kinds and four defence rings; the society family with its four registers; the honesty family with the four AI limits and estimate-labelling; the synthesis family with the eight stops, nine doors and forty-four shelf books; and the carried family with the witnesses the map re-derives from earlier chapters.">`
  s += `<rect x="0" y="0" width="${W}" height="${H}" fill="${c8R.paper}"/>`
  s += cf8RT(W / 2, 30, 'THE FIVE KEY FAMILIES OF THE CHAPTER', 16, c8R.ink, 'middle', '700')
  s += cf8RT(W / 2, 52, 'hear the clue, reach for the family, quote the witness - the drill the bench will run', 11, c8R.tealInk, 'middle')
  fams.forEach((fam, i) => {
    const px = X0 + i * (PW + GAPX)
    s += cf8RBox(px, PY, PW, PH, c8R.white, fam.hs, 10)
    s += cf8RBox(px + 6, PY + 8, PW - 12, 26, fam.hf, fam.hs, 6)
    s += cf8RT(px + PW / 2, PY + 26, fam.head, 11, fam.hi, 'middle', '700')
    fam.lines.forEach((ln, j) => {
      s += cf8RT(px + PW / 2, PY + 54 + j * LINE_H, ln, 10.5, c8R.ink, 'middle')
    })
  })
  s += cf8RBox(12, 364, 936, 50, c8R.panelB, c8R.ink, 8)
  s += cf8RT(480, 385, 'the drill: a bench clue names its family - a number without its family is a rumour, not a fact', 11, c8R.ink, 'middle', '700')
  s += cf8RT(480, 404, 'five families, five censuses - the bench of section eight quotes them all', 10, c8R.tealInk, 'middle')
  s += '</svg>'
  return s
}

/* ---------- solution figure S1: the ~66-bit bar against the entropy rows ---------- */
function cf8RBarSvg(): string {
  const W = 760, H = 348
  const X0 = 100, X1 = 720, B0 = 40, B1 = 100
  const X = (bits: number): number => X0 + ((bits - B0) / (B1 - B0)) * (X1 - X0)
  const rows = [
    { label: '8 full-mix', bits: 47.63, res: 'falls' },
    { label: '12 lowercase', bits: 56.41, res: 'falls' },
    { label: '12 full-mix', bits: 71.45, res: 'clears' },
    { label: '16 lowercase', bits: 75.21, res: 'clears' },
    { label: '20 lowercase', bits: 94.01, res: 'clears' },
    { label: '16 full-mix', bits: 95.27, res: 'clears' },
  ]
  const Y0 = 100, RH = 36
  let s = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="The sixty-six-bit bar drawn against the six pinned entropy rows: 47.63 and 56.41 bits fall below the bar an offline year of guessing cannot cross, while 71.45, 75.21, 94.01 and 95.27 bits clear it, each row drawn as a bar on a scale from 40 to 100 bits.">`
  s += `<rect x="0" y="0" width="${W}" height="${H}" fill="${c8R.paper}"/>`
  s += cf8RT(W / 2, 28, 'THE 66-BIT BAR AGAINST THE ENTROPY ROWS', 14, c8R.ink, 'middle', '700')
  s += cf8RT(W / 2, 50, 'an attacker at 10¹² guesses per second, running a full year, expects half of a 2⁶⁶ space', 10.5, c8R.tealInk, 'middle')
  /* the bar itself */
  const barX = X(66)
  s += cf8RLine(barX, 84, barX, 318, c8R.warn, 2)
  s += cf8RT(barX, 78, 'the ~66-bit bar', 10.5, c8R.warn, 'middle', '700')
  rows.forEach((r, i) => {
    const ry = Y0 + i * RH
    const bx = X(r.bits)
    s += cf8RT(16, ry + 22, r.label, 10.5, c8R.ink, 'start')
    s += cf8RBox(X0, ry + 8, bx - X0, 14, r.res === 'falls' ? c8R.panelA : c8R.struct, r.res === 'falls' ? c8R.warn : c8R.struct, 3)
    const vtxt = `${r.bits.toFixed(2)} ${r.res}`
    const vw = vtxt.length * 10 * 0.62
    const vx = Math.min(bx + 6, W - 10 - vw)
    s += cf8RT(vx, ry + 34, vtxt, 10, r.res === 'falls' ? c8R.warn : c8R.tealInk, 'start', '700')
  })
  /* the bits axis */
  s += cf8RLine(X0, 322, X1, 322, c8R.ink, 1)
  for (let b = 40; b <= 100; b += 10) {
    const tx = X(b)
    s += cf8RLine(tx, 322, tx, 328, c8R.ink, 1)
    s += cf8RT(tx, 340, b === 100 ? '100 bits' : `${b}`, 9.5, c8R.ink, 'middle')
  }
  s += '</svg>'
  return s
}

/* ---------- solution figure S2: the book-census verification strip ---------- */
function cf8RCensusSvg(): string {
  const W = 760, H = 290
  const counts = [4, 4, 9, 5, 4, 4, 4, 4]
  const BW = 80, GAPX = 8, X0 = 32, BY = 84, BH = 76
  let running = 0
  let s = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="The book census verified brick by brick: eight blocks labelled chapter one to chapter eight carrying the lesson counts four, four, nine, five, four, four, four and four, with the running totals four, eight, seventeen, twenty-two, twenty-six, thirty, thirty-four and thirty-eight underneath, closing at thirty-eight written lessons.">`
  s += `<rect x="0" y="0" width="${W}" height="${H}" fill="${c8R.paper}"/>`
  s += cf8RT(W / 2, 28, 'THE BOOK CENSUS, VERIFIED BRICK BY BRICK', 14, c8R.ink, 'middle', '700')
  s += cf8RT(W / 2, 50, 'eight chapters, running totals underneath - the drumbeat ends at thirty-eight', 10.5, c8R.tealInk, 'middle')
  counts.forEach((n, i) => {
    running += n
    const bx = X0 + i * (BW + GAPX)
    const hot = n !== 4
    s += cf8RBox(bx, BY, BW, BH, hot ? c8R.panelA : c8R.white, hot ? c8R.conn : c8R.teal, 8)
    s += cf8RT(bx + BW / 2, BY + 22, `CH ${i + 1}`, 10.5, hot ? c8R.accent : c8R.tealInk, 'middle', '700')
    s += cf8RT(bx + BW / 2, BY + 52, `${n}`, 17, hot ? c8R.accent : c8R.ink, 'middle', '700')
    s += cf8RT(bx + BW / 2, 180, `total ${running}`, 9.5, c8R.ink, 'middle')
    if (i < counts.length - 1) s += cf8RArrow(bx + BW + 1, 122, bx + BW + GAPX - 1, 122, c8R.accent)
  })
  s += cf8RT(W / 2, 222, '4 + 4 + 9 + 5 + 4 + 4 + 4 + 4 = 38 WRITTEN LESSONS', 12.5, c8R.ink, 'middle', '700')
  s += cf8RT(W / 2, 250, 'chapter 3 breaks the run with nine lessons and chapter 4 with five - every other chapter shipped four', 10.5, c8R.tealInk, 'middle')
  s += cf8RT(W / 2, 272, 'and this chapter ships as 3 lessons + 1 review = 4 seats', 10, c8R.ink, 'middle')
  s += '</svg>'
  return s
}

/* ---------- solution figure S3: the mixed-chapter journey board ---------- */
function cf8RJourneySvg(): string {
  const W = 760, H = 330
  let s = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="The photo priced at two stops of the whole-machine map: at the bits stop, twelve megapixels at three bytes per pixel give thirty-six million bytes, which is thirty-six decimal megabytes or thirty-four point three three mebibytes; at the network stop, the rate witness of four times eight equals thirty-two megabits per second is four megabytes per second, so the upload takes nine seconds.">`
  s += `<rect x="0" y="0" width="${W}" height="${H}" fill="${c8R.paper}"/>`
  s += cf8RT(W / 2, 28, 'THE PHOTO PRICED AT TWO STOPS', 14, c8R.ink, 'middle', '700')
  s += cf8RT(W / 2, 50, 'one artefact, two chapters, one arithmetic - the vertical slice made numeric', 10.5, c8R.tealInk, 'middle')
  /* the bits panel */
  s += cf8RBox(24, 76, 340, 170, c8R.white, c8R.teal, 10)
  s += cf8RBox(24, 76, 340, 30, c8R.faint, c8R.teal, 10)
  s += cf8RT(194, 97, 'STOP 3 - THE BITS (CH 3)', 12, c8R.tealInk, 'middle', '700')
  const bitsLines = ['12 megapixels x 3 bytes', 'per pixel (RGB)', '= 36,000,000 bytes', '= 36 MB (decimal)', '= 34.33 MiB (binary)']
  bitsLines.forEach((ln, i) => { s += cf8RT(44, 130 + i * 20, ln, 11, c8R.ink, 'start') })
  /* the network panel */
  s += cf8RBox(396, 76, 340, 170, c8R.white, c8R.conn, 10)
  s += cf8RBox(396, 76, 340, 30, c8R.panelA, c8R.conn, 10)
  s += cf8RT(566, 97, 'STOP 6 - THE NETWORK (CH 6)', 12, c8R.accent, 'middle', '700')
  const netLines = ['the rate witness:', '4 x 8 = 32 Mbps', '= 4 MB per second', '36 MB at 4 MB/s', '= 9 seconds of upload']
  netLines.forEach((ln, i) => { s += cf8RT(416, 130 + i * 20, ln, 11, c8R.ink, 'start') })
  s += cf8RArrow(366, 161, 392, 161, c8R.accent)
  s += cf8RBox(24, 262, 712, 46, c8R.panelB, c8R.ink, 8)
  s += cf8RT(380, 283, 'the photo crosses all eight stops before it sleeps in the cloud - the 3-2-1 offsite copy is chapter 7 ground', 10.5, c8R.ink, 'middle', '700')
  s += cf8RT(380, 301, 'the format and magic number it carries are chapter 7; the input device that caught it is chapter 2', 10, c8R.tealInk, 'middle')
  s += '</svg>'
  return s
}

/* ---------- solution figure S4: the attack-time ladder re-drawn (log scale) ---------- */
function cf8RLadderSvg(): string {
  const W = 760, H = 380
  const LX0 = 240, LX1 = 730, LOG0 = 1, LOG1 = 17
  const X = (secs: number): number => LX0 + ((Math.log10(secs) - LOG0) / (LOG1 - LOG0)) * (LX1 - LX0)
  const clampCx = (v: number, txt: string, fs: number): number => {
    const len = txt.length * fs * 0.62
    return Math.max(8 + len / 2, Math.min(v, W - 10 - len / 2))
  }
  const rungs = [
    { label: '4-digit PIN', secs: 500, time: '500 s = 8.3 min', rate: '10/s' },
    { label: '8-char full-mix', secs: 109170, time: '30.3 hours', rate: '10⁹/s' },
    { label: '8-char full-mix', secs: 109.17, time: '109 s', rate: '10¹²/s' },
    { label: '16 lowercase', secs: 2.1804e10, time: '691 years', rate: '10¹²/s' },
    { label: '16 full-mix', secs: 2.3836e16, time: '755 million years', rate: '10¹²/s' },
  ]
  const Y0 = 100, RH = 48
  let s = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="The attack-time ladder re-drawn to scale: five rungs placed by log ten of their seconds - the four-digit pin at five hundred seconds, the eight-character full mix at thirty point three hours at a billion guesses per second and one hundred and nine seconds at a trillion, sixteen lowercase at six hundred and ninety-one years, and sixteen full mix at seven hundred and fifty-five million years.">`
  s += `<rect x="0" y="0" width="${W}" height="${H}" fill="${c8R.paper}"/>`
  s += cf8RT(W / 2, 28, 'THE ATTACK-TIME LADDER, RE-DRAWN TO SCALE', 14, c8R.ink, 'middle', '700')
  s += cf8RT(W / 2, 50, 'each rung placed by log10 of its seconds, at its pinned rate - expected time is half the space', 10.5, c8R.tealInk, 'middle')
  rungs.forEach((r, i) => {
    const cy = Y0 + i * RH + 24
    s += cf8RLine(LX0, cy, LX1, cy, c8R.faint, 1)
    s += cf8RT(16, cy + 4, r.label, 10.5, c8R.ink, 'start')
    const dx = X(r.secs)
    s += `<circle cx="${dx.toFixed(1)}" cy="${cy}" r="6" fill="${c8R.accent}" stroke="${c8R.warn}" stroke-width="1.5"/>`
    s += cf8RT(clampCx(dx, r.time, 10.5), cy - 14, r.time, 10.5, c8R.warn, 'middle', '700')
    s += cf8RT(clampCx(dx, r.rate, 9.5), cy + 22, r.rate, 9.5, c8R.tealInk, 'middle')
  })
  /* the log axis */
  const supDigits = (v: number | string): string => String(v).replace(/[0-9]/g, (d) => '⁰¹²³⁴⁵⁶⁷⁸⁹'[Number(d)])
  s += cf8RLine(LX0, 344, LX1, 344, c8R.ink, 1)
  for (let L = 1; L <= 16; L += 3) {
    const tx = LX0 + ((L - LOG0) / (LOG1 - LOG0)) * (LX1 - LX0)
    s += cf8RLine(tx, 344, tx, 350, c8R.ink, 1)
    s += cf8RT(tx, 362, `10${supDigits(L)} s`, 9.5, c8R.ink, 'middle')
  }
  s += '</svg>'
  return s
}

/* ---------- solution figure S5: the e-waste register re-derived ---------- */
function cf8REWasteSvg(): string {
  const W = 760, H = 300
  const BX0 = 40, BX1 = 720, GEN = 62, COLL = 13.8
  const wColl = (COLL / GEN) * (BX1 - BX0)
  let s = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="The sixty-two megatonne e-waste register re-derived: the full bar is the sixty-two megatonnes generated in 2022, split into thirteen point eight megatonnes formally collected at twenty-two point three percent and forty-eight point two megatonnes uncollected, with three chips for the thirty-four point one megatonne 2010 baseline, the 2022 record and the eighty-two megatonne 2030 projection.">`
  s += `<rect x="0" y="0" width="${W}" height="${H}" fill="${c8R.paper}"/>`
  s += cf8RT(W / 2, 28, 'THE 62-MT REGISTER, RE-DERIVED', 14, c8R.ink, 'middle', '700')
  s += cf8RT(W / 2, 50, '22.3% of 62 Mt collected, 77.7% uncollected - and the register closes: 13.8 + 48.2 = 62', 10.5, c8R.tealInk, 'middle')
  /* the split bar */
  s += cf8RBox(BX0, 84, wColl, 44, c8R.teal, c8R.tealInk, 4)
  s += cf8RT(BX0 + wColl / 2, 111, '13.8 Mt (22.3%)', 10.5, c8R.white, 'middle', '700')
  s += cf8RBox(BX0 + wColl, 84, (BX1 - BX0) - wColl, 44, c8R.panelA, c8R.warn, 4)
  s += cf8RT(BX0 + wColl + ((BX1 - BX0) - wColl) / 2, 111, '48.2 Mt uncollected (77.7%)', 10.5, c8R.warn, 'middle', '700')
  s += cf8RLine(BX0 + wColl, 78, BX0 + wColl, 134, c8R.warn, 2)
  s += cf8RT(W / 2, 150, '62 Mt over roughly 8 billion people = the pinned 7.8 kg per person per year', 9.5, c8R.ink, 'middle')
  /* the three register chips */
  const chips = [
    { x: 28, l1: '2010 BASELINE', l2: '~34.1 Mt', l3: 'behind the +82% growth' },
    { x: 270, l1: '2022 THE RECORD', l2: '62 Mt', l3: '7.8 kg per person' },
    { x: 512, l1: '2030 PROJECTION', l2: '82 Mt', l3: 'up 32% on 2022' },
  ]
  chips.forEach((c) => {
    s += cf8RBox(c.x, 168, 220, 72, c8R.white, c8R.teal, 8)
    s += cf8RT(c.x + 110, 190, c.l1, 11, c8R.tealInk, 'middle', '700')
    s += cf8RT(c.x + 110, 214, c.l2, 15, c8R.ink, 'middle', '700')
    s += cf8RT(c.x + 110, 234, c.l3, 10, c8R.tealInk, 'middle')
  })
  s += cf8RT(W / 2, 276, 'documented recycling rises five times slower than generation - the response ladder: reduce > reuse > recycle', 9.5, c8R.ink, 'middle', '700')
  s += '</svg>'
  return s
}

export const lesson8R: Lesson = {
  id: 'cf-unit-8-completion-review',
  number: '8.R',
  title: 'Unit 8 Completion Review',
  concepts: [
    'the chapter in one map: the steward (8.1), the honest register (8.2), the synthesis (8.3) - three lessons plus this closing review',
    'the census re-run: the APWG register, the attack-time ladder, the divide rows, the WEF triangle, the e-waste register',
    'the key families: security, society, honesty, synthesis, carried - hear the clue, reach for the family, quote the witness',
    'the book-complete retrospective: 8 chapters, 38 written lessons, one carried witness per chapter',
    'the 8-stop whole-machine map with I-P-O-S as its spine, and the 9-door shelf doorstep',
    'the mixed bench: fifteen questions across 8.1, 8.2 and 8.3, graded L1 to L4',
    'the whole-book exam corner, honestly labelled, and the terms bank of ten',
  ],
  objectives: [
    'By the end of this lesson you can draw the chapter\'s one map from memory - 8.1\'s censuses and ladder, 8.2\'s registers, 8.3\'s stops and doors - and say what each quadrant owns.',
    'By the end of this lesson you can say the chapter\'s engine-pinned numbers cold: the APWG year, the five ladder rungs, the divide rows, the WEF triangle and the e-waste register.',
    'By the end of this lesson you can work out the chapter\'s arithmetic again on demand: an attack-time cell, a divide gap, an e-waste share, and the ~66-bit bar.',
    'By the end of this lesson you can place any fact from the book at its stop on the whole-machine map and name the shelf door it feeds.',
    'By the end of this lesson you can say the book census like a drumbeat - 8 chapters, 38 lessons, one carried witness each - and close the book honestly.',
    'By the end of this lesson you can sit the mixed bench: fifteen questions across the chapter and the book, at least three of them honest exam-style asks.',
  ],
  prerequisites: [
    'cf-security-basics-for-every-user',
    'cf-the-computer-in-society-an-honest-look',
    'cf-the-whole-machine-map-and-the-shelf-doorstep',
  ],
  sources: ['cs-cf-web-ground-ch08'],
  blocks: [
    // ---------- the opening ----------
    { kind: 'para', text: 'Packing-away time. It is the end of the day, the toys are all over the floor, and this chapter has to tidy them into boxes before bed. Three lessons ago this chapter owned nothing but a finished machine and one honest question: now that you can use the thing, how do you keep it yours - safe to switch on, honest to judge, and honestly placed on the shelf it came from? Lesson 8.1, \'Security Basics for Every User\', answered from the user\'s side of the war. It showed how attacks actually arrive - **phishing** as social engineering delivered through a trustworthy-looking message - and the habits that blunt almost all of them. The APWG register priced the arrival traffic at 3,763,576 attacks across 2024, and 1,130,393 in Q2 2025 alone. Lesson 8.2, \'The Computer in Society: an Honest Look\', answered from the bill side: who is included and who is not (the divide), what work becomes (the WEF triangle), what AI actually is and is not (the milestone ladder and its four limits), and what the machine leaves behind when it dies (the 62 Mt e-waste register). Lesson 8.3, \'The Whole-Machine Map and the Shelf Doorstep\', answered from the synthesis side: the 8-stop map that puts the whole book on one page, the vertical slice that walks one photo through all eight stops, and the corridor of 9 doors this book has been naming all along. Three lessons plus this review: the chapter ships as $3 + 1 = 4$ seats. And because this chapter closes the CS shelf\'s first book, this review runs the completion ritual twice over - chapter first, then the whole book. So here is the plan. Put the chapter back together in ONE map. Then the BOOK back together in ONE census. Then sit the mixed bench of fifteen questions. Every number below was engine-pinned before this prose was written. The review invents nothing. It restates at bench speed.' },
    { kind: 'callout', tone: 'definition', title: 'The chapter\'s ground, defined once', text: 'The chapter\'s ground is said to be this: a **phishing** message is social engineering delivered as a trustworthy-looking message - an attack on the human, not the machine; **two-factor authentication** pairs a password with a factor from a second kind, the kinds being knowledge (something you know), possession (something you have) and inherence (something you are). The **digital divide** is the gap in access to computing and, just as much, the gap in the quality of access - speed, reliability, affordability and skills - which the ITU frame calls **meaningful connectivity**. **E-waste** is discarded electrical and electronic equipment, and its register is priced in megatonnes. The **whole-machine map** is the 8-stop stack of this book, one stop per chapter, with the information processing cycle - **I-P-O-S**, input, process, output, storage - as its spine; and the **doorstep** census names the shelf doors this book feeds, nine of them on the CS shelf plus the maths door chapter 3 borrowed from. In five-year-old words: these are the chapter\'s big words, each said once and each kept. A phishing message is a trick note dressed as a trusted one. Two-factor means a second key of a different kind. The divide is who gets a good connection and who does not. E-waste is the machine\'s rubbish when it dies. The map is the whole book as one picture, and the doorstep is the corridor of next books it points at. Symbolically: the chapter catalogues 5 red flags, 3 factor kinds, 4 defence rings, 4 societal registers, 4 AI limits, 8 stops and 9 doors - and every number you will meet on the bench sits somewhere on that list.' },
    { kind: 'para', text: 'For example - little scenes now, so the definitions do not float free of the ground they name:' },
    { kind: 'list', marker: 'roman', items: [
      'a message claims to be your bank. It greets you as Dear Customer. It urges action within hours. It points at a link on a lookalike domain. That is phishing wearing all five red flags at once;',
      'a passcode from an app on your phone is a possession factor. Pair it with your password and you have two-factor authentication done properly - two kinds, not the same kind twice;',
      'a household with a connection too slow for a video call counts as connected, yet is still inside the digital divide. That is why the honest question moved from connection to meaningful connectivity;',
      'the dead keyboard in your storeroom becomes e-waste the day you discard it. It joins a register the world measured at 62 Mt in a single year.',
    ] },

    // ================================================================
    // 1. THE CHAPTER IN ONE TABLE
    // ================================================================
    { kind: 'heading', text: 'The Whole Chapter in One Table' },
    { kind: 'para', text: 'Revision is like tidying your room: start with the big shapes, not the tiny corners. The table below squeezes the whole unit into four rows. Each row gives a seat\'s one-line big idea, the censuses it counted, and the witnesses its recap keeps quoting. Read it as a pre-flight check. It is also a memory game: cover, guess, then peek. Cover the right-hand columns with your palm. Read the seat column aloud. Ask yourself what you would say before you look. Whatever you cannot say is tonight\'s reading list - and the lesson that owns it is never more than a page away.' },
    { kind: 'table', caption: 'The chapter census table: each seat\'s ground, the entries it counted, and the witnesses to quote on the bench. The counts come from this review\'s own engine; the orchestrator re-checks the assembled chapter.', head: ['The seat', 'What it owns', 'The counted entries', 'The witnesses to quote'], rows: [
      ['8.1 Security Basics', 'the user\'s side of the war', '5 red flags, 3 factor kinds, 4 defence rings, 5 safe habits, 5 ladder rungs', 'APWG 3,763,576; 691 years; the ~66-bit bar'],
      ['8.2 The Computer in Society', 'the honest bill of the machine age', '4 registers (divide, work, AI, e-waste), 6 milestones, 4 AI limits', '66 and 80 points; 170 / 92 / 78; 22.3% = 13.8 Mt'],
      ['8.3 The Whole-Machine Map', 'the synthesis and the doorstep', '8 stops, 9 doors + the maths door, 3 reader paths, 44 shelf books', 'I-P-O-S; the vertical slice; 32 Mbps'],
      ['8.R this review', 'the chapter and the book at bench speed', '5 key families, 15 bench questions, 10 terms, 8 chapters', '4 + 4 + 9 + 5 + 4 + 4 + 4 + 4 = 38'],
    ] },
    { kind: 'para', text: 'Notice how the rows hand each other the baton. The red flags of 8.1 are the new face of the trojan costume chapter 7 met in the hidden extension. The honest register of 8.2 is the society-side bill of the machine chapters 1 to 6 built. And the 8-stop map of 8.3 is the frame that makes both readable as ONE machine with ONE user. The review bar at the foot of the map is where all three are re-priced together - and then the whole book behind them. Redraw the map below from memory, and the chapter stops being three lessons. It becomes one instrument.' },
    { kind: 'figure', caption: 'The chapter map (F1): four quadrants - 8.1 with its security censuses and the attack-time ladder; 8.2 with the divide rows, the jobs triangle, the milestone ladder and the e-waste register; 8.3 with the 8-stop map, its 9 doors and three paths; and 8.R this review with the book census and the bench. Each quadrant carries its own census chip. Cover the quadrants with your hand and rebuild them from the arrows alone.', svg: cf8RMapSvg() },

    // ================================================================
    // 2. THE CENSUS RE-Run, LESSON BY LESSON
    // ================================================================
    { kind: 'heading', text: 'The Census Re-Run, One Lesson at a Time' },
    { kind: 'para', text: 'The census re-run is the review\'s spine. This time it runs twice: once for the chapter, once for the book. Below there is one section per lesson, and every entry was engine-pinned by the seat that owns it. When you can fill each table from memory, the chapter is yours. When you cannot, the left-hand column tells you which lesson to reopen. Read them as a rehearsal, not a reference. A rehearsal is said out loud, standing up, like the school play. Cover the right-hand columns with your palm. Ask the left-hand column aloud.' },

    // ---------------- 8.1 recap ----------------
    { kind: 'heading', text: 'Lesson 8.1 Again: Security Basics for Every User' },
    { kind: 'para', text: 'Why does the user\'s side of the war matter at all? Because almost no attack begins by breaking the machine. It begins by persuading the human operating it. **Social engineering** is hacking the human, not the machine, and **phishing** is its delivery vehicle: a message crafted to look trustworthy while it conns you into clicking, revealing or paying. The chapter priced the traffic honestly, from the Anti-Phishing Working Group\'s own register: 963,994 attacks in Q1 2024, 877,536 in Q2, 932,923 in Q3 and 989,123 in Q4 - every quarter of 2024 below one million - and then 1,130,393 in Q2 2025, up 13% on Q1 2025\'s 1,003,924, with the quarterly count now standing past the million line. Say the year as one number and it stays with you: 3,763,576 phishing attacks across 2024. The full threat theory - the economics of defence, the attacker taxonomies, the incident-response craft - is \'Cybersecurity\' ground on this shelf, named at 8.1\'s doorstep and deliberately not re-taught here.' },
    { kind: 'table', caption: 'The APWG register, said again quarter by quarter. The 2024 sum is the year the chapter quotes; the 2025 quarters show the crossing of the million line. Read the right column aloud as a roll call.', head: ['The quarter', 'Attacks observed', 'The honest read'], rows: [
      ['Q1 2024', '963,994', 'below the million line'],
      ['Q2 2024', '877,536', 'the year\'s quietest quarter'],
      ['Q3 2024', '932,923', 'still below a million'],
      ['Q4 2024', '989,123', 'the year\'s largest quarter, still below a million'],
      ['the 2024 sum', '3,763,576', 'the year this review quotes'],
      ['Q1 2025', '1,003,924', 'past the million line at last'],
      ['Q2 2025', '1,130,393', 'up 13% on Q1 2025'],
    ] },
    { kind: 'example', title: 'Recap Illustration: adding up the APWG year.', steps: [
      'Take the four 2024 quarters just as the engine does: $963{,}994$, $877{,}536$, $932{,}923$ and $989{,}123$.',
      'Now, add them in pairs: $963{,}994 + 877{,}536 = 1{,}841{,}530$, and $932{,}923 + 989{,}123 = 1{,}922{,}046$.',
      'So, add the pairs for the year: $1{,}841{,}530 + 1{,}922{,}046 = 3{,}763{,}576$ - the register the chapter quotes.',
      'Check the shape: every 2024 quarter sat below one million, with Q4 the largest at 989,123. The 2025 quarters pushed past the line, Q2 standing at 1,130,393 - up 13% on Q1\'s 1,003,924.',
      'Hence the bench line: nearly four million phishing attacks in one year. That is about one every eight and a half seconds, on average. All of them aimed at humans.',
    ], answer: '3,763,576 attacks across 2024; Q4 the largest quarter at 989,123; Q2 2025 at 1,130,393, up 13% on Q1 2025.' },
    { kind: 'para', text: 'The defence begins with recognition, and the chapter\'s red-flag census numbers five. A **sender mismatch**: the From line names a different organisation than the logo. **Urgency pressure**: act within hours or else. A **generic greeting**: Dear Customer, where your real bank knows your name. An **unexpected link or attachment**: the invoice you never ordered. And the **lookalike domain**: the address one glyph away from the real one. That last flag has a witness worth re-drawing with your own eye. In most sans-serif typefaces the letter pair r-n is near-identical to the single letter m. Swap one for the other and **modern** becomes **modem** - a domain you would swear you knew becomes one you have never met. The same costume trick reappeared from chapter 7: a file named invoice.pdf.exe displays as invoice.pdf when extensions are hidden. That is the hidden-extension trojan the MITRE catalogue files under technique T1036.007. One setting - show file extensions - and the costume fails.' },
    { kind: 'para', text: 'Passwords then arrived as carried ground, restated and extended. Chapter 7 priced password strength by the entropy law, and the review re-runs the rows cold. 8 lowercase letters give 37.60 bits. 8 characters over the full 62-symbol mix give 47.63 bits. 12 lowercase gives 56.41 bits. 12 full-mix gives 71.45 bits. 16 lowercase gives 75.21 bits. 20 lowercase gives 94.01 bits. And 16 full-mix tops the ladder at 95.27 bits. The verdict the rows prove is the chapter\'s headline: LENGTH BEATS COMPLEXITY. Sixteen humble lowercase letters (75.21 bits) out-price 8 heavily-mixed characters (47.63 bits) by a wide margin. NIST SP 800-63B agrees in policy: a minimum of 8 characters; systems should allow at least 64 so passphrases work; and forced rotation without reason is retired. The modern habit follows: one strong master password for a password manager, and a unique password per site. Why unique? Because reuse is a domino. One leaked password then opens every door that shares it.' },
    { kind: 'equation', latex: 'E = L \\log_2 N \\tag{8.R.1}', note: 'the entropy law, carried from chapter 7 and re-priced in chapter 8: L characters picked from an alphabet of N symbols.' },
    { kind: 'formula', name: 'the entropy law', latex: 'E = L \\log_2 N', note: 'password strength in bits; the pinned rows run 37.60 (8 lowercase) to 95.27 (16 full-mix).' },
    { kind: 'formula', name: 'the expected attack time', latex: 'T = \\frac{N_{\\text{space}}}{2r}', note: 'expected time is half the search space over the guessing rate r - the honest rule behind every rung of the ladder.' },
    { kind: 'para', text: 'The extension chapter 8 added to the law was time itself: the attack-time ladder, which prices each password class in seconds, hours or years at honestly-labelled illustrative rates. Read it as five rungs. Guess first, then read: which lasts longer - 8 mixed characters or 16 plain letters? The rungs answer: the letters, by years. A 4-digit PIN owns a space of just $10^4 = 10{,}000$, and half of it at 10 guesses per second is 500 s - about 8.3 minutes. An 8-character full-mix password owns $62^8 = 218{,}340{,}105{,}584{,}896$ possibilities. Half of that at a billion guesses per second is 109,170 seconds, which is 30.3 hours; at a trillion guesses per second it is 109 seconds flat. Sixteen lowercase letters own about $4.36 \\times 10^{22}$ possibilities, and half of that at a trillion per second is 691 years of 365.25 days. Sixteen full-mix characters own about $4.77 \\times 10^{28}$, and half of that at the same trillion-per-second rate is 755 million years. Two honesty notes travel with every rung. ONLINE attacks are rate-limited by the server - throttling is the defender\'s friend. An OFFLINE attack on a stolen hash file runs at hardware speed. That is why the ladder shows both rates.' },
    { kind: 'table', caption: 'The attack-time ladder, climbed once more. Illustrative rates, honestly labelled; expected time is half the space. The final row is the bar the whole ladder argues for.', head: ['The target', 'The space', 'The rate', 'The expected time'], rows: [
      ['4-digit PIN', '10⁴ = 10,000', '10 guesses/s', '500 s = 8.3 minutes'],
      ['8-char full-mix', '62⁸ = 218,340,105,584,896', '10⁹/s', '30.3 hours'],
      ['8-char full-mix, again', '62⁸ = 218,340,105,584,896', '10¹²/s', '109 seconds'],
      ['16 lowercase', '26¹⁶, about 4.36 x 10²²', '10¹²/s', '691 years'],
      ['16 full-mix', '62¹⁶, about 4.77 x 10²⁸', '10¹²/s', '755 million years'],
      ['the bar itself', '2 x 10¹² x 31,557,600, about 2⁶⁶', 'a full year at 10¹²/s', 'the ~66-bit bar'],
    ] },
    { kind: 'example', title: 'Recap Illustration: two ladder cells, worked out from the space.', steps: [
      'Take the PIN cell first: the space is $10^4 = 10{,}000$, and expectation halves it, so $5{,}000$ guesses at $10$ per second is $500$ s.',
      'Now, convert the feel of it: $500 / 60 = 8.3$ minutes - shorter than a tea break, which is why a PIN alone is never a password.',
      'So, the 8-character cell: the space is $62^8 = 218{,}340{,}105{,}584{,}896$; halve it and divide by $10^9$ to get $109{,}170$ seconds.',
      'Then, the hours: $109{,}170 / 3600 = 30.3$ - a day and a bit at a billion guesses per second, and just $109$ seconds at a trillion.',
      'Hence the ladder\'s lesson: the same password lives in two worlds - throttled online, naked offline - and length is the only rung that buys years.',
    ], answer: 'the PIN falls in 500 s = 8.3 minutes; the 8-char full-mix in 109,170 s = 30.3 hours at 10⁹/s, or 109 s at 10¹²/s.' },
    { kind: 'derivation', title: 'The sixty-six-bit bar, re-derived', statement: 'Chapter 8 argued that a password priced at about 66 bits defeats an offline attacker running at a trillion guesses per second for a full year. The claim is pure arithmetic. The review re-derives it here, step by step.', steps: [
      { label: 'Count the year in seconds', formula: '365.25 \\times 86{,}400 = 31{,}557{,}600', explanation: 'A year of 365.25 days is 31,557,600 seconds. That is the astronomical convention the ladder uses, so every rung agrees with every other.' },
      { label: 'Count the guesses in a year', formula: '10^{12} \\times 31{,}557{,}600 \\approx 3.16 \\times 10^{19}', explanation: 'At one trillion guesses per second, a full year of attacking covers about $3.16 \\times 10^{19}$ possibilities.' },
      { label: 'Double for the expectation', formula: '2 \\times 10^{12} \\times 31{,}557{,}600 \\approx 6.31 \\times 10^{19}', explanation: 'Expected time is half the space, so the space an attacker expects to use up in a year is twice the guess count - about $6.31 \\times 10^{19}$.' },
      { label: 'Take the logarithm', formula: '\\log_2 6.31 \\times 10^{19} \\approx 65.8', explanation: 'Priced in bits, that space sits at about $65.8$ bits, which the chapter pins honestly as the ~66-bit bar.' },
    ], result: 'an attacker at $10^{12}$ guesses per second running a full year expects to exhaust a space of about $2^{66}$ - so a password priced at $66$ bits or better, such as the $75.21$-bit sixteen-lowercase row, holds the line.' },
    { kind: 'para', text: 'The second lock on the door is **two-factor authentication**, and its census numbers three kinds of factor: knowledge (something you know), possession (something you have) and inherence (something you are). The design law matters more than the labels. A second factor helps only when it comes from a DIFFERENT kind than the first. That is why a mother\'s-maiden-name prompt pairs so badly with a password - two knowledge factors are one factor wearing a hat. The economics explain the adoption: a stolen password fails when the second factor is absent, so the phishing economics break at scale. Honesty again: SMS codes are a possession factor riding the weakest common channel, and SIM-swap is the named risk. App-based codes and hardware keys are the stronger habits.' },
    { kind: 'para', text: 'Patching and backup close the census. A patch closes a KNOWN hole. The window between disclosure and your update is the exposure - an unpatched machine is a door with a known key already circulating. Backup is the ransomware answer, restated from chapter 7: the 3-2-1 rule - at least 3 copies on 2 media kinds with 1 offsite. The offline copy is the one the malware cannot reach. Say the difference the chapter asked for: backup is resilience, not prevention. The attack may still happen, but it no longer deletes your decade. And the safe-habits census of five rides everywhere with you: lock your screen; think before you click; treat public Wi-Fi as shared paper (avoid sensitive logins or ride the site\'s encrypted transport); log out when done; and verify the sender out-of-band before acting on any surprise.' },
    { kind: 'example', title: 'Recap Illustration: judge one message against the five flags.', steps: [
      'Take the message as it arrives. It claims to be from a payments service you use. It opens Dear Customer. It warns that your account will close in 24 hours. And it carries a link whose domain reads secure-payrnent-verify - with the r-n pair doing m\'s work.',
      'Now, run the census: generic greeting (no name where a name should be) - flag; urgency pressure (24 hours) - flag; unexpected link - flag; lookalike domain (payrnent for payment) - flag.',
      'So, check the sender line for the fifth: the From address belongs to a different domain than every link inside - sender mismatch, and the census reads five of five.',
      'Then, the verdict: this is phishing wearing the full costume. The safe-habit answer is to verify out-of-band - open the service\'s app directly, never the link.',
      'Hence the drill\'s speed: five flags, one pass, about ten seconds - the whole point of a census is that you do not have to deliberate.',
    ], answer: 'all five flags present - generic greeting, urgency, unexpected link, lookalike domain (the r-n homoglyph), sender mismatch; verify out-of-band and do not click.' },
    { kind: 'callout', tone: 'warn', title: 'The honesty census, said again', text: 'Three labels in this chapter must never be quietly dropped. The attack-time ladder\'s rates are ILLUSTRATIVE - honest teaching rates, not measurements of any one attacker. The ~100 million ChatGPT users within two months is a UBS ESTIMATE, widely reported as such, and 8.2 labels it an estimate. And \'expected\' time always means half the search space - an average, not a promise. A number without its label is exactly the rumour this book has been teaching you not to quote. Keep the label with the number, always.' },

    // ---------------- 8.2 recap ----------------
    { kind: 'heading', text: 'Lesson 8.2 Again: The Computer in Society' },
    { kind: 'para', text: 'The machine changed society, and the second lesson looked at the bill honestly. Its first register was the **digital divide**, and the review re-runs the rows from the ITU\'s Facts and Figures register. In 2025 about 6 billion people are online - roughly three-quarters of the world - while 2.2 billion remain offline. Picture the world as one big classroom: about three-quarters of the hands are up, and the 2.2 billion offline are the hands still down. A year earlier, in 2024, the count read 5.5 billion online (68%) and 2.6 billion offline. The gaps inside those rows are the examination favourites. 2024 internet use ran 93% in high-income countries against 27% in low-income ones - a 66-point gap. 2025 5G access ran 84% against 4% - an 80-point gap, wider than the connection gap, because the frontier moved. And the usage multiple completes the shape: a typical high-income user generates about 8x the mobile data of a low-income user, while 5G itself now covers 55% of the world population. Say the shape the chapter asked for. The divide is no longer only about CONNECTION. It is about speed, reliability, affordability and skills - exactly what the ITU frame calls meaningful connectivity.' },
    { kind: 'table', caption: 'The divide rows, said again. Read each row as a sentence - who is in, who is out, and the gap that matters. Percentage-point gaps are subtraction, nothing more.', head: ['The register', 'The connected side', 'The other side', 'The read'], rows: [
      ['2025 internet use', 'about 6 billion online (~three-quarters)', '2.2 billion offline', '5G covers 55% of the world'],
      ['2024 internet use', '5.5 billion online (68%)', '2.6 billion offline', '93% vs 27% by income: a 66-point gap'],
      ['2025 5G access', '84% in high-income countries', '4% in low-income countries', 'an 80-point gap'],
      ['the data multiple', 'a typical high-income user', 'a typical low-income user', 'about 8x the mobile data'],
    ] },
    { kind: 'callout', tone: 'insight', title: 'Why the divide changed shape', text: 'When almost three-quarters of the world is online, counting connections stops being the honest question. A connection that cannot carry a video call, or costs a day\'s wage, or arrives without the skills to use it, is a connection on paper only. That is why the ITU\'s own frame moved to meaningful connectivity. And it is why this book treats the divide as a quality gap with a connection history, not a connection gap alone.' },
    { kind: 'para', text: 'The second register was work, priced by the WEF Future of Jobs Report 2025 - published in the first week of January 2025 from surveys of over 1,000 employers. By 2030 the report expects 170 million jobs created (14% of today\'s employment) and 92 million displaced (8%), for a net gain of 78 million. Churn touches 22% of today\'s jobs, and the creation-to-displacement ratio is about 1.85. Now the skill side of the same register. Nearly 40% of core skills will change by 2030. 63% of employers cite the skills gap as the top barrier to transformation. 77% plan upskilling. 41% expect AI-driven workforce reduction. And 86% expect AI and information-processing technologies to transform their business. Big Data Specialists, Fintech Engineers, AI/ML Specialists and Software Developers grow fastest; cashiers and administrative assistants decline - and graphic designers newly joined the declining list. The honest headline, said plainly: the jobs MOVE more than they vanish. The individual risk is real; the aggregate is growth.' },
    { kind: 'equation', latex: '\\text{net} = \\text{created} - \\text{displaced} = 170 - 92 = 78 \\text{ million} \\tag{8.R.2}', note: 'the WEF triangle by 2030, in millions of jobs; the churn is 14% + 8% = 22%.' },
    { kind: 'equation', latex: '0.223 \\times 62 = 13.8 \\text{ Mt}, \\quad 0.777 \\times 62 = 48.2 \\text{ Mt} \\tag{8.R.3}', note: 'the e-waste split of 2022: 13.8 + 48.2 = 62, the register closes.' },
    { kind: 'para', text: 'The third register named AI honestly, on the doorstep of this shelf\'s AI family. The milestone ladder runs six rungs. **1950**: Turing\'s paper \'Computing Machinery and Intelligence\' and the imitation game. **1956**: the Dartmouth workshop that coins the very term artificial intelligence (six years on). **1966**: ELIZA, the first chatbot illusion. **1997**: Deep Blue beating Kasparov (thirty-one years on). **June 2017**: the paper \'Attention Is All You Need\' - eight authors at Google - naming the Transformer architecture (twenty years on). And **30 November 2022**: the launch of ChatGPT (five years on), which reached roughly 100 million users within two months by the UBS estimate - an estimate, the chapter insists, widely reported and labelled as such. From 2022 to 2026 is four years of the public LLM era. And what an LLM actually does, stated plainly with no mysticism: it predicts the next **token**, a sub-word unit. Fluency from statistics, nothing more claimed.' },
    { kind: 'table', caption: 'The AI milestone ladder, climbed once more: six rungs, our own retelling, dates pinned. The gaps are the arithmetic examinations ask for.', head: ['The year', 'The milestone', 'The gap behind it'], rows: [
      ['1950', 'Turing, \'Computing Machinery and Intelligence\' - the imitation game', 'the opening rung'],
      ['1956', 'the Dartmouth workshop coins \'artificial intelligence\'', '6 years from 1950'],
      ['1966', 'ELIZA, the first chatbot illusion', '10 years from 1956'],
      ['1997', 'Deep Blue beats Kasparov', '31 years from 1966'],
      ['June 2017', '\'Attention Is All You Need\' - eight authors at Google, the Transformer', '20 years from 1997'],
      ['30 November 2022', 'ChatGPT launches; ~100 million users in two months (a UBS estimate, labelled)', '5 years from 2017'],
    ] },
    { kind: 'callout', tone: 'historical', title: 'Two dates that bracket an era', text: 'Our own retelling of the bracket: on 30 November 2022 a research preview went public, and within two months - by one bank\'s estimate, honestly labelled - roughly a hundred million people had tried it. From that November to the year this book closes, 2026, is four years in which the phrase \'the model\' entered ordinary conversation. The chapter\'s discipline is to date the era without mystifying it. The mathematics predates the launch by decades (1950, 1956, 1966, 1997, 2017). The launch was an engineering arrival, not a scientific singularity. Name the dates. Quote the estimate as an estimate. The history stays honest.' },
    { kind: 'para', text: 'Around that ladder the lesson built its honesty census, OUR OWN four limits, and the bench will ask you to spot them on sight. **Hallucination**: fluent but false - a citation that does not exist, delivered without hesitation. **Training-data cutoff**: the world moved on after training, and the model\'s knowledge stops at the boundary. **Bias inherited from data**: skewed history in, skewed ranking out, the hiring-tool case being the named example. **No guaranteed understanding**: prediction is not truth, and confidence in the prose is not evidence in the world. The four travel together as a checklist. When a claim about AI sounds too good or too bad, one of these four is usually the missing label.' },
    { kind: 'para', text: 'The fourth register was the waste the machine leaves behind - the broken toys at the end of the day. The Global E-waste Monitor 2024 (UNITAR and ITU together) counted a record 62 Mt of e-waste generated in 2022 - 7.8 kg for every person on the planet, per year - of which only 22.3% was formally collected and recycled: 13.8 Mt, leaving 77.7% = 48.2 Mt uncollected. Say it as a pie: under a quarter was saved, over three-quarters was not. Generation is up 82% from 2010, which pins the 2010 baseline at about 34.1 Mt. On the current track the register reaches 82 Mt by 2030, a 32% rise on 2022; and documented recycling rises five times slower than generation. The register carries both halves honestly. E-waste holds metals worth recovering and toxins worth containing. And the response ladder is pinned in order - reduce, then reuse, then recycle - because what is never made never needs hauling.' },
    { kind: 'table', caption: 'The e-waste register, worked out line by line. Every value below is one multiplication or division on 62.', head: ['The register entry', 'The value', 'How it is derived'], rows: [
      ['generation, 2022', '62 Mt', 'the record the monitor counted'],
      ['per capita', '7.8 kg per person per year', '62 Mt over roughly 8 billion people'],
      ['formally collected and recycled', '13.8 Mt', '22.3% of 62 Mt'],
      ['uncollected', '48.2 Mt', '77.7% of 62 Mt; and 13.8 + 48.2 = 62'],
      ['the 2010 baseline', 'about 34.1 Mt', '62 / 1.82, behind the 82% growth'],
      ['the 2030 projection', '82 Mt', 'a 32% rise on 62 Mt'],
      ['the recycling gap', 'five times slower', 'documented recycling vs generation'],
    ] },
    { kind: 'example', title: 'Recap Illustration: the e-waste register, worked out again.', steps: [
      'Take the collected share: $0.223 \\times 62 = 13.8$ Mt - the formally recycled mass.',
      'Now, the complement: $0.777 \\times 62 = 48.2$ Mt uncollected, and the register closes: $13.8 + 48.2 = 62$.',
      'So, the baseline: growth of $82\\%$ since 2010 means $62 / 1.82 \\approx 34.1$ Mt back then.',
      'Then, the projection: $82$ Mt by 2030 is $(82 - 62) / 62 \\approx 32\\%$ up on 2022.',
      'Hence the honest line: under a quarter collected, five-times-slower recycling, and the 3-R ladder - reduce, reuse, recycle - as the response in order.',
    ], answer: '13.8 Mt collected against 48.2 Mt uncollected of the 62 Mt register; about 34.1 Mt in 2010; 82 Mt projected by 2030, +32%.' },
    { kind: 'derivation', title: 'The register\'s arithmetic, closed', statement: 'The e-waste register is four sums on one number. Closing it is the review\'s way of proving the census is arithmetic, not atmosphere.', steps: [
      { label: 'Split the generation', formula: '0.223 \\times 62 = 13.8', explanation: 'The formally collected share of the 62 Mt record is 13.8 Mt.' },
      { label: 'Take the complement', formula: '62 - 13.8 = 48.2', explanation: 'The uncollected share is the remainder, 48.2 Mt - and adding the two halves returns 62, so the register is consistent.' },
      { label: 'Walk the growth backwards', formula: '62 / 1.82 \\approx 34.1', explanation: 'An 82% rise from 2010 to 2022 implies a 2010 baseline of about 34.1 Mt.' },
      { label: 'Walk the projection forwards', formula: '62 \\times 1.32 \\approx 82', explanation: 'A 32% rise on 62 Mt lands the 2030 projection at 82 Mt - the register\'s forward arm.' },
    ], result: 'the register closes: $13.8 + 48.2 = 62$ Mt, the 2010 baseline sits near $34.1$ Mt, and the 2030 arm points at $82$ Mt - with recycling documented to rise five times slower than generation.' },
    { kind: 'para', text: 'The lesson closed on citizenship. Netiquette - the etiquette of net surfing and social media - is NCERT Class XI \'Societal Impacts\' ground, and the chapter folded in chapter 7\'s footprint recap. The active footprint is what you deliberately post. The passive footprint is what is collected about you. Data-protection instincts manage both. Accessibility belongs to the same register: the I/O census of chapter 2 that names your devices also names the assistive ones - screen readers, switches - so the divide includes ability, and design answers it. Say the three-finger summary of the whole lesson. Who is included (the divide). What the machine does to work and truth (the registers). And what it leaves behind (the waste) - an honest bill, line by line.' },
    { kind: 'formula', name: 'the divide gap in points', latex: 'G = P_{\\text{high}} - P_{\\text{low}}', note: 'percentage-point subtraction: 93 - 27 = 66 points; 84 - 4 = 80 points.' },
    { kind: 'formula', name: 'the net-jobs triangle', latex: '\\text{net} = \\text{created} - \\text{displaced}', note: 'by 2030: 170 - 92 = +78 million; churn 22%; ratio about 1.85.' },
    { kind: 'formula', name: 'the recycled mass', latex: 'M_{\\text{recycled}} = f \\times M_{\\text{generated}}', note: 'the share times the generation: 22.3% of 62 Mt = 13.8 Mt.' },

    // ---------------- 8.3 recap ----------------
    { kind: 'heading', text: 'Lesson 8.3 Again: The Whole-Machine Map and the Shelf Doorstep' },
    { kind: 'para', text: 'Seven chapters ago you met a machine you could only switch on. The third lesson put the WHOLE machine back together in one map you can redraw from memory - a map of everywhere you have been. The **whole-machine map** is the 8-stop stack, one stop per chapter, with the information processing cycle - **I-P-O-S**: input, process, output, storage - as its spine at the top. Every chapter of this book was one more stop on that loop. And every number the book pinned lives at exactly one stop. The review re-runs the map as a table because the bench will ask you to place facts at their stops cold. Cover the right-hand column and recite.' },
    { kind: 'table', caption: 'The 8-stop whole-machine map, drawn as a table: one stop per chapter, one carried witness per stop. This is the book on one page.', head: ['The stop', 'The chapter that owns it', 'The carried witness'], rows: [
      ['STOP 1 - the cycle', 'ch.1 The Computing Machine', 'I-P-O-S: input, process, output, storage'],
      ['STOP 2 - the devices', 'ch.2 Interacting with Your Computer', 'the I/O census; usability instincts; assistive devices'],
      ['STOP 3 - the bits', 'ch.3 Data Representation: a First Meeting', 'hex digit = 4 bits, two = one byte; ASCII 7-bit = 128 codes'],
      ['STOP 4 - the box', 'ch.4 Inside the Box', 'motherboard, processor, the memory hierarchy, buses, ports, the clock'],
      ['STOP 5 - the software', 'ch.5 Software Families', 'system vs application; the OS as the manager layer'],
      ['STOP 6 - the network', 'ch.6 Connecting Computers', 'the internet as a network of networks; 4 x 8 = 32 Mbps'],
      ['STOP 7 - the files', 'ch.7 Files and Your Digital Space', '8 families, 37 extensions; the 5+6 tree; the 1024 rung; 3-2-1; malware 6; entropy'],
      ['STOP 8 - the steward', 'ch.8 The Synthesis and the Doorstep', 'the habits of 8.1 + the honest register of 8.2'],
    ] },
    { kind: 'callout', tone: 'theorem', title: 'The one-stop law', text: 'Every fact in this book lives at exactly one stop of the whole-machine map, and every stop feeds at least one door of the shelf. Symbolically: 8 stops, 38 lessons, 9 doors plus the maths door - a place for every pinned number, and a next book for every curiosity. The law is what makes the map a map and not a mood board. When you can name a fact\'s stop, you own the fact. When you can name its door, you own the road onwards.' },
    { kind: 'para', text: 'The map then became concrete as the **vertical slice**: ONE photo followed from camera card to cloud. It arrives as input on a removable-storage device (chapter 2\'s ground, chapter 7\'s files). Its format and magic number are read at the extension contract (chapter 7, where PNG\'s 89 50 4E 47, JPEG\'s FF D8 FF and PDF\'s 25 50 44 46 live). Its megapixels are bits and its size is base arithmetic (chapter 3). It is opened by an application the operating system manages (chapter 5) in memory the box supplies (chapter 4). It travels at a rate in bits per second (chapter 6, where the byte-vs-bit witness 4 x 8 = 32 Mbps lives). It is shelved by the 3-2-1 discipline (chapter 7 again). And it is shared by a user who checked the link and locked the screen (chapter 8). One artefact, all eight stops - the map made walkable.' },
    { kind: 'para', text: 'And then the lesson opened the corridor: the **doorstep**, 9 named doors on the CS shelf, each labelled with the chapters that feed it. Digital Logic Design is fed by chapter 3\'s bits and bases - and it is the registry\'s next book. Computer Organization and Architecture is fed by chapter 4\'s box. Assembly and Microprocessors by chapter 4\'s processor and registers. Operating Systems by chapter 5\'s manager layer and chapter 7\'s files - it owns the file-system machinery this book kept naming and not teaching. Database Management Systems by chapter 7\'s data files. Computer Networks by chapter 6 - it owns the cloud transport the 3-2-1 offsite copy rides. Cybersecurity by chapter 7\'s protection census and 8.1 - it owns the full threat theory. Cryptography by 8.1\'s key-and-ciphertext meeting. And the AI family - Artificial Intelligence, then Machine Learning, Deep Learning, NLP, Computer Vision, Generative AI and LLMs - by 8.2\'s honest register. One maths-shelf door was named with them: Arithmetic and Number Systems owns the base-conversion theory chapter 3 only borrowed. The CS shelf itself holds 44 planned books. This book is the first of them.' },
    { kind: 'table', caption: 'The doorstep corridor, hung again: nine CS doors plus the maths door, each with its feeding chapters. The registry-order arrow runs through Digital Logic Design.', head: ['The door', 'Fed by'], rows: [
      ['Digital Logic Design', 'chapter 3\'s bits and bases - the registry\'s next book'],
      ['Computer Organization and Architecture', 'chapter 4\'s box'],
      ['Assembly and Microprocessors', 'chapter 4\'s processor and registers'],
      ['Operating Systems', 'chapter 5\'s manager layer + chapter 7\'s files'],
      ['Database Management Systems', 'chapter 7\'s data files'],
      ['Computer Networks', 'chapter 6'],
      ['Cybersecurity', 'chapter 7\'s protection census + 8.1'],
      ['Cryptography', '8.1\'s key-and-ciphertext meeting'],
      ['the AI family', '8.2\'s honest register (AI, ML, deep learning, NLP, computer vision, generative AI, LLMs)'],
      ['the maths door: Arithmetic and Number Systems', 'chapter 3\'s base-conversion theory, on the maths shelf'],
    ] },
    { kind: 'para', text: 'The reader\'s three honest paths close the lesson. The registry order walks the shelf as the library plans it - Digital Logic Design next, the hardware spine before the software arc - and it is the recommended default. The interest-led path follows curiosity: name which door each stop made you wonder about, and walk there; it is the fuel. The exam-led path is the checkpoint, and it is honest ground: school boards and banking or SSC computer-awareness papers draw most directly from THIS book - the fundamentals arc you just closed - so the exam-led reader revisits this book\'s stops, not the shelf\'s depths. Recommend the first as the default, the second as the fuel, the third as the checkpoint. All three start from the same doorstep. And the doorstep is now behind you.' },
    { kind: 'example', title: 'Recap Illustration: put each fact at its stop.', steps: [
      'Take the five facts as the bench deals them: a hex digit is 4 bits; the rate witness 4 x 8 = 32 Mbps; ASCII\'s 128 codes; the OS as the manager layer; the I-P-O-S cycle itself.',
      'Now, sort by stop: the hex digit and the ASCII codes are number-and-code ground - STOP 3, the bits.',
      'So, the rate witness is transfer ground - STOP 6, the network - and the manager layer is the software seat, STOP 5.',
      'Then, the cycle is the spine itself: STOP 1, where the book began, I-P-O-S at the top of the map.',
      'Hence the placements: STOP 3, STOP 3, STOP 6, STOP 5, STOP 1 - five facts, five stops, one law (every fact has exactly one).',
    ], answer: 'hex digit and ASCII codes at STOP 3 the bits; 32 Mbps at STOP 6 the network; the manager layer at STOP 5 the software; the cycle at STOP 1.' },
    { kind: 'formula', name: 'the book census', latex: '4 + 4 + 9 + 5 + 4 + 4 + 4 + 4 = 38', note: 'lessons per chapter, chapters 1 to 8 in order; the drumbeat this review closes on.' },
    { kind: 'formula', name: 'the per-capita e-waste line', latex: '\\frac{62 \\text{ Mt}}{\\sim 8 \\text{ billion}} \\approx 7.8 \\text{ kg}', note: 'the register\'s per-person price, per year.' },

    // ================================================================
    // 4. THE KEY-FAMILIES CENSUS
    // ================================================================
    { kind: 'heading', text: 'The Five Key Families' },
    { kind: 'para', text: 'A chapter is learned when its facts stop being a list and become a filing system - every toy in its own box. Chapter 8\'s facts sort into five families, and the bench deals its clues by family: hear the clue, reach for the family, quote the witness. Which box holds a megatonne? The society box. Which box holds a red flag? The security box. The security family owns the user\'s side of the war - 8.1\'s ground. The society family owns the honest bill - 8.2\'s four registers. The honesty family owns the labels that keep every bill true - the four AI limits and the estimate-labelling discipline. The synthesis family owns the map and the doors - 8.3\'s frame. And the carried family owns the witnesses this chapter re-derived instead of re-teaching: the bits, rungs, trees and censuses the earlier chapters pinned. The table below is the filing system on one page. The figure after it draws the same five families as a strip you can redraw from memory.' },
    { kind: 'table', caption: 'The key-families census: five families, one row each, with the censuses they carry and the witnesses the bench quotes. This is the chapter squeezed into its own table of contents.', head: ['The family', 'What it owns', 'The census it carries', 'The witnesses to quote'], rows: [
      ['the security family', 'the user\'s side of the war (8.1)', '5 red flags, 3 factor kinds, 4 defence rings, 5 safe habits, 5 ladder rungs', 'APWG 3,763,576 and 1,130,393; 691 years; the ~66-bit bar; 3-2-1'],
      ['the society family', 'the honest bill of the machine age (8.2)', '4 registers - divide, work, AI, e-waste; 6 milestones; the divide rows', '66 and 80 points; 170 / 92 / net 78 at 22% and 1.85; 62 Mt and 13.8 Mt'],
      ['the honesty family', 'the labels that keep the bill true', '4 AI limits + estimate-labelling + illustrative rates', 'hallucination; the training-data cutoff; the UBS estimate; the labelled rates'],
      ['the synthesis family', 'the map and the doors (8.3)', '8 stops, 9 CS doors + the maths door, 3 reader paths, 44 shelf books', 'I-P-O-S; the vertical slice; one photo, all eight stops'],
      ['the carried family', 'the witnesses the map re-derives', '8 bits and the byte; the 1024 rung; 8 families / 37 extensions; the 5+6 tree; 3-2-1; malware 6; the entropy rows', 'hex digit = 4 bits; ASCII 128; 32 Mbps; the magic numbers'],
    ] },
    { kind: 'para', text: 'Notice what the families buy you on the bench. An examiner\'s clue almost always names its family before it names its answer. A phishing count or a homoglyph domain is security ground. A percentage-point gap or a megatonne is society ground. The words \'estimate\', \'illustrative\' or \'fluent but false\' are honesty ground. \'Which stop\' and \'which door\' are synthesis ground. And any number you first met in an earlier chapter - the 1024 rung, the entropy rows, the magic numbers - is carried ground, quoted rather than re-derived. The drill is one pass, about ten seconds, and the example below runs it cold. When a clue fits no family, that itself is the finding: either you have met a fact this book never pinned, or you are reading a rumour.' },
    { kind: 'figure', caption: 'The five key families (F2): a strip map of the chapter. The security family (5 red flags, 3 factor kinds, 4 defence rings, the attack-time ladder). The society family (4 registers from the divide to the e-waste register). The honesty family (the 4 AI limits and estimate-labelling). The synthesis family (8 stops, 9 doors, 3 reader paths, 44 shelf books). And the carried family (8 bits, the 1024 rung, 8 families / 37 extensions, 3-2-1, malware 6, the entropy rows). Cover any panel with a thumb and recite its census from memory.', svg: cf8RFamSvg() },
    { kind: 'example', title: 'Recap Illustration: hear the clue, pick the family.', steps: [
      'Take the five clues as the bench deals them: a phishing count of 1,130,393 for one quarter; a divide row reading 93 versus 27; a model that cites a paper which does not exist; the question \'which stop owns the 32 Mbps witness\'; and a file named invoice.pdf.exe.',
      'Now, sort the first pair: the phishing count belongs to the security family (the APWG register, Q2 2025, up 13%), and the hidden double extension belongs there too - the trojan costume chapter 7 met and 8.1 re-armed with the show-extensions setting.',
      'So, sort the middle: 93 versus 27 is a divide row - the society family, a 66-point gap by income in 2024 - and the invented citation is a hallucination claim, which is honesty family ground.',
      'Then, sort the last pair: \'which stop owns 32 Mbps\' is a synthesis question (STOP 6, the network, chapter 6\'s byte-witness), and any witness re-derived from an earlier chapter - the 1024 rung, the entropy rows - is carried family ground by definition.',
      'Hence the drill\'s speed: five clues, five families, one pass - 1,130,393 security, 93-27 society, the citation honesty, 32 Mbps synthesis, invoice.pdf.exe security again.',
    ], answer: '1,130,393 and invoice.pdf.exe - security; 93 vs 27 - society; the invented citation - honesty (hallucination); 32 Mbps - synthesis; re-derived witnesses - carried.' },

    // ================================================================
    // 5. EXAM CORNER: THE WHOLE BOOK, HONESTLY LABELLED
    // ================================================================
    { kind: 'heading', text: 'Exam Corner: the Whole Book, Told Honestly' },
    { kind: 'para', text: 'Every unit review of this book has carried an exam corner. Every one has been honest about what it is: a map of where the ground is actually examined, written in our own words, quoting no real paper. This corner is wider than the usual one because its subject is wider - not just chapter 8 but the whole fundamentals arc you have now closed. Read it as a checklist of registers, not as a prediction of any question. Then use the stop map to revisit, not the shelf\'s depths.' },
    { kind: 'callout', tone: 'exam', title: 'Where this book\'s ground is actually examined', text: 'Banking and SSC computer-awareness papers draw on the full fundamentals arc this book just closed - hardware, the software families, networking basics, security habits and the societal impacts. And their favourite questions are exactly this book\'s carried witnesses: the two unit systems and the 1024 rung, the I-P-O-S cycle, the OS as the manager layer, the parts of the box, the 3-2-1 rule, and the census thinking this chapter added. School boards sit on the same ground. The CBSE IX-X IT curriculum names computer fundamentals, safety and societal issues explicitly. The NCERT \'Societal Impacts\' register - netiquette, the digital divide, e-waste and the AI questions - is chapter 8.2\'s direct territory. At the senior-secondary level, Cambridge 9618-style papers ask about the impact of computing on society and work in exactly this register: name the register, quote the number with its label, and read the trend honestly. All wording here is our own; we claim to quote no real paper. And every number this review has re-quoted carries the label its seat pinned - the UBS estimate stays an estimate, and the illustrative rates stay illustrative.' },
    { kind: 'para', text: 'The exam-led reader\'s revision list is therefore the book\'s own spine, not a new syllabus. Re-say the I-P-O-S cycle and the 8-stop map (they frame every other answer). Re-run the two number systems, because the 1024 rung and the 931.32 GiB witness are the most examined arithmetic in computer awareness. Re-quote the software and networking censuses. And re-run this chapter\'s three registers cold - the divide rows, the WEF triangle, the e-waste register - because societal-impacts questions are quote-shaped: they ask for the number and its honest label together. The mixed bench below is built in exactly that shape, and its last two questions ask you to close the census itself.' },

    // ================================================================
    // 6. THE BOOK, CLOSED: A RETROSPECTIVE
    // ================================================================
    { kind: 'heading', text: 'The Book, Closed: a Look Back' },
    { kind: 'para', text: 'This seat is unique on the shelf: the CS shelf\'s first book closes here, so the completion ritual runs twice - once for the chapter, as every review does, and once for the book. Think of a graduation cap. You are wearing it now. Seven chapters and thirty-seven lessons ago, the book opened with a promise: the machine from zero, explained so that a reader who could only switch a computer on would end up owning it - able to say what it is, what it is made of, what it counts with, what runs it, how it talks to other machines, where your work lives, and how you keep both the machine and yourself honest. Chapter by chapter, the promise was kept in order. \'The Computing Machine\' named the cycle every later chapter walked. \'Interacting with Your Computer\' named the devices and the usability instincts. \'Data Representation: a First Meeting\' went deepest - nine lessons - because bits, bases and codes carry everything else. \'Inside the Box\' opened the hardware. \'Software Families\' named the manager layer. \'Connecting Computers\' joined the machines. \'Files and Your Digital Space\' gave your work a home and a defence. And \'The Synthesis and the Doorstep\' - this chapter - put it all back together and pointed at the shelf.' },
    { kind: 'para', text: 'Say the census as a drumbeat, because that is how the engine pinned it and how the bench will ask it: 8 chapters, 38 written lessons - chapter 1 four, chapter 2 four, chapter 3 nine, chapter 4 five, chapter 5 four, chapter 6 four, chapter 7 four, chapter 8 four, so the column reads $4 + 4 + 9 + 5 + 4 + 4 + 4 + 4 = 38$. Chapter 3 is the high rung at nine lessons. Chapter 4 is the runner-up at five. Six of the eight chapters shipped exactly four - this chapter among them, as $3$ content lessons plus this review. The running totals climb 4, 8, 17, 22, 26, 30, 34, 38; the census strip in the bench\'s last question draws them as bricks. And one carried witness per chapter is enough to relight each one. That is the table below\'s whole job: cover the right column, read the title, and say the witness before you look.' },
    { kind: 'table', caption: 'The book census, closed: 8 chapters, 38 written lessons, one carried witness per chapter. The titles are verbatim; the witness column is the one-fact-per-chapter roll call the bench quotes.', head: ['The chapter', 'The title, verbatim', 'Lessons', 'The carried witness'], rows: [
      ['ch.1', 'The Computing Machine', '4', 'the I-P-O-S cycle: input, process, output, storage'],
      ['ch.2', 'Interacting with Your Computer', '4', 'the I/O census - the devices, usability, the assistive ones'],
      ['ch.3', 'Data Representation: a First Meeting', '9', 'hex digit = 4 bits; ASCII 7-bit = 128 codes'],
      ['ch.4', 'Inside the Box', '5', 'the memory hierarchy, motherboard to buses, ports, the clock'],
      ['ch.5', 'Software Families', '4', 'the OS as the manager layer between you and the hardware'],
      ['ch.6', 'Connecting Computers', '4', 'the 32 Mbps byte-witness: 4 x 8 = 32'],
      ['ch.7', 'Files and Your Digital Space', '4', '8 families / 37 extensions + the magic numbers'],
      ['ch.8', 'The Synthesis and the Doorstep', '4', 'the 8-stop map + the 9 doors (this review is its fourth seat)'],
    ] },
    { kind: 'example', title: 'Recap Illustration: the book census, checked rung by rung.', steps: [
      'Take the ladder a chapter at a time: chapter 1 ships 4 lessons, chapter 2 ships 4, and chapter 3 - the data-representation meeting - ships 9, the deepest dive in the book.',
      'Now, the middle: chapter 4 ships 5 lessons inside the box, and chapters 5, 6 and 7 ship 4 apiece - software families, connecting computers, files and your digital space.',
      'So, this chapter: 3 content lessons plus this review, 4 seats - the eighth chapter of four, and the book\'s last.',
      'Then, total the column: $4 + 4 + 9 + 5 + 4 + 4 + 4 + 4 = 38$ written lessons, and the running totals read 4, 8, 17, 22, 26, 30, 34, 38.',
      'Hence the ladder and its totals together: 4, 4, 9, 5, 4, 4, 4, 4 per chapter, running 4, 8, 17, 22, 26, 30, 34, 38 - the book closes at thirty-eight.',
    ], answer: 'chapters 1-8 ship 4, 4, 9, 5, 4, 4, 4, 4 lessons - 38 in all; running totals 4, 8, 17, 22, 26, 30, 34, 38.' },
    { kind: 'callout', tone: 'insight', title: 'What the book promised, and what it delivered', text: 'The promise was the machine from zero, and the delivery is checkable. You can now trace one photo from camera card to cloud and name every chapter it crosses - the map made walkable. You can price a file in two honest unit systems. You can sniff its magic number whatever its label claims. You can place every fact at one of eight stops, and name the shelf door each stop feeds. What the book deliberately did NOT deliver is equally part of the design. It named the file-system machinery and left it to \'Operating Systems\'. It named the cloud transport and left it to \'Computer Networks\'. It named the full threat theory and left it to \'Cybersecurity\'. It met the cipher and left \'Cryptography\' to do the work. A first book that tried to teach everything would teach nothing well. This one built the doorstep instead - and the doorstep is load-bearing.' },
    { kind: 'para', text: 'Close the book honestly, then, the way it opened: with a claim you can check. It claimed the machine becomes yours when you can name its parts AND its habits - the stops and the stewardship together. And it staked that claim on numbers that survive re-derivation: every census in these thirty-eight lessons was engine-pinned before its prose was written, and this review has re-run the newest of them cold. The ladder below is the whole book on one page: eight rungs, one carried witness each, the I-P-O-S spine above and the drumbeat $4 + 4 + 9 + 5 + 4 + 4 + 4 + 4 = 38$ below. It is the last figure of the book by design. If you can redraw it from memory, the book is yours. If you cannot, the rung that fails you is tonight\'s reading - and it is never more than one chapter away.' },
    { kind: 'figure', caption: 'The book in one map (F3, the closing figure): the eight chapters as a ladder of rungs - The Computing Machine (4 lessons), Interacting with Your Computer (4), Data Representation: a First Meeting (9), Inside the Box (5), Software Families (4), Connecting Computers (4), Files and Your Digital Space (4), and The Synthesis and the Doorstep (4). Each rung carries its verbatim title, its lesson count, its running total and one carried witness. The I-P-O-S spine sits above, and the census strip 4 + 4 + 9 + 5 + 4 + 4 + 4 + 4 = 38 written lessons sits below. The CS shelf keeps 44 planned books; this is the first of them, and the next door in registry order is Digital Logic Design.', svg: cf8RBookSvg() },

    // ================================================================
    // 7. THE REVIEW RITUAL, AS A PROCEDURE
    // ================================================================
    { kind: 'heading', text: 'The Review Ritual, as a Recipe' },
    { kind: 'para', text: 'Every unit review of this book has ended the same way. Now that the book itself ends, say the ritual once as a procedure - the five moves you would run on any chapter of any book on this shelf, written as the pseudocode this course has used for procedures since chapter 1. It is like the bedtime routine: same steps, every night, nothing forgotten. Run it tonight on chapter 8. Run it next month on chapter 3 (the nine-lesson rung most worth re-climbing). And run it whenever a new book closes. The ritual is the book\'s parting gift, and it fits in one breath.' },
    { kind: 'algorithm', title: 'The completion-review ritual (run it on any chapter you close)', lines: [
      { code: 'REDRAW the one map from memory - panels, arrows, spine', note: 'the chapter map first: if the frame will not redraw, the facts have nothing to hang on.' },
      { code: 'RE-SAY every census as a roll call, right columns covered', note: 'the censuses are the chapter\'s skeleton: flags, factors, rings, registers, stops, doors.' },
      { code: 'RE-DERIVE the arithmetic witnesses, pencil only', note: 'the ladder cells, the divide gaps, the register splits - re-derived, never re-memorised.' },
      { code: 'LABEL every estimate and illustrative rate as what it is', note: 'the honesty census: a number without its label is the rumour this book taught you not to quote.' },
      { code: 'PLACE every fact at its stop; every curiosity at its door', note: 'the synthesis test: name the stop that owns it and the shelf door it feeds.' },
      { code: 'SIT the mixed bench cold, then sleep on the failures', note: 'fifteen questions, pencil only; every miss names tonight\'s reading, one section away.' },
    ], note: 'The ritual terminates because each move either passes or names a section to reopen; six moves, one pass, one chapter closed.' },

    // ================================================================
    // 8. THE MIXED BENCH: FIFTEEN QUESTIONS
    // ================================================================
    { kind: 'heading', text: 'The Mixed Bench: Fifteen Questions' },
    { kind: 'para', text: 'The bench is the review\'s proof of work, and this one is the book\'s last: fifteen questions spanning all three lessons and, at the end, the whole book - censuses re-said, witnesses re-derived, limits spotted, facts placed at stops, curiosities matched to doors - graded in four sets from L1 to L4. Four of them are honest exam-style asks in the registers the corner above maps, and three deliberately cross chapter borders, because the closing review\'s job is to make the whole book fire at once. Work them with a pencil and no notes. Take a breath first - this is the last bench of the book. Every solution is written the way the examination hall wants it, one move per line. And every number was engine-pinned before its question was phrased - the rates are labelled illustrative, the user figure is labelled an estimate, and the honesty is the point.' },
    { kind: 'exercises', title: 'Exercises 8.R - the mixed bench across the chapter and the book', sets: [
      { level: 'L1', questions: [
        { q: 'A message arrives claiming to be your bank. The From line carries a different domain than every link inside. It opens \'Dear Customer\'. It warns the account closes in 24 hours. And the link\'s domain reads payrnent-portal - the r-n pair doing m\'s work. Name the red-flag census in full, then say which flags this message trips, and the safe habit that answers it.', solution: [
          'Recall the census as a roll call: sender mismatch, urgency pressure, generic greeting, unexpected link or attachment, lookalike domain - five flags in all.',
          'Now, read the message against it: the From line disagrees with the links - sender mismatch. The 24-hour deadline - urgency pressure. \'Dear Customer\' where a bank knows your name - generic greeting.',
          'So, the link was never ordered and its domain is a homoglyph: unexpected link, and lookalike domain - with the r-n pair wearing m\'s costume exactly as the modern-into-modem witness draws it.',
          'Hence the count and the answer: five of five flags tripped. The safe habit that answers is the fifth - verify the sender out-of-band, opening the bank\'s own app or site directly, never the message\'s link.',
        ], answer: 'all five flags tripped - sender mismatch, urgency pressure, generic greeting, unexpected link, lookalike domain; verify out-of-band.' },
        { q: 'Say the 2025 and the 2024 internet-use rows from the divide register. Then work out both examination-favourite gaps: internet use by income in 2024, and 5G access by income in 2025. Which gap is wider, and what does that say about how the divide moves?', solution: [
          'Recall the rows: in 2025 about 6 billion people are online and 2.2 billion remain offline. A year earlier, 2024, the count read 5.5 billion online (68%) against 2.6 billion offline.',
          'Now, the first gap: 2024 internet use ran 93% in high-income countries against 27% in low-income ones, so $93 - 27 = 66$ percentage points.',
          'So, the second gap: 2025 5G access ran 84% against 4%, so $84 - 4 = 80$ percentage points.',
          'Hence the full row set and the verdict: 2025 reads 6B online and 2.2B offline, and 2024 read 5.5B against 2.6B. The gaps are 66 points for internet use and 80 for 5G. The wider 80 says the frontier moved, so the divide moved with it - from connection to quality: the meaningful-connectivity ground.',
        ], answer: '2025: 6B online / 2.2B offline; 2024: 5.5B / 2.6B; gaps 66 points (internet use) and 80 points (5G) - the 80-point 5G gap is wider.' },
        { q: 'Climb the AI milestone ladder again: the six dated rungs from 1950 to 2022, and the four pinned gaps (1950 to 1956, 1966 to 1997, 1997 to 2017, 2017 to 2022). Which rung carried the coinage of the very term, and what does the launch rung\'s user figure actually claim?', solution: [
          'Climb the ladder: 1950, Turing\'s \'Computing Machinery and Intelligence\'; 1956, the Dartmouth workshop; 1966, ELIZA; 1997, Deep Blue beats Kasparov; June 2017, \'Attention Is All You Need\' names the Transformer; 30 November 2022, ChatGPT launches.',
          'Now, the gaps as arithmetic: $1956 - 1950 = 6$ years, $1997 - 1966 = 31$ years, $2017 - 1997 = 20$ years and $2022 - 2017 = 5$ years.',
          'So, the coinage: the 1956 Dartmouth workshop coined the term artificial intelligence - the ladder\'s second rung.',
          'Hence the whole ladder in one line - 1950, 1956, 1966, 1997, 2017, 2022, with gaps 6, 31, 20 and 5. And the launch rung\'s claim: roughly 100 million users within two months, which is a UBS estimate, labelled as such, never a census.',
        ], answer: '1950 / 1956 / 1966 / 1997 / 2017 / 2022; gaps 6, 31, 20 and 5 years; Dartmouth 1956 coined the term; the 100-million figure is a labelled UBS estimate.' },
        { q: 'Put each fact at its stop of the whole-machine map, and name the chapter that owns it: (a) the I-P-O-S cycle; (b) a hex digit is 4 bits; (c) the OS as the manager layer; (d) the byte-vs-bit witness 4 x 8 = 32 Mbps; (e) the 3-2-1 backup rule.', solution: [
          'Sort by the map\'s own order: the cycle is the spine the whole map hangs on - STOP 1, chapter 1, where the book began.',
          'Now, the number facts: a hex digit is 4 bits is representation ground - STOP 3, chapter 3 - and the manager layer is the software seat - STOP 5, chapter 5.',
          'So, the transfer and stewardship facts: the rate witness is transfer ground - STOP 6, chapter 6 - and the backup rule is the files-and-stewardship seat - STOP 7, chapter 7.',
          'Hence the placements in map order: STOP 1 (the cycle), STOP 3 (the hex digit), STOP 5 (the manager layer), STOP 6 (the 32 Mbps rate witness), STOP 7 (the backup rule) - five facts, five stops, one per fact by the one-stop law.',
        ], answer: 'STOP 1 the cycle; STOP 3 the hex digit; STOP 5 the manager layer; STOP 6 the 32 Mbps witness; STOP 7 the 3-2-1 rule.' },
        { q: 'The APWG register reads 963,994, 877,536, 932,923 and 989,123 for the four quarters of 2024, then 1,003,924 for Q1 2025 and 1,130,393 for Q2 2025. Add up the year, name the largest 2024 quarter, and price the Q2 2025 rise over Q1 2025.', solution: [
          'Add the year in pairs, the way the engine does: $963{,}994 + 877{,}536 = 1{,}841{,}530$, and $932{,}923 + 989{,}123 = 1{,}922{,}046$.',
          'Now, the year itself: $1{,}841{,}530 + 1{,}922{,}046 = 3{,}763{,}576$ attacks across 2024 - every quarter below the million line.',
          'So, the largest quarter of 2024 is Q4, at 989,123 - the year\'s high-water mark, and still below one million.',
          'Hence the register in one line: 3,763,576 attacks across 2024, Q4 the largest quarter at 989,123, and Q2 2025 standing at 1,130,393 - up 13% on Q1 2025\'s 1,003,924, past the million line at last.',
        ], answer: '3,763,576 attacks in 2024; Q4 the largest at 989,123; Q2 2025 = 1,130,393, up 13% on Q1 2025 (1,003,924).' },
      ] },
      { level: 'L2', questions: [
        { q: '(Re-derivation) From the spaces alone, work out two cells of the attack-time ladder: the 4-digit PIN at 10 guesses per second, and the 8-character full-mix password at a billion guesses per second. Then say what the same 8-character space costs at a trillion guesses per second, and why the ladder labels every rate illustrative.', solution: [
          'Take the PIN cell: the space is $10^4 = 10{,}000$, expectation halves it, and $5{,}000$ guesses at $10$ per second is $500$ s.',
          'Now, the 8-character full-mix cell: the space is $62^8 = 218{,}340{,}105{,}584{,}896$; halve it and divide by $10^9$ for $109{,}170$ seconds.',
          'So, the hours: $109{,}170 / 3600 = 30.3$ hours - a day and a bit at a billion per second.',
          'Then, the trillion-rate cell: the same halved space over $10^{12}$ is about $109$ seconds flat.',
          'Hence the three cells in one line: 500 s (which is 8.3 minutes) for the PIN; 109,170 s = 30.3 hours for the 8-char full-mix at a billion per second; 109 s at a trillion - every rate illustrative, and expectation always half the space.',
        ], answer: 'the PIN falls in 500 s = 8.3 minutes; the 8-char full-mix in 109,170 s = 30.3 hours at a billion per second, and 109 s at a trillion - illustrative rates.', figures: [
          { caption: 'The attack-time ladder drawn again for this solution: five rungs placed by log10 of their seconds - the PIN at 500 s, the 8-char mix at 30.3 hours and 109 s, 16 lowercase at 691 years and 16 full-mix at 755 million years - each at its pinned illustrative rate.', svg: cf8RLadderSvg() },
        ] },
        { q: '(Re-derivation) The 2022 e-waste register reads: 62 Mt generated, 22.3% formally collected and recycled, 7.8 kg per person per year, generation up 82% from 2010, and 82 Mt projected by 2030. Work out the collected mass, the uncollected mass, the 2010 baseline and the 2030 rise percentage - then close the register.', solution: [
          'Take the collected mass: $0.223 \\times 62 = 13.8$ Mt formally collected and recycled.',
          'Now, the complement: $0.777 \\times 62 = 48.2$ Mt uncollected - and the register closes: $13.8 + 48.2 = 62$ Mt.',
          'So, the baseline behind the 82% growth: $62 / 1.82 \\approx 34.1$ Mt generated back in 2010.',
          'Then, the projection: $(82 - 62) / 62 \\approx 32\\%$, so 82 Mt by 2030 is a 32% rise on 2022.',
          'Hence the register in one line: 62 Mt generated in 2022, 13.8 Mt (22.3%) collected, 48.2 Mt uncollected, about 34.1 Mt back in 2010, and 82 Mt projected by 2030 - a 32% rise, with documented recycling five times slower.',
        ], answer: '13.8 Mt collected (22.3%), 48.2 Mt uncollected, and 13.8 + 48.2 = 62; the 2010 baseline about 34.1 Mt; 82 Mt by 2030 = +32% on 62.', figures: [
          { caption: 'The e-waste register worked out for this solution: the 62 Mt bar split into 13.8 Mt collected (22.3%) and 48.2 Mt uncollected, with the 34.1 Mt 2010 baseline and the 82 Mt 2030 projection as chips beside it.', svg: cf8REWasteSvg() },
        ] },
        { q: '(Re-derivation) An offline attacker runs at a trillion guesses per second for a full year of 365.25 days. Work out the password strength in bits that holds the line against exactly that effort. Then place the pinned entropy rows against your bar: which rows fall and which clear?', solution: [
          'Count the year: $365.25 \\times 86{,}400 = 31{,}557{,}600$ seconds.',
          'Now, the guesses a year buys: $10^{12} \\times 31{,}557{,}600 \\approx 3.16 \\times 10^{19}$; expectation doubles the space, so the bar sits at about $6.31 \\times 10^{19}$.',
          'So, price it in bits: $\\log_2 6.31 \\times 10^{19} \\approx 65.8$, pinned honestly as the ~66-bit bar.',
          'Then, the rows against it: 47.63 (8 full-mix) and 56.41 (12 lowercase) fall below; 71.45 (12 full-mix), 75.21 (16 lowercase), 94.01 (20 lowercase) and 95.27 (16 full-mix) clear it.',
          'Hence the bar and its verdicts in one line: about 66 bits - 47.63 and 56.41 fall below it, 71.45, 75.21, 94.01 and 95.27 clear it, and 16 lowercase at 75.21 is the cheapest clear.',
        ], answer: 'the ~66-bit bar; falling rows 47.63 and 56.41 bits; clearing rows 71.45, 75.21, 94.01 and 95.27 bits - 16 lowercase at 75.21 is the cheapest clear.', figures: [
          { caption: 'The 66-bit bar grid for this solution: the six pinned entropy rows drawn as bars on a 40-to-100-bit scale, against the bar an offline year at a trillion guesses per second cannot cross. 47.63 and 56.41 fall; 71.45 through 95.27 clear.', svg: cf8RBarSvg() },
        ] },
        { q: '(Cross-chapter) One photo from the vertical slice measures 12 megapixels at 3 bytes per pixel (RGB). Price it at the bits stop (chapter 3: the byte count, then both unit systems), then at the network stop (chapter 6: the rate witness 4 x 8 = 32 Mbps). How long does the upload take, and which chapters did the arithmetic just cross?', solution: [
          'Take the bits stop first: $12{,}000{,}000$ pixels at $3$ bytes each is $36{,}000{,}000$ bytes.',
          'Now, name the size both ways, chapter 7\'s two unit systems carried in: $36{,}000{,}000 / 10^6 = 36$ MB decimal, and $36{,}000{,}000 / 1{,}048{,}576 = 34.33$ MiB binary.',
          'So, the network stop: the rate witness says $4 \\times 8 = 32$ Mbps is $4$ MB per second - the byte-vs-bit conversion chapter 6 pinned.',
          'Then, the upload: $36 / 4 = 9$ seconds at that rate.',
          'Hence the crossing: the size arithmetic is chapter 3\'s (with chapter 7\'s two honest unit systems) and the rate arithmetic is chapter 6\'s - one photo, two stops, 36,000,000 bytes = 36 MB = 34.33 MiB, uploading in 9 seconds at the 32 Mbps witness\'s 4 MB per second.',
        ], answer: '36,000,000 bytes = 36 MB = 34.33 MiB; at 4 MB per second (32 Mbps) the upload takes 9 seconds - chapters 3 and 6 crossed, with chapter 7\'s units carried.', figures: [
          { caption: 'The photo priced at two stops for this solution: the bits stop prices 12 megapixels at 3 bytes per pixel as 36,000,000 bytes = 36 MB = 34.33 MiB. The network stop prices the upload at 4 MB per second (the 32 Mbps witness) = 9 seconds.', svg: cf8RJourneySvg() },
        ] },
      ] },
      { level: 'L3', questions: [
        { q: '(Exam-style) The WEF Future of Jobs Report 2025 expects, by 2030: 170 million jobs created (14% of today\'s employment) and 92 million displaced (8%). Work out the net change, the churn share, and the creation-to-displacement ratio. Then quote the three skill-side percentages the register is pinned on (core skills changing, upskilling planned, AI transforming business).', solution: [
          'Take the triangle: $170 - 92 = 78$, so a net gain of 78 million jobs by 2030.',
          'Now, the churn: $14\\% + 8\\% = 22\\%$ of today\'s jobs are created-and-displaced churn.',
          'So, the ratio: $170 / 92 = 1.85$ to two places - creation outpaces displacement by nearly double.',
          'Then, the skill side the register pins: nearly 40% of core skills change by 2030, 77% of employers plan upskilling, and 86% expect AI and information-processing technologies to transform their business.',
          'Hence the register in one line: 170 million created, 92 million displaced, net +78 million by 2030, churn 22%, ratio about 1.85 - with 40% of core skills changing, 77% upskilling and 86% expecting AI transformation.',
        ], answer: 'net +78 million by 2030; churn 22%; ratio about 1.85; skill side: 40% of core skills changing, 77% planning upskilling, 86% expecting AI transformation.' },
        { q: '(Exam-style) Name the chapter\'s four AI limits. Then say which limit each of these claims trips: (a) a chatbot cites a 2019 paper that does not exist; (b) a model asked about this week\'s news answers from a 2023 boundary; (c) a hiring tool trained on ten years of skewed records ranks one group below another.', solution: [
          'Recall the census first: hallucination, training-data cutoff, bias inherited from data, no guaranteed understanding - four limits, the chapter\'s own checklist.',
          'Now, (a): a fluent citation that does not exist is hallucination - confidence in the prose is not evidence in the world.',
          'So, (b): answering this week\'s question from a 2023 boundary is the training-data cutoff - the world moved on after training stopped.',
          'Then, (c): skewed history in, skewed ranking out is bias inherited from data - the hiring-tool case the chapter named.',
          'Hence the drill\'s verdict: (a) hallucination, (b) training-data cutoff, (c) bias inherited from data - and the fourth limit, no guaranteed understanding, is the standing label underneath all three.',
        ], answer: 'the four limits: hallucination, training-data cutoff, bias inherited from data, no guaranteed understanding; (a) hallucination, (b) training-data cutoff, (c) bias inherited from data.' },
        { q: '(Exam-style) For each curiosity, name the shelf door it opens and the chapters that feed it: (a) how does the system actually store my file tree on the disc; (b) how does a cipher turn plaintext into ciphertext; (c) how does a model like the one launched in 2022 actually learn.', solution: [
          'Take (a): file-storage machinery is the ground this book kept naming and not teaching - the Operating Systems door, fed by chapter 5\'s manager layer and chapter 7\'s files.',
          'Now, (b): ciphers and keys are the Cryptography door, fed by 8.1\'s key-and-ciphertext meeting, with chapter 7\'s encryption vocabulary carried in.',
          'So, (c): how models learn is the AI family door - Artificial Intelligence first, then Machine Learning and its kin - fed by 8.2\'s honest register.',
          'Then, recall the corridor\'s shape: 9 CS doors plus the maths door, and the registry order points at Digital Logic Design as the next book.',
          'Hence the three placements: (a) the Operating Systems door, fed by chapters 5 and 7; (b) the Cryptography door, fed by 8.1 and chapter 7; (c) the AI family door, fed by 8.2 - three doors of the corridor\'s 9 plus the maths door.',
        ], answer: '(a) the Operating Systems door, fed by chapters 5 and 7; (b) the Cryptography door, fed by 8.1 and chapter 7; (c) the AI family door, fed by 8.2.' },
        { q: 'Walk the vertical slice properly: one photo from camera card to cloud. Name all eight stops it crosses in order, the chapter that owns each, and the witnesses it meets on the way. Name at least the magic-number layer and the rate layer.', solution: [
          'Start at the arrival: the photo enters as input on a removable-storage device - STOP 2, chapter 2\'s I/O census - under the spine that began it all, STOP 1\'s I-P-O-S cycle.',
          'Now, its bytes are read at the extension contract - STOP 7, chapter 7: the format families and the magic numbers, where PNG opens 89 50 4E 47 and JPEG opens FF D8 FF.',
          'So, its megapixels are bits and its sizes are base arithmetic - STOP 3, chapter 3; it is opened by an application the operating system manages - STOP 5, chapter 5 - in memory the box supplies - STOP 4, chapter 4.',
          'Then, it travels at a rate in bits per second - STOP 6, chapter 6, the 32 Mbps witness - and it is shared by a user who checked the link and locked the screen: STOP 8, chapter 8, the steward.',
          'Hence the full walk, STOP 1 to STOP 8: the cycle (STOP 1), the input devices (STOP 2), the bits (STOP 3), the box (STOP 4), the software (STOP 5), the network (STOP 6), the files (STOP 7), the steward (STOP 8) - one artefact, eight stops, meeting the 89 50 4E 47 and 32 Mbps witnesses on the way.',
        ], answer: 'STOP 1 the cycle, STOP 2 the devices, STOP 3 the bits, STOP 4 the box, STOP 5 the software, STOP 6 the network (32 Mbps), STOP 7 the files (PNG 89 50 4E 47), STOP 8 the steward.' },
      ] },
      { level: 'L4', questions: [
        { q: '(Exam-style, cross-chapter) A user adopts the passphrase policy this book argued for: twenty lowercase letters, unique per site, held in a password manager, with 2FA on the accounts that matter. (a) Price the passphrase in bits by the entropy law. (b) Place it against the ~66-bit bar. (c) Say which rung of the attack-time ladder it owns at a trillion guesses per second, illustrative rate. (d) If the password still leaks, name the rule that answers ransomware and the factor census that answers phishers.', solution: [
          'Take (a) by the law: $E = L \\log_2 N$, so twenty lowercase letters give $20 \\times \\log_2 26 = 94.01$ bits - the second-strongest row of the pinned ladder.',
          'Now, (b): the bar sits at about 66 bits, and 94.01 clears it by a wide margin - one breath short of the 16-full-mix top row at 95.27.',
          'So, (c): at the illustrative trillion-per-second rate, half of $26^{20}$ is about 316 million years of 365.25-day years - a rung far beyond the 691-year 16-lowercase cell and one short of the 755-million-year 16-full-mix rung.',
          'Then, (d): if the password still leaks, the ransomware answer is the carried 3-2-1 rule - 3 copies on 2 media kinds with 1 offsite - and the phisher\'s answer is the second factor, drawn from the census of 3 kinds (knowledge, possession, inherence) and taken from a DIFFERENT kind than the password.',
          'Hence the policy in one line: 94.01 bits for the 20 lowercase letters, clearing the ~66-bit bar, owning a rung near 316 million years at the illustrative 10¹²-per-second rate - with 3-2-1 the resilience and 2FA the second lock.',
        ], answer: '94.01 bits, well past the ~66-bit bar; about 316 million years at 10¹² guesses per second (illustrative); 3-2-1 answers ransomware, and 2FA pairs the password with a factor from knowledge, possession or inherence - a different kind.' },
        { q: '(Cross-chapter) Close the book\'s census: give the lesson count per chapter, chapters 1 to 8 in order, and the total. Say which two chapters break the run of four. And name one carried witness for chapter 3, chapter 6 and chapter 7 from the census table.', solution: [
          'Recall the drumbeat chapter by chapter: 4, 4, 9, 5, 4, 4, 4, 4 - chapter 1 four, chapter 2 four, chapter 3 nine, chapter 4 five, chapters 5 through 8 four each.',
          'Now, the total: $4 + 4 + 9 + 5 + 4 + 4 + 4 + 4 = 38$ written lessons across 8 chapters.',
          'So, the run-breakers: chapter 3 with 9 lessons (the data-representation deep dive) and chapter 4 with 5 (inside the box) - every other chapter shipped exactly four.',
          'Then, the witnesses: chapter 3 carries hex digit = 4 bits and ASCII\'s 128 codes; chapter 6 carries the byte-vs-bit witness 4 x 8 = 32 Mbps; chapter 7 carries the 8 families / 37 extensions census with the magic numbers.',
          'Hence the census closes: 4 + 4 + 9 + 5 + 4 + 4 + 4 + 4 = 38 written lessons in 8 chapters - chapter 3 the 9-lesson high carrying hex 4 bits and ASCII 128, chapter 4 at 5, chapter 6 the 32 Mbps witness, chapter 7 the 37 extensions.',
        ], answer: 'chapters 1-8 ship 4 + 4 + 9 + 5 + 4 + 4 + 4 + 4 = 38 lessons; chapter 3 (9 lessons) and chapter 4 (5) break the run; witnesses: hex 4 bits + ASCII 128 (ch 3), 32 Mbps (ch 6), 37 extensions (ch 7).', figures: [
          { caption: 'The book-census verification strip for this solution: eight bricks labelled chapter 1 to chapter 8 carrying 4, 4, 9, 5, 4, 4, 4 and 4 lessons, with the running totals 4, 8, 17, 22, 26, 30, 34 and 38, closing at 38 written lessons.', svg: cf8RCensusSvg() },
        ] },
      ] },
    ] },

    // ================================================================
    // 9. THE VOCABULARY HARVEST
    // ================================================================
    { kind: 'heading', text: 'The Word Harvest' },
    { kind: 'para', text: 'The chapter\'s terms, one line each - the ten the three lessons built and this review re-shelved into the glossary. Cover the right column and read the left as a roll call; any silence names the lesson to reopen. Six of the ten are new this chapter and four are the book\'s oldest friends said one last time. That is the right proportion for a closing review: the new words of the steward, judged against the machine\'s whole map.' },
    { kind: 'terms', items: [
      { term: 'phishing', def: 'social engineering delivered as a trustworthy-looking message - an attack on the human, not the machine; the APWG register counted 3,763,576 attacks across 2024.' },
      { term: 'social engineering', def: 'hacking the human rather than the machine: persuasion dressed as authority, urgency or familiarity, answered by the five-flag census and out-of-band verification.' },
      { term: 'two-factor authentication', def: 'pairing a password with a factor from a SECOND kind - knowledge, possession or inherence - so a stolen password alone no longer opens the door.' },
      { term: 'digital divide', def: 'the gap in access to computing and, just as much, the gap in the quality of access: 6 billion online against 2.2 billion offline in 2025, with 66- and 80-point gaps by income.' },
      { term: 'meaningful connectivity', def: 'the ITU frame for access that actually works: speed, reliability, affordability and skills - the divide measured as quality, not just connection.' },
      { term: 'hallucination', def: 'a fluent but false AI output - a citation that does not exist, delivered without hesitation; the first of the chapter\'s four AI limits.' },
      { term: 'e-waste', def: 'discarded electrical and electronic equipment; the 2022 register reads 62 Mt generated, 7.8 kg per person, 22.3% = 13.8 Mt formally collected.' },
      { term: 'whole-machine map', def: 'the 8-stop stack of this book, one stop per chapter, with the information processing cycle as its spine - every pinned number lives at exactly one stop.' },
      { term: 'doorstep', def: 'the shelf corridor this book feeds: 9 CS doors - from Digital Logic Design to the AI family - plus the maths door chapter 3 borrowed from.' },
      { term: 'I-P-O-S', def: 'the information processing cycle - input, process, output, storage - the four-stage spine of the map and the book\'s first and last word.' },
    ] },

    // ================================================================
    // 10. CHECK YOURSELF
    // ================================================================
    { kind: 'heading', text: 'Check Yourself' },
    { kind: 'para', text: 'Five questions: one per lesson, and two across the book\'s own census. Cover the options, commit to an answer, and only then read the explanation - because each one says why every wrong option fails. This is the last quiz of the CS shelf\'s first book. Make the key yours rather than the marks. Then close the book with a smile.' },
    { kind: 'quiz', items: [
      { q: 'The APWG phishing register crossed a line in 2025. Which quarter does the review quote for that crossing, and at what count?', options: ['Q4 2024, at 989,123 - the largest quarter of 2024', 'Q2 2025, at 1,130,393 - up 13% on Q1 2025', 'the 2024 year as a whole, 3,763,576 attacks', 'Q1 2025, at 1,003,924 - the first quarter past a million'], answer: 1, explain: 'The keyed option is the Q2 2025 quarter: 1,130,393 attacks, up 13% on Q1 2025 - the quarter the review keeps quoting because it confirms the crossing. Option 0 quotes Q4 2024, the largest quarter of 2024, but every 2024 quarter stayed below one million, so it cannot be the crossing. Option 2 quotes the 2024 YEAR in total, 3,763,576 - the annual register, not a quarter, and not the crossing. Option 3 names the genuine first-past-the-line quarter, Q1 2025 at 1,003,924, but the question asks for the quarter the review quotes for the crossing\'s confirmation, which is the larger quarter that followed. Say the shape, not just the number: four quarters below the line, then two above it.' },
      { q: 'Of the record 62 Mt of e-waste generated in 2022, how much was formally collected and recycled?', options: ['48.2 Mt - the uncollected share', '34.1 Mt - the 2010 baseline', '7.8 kg - the per-person line', '13.8 Mt - 22.3% of the register'], answer: 3, explain: 'The formally collected and recycled mass is 22.3% of 62 Mt, which is 13.8 Mt - the keyed option. Option 0 quotes the uncollected complement, 48.2 Mt (77.7%): the part that never reached formal recycling, which is the register\'s warning, not its collection. Option 1 quotes the implied 2010 baseline, about 34.1 Mt, which is a different year\'s generation behind the 82% growth, not a share of 2022. Option 2 quotes the per-capita line, 7.8 kg per person per year - a rate, not a mass. The register closes on the keyed value: 13.8 + 48.2 = 62, and documented recycling still rises five times slower than generation.' },
      { q: 'Sixteen lowercase letters, attacked offline at a trillion guesses per second (an illustrative rate), hold out for about how long?', options: ['500 s', '30.3 hours', '109 seconds', '755 million years', '691 years'], answer: 4, explain: 'The keyed option is 691 years: half of the 26¹⁶ space (about 4.36 x 10²² possibilities) at 10¹² guesses per second, counted in 365.25-day years. Option 0 is the 4-digit PIN\'s cell - a 10,000-space at 10 guesses per second, about 8.3 minutes, which is why a PIN is never a password. Option 1 is the 8-character full-mix cell at a billion per second (half of 62⁸ is 109,170 seconds). Option 2 is the SAME 8-character cell at the trillion rate - the lesson being that the same password lives in two worlds, throttled online and naked offline. Option 3 is the 16 FULL-MIX rung (about 4.77 x 10²⁸ possibilities), which clears into hundreds of millions of years. Length is the only rung that buys years, and the rates stay labelled illustrative.' },
      { q: 'At which stop of the whole-machine map does the byte-vs-bit rate witness 4 x 8 = 32 Mbps live?', options: ['STOP 6, the network stop (chapter 6)', 'STOP 3, the bits stop (chapter 3)', 'STOP 7, the files stop (chapter 7)', 'STOP 1, the cycle stop (chapter 1)'], answer: 0, explain: 'The rate witness belongs to STOP 6, the network stop: bits-per-second is transfer ground, and chapter 6 owns the byte-vs-bit conversion - 4 MB per second is 4 x 8 = 32 Mbps. Option 1 names STOP 3, the bits stop, which owns representation facts such as hex digit = 4 bits and ASCII\'s 128 codes - numbers about meaning, not motion. Option 2 names STOP 7, the files stop, which owns the format families, the tree and the 3-2-1 rule - storage and stewardship, not transfer. Option 3 names STOP 1, the cycle stop, which owns the I-P-O-S spine itself - the frame everything hangs on, not a rate. The one-stop law makes the placement unique: every fact lives at exactly one stop.' },
      { q: 'How many written lessons close this book?', options: ['32 - eight chapters of four each', '44 - the shelf\'s planned book count', '38 - the drumbeat 4+4+9+5+4+4+4+4', '34 - the running total after chapter 7'], answer: 2, explain: 'The keyed option is 38: the drumbeat reads 4 + 4 + 9 + 5 + 4 + 4 + 4 + 4, because chapter 3 shipped nine lessons and chapter 4 five, while the other six chapters shipped four each. Option 0 assumes four everywhere and forgets the two rung-breakers - the nine-lesson data-representation dive and the five-lesson box. Option 1 quotes 44, which is the CS shelf\'s planned BOOK count, not this book\'s lesson count - a scale error the census strip exists to prevent. Option 3 quotes 34, the running total after chapter 7, which forgets this chapter\'s four seats entirely. Close the census as the engine does: 4, 8, 17, 22, 26, 30, 34, 38 - the book ends at thirty-eight.' },
    ] },

    // ---------- the close of the book ----------
    { kind: 'para', text: 'The book closes here, and it closes the way it opened: with the machine made ordinary. Eight chapters and thirty-eight lessons ago you owned a switch. Now you own the stops and the stewardship together - the cycle and the devices, the bits and the box, the manager and the network, the files and their defences, and this chapter\'s double gift: the habits that keep the machine yours and the honest registers that keep your judgement yours. Take the map through whichever door opens next: \'Digital Logic Design\' in registry order, because chapter 3\'s bits are still warm; \'Operating Systems\' for the file-system machinery this book kept naming; \'Computer Networks\' for the cloud that carries your offsite copy; \'Cybersecurity\' for the full threat theory behind the five flags; the AI family for the honest theory behind the four limits. The shelf keeps 44 planned books, and the first of them is now behind you. The review\'s last word is the book\'s first principle, said once more at bench speed: name the stop, quote the witness, label the estimate - and the machine, at last, is yours.' },
  ],
}

export const chapter8: Chapter = {
  number: 8,
  slug: 'the-synthesis-and-the-doorstep',
  title: 'The Synthesis and the Doorstep',
  summary: 'Chapter 8 closes the book. First the safety kit every user must own: spotting tricky messages, strong passwords, backups — with the deep theory waiting in the Cybersecurity book. Then the machine set honestly into its world: who is online, what work becomes, what AI really is, and the waste we must mend. Then the whole-machine map: eight stops, one per chapter, redrawn from memory — and the corridor of nine doors, one for each book on the shelf, so this reader always knows which door opens next.',
  status: 'complete',
  lessons: [
    lesson81, lesson82, lesson83, lesson8R,
  ],
  plannedLessons: [],
}
