import type { Lesson } from '../../../src/data/library/types'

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
  struct: '#16a34a', ink: '#166534', mid: '#65a30d', teal: '#0d9488',
  tealInk: '#0f766e', conn: '#d97706', accent: '#ea580c', warn: '#dc2626',
  panelA: '#ffedd5', panelB: '#fef3c7', faint: '#5eead4', white: '#ffffff',
  paper: '#fffdf5',
}
const f81 = 'ui-sans-serif, system-ui, sans-serif'

/* text helper — one canonical attribute order (x, y, weight, size,
   fill, anchor) so the engine's clip audit can parse every label */
function cf81T(x: number, y: number, size: number, fill: string, anchor: 'start' | 'middle' | 'end', txt: string, bold = false): string {
  return `<text x="${x}" y="${y}"${bold ? ' font-weight="bold"' : ''} font-size="${size}" fill="${fill}" text-anchor="${anchor}">${txt}</text>`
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
    { name: '4-digit PIN', sub: 'space 10^4 - rate 10/s', secs: 500, time: '8.3 minutes', col: c81.conn },
    { name: '8-char full-mix', sub: 'space 62^8 - rate 10^9/s', secs: 109170, time: '30.3 hours', col: c81.accent },
    { name: '8-char full-mix', sub: 'space 62^8 - rate 10^12/s', secs: 109, time: '109 seconds', col: c81.accent },
    { name: '16 lowercase', sub: 'space 26^16 - rate 10^12/s', secs: 691 * YEAR, time: '691 years', col: c81.teal },
    { name: '16 full-mix', sub: 'space 62^16 - rate 10^12/s', secs: 755e6 * YEAR, time: '755 million years', col: c81.struct },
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
    s.push(`<rect x="${barX}" y="${rowTop}" width="${bw.toFixed(1)}" height="30" rx="4" fill="${c81.panelB}" stroke="${r.col}" stroke-width="2.5"/>`)
    s.push(cf81T(barX + bw + 10, rowTop + 20, 10, c81.ink, 'start', r.time, true))
  }
  s.push(cf81T(360, 185, 9, c81.accent, 'start', 'faster rig: 10^9 to 10^12 per second'))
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
  s.push(`<rect x="20" y="62" width="400" height="330" rx="10" fill="${c81.white}" stroke="${c81.struct}" stroke-width="2.5"/>`)
  s.push(`<rect x="20" y="62" width="400" height="26" rx="10" fill="${c81.tealInk}"/>`)
  s.push(cf81T(220, 79, 9.5, c81.white, 'middle', 'NEW MESSAGE - composed witness', true))
  s.push(cf81T(32, 106, 9.5, c81.ink, 'start', 'From: Your Bank <billing@yourbank-secure.net>', true))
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
    s.push(`<rect x="${card.cx - 110}" y="${card.cy - 32}" width="220" height="64" rx="8" fill="${card.fill}" stroke="${card.stroke}" stroke-width="2.5"/>`)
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
    s.push(`<circle cx="${cx}" cy="${cy}" r="${radii[i]}" fill="${i === 0 ? c81.paper : 'none'}" stroke="${ringCols[i]}" stroke-width="3"/>`)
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
    s.push(`<rect x="408" y="${y0 + 16}" width="24" height="20" rx="4" fill="${c81.panelB}" stroke="${legend[i].col}" stroke-width="2.5"/>`)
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
  const adv = 0.62 * fs /* the audit's own per-character estimate, used as the layout advance */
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
  s.push(cf81T(345, 80, 9.5, c81.accent, 'middle', 'rn collapses to m'))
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
  s.push(cf81T(345, 164, 9.5, c81.accent, 'middle', 'the letter l becomes the digit 1'))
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
  s.push(cf81T(W / 2, 42, 9.5, c81.tealInk, 'middle', 'E = L x log2 N first, then the ladder arithmetic at 10^12 guesses per second'))
  /* the grid: computed column edges */
  const x0 = 24
  const gw = 712
  const fr = [0.24, 0.14, 0.24, 0.16, 0.22]
  const colX: number[] = [x0]
  for (const f of fr) colX.push(colX[colX.length - 1] + f * gw)
  const head = ['password', 'E in bits', 'space', 'rate', 'expected time']
  const rows = [
    ['10 lowercase', '47.00', '1.41 x 10^14', '10^12/s', '70.6 seconds'],
    ['12 full-mix', '71.45', '3.23 x 10^21', '10^12/s', '51.1 years'],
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
  s.push(cf81T(40, 218, 9, c81.tealInk, 'start', '26^10 / 2 / 10^12 = 70.6 s  (26^10 = 141,167,095,653,376)'))
  s.push(cf81T(40, 238, 9, c81.tealInk, 'start', '62^12 / 2 / 10^12 = 1.61 x 10^9 s = 51.1 years'))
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
  s.push(`<rect x="600" y="62" width="140" height="240" rx="8" fill="${c81.panelA}" stroke="${c81.accent}" stroke-width="2.5"/>`)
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
    'By the end of this lesson you can read the APWG phishing ladder honestly - 963,994 / 877,536 / 932,923 / 989,123 attacks across the four quarters of 2024, summing to 3,763,576, every 2024 quarter below one million - and place Q2 2025\'s 1,130,393, up 13 per cent (126,469 attacks) on Q1 2025\'s 1,003,924, in its context.',
    'By the end of this lesson you can triage any incoming message against the red-flag census - sender mismatch, urgency pressure, generic greeting, unexpected link or attachment, lookalike domain - and say what to do when any one flag appears: stop and verify out-of-band.',
    'By the end of this lesson you can catch a homoglyph at a glance\'s expense - the rn-for-m swap that turns modern into modem, the digit 1 standing in for the letter l - and unmask the hidden extension invoice.pdf.exe that displays as invoice.pdf (MITRE T1036.007 ground).',
    'By the end of this lesson you can carry the entropy law $E = L \\times \\log_2 N$ forward, compute rows such as 47.63 / 71.45 / 75.21 / 94.01 / 95.27 bits, defend the verdict LENGTH BEATS COMPLEXITY (16 lowercase at 75.21 bits beats 8 full-mix at 47.63 bits), and place any password on the attack-time ladder at honestly labelled illustrative rates.',
    'By the end of this lesson you can state the factor census - knowledge, possession, inherence - classify any login\'s checks against it, explain why two-factor authentication breaks the phishing economics, and say honestly why SMS codes are the weakest common channel (SIM swap risk).',
    'By the end of this lesson you can run a 3-2-1 backup audit (3 copies, 2 media, 1 offsite - the offline copy being the one the malware cannot reach), explain the exposure window between disclosure and your update, and name the five habits of the safe-habits census.',
  ],
  prerequisites: ['cf-unit-7-completion-review'],
  sources: ['cs-cf-web-ground-ch08'],
  blocks: [
    // ================================================================
    // 1. THE USER'S SIDE OF THE WAR
    // ================================================================
    { kind: 'heading', text: 'The User\'s Side of the War' },
    { kind: 'para', text: 'Lesson 7.3 handed you the arithmetic of protection: the entropy law $E = L \\times \\log_2 N$ that prices a password in bits, the 3-2-1 backup rule that survives a disk disaster, and the malware census of six - virus, worm, trojan, ransomware, spyware, adware - each named and each counted. That arithmetic described the *locks*. This lesson describes the *doors*, because in the real world almost nobody kicks a door down. Attacks arrive dressed as messages, wearing the livery of your bank, your courier, your own colleague, and they ask you - politely, urgently - to open the door yourself. Lesson 8.1 is the user\'s side of the war: how attacks actually arrive, and the four habits that blunt nearly all of them.' },
    { kind: 'para', text: 'Fix the cast list early, because the chapter keeps returning to it. The four habits are: a long, unique password for every account, kept by a password manager; two-factor authentication wherever it is offered; updates applied promptly, so known holes close; and the 3-2-1 backup that answers ransomware when everything else fails. None of the four requires you to understand cryptography, and none requires money. Each is a habit in the plain sense - a small repeated act whose power is cumulative - and each attacks a different link in the chain an intruder must climb. Around them sit five daily practices, the safe-habits census, which close the gaps the big four leave open.' },
    { kind: 'para', text: 'One piece of honesty before we begin, and it sets the method for the whole chapter. This lesson is the **every-user meeting** with security. The full threat theory - attacker models, defence economics, the taxonomy of intrusions, the mathematics of trust - belongs to the **Cybersecurity** book on this shelf, and we will name that doorstep every time we approach it. The machinery that turns plaintext into ciphertext properly belongs to **Cryptography**. Below the backup habit lies the file-system machinery that **Operating Systems** owns, and the offsite copy rides the cloud transport that **Computer Networks** owns. Here you learn what a user must *do* and *notice*; the why-in-full lives next door. Learn this lesson as a driver learns the controls: thoroughly, honestly, and without pretending to be the engine.' },
    { kind: 'callout', tone: 'insight', title: 'Why a user lesson at all?', text: 'Lesson 7.3\'s arithmetic says a 16-lowercase password holds out 691 years against an attacker burning a trillion guesses per second - yet accounts fall by the million every quarter. The gap between that arithmetic and the headlines is not a flaw in the arithmetic; it is the human being who reuses the password, clicks the link, and approves the prompt. Security failures are rarely failures of mathematics. They are failures of habit at the point of arrival - and the point of arrival is almost always a person. That is why this lesson exists, and why its census of habits matters as much as any formula.' },

    // ================================================================
    // 2. HOW ATTACKS ARRIVE: PHISHING AND SOCIAL ENGINEERING
    // ================================================================
    { kind: 'heading', text: 'How Attacks Arrive: Phishing and Social Engineering' },
    { kind: 'para', text: 'Begin with the shape of the modern problem. Machines have grown hard to break head-on: operating systems patch themselves, browsers warn, disks encrypt by default, and the naive network attack of the 1990s is now an afternoon\'s work for a defence team to smother. So the intruder\'s attention moved to the one component of every system that cannot be patched on a Tuesday night - the person at the keyboard. **Social engineering** is the name for this turn: hacking the human, not the machine. Instead of finding a flaw in your software, the attacker finds a flaw in your procedure - your trust in a logo, your obedience to urgency, your reluctance to appear rude - and walks through it.' },
    { kind: 'callout', tone: 'definition', title: 'Definition — social engineering', text: '*Social engineering* is said to be the manipulation of a person, rather than a machine, into breaking a normal security procedure - revealing a credential, approving a payment, or opening a payload they would not otherwise touch. In symbols: the attacker attacks $\\text{person} \\times \\text{procedure}$, not $\\text{software} \\times \\text{bug}$ - the flaw exploited is trust, and the payload rides on your own authority.' },
    { kind: 'para', text: 'Phishing is social engineering\'s most successful child, and the arrival vector for a large share of everything else in this lesson. A phishing message is a forgery that impersonates a trusted institution - a bank, a tax office, a courier, an employer - and asks you to do one of three things: hand over a credential, approve a movement of money, or open an attachment that quietly installs something. The word itself is a respelling of *fishing*, and the image is exact: bait cast in bulk, a hook waiting in whichever mouth happens to close on it.' },
    { kind: 'para', text: 'For example, consider three arrivals, all ordinary, all composed for this lesson. (i) A message claiming to be your bank says unusual activity was detected and asks you to verify your account through a link - the link leads somewhere else entirely. (ii) A finance clerk receives an email that appears to be from the managing director, asking for an urgent vendor payment before a deadline - the address, examined raw, belongs to nobody in the company. (iii) A text message says a parcel is held at customs and a small fee is due - the fee page asks for card details and a one-time code. Three costumes, one skeleton: impersonation, a pretext, and a payload.' },
    { kind: 'list', marker: 'roman', items: [
      'Impersonation: the message wears the identity of an institution you already trust.',
      'Pretext: it offers a story - fraud, deadline, fee - that makes acting feel urgent and normal.',
      'Payload: it ends in a credential harvest, a payment, or an attachment that runs code.',
    ] },
    { kind: 'para', text: 'How big is this in practice? The Anti-Phishing Working Group (APWG), the industry body that has tallied phishing reports for two decades, counted the quarterly attacks below - and the numbers deserve a careful read, because a careful read is the whole point of a table. Every quarter of 2024 stayed below one million attacks. Q1 2025 crossed the line narrowly at 1,003,924, and Q2 2025 climbed further to 1,130,393 - up 126,469 on the quarter before, a rise APWG rounds to 13 per cent. These are the counts of *observed attacks*, the ones industry sensors catch; treat them as a floor, not a ceiling.' },
    { kind: 'table', caption: 'The APWG phishing ladder, as observed. Read the last two rows against the million line: 2024 never crossed it; 2025 crossed it in the first quarter and climbed in the second.', head: ['Quarter', 'Phishing attacks observed', 'How to read it'], rows: [
      ['Q1 2024', '963,994', 'the year opens high, below the million line'],
      ['Q2 2024', '877,536', 'the year\'s dip - and its weakest quarter'],
      ['Q3 2024', '932,923', 'the climb resumes'],
      ['Q4 2024', '989,123', 'the year\'s peak, 10,877 short of a million'],
      ['2024 total', '3,763,576', 'the sum of the four quarters'],
      ['Q1 2025', '1,003,924', 'the million line crossed, narrowly'],
      ['Q2 2025', '1,130,393', 'up 126,469 on Q1 2025 - 13 per cent'],
    ] },
    { kind: 'para', text: 'Sit with the shape of that ladder before moving on. The four 2024 quarters average 940,894 attacks - the mean of 3,763,576 over four - and swing across a range of 111,587, from the dip of 877,536 in Q2 to the peak of 989,123 in Q4. Then the character changes: Q2 2025 stands 141,270 above the strongest quarter of 2024, and the trend it continues has no natural ceiling. Each attack is nearly free to send; each needs only one recipient to be tired, rushed, or trusting. Volume is the strategy, which is why the defence cannot be to out-spend it - only to make each attempt fail on arrival. That is exactly what the red-flag census in the next section trains you to do.' },
    { kind: 'example', title: 'Illustration 1. Read the APWG ladder: sum the four quarters of 2024, locate the weakest and strongest, and place Q2 2025 against the million line.', steps: [
      'Take the four 2024 counts: 963,994 + 877,536 + 932,923 + 989,123.',
      'So, the sum is $3{,}763{,}576$ attacks for the year - the figure to quote when one number must stand for 2024.',
      'Now, the mean: $3{,}763{,}576 / 4 = 940{,}894$ per quarter, with a range of $989{,}123 - 877{,}536 = 111{,}587$.',
      'And, check the million line: all four 2024 quarters sit below it, Q4 missing by just $1{,}000{,}000 - 989{,}123 = 10{,}877$.',
      'Hence 2024 totalled 3,763,576 with every quarter below one million; Q1 2025 crossed at 1,003,924 and Q2 2025 climbed to 1,130,393 - 141,270 above Q4 2024, and 126,469 (13 per cent) above Q1 2025.',
    ] },
    { kind: 'callout', tone: 'historical', title: 'A note on the word — phishing', text: 'The term appeared in the mid-1990s, when attackers harvested credentials from users of America Online with messages about expired cards and overdue bills. The odd spelling is generally traced to the older *phone phreaking* tradition, whose practitioners respelled "f" as "ph" - though as with most slang etymologies, the primary sources are folklore and the retellings disagree. We pass the story on as a legend, which is how the dictionaries treat it too. The one part that is not legend: the technique worked then, it works now, and it has grown from a nuisance into the arrival vector for most of the intrusion chain that the Cybersecurity book dissects.' },
    { kind: 'callout', tone: 'insight', title: 'The economics behind the volume', text: 'A phishing campaign costs almost nothing to run: the messages are scripted, the mailing lists are bought or scraped, and the forged page is a copy of a real one. Against this near-zero cost stands a fat tail of payoffs - one harvested credential can empty an account, and one ransomware foothold can idle a hospital. When a crime costs nothing to attempt and occasionally pays enormously, the rational strategy is volume: cast 3,763,576 times in a year, as the 2024 ladder shows, and let probability do the rest. The user\'s counter-strategy is the mirror image: no message, however ordinary, gets to act on your authority without passing the census.' },

    // ================================================================
    // 3. THE RED-FLAG CENSUS
    // ================================================================
    { kind: 'heading', text: 'The Red-Flag Census' },
    { kind: 'para', text: 'You do not need to smell a forgery, and you do not need forensics. Nearly every phishing message - whatever its costume - raises at least one of five warnings, and our census teaches them as questions you put to the message. The census is ours, built for this lesson, and it is deliberately short: five flags you can run in ten seconds, in order, every time a message asks you to do anything. One flag earns suspicion. Two or more, and you treat the message as hostile until verified.' },
    { kind: 'table', caption: 'The red-flag census: five warnings, each phrased as the question you ask of the message. Any one flag earns suspicion; verify out-of-band before acting.', head: ['Flag', 'What it looks like', 'The question to ask'], rows: [
      ['sender mismatch', 'display name says Your Bank, address says billing@yourbank-secure.net', 'does the raw address agree with the claimed sender?'],
      ['urgency pressure', 'account closes in 24 hours; act now; final notice', 'who benefits from my hurry?'],
      ['generic greeting', 'Dear Customer, Dear User, Dear Account Holder', 'does the sender know me by name?'],
      ['unexpected link or attachment', 'a Verify button; an invoice.pdf.exe you never asked for', 'did I ask for this?'],
      ['lookalike domain', 'yourbank-secure.net standing in for yourbank.com', 'is the domain real, read character by character?'],
    ] },
    { kind: 'para', text: 'Take the flags one at a time. **Sender mismatch** is the gap between the friendly name your mail app displays and the raw address underneath it; the app shows "Your Bank" because the sender *declared* that name, and declaring a name costs nothing. Learn to expand the address and read it - the declaration is marketing, the address is fact. **Urgency pressure** is the oldest tool in the catalogue: a deadline collapses your judgement window, which is precisely its purpose. Institutions that genuinely need urgent action - a real fraud team, a real hospital - accept a call back on the number you already hold; con men do not. **Generic greeting** flags the message that addresses a *population*, not a person: your bank knows your name, and so does your courier; "Dear Customer" is the tell of a cast net.' },
    { kind: 'para', text: 'The remaining two flags concern the payload. **Unexpected link or attachment** asks the simplest question in the census - did I ask for this? An invoice you never discussed, a parcel fee for a parcel you never ordered, a "secure message" from a service you do not use: the unexpectedness itself is the warning, before you even look at what the thing is. **Lookalike domain** is the subtlest flag, and it deserves its own section: the domain in the address - or in the link behind the button - may differ from the real one by a single character, a hyphen, or a swapped tail, differing precisely as much as it must to pass a glance. When the flags point at a link, hover before you click and read the true destination; when they point at an attachment, remember lesson 7.2\'s hidden extension, which returns below with its own witness.' },
    { kind: 'figure', caption: 'The phishing anatomy board: one composed message carrying all five flags, each anchored and annotated. The sender\'s display name disagrees with its address (1), a 24-hour clock does the convincing (2), the greeting knows no name (3), a verify button and an invoice.pdf.exe attachment arrive unasked (4), and the domain yourbank-secure.net masquerades for yourbank.com (5). Our own drawing - no real brand names.', svg: cf81AnatomySvg() },
    { kind: 'example', title: 'Illustration 2. Triage the composed message from the anatomy board: name every red flag it raises, and say what to do next.', steps: [
      'Take the message line by line, as the census orders it.',
      'So, the From line reads Your Bank but the address is billing@yourbank-secure.net - flag 1, sender mismatch, and flag 5 is already stirring: the domain adds a hyphen and swaps the tail.',
      'Now, the subject: account closes in 24 hours - flag 2, urgency pressure, a clock doing the convincing.',
      'And, the greeting: Dear Customer - flag 3, generic; the sender does not know your name.',
      'Hence all five flags: sender mismatch, urgency pressure, generic greeting, the unexpected verify link and invoice.pdf.exe attachment, and the lookalike domain - treat the message as hostile, and verify out-of-band before acting on anything it asks.',
    ] },
    { kind: 'callout', tone: 'warn', title: 'Caution — urgency is the con man\'s clock', text: 'Every pressure technique - the 24-hour closure, the final notice, the "your account will be suspended" - exists to shrink the time you spend thinking. The defence is a single rule: **the more urgent the message, the more slowly you move**. A genuine institution survives a phone call made on the number you already hold, a delay of an hour, a second reading. A forgery often does not survive even one of those. When a message insists that you hurry, treat the insistence itself as the first fact about it.' },
    { kind: 'para', text: 'Because the census is short, it can be run as a procedure - the same five questions, in the same order, every time. The block below is that procedure written down; run it until it is reflex, the way 7.2 taught you to read a file\'s extension before opening it. Note the last two lines: the census ends in a stop, not a verdict. Flags raise suspicion; they do not convict - a real bank fraud alert genuinely is urgent, and honest messages can be clumsy. What settles the question is always verification out-of-band: a channel you chose, a number you already hold, untouched by the message that prompted you.' },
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
    { kind: 'para', text: 'The fifth flag deserves its own machinery, because it attacks your *eyes* rather than your judgement. A **homoglyph** is a character - or a small cluster of characters - whose printed shape is nearly identical to another\'s. In many sans-serif typefaces, the two-letter cluster "rn" and the single letter "m" are close to indistinguishable; so are the digit "1" and the lowercase "l"; so are "0" and "O". An attacker who wants a domain that survives a glance does not need to hack anything - only to register the lookalike and wait. The witness of this lesson: swapping "rn" for "m" turns the word **modern** into **modem** - six characters become five, and in ordinary print the two words look like twins.' },
    { kind: 'callout', tone: 'definition', title: 'Definition — homoglyph', text: 'A *homoglyph* is a character or character-cluster whose visual shape is nearly identical to that of a different character or cluster - "rn" against "m", the digit 1 (code 0x31) against the letter l (code 0x6C), zero against capital O - such that two *different* strings print as near-twins. In symbols: $\\text{modern} \\neq \\text{modem}$ while their glyphs satisfy $\\text{glyphs}(rn) \\approx \\text{glyphs}(m)$ - the strings differ, the pictures barely do.' },
    { kind: 'para', text: 'Run the witness both ways, because the direction is the lesson. The real brand **modern**-billing.com ends its first word in the cluster "rn"; the impostor registers **modem**-billing.com, whose first word ends in a single "m". Read either at reading speed and your eye delivers the same word - which is the point, since your eye is a pattern-matcher, not a comparator. Our second pair works the same trick with a different glyph: **paypal** against **paypa1**, where the final letter l (code 0x6C) is replaced by the digit 1 (code 0x31). One character in six differs; the codes differ by a wide margin; the printed shapes, in the fonts this page uses, do not. Domain registration is cheap and character-by-character inspection is free - which is precisely why the fifth gate of the triage asks you to pay the free cost.' },
    { kind: 'example', title: 'Illustration 3. The homoglyph hunt: given the pairs modern/modem and paypal/paypa1, say which member of each pair is the impostor and why.', steps: [
      'Take the first pair and count: modern runs 6 characters, modem runs 5 - they are not even the same length.',
      'So, the swap site: modern ends in the cluster "rn", modem ends in a single "m", and in sans-serif those glyphs are near-identical - the impostor is modem.',
      'Now, the second pair: paypal and paypa1 both run 6 characters and differ in exactly one position.',
      'And, that position is the last: the letter l (code 0x6C) against the digit 1 (code 0x31) - the impostor is paypa1.',
      'Hence both impostors win only at a glance: read character by character - or type the address fresh - and the disguise fails.',
    ] },
    { kind: 'callout', tone: 'warn', title: 'Caution — your eye completes patterns, it does not compare strings', text: 'Human reading is prediction: the eye samples a word and the brain supplies the rest, which is why "rn" reads as "m" and why a lookalike domain survives. The counter-habit is mechanical, and there are three: zoom in until single characters are separate; read the address aloud, one character at a time; or best of all, never click through - type the address yourself, or use a bookmark you made earlier. The glance that serves you well all day is exactly the instrument the homoglyph attacks.' },
    { kind: 'para', text: 'The hidden extension is the homoglyph\'s partner in the file system, and you met it in lesson 7.2\'s census of deceptions. A file named **invoice.pdf.exe** is a program whose name wears a document\'s costume: because desktop systems hide the final extension by default, the file displays as **invoice.pdf**, and the double extension - the classic trojan trick, catalogued in MITRE\'s technique T1036.007 as ground we banked in chapter 7 - does the rest. The red-flag census catches this at the fourth gate: an attachment you did not ask for is suspicious regardless of what it claims to be, and an attachment whose visible name hides its true type is doubly so. Where the homoglyph attacks the reading of a *domain*, the hidden extension attacks the reading of a *filename*; the defence is identical in both - character-by-character inspection, and a refusal to act on the unasked-for.' },
    // ================================================================
    // 5. PASSWORDS CARRIED FORWARD: LENGTH BEATS COMPLEXITY
    // ================================================================
    { kind: 'heading', text: 'Passwords Carried Forward: Length Beats Complexity' },
    { kind: 'para', text: 'Lesson 7.3 priced a password with one line of arithmetic, and that price is worth carrying forward word for word, because every habit in this lesson buys either bits or second factors. Entropy counts the guesses: if your password runs $L$ characters and every character is drawn from an alphabet of $N$ symbols, the space of possibilities is $N^L$ strings, and the brute-force hardness of the password is the base-2 logarithm of that space. Equation (1) is the law restated; the whole of this section is its corollaries.' },
    { kind: 'equation', latex: 'E = L \\log_2 N \\tag{1}', note: 'The entropy law, carried from lesson 7.3: $L$ characters from an alphabet of $N$ symbols carry $E$ bits of brute-force resistance.' },
    { kind: 'para', text: 'The two levers sit in plain view, and their unequal pricing is the point. Length $L$ multiplies the whole answer; alphabet size $N$ sits inside a logarithm, which grows miserly. Doubling $N$ from 26 to 52 adds only one bit per character, while doubling $L$ adds the whole per-character value a second time. Concretely, $\\log_2 26 = 4.7004$ bits per lowercase character against $\\log_2 62 = 5.9542$ bits per full-mix character - 26 lower plus 26 upper plus 10 digits - so enrichment buys at most 1.25 bits a character, while four extra lowercase characters buy $4 \\times 4.7004$, nearly 19 bits. Hold that ratio in your head and the table below becomes inevitable before you compute a single row.' },
    { kind: 'derivation', title: 'Pricing an eight-character full-mix password', statement: 'A password uses all 62 mixed symbols and runs 8 characters - the classic forced-composition policy. Price it in bits, then price a 16-character all-lowercase password against it.', steps: [
      { label: 'Count the alphabet', formula: 'N = 26 + 26 + 10 = 62', explanation: 'Lowercase and uppercase letters plus the ten digits: the full mix an 8-character composition rule demands.' },
      { label: 'Apply the entropy law', formula: 'E = 8 \\log_2 62', explanation: 'Length 8 against alphabet 62: the law multiplies the two.' },
      { label: 'Evaluate the logarithm', formula: 'E = 8 \\times 5.9542 = 47.63 \\text{ bits}', explanation: 'Each mixed character carries 5.9542 bits of space, so eight of them carry just under 48 bits in all.' },
      { label: 'Price the lowercase rival', formula: 'E = 16 \\log_2 26 = 16 \\times 4.7004 = 75.21 \\text{ bits}', explanation: 'Twice the length at the smaller alphabet: sixteen plain lowercase letters, no digits, no symbols.' },
    ], result: 'Hence $E_{62}(8) = 47.63$ bits while $E_{26}(16) = 75.21$ bits: sixteen plain lowercase letters beat eight fully mixed characters by more than 27 bits.' },
    { kind: 'table', caption: 'The entropy rows, every one recomputed from the law. The teaching rows (10 to 15 lowercase) show the one-year bar of the next section being approached rung by rung.', head: ['Password', 'Alphabet N', 'Length L', 'Bits per char', 'Entropy E'], rows: [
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
    { kind: 'callout', tone: 'theorem', title: 'Length beats complexity', text: 'Under the entropy law $E = L \\log_2 N$, two passwords demand equal brute-force effort whenever their $L \\log_2 N$ values are equal - the split between length and alphabet is free to vary. In particular $16 \\log_2 26 = 75.21$ bits exceeds $8 \\log_2 62 = 47.63$ bits, so the longer password with the *smaller* alphabet is the stronger one. Composition rules that trade length for symbol variety move the bits the wrong way: this is the verdict LENGTH BEATS COMPLEXITY, and it is the single most quotable line of chapter 7 carried into chapter 8.' },
    { kind: 'example', title: 'Illustration 4. Price two passwords with the law: a 12-character full-mix and a 16-character all-lowercase, then compare both with the 8-character full-mix baseline of 47.63 bits.', steps: [
      'Take the full-mix alphabet first: $26 + 26 + 10 = 62$ symbols, so each character carries $\\log_2 62 = 5.9542$ bits.',
      'So, the 12-character row: $E = 12 \\times 5.9542 = 71.45$ bits.',
      'Now, the lowercase alphabet: 26 symbols, each carrying $\\log_2 26 = 4.7004$ bits.',
      'And, the 16-character row: $E = 16 \\times 4.7004 = 75.21$ bits.',
      'Hence 71.45 bits and 75.21 bits - both clear the 47.63-bit baseline, and the longer all-lowercase password is the stronger of the two: length beats complexity.',
    ], answer: '71.45 bits and 75.21 bits; the 16-character lowercase password is the stronger.' },
    { kind: 'para', text: 'Modern guidance agrees with this arithmetic, and its shape is worth quoting because examinations ask for it. NIST SP 800-63B - the digital-identity guideline we banked as chapter 7 ground - sets a minimum length of 8 characters but requires that sites allow up to at least 64, precisely so that a passphrase, several words strung together, is never rejected by a maxlength box. The same guidance retires two old rituals. Forced composition rules - one uppercase, one digit, one symbol - are dropped, because they shrink the space users actually draw from and push real passwords toward predictable shapes like P@ssw0rd1. Scheduled rotation without reason is dropped too: a password changed under monthly pressure becomes a predictable walk, not a fresh draw. None of this is licence for laziness. It is a redirect of effort away from ritual and towards the two things that actually move bits: length and uniqueness.' },
    { kind: 'callout', tone: 'insight', title: 'The passphrase habit', text: 'Four uncommon words run 20 to 25 characters and clear every bar in this lesson while staying typeable and memorable - the cheapest security you will ever buy. The words must be genuinely chosen: no song lyrics, no film quotes, no famous first lines, because those are dictionary material to an attacker. Lived inside the 64-character allowance that NIST SP 800-63B demands, a passphrase is simply the entropy law used the way it wants to be used - length bought with memorisable material.' },
    { kind: 'para', text: 'Uniqueness is the other half of the habit, and its failure mode has a name this chapter keeps: the reuse domino. One password, five sites, one breach - and five accounts fall in a line. The mechanics are unforgiving. When a site is breached, the stolen password file is cracked offline at hardware speed, and the harvested strings are then replayed at every other site where the same email address signed up. No amount of length survives that arithmetic: a 95-bit password reused on five sites has the effective security of the least careful of those five sites. The cure is mechanical. A password manager holds one strong master credential - the single thing you memorise - and generates a unique, full-length, full-mix string for every site you register at, so the domino is never stood up in the first place.' },
    { kind: 'callout', tone: 'warn', title: 'Caution - a substituted password is not a new password', text: 'Swapping a for @, s for the dollar glyph, o for 0 does not create a new character so much as a new habit, and every cracking wordlist encodes the habit already: the mutated dictionary is a standard tool. What looks like 62-symbol richness in your head is, to the attacker, a short dictionary word wearing a small number of standard disguises - a few extra bits, not a new alphabet. Lengthen instead of decorating: four random words beat one decorated one by an order of magnitude of bits.' },

    // ================================================================
    // 6. THE ATTACK-TIME LADDER AND THE BAR
    // ================================================================
    { kind: 'heading', text: 'The Attack-Time Ladder and the Bar' },
    { kind: 'para', text: 'Bits are an honest currency but an abstract one; users reasonably ask the question in *time*. The bridge is a rate. If an attacker tries $r$ guesses per second and walks the space evenly, the expected time to hit your password is half the space divided by the rate - half, because on average the winner sits midway through the search. Equation (2) is the entire bridge, and every rung of the ladder below is one substitution into it.' },
    { kind: 'equation', latex: 'T_{\\text{expected}} = \\frac{N^L}{2r} \\tag{2}', note: 'Expected time to a brute-force hit: half the space, divided by the guess rate. The rates in this lesson are illustrative, and every time on the ladder is an expectation, not a guarantee.' },
    { kind: 'para', text: 'Two honest labels before the numbers. First, the rates are ours - illustrative classroom rates, chosen round - 10, $10^9$ and $10^{12}$ guesses per second - so that the arithmetic stays transparent; a real rig is faster or slower, and GPU farms press against the top of the range for fast hashes. Second, the ONLINE/OFFLINE distinction decides which rate applies to you. An online attack, guessing at a live login form, meets throttling - the server clamps the guess rate: lockouts, delays and CAPTCHAs drag the effective rate toward the slow end, which is why a bank can safely accept a 4-digit PIN at a cash machine. An offline attack - a stolen password file cracked on the attacker\'s own hardware - runs at hardware speed with no server in the loop, and that is the rate a password must be built to survive. The ladder shows both regimes, and says which is which.' },
    { kind: 'figure', caption: 'The attack-time ladder: five rungs on one logarithmic scale, bar lengths computed from the expected seconds. The 4-digit PIN falls in 8.3 minutes at 10 guesses per second (an online-style rate); the 8-character full-mix falls in 30.3 hours at a billion guesses per second but only 109 seconds at a trillion - the rate change, not the password, moved the rung; 16 lowercase letters hold out 691 years and 16 full-mix characters 755 million years at the fast rate. Rates illustrative; expected = half the search space.', svg: cf81LadderSvg() },
    { kind: 'derivation', title: 'The eight-character rung, end to end', statement: 'An 8-character full-mix password faces an offline rig at $10^9$ guesses per second. Compute the expected time, then repeat the same password at $10^{12}$ guesses per second.', steps: [
      { label: 'Write the space', formula: '62^8 = 218{,}340{,}105{,}584{,}896', explanation: 'The full-mix alphabet to the eighth power: every possible 8-character string, a number just past two hundred trillion.' },
      { label: 'Halve it for the expectation', formula: '\\frac{62^8}{2} = 109{,}170{,}052{,}792{,}448', explanation: 'The expected winner sits midway through an evenly walked space, so the expected run is half of it.' },
      { label: 'Divide by the slow rig', formula: 'T = \\frac{109{,}170{,}052{,}792{,}448}{10^9} \\approx 109{,}170 \\text{ s}', explanation: 'At a billion guesses per second the expectation is a hundred and nine thousand seconds and change.' },
      { label: 'Convert to hours', formula: 'T = \\frac{109{,}170}{3600} = 30.3 \\text{ hours}', explanation: 'A day and a quarter of unattended cracking - one working week of a rig left running over a long weekend.' },
      { label: 'Repeat at the fast rig', formula: 'T = \\frac{109{,}170{,}052{,}792{,}448}{10^{12}} \\approx 109 \\text{ s}', explanation: 'A thousandfold rise in rate divides the time by a thousand: under two minutes.' },
    ], result: 'Hence the 8-character full-mix rung reads 109,170 seconds - 30.3 hours - at the slow rig, and 109 seconds at the fast one: the password did not change, the hardware did.' },
    { kind: 'table', caption: 'The attack-time ladder in full, every cell from equation (2). Note the two PIN rows: online-style rates, throttled by the very machine being attacked - and note how the 8-character row moves a thousandfold when the rate does.', head: ['Rung', 'Space', 'Rate', 'Expected time'], rows: [
      ['4-digit PIN', '10,000', '10/s (online-style)', '500 s = 8.3 minutes'],
      ['4-digit PIN, fast rig', '10,000', '10^4/s', '0.5 s'],
      ['6-digit PIN', '1,000,000', '10^4/s', '50 s'],
      ['8-char full-mix', '218,340,105,584,896', '10^9/s', '109,170 s = 30.3 hours'],
      ['8-char full-mix, fast rig', '218,340,105,584,896', '10^12/s', '109 seconds'],
      ['16 lowercase', 'about 4.36 x 10^22', '10^12/s', '691 years'],
      ['16 full-mix', 'about 4.77 x 10^28', '10^12/s', '755 million years'],
    ] },
    { kind: 'example', title: 'Illustration 5. Place two PINs on the ladder: a 4-digit PIN at 10 guesses per second, then the same PIN against a faster rig at 10,000 guesses per second.', steps: [
      'Take the 4-digit space: $10^4 = 10{,}000$ codes, so the expected run is half of it, 5,000 guesses.',
      'So, at 10 guesses per second: $5{,}000 / 10 = 500$ seconds, which is $500 / 60 = 8.3$ minutes.',
      'Now, the faster rig: the same expected 5,000 guesses at $10^4$ per second take $5{,}000 / 10^4 = 0.5$ seconds.',
      'Hence 500 seconds, that is 8.3 minutes, at the slow rate and half a second at the fast one - a PIN is a convenience lock for a throttled channel, never a defence against a machine.',
    ], answer: '500 seconds = 8.3 minutes at 10 per second; 0.5 seconds at 10,000 per second.' },
    { kind: 'para', text: 'A rate and a deadline fix a bar, and the bar is the number to carry out of this section. Say you want a password whose expected survival against a $10^{12}$-per-second rig is one full year. The honest year is 365.25 days - 31,557,600 seconds - and the expected run must fill it, so the space must satisfy $N^L = 2 \\times 10^{12} \\times 31{,}557{,}600$, which works out to $6.31152 \\times 10^{19}$. Taking base-2 logs gives 65.77 bits, which we round and quote as about 66 bits. That is the bar. Read the entropy table against it and the lesson\'s advice falls out in one sweep: 8 full-mix at 47.63 and 12 lowercase at 56.41 fall short; 14 lowercase at 65.81 grazes the line; 16 lowercase at 75.21, 20 lowercase at 94.01 and 16 full-mix at 95.27 clear it comfortably.' },
    { kind: 'equation', latex: 'E_{\\text{bar}} = \\log_2\\!\\left(2 \\times 10^{12} \\times 31{,}557{,}600\\right) = 65.77 \\text{ bits} \\approx 66 \\text{ bits} \\tag{3}', note: 'The one-year bar: the entropy whose expected cracking time, at $10^{12}$ guesses per second, equals one 365.25-day year.' },
    { kind: 'example', title: 'Illustration 6. Set the bar: an attacker burns $10^{12}$ guesses per second for one full year of 365.25 days. Find the space swept, take its base-2 log, and check four rows of the entropy table against the result.', steps: [
      'Take the honest year: $365.25 \\times 86{,}400 = 31{,}557{,}600$ seconds.',
      'So, for the expected run to last the year, the space must satisfy $N^L / 2 = 10^{12} \\times 31{,}557{,}600$, hence $N^L = 2 \\times 10^{12} \\times 31{,}557{,}600 = 6.31152 \\times 10^{19}$.',
      'Now, take the logarithm: $E = \\log_2(6.31152 \\times 10^{19}) = 65.77$ bits, quoted as about 66 bits.',
      'Check the rows: 8 full-mix at 47.63 bits and 12 lowercase at 56.41 bits fall short; 14 lowercase at 65.81 bits grazes the line; 16 lowercase at 75.21 bits and 16 full-mix at 95.27 bits clear it.',
      'Hence about 66 bits is the bar - any password at or above it expects to survive a full year of a trillion guesses every second.',
    ], answer: 'The bar is 65.77 bits, quoted as about 66 bits.' },
    { kind: 'callout', tone: 'warn', title: 'Caution - the ladder is a model, and attackers know it', text: 'Real crackers do not walk the space evenly. They run dictionaries, mutated wordlists, and patterns harvested from previous breaches, so a human-chosen 16-character password can fall far faster than its 691 years - entropy prices a uniformly random string, and habit prices the human. This is exactly why NIST SP 800-63B asks for length AND screening against lists of known-breached passwords, and why the password manager, which draws uniformly at random, is the honest way to collect the bits the formula promises.' },
    { kind: 'formula', name: 'The entropy law', latex: 'E = L \\log_2 N', note: 'Length times the base-2 log of the alphabet: the brute-force price of a uniformly random password, in bits.' },
    { kind: 'formula', name: 'Expected attack time', latex: 'T_{\\text{expected}} = \\frac{N^L}{2r}', note: 'Half the space over the guess rate; the honest year is 31,557,600 seconds of 365.25 days.' },
    { kind: 'formula', name: 'The one-year bar', latex: 'E \\ge \\log_2\\!\\left(2r \\times 31{,}557{,}600\\right)', note: 'The entropy that expects to survive a full year at rate r; at 10^12 per second this is 65.77 bits, about 66.' },
    { kind: 'para', text: 'One more reading of the ladder, and it is the most important one. Every rung priced a uniformly random string; every real password is chosen by a person, and people are the weak alphabet. The honest conclusion is not that 75 bits makes you safe - it is that no single ring ever makes you safe. The password is one ring. The next section adds a second, made of a completely different material: not more bits in your head, but a factor the phisher cannot type.' },

    // ================================================================
    // 7. TWO-FACTOR AUTHENTICATION: THE FACTOR CENSUS
    // ================================================================
    { kind: 'heading', text: 'Two-Factor Authentication: The Factor Census' },
    { kind: 'para', text: 'Suppose the worst happens anyway: a phisher harvests your password, or a breach leaks it. The second ring exists for exactly that day. Two-factor authentication - 2FA - asks the login to demand a second proof, of a *different kind* from the first, so that owning one factor is not enough to open the account. The word to hold is *different*. Two passwords, however strong, are one factor twice; the census below is the complete list of what a proof can be made of, and the difference between its members is where the security lives.' },
    { kind: 'callout', tone: 'definition', title: 'Definition - two-factor authentication', text: 'A login is said to use *two-factor authentication* if it requires proofs from two different kinds of factor - knowledge, possession or inherence, the census of three below. In symbols: the set of checks must span two distinct kinds; repeating one kind, however strong, leaves the login single-factor.' },
    { kind: 'para', text: 'THE FACTOR CENSUS. Authentication proofs come in exactly three kinds, and every scheme you will ever meet is a draw from this census. **Knowledge** is something you know: a password, a PIN, the answer to a security question. **Possession** is something you have: the phone a code arrives on, a bank card in your wallet, a hardware key in your pocket. **Inherence** is something you are: your fingerprint, the geometry of your face, the sound of your voice. The census is short enough to memorise and complete enough to classify anything - know, have, are - and classification is all this section asks of you.' },
    { kind: 'table', caption: 'The factor census of three, with everyday examples and the cost each kind imposes on an attacker who would steal it.', head: ['Kind', 'Gloss', 'Everyday examples', 'What stealing it costs'], rows: [
      ['knowledge', 'something you know', 'password, PIN, security answer', 'a copy - typeable, transmissible, leakable'],
      ['possession', 'something you have', 'SMS code, app code, hardware key, bank card', 'the object itself, or a route to it'],
      ['inherence', 'something you are', 'fingerprint, face scan, voice', 'your body, or a convincing forgery of it'],
    ] },
    { kind: 'figure', caption: 'The three factors: knowledge (something you know - password, PIN, security answer), possession (something you have - phone code, hardware key) and inherence (something you are - fingerprint, face, voice) at the three vertices, with the verdict at the centre: any two different kinds make two-factor authentication.', svg: cf81FactorsSvg() },
    { kind: 'para', text: 'For example, walk one ordinary login through the census. (i) The site first asks your password - a string you know, drawn from the knowledge census. (ii) It then sends a six-digit code to your phone, and the proof is not the digits but the *arrival* of the digits on a device registered to you - a possession. (iii) On a phone with a fingerprint reader, the app finally asks for your thumb - inherence. Three checks, three different kinds; any two of them would already have made the login two-factor, and the third simply deepens the pile.' },
    { kind: 'list', marker: 'roman', items: [
      'Knowledge - the password, the PIN, the security answer: whatever lives in your memory and can be typed to a stranger.',
      'Possession - the code on your phone, the bank card, the hardware key: whatever proves a registered object is present.',
      'Inherence - the fingerprint, the face, the voice: whatever proves the body registered is the body present.',
    ] },
    { kind: 'example', title: 'Illustration 7. Classify a login that asks your password, then a code sent to your phone, then (on a phone with a reader) your thumb: name the factor of each check, and say whether the login is two-factor.', steps: [
      'Take the checks one at a time, in the order the login asks them.',
      'So, the password is something you know - a knowledge factor.',
      'Now, the code on your phone is something you have - a possession factor; the proof is the arrival, not the digits.',
      'And, the thumb on the reader is something you are - an inherence factor.',
      'Hence knowledge, possession and inherence all appear; any two different kinds would already make the login two-factor, and this one runs all three.',
    ], answer: 'knowledge, possession and inherence - three kinds, so certainly two-factor.' },
    { kind: 'para', text: 'Why does the second factor break the phishing economics? Because the phisher\'s product is a string. The forged page exists to collect what you can type - a knowledge factor - and a knowledge factor is exactly the thing that copies perfectly. A possession does not copy: the code refreshes on a device the phisher does not hold, and the hardware key answers a challenge from the *real* site, which the forged page cannot issue. So the stolen password fails when the second factor is absent, and the account holds. Run the campaign economics: a million messages cost nothing, but a million SIM swaps, a million stolen phones, a million forged fingerprints do not - the bulk campaign stops paying, which is the whole reason it stops.' },
    { kind: 'callout', tone: 'insight', title: 'The SMS honesty', text: 'A code sent by SMS is a possession factor - the proof is your phone - but it rides the weakest common channel, and we say so plainly: a SIM swap moves your number to the attacker\'s SIM, and the codes then arrive on the attacker\'s device. App-based codes, which generate on the phone itself with no message to intercept, and hardware keys, which cannot be relayed at all, are the stronger choices; where an offer of an app code or a key exists beside the SMS option, take it. The full analysis of channel strength is the Cybersecurity book\'s ground - this lesson only asks you to know the ranking and the reason.' },
    { kind: 'example', title: 'Illustration 8. A phisher harvests your password from a forged page. Say why the account still holds when the second factor is a code on your phone, and what changes if the second factor is nothing at all.', steps: [
      'Take what the phisher actually owns after the harvest: one string you typed - a single knowledge factor.',
      'So, at the real login the server asks for the second factor: a fresh code generated on or sent to your phone, a possession the phisher does not hold.',
      'Now, run the economics: converting one phished account now needs a SIM swap, a stolen phone, or a prompt you can be tricked into approving - extra work, extra cost, extra risk on every single account.',
      'Hence the stolen password alone cannot pass the second factor, and the cheap bulk campaign stops paying; with no second factor, the single harvested string opens the account outright.',
    ], answer: 'the stolen password alone cannot pass the second factor - and with no second factor, it opens the account outright.' },
    { kind: 'para', text: 'Two honest limits, so the ring is not oversold. First, an attacker who controls the *channel* can relay a code, and attackers who bombard you with approval prompts hope you will tap Accept out of fatigue - never approve a prompt you did not trigger. Second, 2FA protects the login, not the session: a device already logged in stays logged in, which is why the final habit of this lesson is to log out when you are done. Neither limit undoes the ring; both are reasons to wear it knowingly. The deeper theory - attacker models, channel analysis, the economics of relay attacks - is the Cybersecurity doorstep, named and left open.' },

    // ================================================================
    // 8. UPDATES AND PATCHING: THE EXPOSURE WINDOW
    // ================================================================
    { kind: 'heading', text: 'Updates and Patching: The Exposure Window' },
    { kind: 'para', text: 'The third habit is the least glamorous and among the most effective: when an update is offered, take it. Software does not wear out, but it *leaks*: researchers and attackers both keep finding flaws in code that was already shipped, and every flaw, once public, has a shelf life measured in the time it takes you to click Install. A patch closes a known hole - nothing more romantic than that, and nothing more important, because the alternative is a door whose key is already circulating.' },
    { kind: 'callout', tone: 'definition', title: 'Definition - patch', text: 'A *patch* is a vendor-issued repair that closes a known vulnerability in software you already run. Patching adds no new wall; it shuts a door that was discovered standing open. In symbols: the flaw set of your machine is the known flaws of the shipped version minus the flaws the patch closes, plus whatever remains undiscovered.' },
    { kind: 'callout', tone: 'definition', title: 'Definition - exposure window', text: 'The *exposure window* is the span between a vulnerability\'s public disclosure and the moment your own machine is updated - the period during which the hole is known, its exploit may be circulating, and your copy of the software is still open. Your window, not the vendor\'s: the clock keeps running on your side of the fence.' },
    { kind: 'para', text: 'Fix the arithmetic with a timeline you can reuse in any examination. A flaw is disclosed on 2026-11-02. The vendor studies it, builds the repair, and ships the patch on 2026-11-16 - a vendor lag of 14 days, during which the hole is public and no repair exists at all. The update lands on your machine on 2026-11-29 - a further 13 days of user lag, during which the repair existed and you had not taken it. The total exposure window is 14 + 13 = 27 days, and the sobering read is that only the final 13 were ever under your control. The vendor\'s lag you cannot compress; your own lag you can compress to nearly zero - that is the whole habit.' },
    { kind: 'example', title: 'Illustration 9. A flaw is disclosed on 2026-11-02, the vendor patches it on 2026-11-16, and you apply the update on 2026-11-29. Compute the vendor lag, your lag, and your total exposure window.', steps: [
      'Take the vendor lag first: from 2026-11-02 to 2026-11-16 is $16 - 2 = 14$ days.',
      'So, your own lag: from 2026-11-16 to 2026-11-29 is $29 - 16 = 13$ days.',
      'Now, check the total: disclosure to your update is $29 - 2 = 27$ days, and the parts agree, $14 + 13 = 27$.',
      'Hence the exposure window is 27 days - 14 of them the vendor\'s, 13 of them yours, and only the last 13 were ever yours to shorten.',
    ], answer: '14 days vendor lag + 13 days user lag = 27 days of exposure.' },
    { kind: 'callout', tone: 'warn', title: 'Caution - unpatched is a door with a known key circulating', text: 'Between disclosure and your update, the flaw is public knowledge: researchers write it up, and exploit code spreads to the same forums the defenders watch. An unpatched machine is not merely weak - it is weak in a way that has been *published*, with the attack pre-written. Worms that sweep the internet hours after a patch ships are aimed at exactly this population: the machines whose owners pressed Remind me tomorrow.' },
    { kind: 'para', text: 'The practice is small enough to state in three lines. Turn on automatic updates for the operating system, the browser, and the phone - the three surfaces attackers touch most. Restart when asked, because many patches finish installing only at the restart; an update pending is an update absent. And extend the habit to the forgotten boxes - the router, the television, the old tablet in a drawer - each a door on the same corridor. Nothing here costs money or skill; all of it costs only the surrender of a little convenience, which is the recurring price of every habit in this lesson.' },

    // ================================================================
    // 9. BACKUP AS THE RANSOMWARE ANSWER
    // ================================================================
    { kind: 'heading', text: 'Backup as the Ransomware Answer' },
    { kind: 'para', text: 'When every other ring fails, the fourth habit answers. Ransomware lands, encrypts the files it can reach, and demands payment for the key - and the demand is only as strong as your alternatives are weak. Lesson 7.3 taught the rule that removes the alternative problem, and chapter 8 carries it forward verbatim because it is the single sentence of resilience: keep 3 copies of your data, on 2 different media, with 1 copy offsite - the 3-2-1 rule.' },
    { kind: 'list', marker: 'roman', items: [
      'Three copies of the data - the working copy plus two more, so no single failure is the end of the file.',
      'Two different media - disk and drive, drive and cloud - so one medium\'s failure mode cannot take both spare copies.',
      'One copy offsite - another building, another city, a cloud region - so one fire, one flood, one burglary is not the end of the archive.',
    ] },
    { kind: 'callout', tone: 'definition', title: 'Definition - ransomware', text: '*Ransomware* is malware that encrypts a victim\'s files and demands payment for the decryption key. Its lever is the absence of a second copy: pay, or lose the data. The 3-2-1 rule removes the lever - and the offline copy is the one the malware cannot reach.' },
    { kind: 'para', text: 'Read the rule against the attack and see which clause earns its keep. Ransomware encrypts everything it can *reach* - the working copy, certainly, and any attached drive, and any cloud sync folder mounted like a local disk. What it cannot reach is a copy that is offsite and offline: the drive you unplugged after the last backup, the vault that syncs only when you open it. That offline copy is the ransomware answer, and it is worth saying precisely why: not because it prevents the attack, but because it survives it. Backup is resilience, not prevention - the attack still lands, the machine still must be cleaned, the week is still lost - but the data walks out of the fire, and the ransom note has nothing to stand on.' },
    { kind: 'callout', tone: 'insight', title: 'Resilience is not prevention', text: 'The four habits split into two families, and confusing them is a classic examination slip. The password ring, the two-factor ring and the patch ring are *prevention* - they try to stop the attack succeeding. The backup ring is *resilience* - it assumes the attack succeeds and answers the morning after. A household with perfect prevention and no backup is one clever phish away from losing everything; a household with imperfect prevention and an offline copy is one bad week away from losing nothing that matters. Prevention protects the machine; resilience protects the data.' },
    { kind: 'example', title: 'Illustration 10. Audit a student\'s backups: Priya keeps her coursework on her laptop, copies it to a USB stick that travels in the same backpack, and syncs it to a cloud drive. Run the 3-2-1 audit and name the weakness.', steps: [
      'Take the copies first: laptop, USB stick, cloud - three copies, so the first rule reads 3 of 3.',
      'So, the media: internal disk, flash stick, cloud service - three kinds, where only two were needed.',
      'Now, the offsite count: the cloud copy is offsite, so the third rule is met on paper.',
      'And, the weakness: the USB stick rides in the same backpack as the laptop - one lost bag takes both local copies at once, which is a location failure, not a media failure.',
      'Hence 3 copies, 3 media, 1 offsite on paper - but the two local copies share a single fate in that backpack, so keep the stick somewhere else and the audit is honest.',
    ], answer: '3 copies on 3 media with 1 offsite, but the USB stick shares the laptop\'s bag - one theft destroys two copies.' },

    // ================================================================
    // 10. THE SAFE-HABITS CENSUS
    // ================================================================
    { kind: 'heading', text: 'The Safe-Habits Census' },
    { kind: 'para', text: 'Around the big four sit five daily practices - our own closing census, small enough to run every day and complete enough to close the gaps the rings leave open. Each habit answers a specific carelessness: the unlocked screen, the unexamined click, the open network, the abandoned session, the unverified sender. None costs money; none needs training; all five need exactly the thing this lesson has been trying to install - a pause between the impulse and the act.' },
    { kind: 'table', caption: 'The safe-habits census: five daily practices, each with the failure it prevents. Run them until they are reflex; reflex is what survives a tired Tuesday.', head: ['Habit', 'What it prevents'], rows: [
      ['lock your screen', 'the passer-by, the colleague, the thief - anyone who can touch an unattended machine'],
      ['think before you click', 'the unexamined link, the attachment opened on autopilot'],
      ['treat public Wi-Fi as shared paper', 'reading your logins off an open network like a noticeboard'],
      ['log out when you are done', 'the next user of the shared or borrowed device inheriting your session'],
      ['verify the sender out-of-band', 'acting on any message whose identity you have not confirmed on a channel you hold'],
    ] },
    { kind: 'para', text: 'Three of the five deserve a sentence of machinery. **Lock your screen** because a logged-in machine is an open door with your name on it - the password ring protects the login, and this habit protects the session, which is the same thing on a different clock. **Treat public Wi-Fi as shared paper**: an open network is a noticeboard, and anything sent in the clear can be read by anyone on it; avoid sensitive logins there, or trust only the site\'s own encrypted transport - the padlock in the address bar - whose machinery is the Computer Networks doorstep. **Log out when you are done**, because 2FA guards the door, not the room: a session left open is a room left occupied.' },
    { kind: 'para', text: 'The last two are attitudes rather than actions. **Think before you click** is the red-flag census compressed to three words - the pause in which all five questions get asked - and it is the habit this entire lesson exists to build. **Verify the sender out-of-band** is the stop rule of the triage: when any message asks for anything, confirm it on a channel the message did not give you - the number on the card, the desk down the corridor, the address in your own contacts. The forger can type anything into a From field; the forger cannot answer your phone call to the real number. That asymmetry is the strongest move a user owns.' },
    { kind: 'callout', tone: 'insight', title: 'The census fits on a card', text: 'Lock, think, treat, log out, verify - five words for five habits, and beside them the big four: unique long passwords in a manager, two-factor everywhere it is offered, updates taken promptly, 3-2-1 backup with the offline copy. Nine lines in a wallet, and a household that runs them is harder to rob than most banks were in 1990. This is the entire lesson, folded.' },

    // ================================================================
    // 11. DEFENCE IN DEPTH AND THE DOORSTEPS
    // ================================================================
    { kind: 'heading', text: 'Defence in Depth and the Doorsteps' },
    { kind: 'para', text: 'Gather the four habits and they draw a picture the professionals have a name for: defence in depth. No single ring is trusted to hold; each ring is placed so that what slips past the last is met by the next. The password ring blunts remote guessing - length beats complexity, unique per site, held by a manager. The two-factor ring blunts the stolen password: the phished string alone cannot pass the second, differently-kindred check. The patch ring closes the known holes before their keys circulate. And the outermost ring, backup, answers the attack that lands anyway - ransomware meets the offline copy. Four independent materials, one wall of overlapping arcs.' },
    { kind: 'figure', caption: 'Defence in depth: four concentric rings around your data. The password ring blunts remote guessing; the two-factor ring blunts stolen passwords; the patch ring closes known holes; the outermost backup ring answers ransomware. No single wall is trusted to hold - each ring covers what slips past the last, and the deep theory lives in the Cybersecurity book on this shelf.', svg: cf81RingsSvg() },
    { kind: 'para', text: 'And now the doorsteps, because chapter 8 is the synthesis chapter and this is where the shelf opens. The full threat theory - attacker models, the taxonomy of intrusions, defence economics, the mathematics of trust - belongs to the **Cybersecurity** book, and we have named its ground every time we approached it. How plaintext becomes ciphertext properly - not the padlock icon, but the mathematics inside - is **Cryptography**\'s ground. The file-system machinery beneath every backup - inodes, allocation, journalling - is **Operating Systems**\' ground, and the cloud transport that carries the offsite copy is **Computer Networks**\' ground. This lesson was the every-user meeting: what a user must do and notice, stated honestly, with the arithmetic to back it. The doors are open. Walk through them.' },
    { kind: 'callout', tone: 'exam', title: 'Where this lesson is examined', text: 'Every item below is exam-style - our own wording, honestly labelled, never a quotation from a real paper. Banking and SSC computer-awareness papers ask this vocabulary directly: cyber security basics, phishing and its red flags, one-time passwords as the possession factor in action, and strong-password practice - expect one-mark definitions (What is phishing?) and match-the-following items on factor kinds. CBSE classes IX-X Information Technology carry safe browsing and cyber safety as a named unit: the red-flag census, password hygiene and the safe-habits list are the scoring core, and the NCERT Societal Impacts chapters (classes XI-XII) examine the same register - digital footprint, cyber safety, identity protection - at greater length. Cambridge 9618 candidates meet phishing and social engineering among the AS data-security outcomes, where a two-mark explain-why is best answered with our factor logic: a stolen knowledge factor cannot pass the second check of a different kind. Learn the census language verbatim; examiners reward exact terms.' },
    { kind: 'para', text: 'A closing word on method, because this chapter keeps a promise chapter 7 made. Every number you have met - the APWG ladder, the entropy rows, the rungs of the attack-time ladder, the 27-day window - was computed before it was written, checked by an engine that brute-forces the arithmetic, and only then trusted to prose. That is the discipline of the whole shelf: mathematics first, honesty always, and the doorstep books named when the ground is theirs. The synthesis continues in lesson 8.2.' },

    // ================================================================
    // 12. TERMS BANK
    // ================================================================
    { kind: 'terms', items: [
      { term: 'phishing', def: 'A forged message impersonating a trusted institution to harvest a credential, approve a payment, or open a payload - social engineering\'s main arrival vector.' },
      { term: 'social engineering', def: 'Manipulating a person, rather than a machine, into breaking a security procedure; the flaw exploited is trust, not a software bug.' },
      { term: 'two-factor authentication', def: 'Requiring proofs from two different factor kinds - knowledge, possession or inherence - so that compromising one kind alone cannot open the account.' },
      { term: 'knowledge factor', def: 'Something you know: a password, a PIN, a security answer - copyable by typing, and therefore leakable.' },
      { term: 'possession factor', def: 'Something you have: a code arriving on your phone, a bank card, a hardware key - proof that a registered object is present.' },
      { term: 'inherence factor', def: 'Something you are: a fingerprint, a face scan, your voice - proof that the registered body is the body present.' },
      { term: 'patch', def: 'A vendor-issued repair closing a known vulnerability in software you already run; it adds no new wall, it shuts a discovered-open door.' },
      { term: 'exposure window', def: 'The span between a vulnerability\'s public disclosure and the moment your own machine is updated - the period the known hole stays open on your side.' },
      { term: 'ransomware', def: 'Malware that encrypts a victim\'s files and demands payment for the key; its lever is the absence of a second copy, so the 3-2-1 rule - and the offline copy - removes it.' },
      { term: 'password manager', def: 'A tool that holds one strong master credential and generates a unique full-length password per site - the cure for the reuse domino.' },
      { term: 'homoglyph', def: 'A character or cluster whose printed shape nearly matches a different one - rn against m, the digit 1 against the letter l - so different strings print as near-twins.' },
      { term: 'passphrase', def: 'A long password built from several genuinely chosen words - length bought with memorisable material, allowed up to at least 64 characters by NIST SP 800-63B.' },
      { term: 'defence in depth', def: 'Layering several independent defences so a failure of one is caught by the next: password, two-factor, patches, backup - four rings, no single wall trusted.' },
    ] },

    // ================================================================
    // 13. QUIZ
    // ================================================================
    { kind: 'quiz', title: 'Check yourself', items: [
      { q: 'A password database at one site is breached. Which single habit, already in place, most limits the damage?',
        options: [
          'Reusing one long password everywhere, so it is easy to remember',
          'Changing every password on the first of each month',
          'Keeping all passwords in a notes file on the phone',
          'A password manager holding a strong, unique password for every site',
        ],
        answer: 3,
        explain: 'Option D is right: the manager gives every site its own unguessable string, so the breached site leaks one string and nothing replays anywhere else. Option A fails because reuse turns one breach into every account falling at once - the reuse domino. Option B fails because scheduled rotation without reason was retired by NIST SP 800-63B: it adds cost without adding strength, and pushes users toward predictable patterns. Option C fails because a notes file is one more plaintext copy - a stolen phone then opens every account; it is storage, not a manager.' },
      { q: 'A message from "Your Bank" <billing@yourbank-secure.net> says your account will close in 24 hours unless you click Verify. Which pair of red flags does it raise?',
        options: [
          'sender mismatch and generic greeting only',
          'urgency pressure and unexpected link only',
          'lookalike domain and urgency pressure',
          'no flags: the display name says Your Bank',
        ],
        answer: 2,
        explain: 'Option C is right: the address yourbank-secure.net is a lookalike of yourbank.com - a hyphen added and the tail swapped - and the 24-hour closure is a clock doing the convincing. Option A fails because it names two real flags but misses the loudest one, the domain, which is the strongest single clue in the raw address. Option B fails because it names the urgency correctly but ignores the lookalike domain entirely. Option D fails because a display name is a free-text declaration anyone can type into a From field; only the raw address is evidence.' },
      { q: 'Ranked by entropy, which of these passwords is the strongest?',
        options: [
          'sixteen lowercase letters, at 75.21 bits',
          'eight full-mix characters, at 47.63 bits',
          'twelve full-mix characters, at 71.45 bits',
          'a four-digit PIN, at about 13.3 bits',
        ],
        answer: 0,
        explain: 'Option A is right: sixteen lowercase letters carry E = 16 x log2 26 = 75.21 bits, and the verdict LENGTH BEATS COMPLEXITY says the longest row wins even with the smallest alphabet. Option B fails because eight full-mix characters stop at 47.63 bits, far below the lowercase winner despite the bigger alphabet. Option C fails because twelve full-mix characters reach only 71.45 bits - four characters short of the winner and below the one-year bar neighbourhood. Option D fails because a four-digit PIN has a space of just 10,000 codes, about 13.3 bits, and falls to a machine in minutes.' },
      { q: 'A phisher has harvested your password. Why does two-factor authentication still protect the account?',
        options: [
          'The second factor encrypts the password in transit',
          'The stolen password alone cannot pass the second factor',
          'Two-factor lengthens the password automatically',
          'Two-factor hides the login page from the attacker',
        ],
        answer: 1,
        explain: 'Option B is right: the password is only the knowledge factor, and the login still demands a possession or inherence the phisher does not hold - so the cheap bulk campaign stops paying. Option A fails because encryption in transit protects the channel, not the account; the phisher already owns the string. Option C fails because two-factor adds a second check of a different kind, not length; a short password stays short. Option D fails because the attacker never needed to see the real login page - the forged page already collected the first factor, and only the missing second factor stops the replay.' },
      { q: 'State the 3-2-1 backup rule.',
        options: [
          'Three passwords, two factor, one manager',
          'Three scans, two firewalls, one update',
          'Three copies, two media, one copy online at all times',
          'Three copies, two media, one copy encrypted',
          'Three copies of the data, on two media, with One copy kept offsite',
        ],
        answer: 4,
        explain: 'Option E is right: three copies of the data, on two different media, with one copy offsite - and the strongest form keeps that copy offline between backups, where ransomware cannot reach it. Option A fails because it confuses three separate habits; the 3-2-1 rule counts copies, not passwords. Option B fails because scans and firewalls are prevention, not backup - the rule is about surviving an attack that lands. Option C fails because the offsite copy is the point, yet an always-online copy is reachable by ransomware too; offsite means another location, and offline means unreachable. Option D fails because encryption is worth having, but the rule counts locations and media, not ciphers.' },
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
            { caption: 'The factor board for one login: the three checks classified as knowledge, possession and inherence, with everyday neighbours of each kind - and the verdict that any two different kinds already make two-factor.', svg: cf81FactorBoardSvg() },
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
            'Now, the monthly rotation-with-an-increment is exactly the ritual NIST SP 800-63B retired: rotation without reason adds cost, not strength, and an incrementing digit is a predictable walk.',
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
            'Hence one certain flag and a telling context: do not act on the message; verify out-of-band - walk to the desk, or call the number you already hold - and let the verdict come from the channel the forger cannot touch.',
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
            'Now, (c): the code is a possession factor because the proof is the arrival of the code on your registered device - the secret is not what you memorised but what your phone holds.',
            'And, the honest tail: SMS is the weakest common channel for exactly this factor, because a SIM swap moves your number to another phone - app codes and hardware keys are the stronger choices.',
            'Hence (a) knowledge, possession, inherence with one example each; (b) 3 copies, 2 media, 1 offsite; (c) the code proves the phone, not the memory.',
          ], answer: '(a) knowledge, possession, inherence; (b) 3 copies, 2 media, 1 offsite; (c) the code proves the phone is in your hand' },
        ],
      },
    ] },
  ],
}
