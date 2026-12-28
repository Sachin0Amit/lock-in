import type { Lesson } from '../../src/data/library/types'

const c73 = {
  struct: '#2563eb', ink: '#1e293b', mid: '#64748b', teal: '#059669',
  tealInk: '#334155', conn: '#d97706', accent: '#7c3aed', warn: '#dc2626',
  panelA: '#e2e8f0', panelB: '#e2e8f0', faint: '#94a3b8', white: '#ffffff',
  paper: '#ffffff',
}
const f73 = 'ui-sans-serif, system-ui, sans-serif'

/* text helper — one canonical attribute order (x, y, weight, size,
   fill, anchor) so the engine's clip audit can parse every label */
function cf73T(x: number, y: number, size: number, fill: string, anchor: 'start' | 'middle' | 'end', txt: string, bold = false): string {
  return `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${x}" y="${y}"${bold ? ' font-weight="bold"' : ''} font-size="${size}" fill="${fill}" text-anchor="${anchor}">${txt}</text>`
}

/* small numbered badge — the census counter used on every figure */
const cf73Badge = (bx: number, by: number, n: number): string =>
  `<circle cx="${bx}" cy="${by}" r="11" fill="${c73.teal}" stroke="${c73.tealInk}" stroke-width="1.5"/>` +
  cf73T(bx, by + 3.5, 10, c73.white, 'middle', String(n), true)

/* ================================================================== */
/* BODY FIGURE A — the storage ladder, twice: the binary IEC family    */
/* (rungs x 1,024) beside the decimal SI family (rungs x 1,000),       */
/* the 1 TB = 931.32 GiB witness joining them at the foot              */
/* ================================================================== */
const cf73LadderSvg = (): string => {
  const W = 760
  const H = 310
  const s: string[] = []
  const binRungs = ['1 KiB = 1,024 B = 2¹⁰', '1 MiB = 1,048,576 B = 2²⁰', '1 GiB = 1,073,741,824 B = 2³⁰', '1 TiB = 1,099,511,627,776 B = 2⁴⁰']
  const decRungs = ['1 kB = 1,000 B = 10³', '1 MB = 1,000,000 B = 10⁶', '1 GB = 1,000,000,000 B = 10⁹', '1 TB = 1,000,000,000,000 B = 10¹²']
  s.push(`<svg viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg" font-family="${f73}" role="img" aria-label="The storage ladder climbed twice: two panels side by side. The left panel shows the binary family software reports, whose rungs multiply by 1,024 - one kibibyte equals 1,024 bytes, one mebibyte equals 1,048,576 bytes, one gibibyte equals 1,073,741,824 bytes, one tebibyte equals 1,099,511,627,776 bytes. The right panel shows the decimal family drive makers print, whose rungs multiply by 1,000. A witness strip joins them: a drive sold as 1 terabyte holds 10 to the 12 bytes, which the operating system reports as 931.32 gibibytes, a gap of 92.68 gibibytes, and the gap ladder grows 2.34, 4.63, 6.87 and 9.05 percent up the rungs. Nobody stole anything - two number systems.">`)
  s.push(cf73T(W / 2, 24, 12, c73.teal, 'middle', 'THE STORAGE LADDER, CLIMBED TWICE - 1024 VS 1000', true))
  s.push(cf73T(W / 2, 42, 9.5, c73.tealInk, 'middle', 'software counts in binary thousands; drive labels count in decimal thousands - one honest division joins them below'))
  /* left panel: the binary family */
  s.push(`<rect x="20" y="54" width="352" height="168" rx="8" fill="${c73.white}" stroke="${c73.struct}" stroke-width="2"/>`)
  s.push(cf73T(196, 72, 10.5, c73.ink, 'middle', 'BINARY - WHAT SOFTWARE REPORTS', true))
  s.push(cf73T(196, 86, 9.5, c73.tealInk, 'middle', 'every rung x 1,024 (the IEC family)'))
  binRungs.forEach((r, i) => {
    const y = 98 + i * 30
    const bw = 196 + i * 36
    s.push(`<rect x="32" y="${y}" width="${bw}" height="20" rx="4" fill="${i % 2 === 0 ? c73.panelB : c73.panelA}" stroke="${c73.conn}" stroke-width="1.8"/>`)
    s.push(cf73T(40, y + 14, 9.5, c73.ink, 'start', r, true))
  })
  /* right panel: the decimal family */
  s.push(`<rect x="388" y="54" width="352" height="168" rx="8" fill="${c73.white}" stroke="${c73.struct}" stroke-width="2"/>`)
  s.push(cf73T(564, 72, 10.5, c73.ink, 'middle', 'DECIMAL - WHAT DRIVE LABELS PRINT', true))
  s.push(cf73T(564, 86, 9.5, c73.tealInk, 'middle', 'every rung x 1,000 (the SI family)'))
  decRungs.forEach((r, i) => {
    const y = 98 + i * 30
    const bw = 196 + i * 36
    s.push(`<rect x="400" y="${y}" width="${bw}" height="20" rx="4" fill="${i % 2 === 0 ? c73.panelB : c73.panelA}" stroke="${c73.conn}" stroke-width="1.8"/>`)
    s.push(cf73T(408, y + 14, 9.5, c73.ink, 'start', r, true))
  })
  /* the witness strip */
  s.push(`<rect x="20" y="234" width="720" height="64" rx="8" fill="${c73.panelB}" stroke="${c73.conn}" stroke-width="2"/>`)
  s.push(cf73T(W / 2, 252, 10, c73.ink, 'middle', 'THE WITNESS: a drive sold as 1 TB holds 10¹² B = 931.32 GiB - the gap is 1,024 - 931.32 = 92.68 GiB', true))
  s.push(cf73T(W / 2, 268, 9.5, c73.tealInk, 'middle', 'the gap ladder grows with the rung: kB 2.34% | MB 4.63% | GB 6.87% | TB 9.05%'))
  s.push(cf73T(W / 2, 284, 9.5, c73.tealInk, 'middle', 'nobody stole anything - two number systems, one honest division'))
  s.push('</svg>')
  return s.join('')
}

/* ================================================================== */
/* BODY FIGURE B — the 3-2-1 triangle: original + backup 1 inside the  */
/* house, backup 2 (the cloud) outside it, beyond the reach of the     */
/* room's disasters                                                    */
/* ================================================================== */
const cf73TriangleSvg = (): string => {
  const W = 760
  const H = 360
  const s: string[] = []
  s.push(`<svg viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg" font-family="${f73}" role="img" aria-label="The 3-2-1 triangle: a house outline contains two nodes - the original on the laptop SSD and backup 1 on an external hard disk - joined by an arrow marked second copy. Backup 2 is a cloud node drawn outside the house, reached by a dashed arrow labelled the offsite leap, one copy leaves the room. A red line notes that ransomware and fire reach both drives inside the room, while the cloud copy stays untouched. Three badges count the rule: 3 copies, 2 media kinds, 1 offsite.">`)
  s.push(cf73T(W / 2, 24, 12, c73.teal, 'middle', 'THE 3-2-1 TRIANGLE - THREE COPIES, TWO MEDIA, ONE OFFSITE', true))
  s.push(cf73T(W / 2, 42, 9.5, c73.tealInk, 'middle', 'the original plus two backups; the offsite copy lives outside the house, beyond the reach of ransomware and fire'))
  /* the house */
  s.push(`<path d="M 60,118 L 200,62 L 340,118 L 340,296 L 60,296 Z" fill="${c73.paper}" stroke="${c73.struct}" stroke-width="2"/>`)
  s.push(cf73T(200, 134, 9.5, c73.tealInk, 'middle', 'every drive in this room shares one fate'))
  /* node 1: the original */
  s.push(`<rect x="90" y="148" width="125" height="58" rx="7" fill="${c73.white}" stroke="${c73.teal}" stroke-width="2"/>`)
  s.push(cf73T(152.5, 166, 9.5, c73.ink, 'middle', 'ORIGINAL', true))
  s.push(cf73T(152.5, 180, 9, c73.tealInk, 'middle', 'laptop SSD - flash'))
  s.push(cf73T(152.5, 194, 9, c73.tealInk, 'middle', 'copy 1 of 3'))
  /* node 2: backup 1 */
  s.push(`<rect x="90" y="224" width="125" height="58" rx="7" fill="${c73.white}" stroke="${c73.conn}" stroke-width="2"/>`)
  s.push(cf73T(152.5, 242, 9.5, c73.ink, 'middle', 'BACKUP 1', true))
  s.push(cf73T(152.5, 256, 9, c73.tealInk, 'middle', 'external HDD - disk'))
  s.push(cf73T(152.5, 270, 9, c73.tealInk, 'middle', 'copy 2 of 3'))
  /* the internal edge */
  s.push(`<line x1="152.5" y1="206" x2="152.5" y2="221" stroke="${c73.ink}" stroke-width="2"/>`)
  s.push(`<polygon points="147,220 158,220 152.5,228" fill="${c73.ink}"/>`)
  s.push(cf73T(162, 219, 9, c73.tealInk, 'start', 'second copy'))
  /* node 3: the cloud, offsite */
  s.push(`<rect x="540" y="192" width="125" height="62" rx="10" fill="${c73.white}" stroke="${c73.struct}" stroke-width="2"/>`)
  s.push(cf73T(602.5, 210, 9.5, c73.ink, 'middle', 'BACKUP 2', true))
  s.push(cf73T(602.5, 224, 9, c73.tealInk, 'middle', 'cloud - offsite'))
  s.push(cf73T(602.5, 238, 9, c73.tealInk, 'middle', 'copy 3 of 3'))
  /* the offsite leap */
  s.push(`<line x1="340" y1="210" x2="536" y2="218" stroke="${c73.tealInk}" stroke-width="2" stroke-dasharray="7 5"/>`)
  s.push(`<polygon points="535,212 535,226 548,219" fill="${c73.tealInk}"/>`)
  s.push(cf73T(440, 200, 9, c73.tealInk, 'middle', 'the offsite leap - 1 copy leaves the room'))
  /* the threats and the survivor */
  s.push(cf73T(200, 312, 9, c73.warn, 'middle', 'ransomware + fire reach both drives here'))
  s.push(cf73T(602.5, 272, 9, c73.teal, 'middle', 'untouched by the room\'s disasters'))
  /* the three badges */
  s.push(cf73Badge(250, 332, 3))
  s.push(cf73T(266, 336, 9.5, c73.ink, 'start', '3 COPIES', true))
  s.push(cf73Badge(350, 332, 2))
  s.push(cf73T(366, 336, 9.5, c73.ink, 'start', '2 MEDIA KINDS', true))
  s.push(cf73Badge(470, 332, 1))
  s.push(cf73T(486, 336, 9.5, c73.ink, 'start', '1 OFFSITE', true))
  s.push(cf73T(350, 352, 9, c73.tealInk, 'middle', 'the rule asks >= 2 media kinds; this audit runs 3 honest kinds'))
  s.push('</svg>')
  return s.join('')
}

/* ================================================================== */
/* BODY FIGURE C — length beats complexity: the entropy rows as a bar  */
/* chart, every height COMPUTED from the pinned values                 */
/* ================================================================== */
const cf73EntropySvg = (): string => {
  const W = 760
  const H = 330
  const s: string[] = []
  const base = 252
  const pxPerBit = 1.9
  const vals = [37.6, 47.63, 56.41, 75.21, 95.27, 94.01]
  const shapes = ['8 lower', '8 mix', '12 lower', '16 lower', '16 mix', '20 lower']
  const alphs = ['N = 26', 'N = 62', 'N = 26', 'N = 26', 'N = 62', 'N = 26']
  const mix = [false, true, false, false, true, false]
  s.push(`<svg viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg" font-family="${f73}" role="img" aria-label="Length beats complexity, drawn as six bars of password entropy in bits. The bars read: 8 lowercase letters 37.60 bits, 8 full-mix characters 47.63 bits, 12 lowercase 56.41 bits, 16 lowercase 75.21 bits, 16 full-mix 95.27 bits, 20 lowercase 94.01 bits. A dashed line marks the 8-full-mix level of 47.63 bits, and the 16-lowercase bar towers over it. The headline: 16 lowercase beats 8 full-mix, and 20 lowercase nearly matches 16 full-mix.">`)
  s.push(cf73T(W / 2, 24, 12, c73.teal, 'middle', 'LENGTH BEATS COMPLEXITY - THE ENTROPY LADDER IN BARS', true))
  s.push(cf73T(W / 2, 42, 9.5, c73.tealInk, 'middle', 'E = L x log2(N) in bits: pale bars stay lowercase (N = 26); deep bars use the full 62-symbol mix'))
  /* legend */
  s.push(`<rect x="90" y="52" width="14" height="10" fill="${c73.panelB}" stroke="${c73.conn}" stroke-width="1.5"/>`)
  s.push(cf73T(110, 61, 9, c73.tealInk, 'start', 'lowercase only (N = 26)'))
  s.push(`<rect x="270" y="52" width="14" height="10" fill="${c73.teal}" stroke="${c73.tealInk}" stroke-width="1.5"/>`)
  s.push(cf73T(290, 61, 9, c73.tealInk, 'start', 'full mix (N = 62)'))
  /* the 8-full-mix reference line */
  const refY = base - 47.63 * pxPerBit
  s.push(`<line x1="70" y1="${refY}" x2="730" y2="${refY}" stroke="${c73.tealInk}" stroke-width="1.5" stroke-dasharray="6 4"/>`)
  s.push(cf73T(74, refY - 5, 9, c73.tealInk, 'start', 'the 8-full-mix line: 47.63 bits'))
  /* the bars */
  vals.forEach((v, i) => {
    const x = 70 + i * 110 + 24
    const h = v * pxPerBit
    const y = base - h
    s.push(`<rect x="${x}" y="${y}" width="62" height="${h}" rx="3" fill="${mix[i] ? c73.teal : c73.panelB}" stroke="${mix[i] ? c73.tealInk : c73.conn}" stroke-width="1.8"/>`)
    s.push(cf73T(x + 31, y - 6, 9.5, c73.ink, 'middle', v.toFixed(2), true))
    s.push(cf73T(x + 31, base + 16, 9.5, c73.ink, 'middle', shapes[i], true))
    s.push(cf73T(x + 31, base + 30, 9, c73.tealInk, 'middle', alphs[i]))
  })
  /* the axis and the headline strip */
  s.push(`<line x1="70" y1="${base}" x2="730" y2="${base}" stroke="${c73.ink}" stroke-width="2"/>`)
  s.push(`<rect x="70" y="292" width="660" height="32" rx="8" fill="${c73.panelB}" stroke="${c73.conn}" stroke-width="2"/>`)
  s.push(cf73T(380, 306, 10, c73.ink, 'middle', 'the headline: 16 lowercase (75.21 bits) towers over 8 full-mix (47.63)', true))
  s.push(cf73T(380, 320, 9.5, c73.tealInk, 'middle', 'and 20 lowercase (94.01) nearly matches 16 full-mix (95.27) - length beats complexity'))
  s.push('</svg>')
  return s.join('')
}

/* ================================================================== */
/* BODY FIGURE D — the malware census: six panels, one line each,      */
/* the trojan panel carrying the invoice.pdf.exe strip from 7.2        */
/* ================================================================== */
const cf73MalwareSvg = (): string => {
  const W = 760
  const H = 350
  const s: string[] = []
  const xs = [16, 262, 508]
  const ys = [54, 174]
  const pw = 236
  const ph = 112
  const panels = [
    { t: 'VIRUS', l1: 'attaches to your files,', l2: 'replicates when you run', tag: 'the hitchhiker' },
    { t: 'WORM', l1: 'self-spreads over networks,', l2: 'no click needed', tag: 'the traveller' },
    { t: 'TROJAN', l1: 'masquerades as something', l2: 'useful until you run it', tag: 'the 7.2 double-extension disguise' },
    { t: 'RANSOMWARE', l1: 'encrypts your files,', l2: 'then demands payment', tag: 'the 3-2-1 rule answers it' },
    { t: 'SPYWARE', l1: 'watches you silently -', l2: 'keystrokes, habits, data', tag: 'the observer' },
    { t: 'ADWARE', l1: 'pushes ads at you,', l2: 'hijacks the browsing day', tag: 'the nuisance' },
  ]
  s.push(`<svg viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg" font-family="${f73}" role="img" aria-label="The malware census in six panels. Virus attaches to your files and replicates when you run them. Worm self-spreads over networks with no click needed. Trojan masquerades as something useful until you run it, carrying the invoice.pdf.exe double-extension strip. Ransomware encrypts your files and demands payment - the 3-2-1 rule answers it. Spyware watches you silently. Adware pushes ads at you. The bottom strip: the antivirus answer is signature scanning plus behaviour watching, with definitions kept updated.">`)
  s.push(cf73T(W / 2, 24, 12, c73.teal, 'middle', 'THE MALWARE CENSUS - SIX MEMBERS, ONE LINE EACH', true))
  s.push(cf73T(W / 2, 42, 9.5, c73.tealInk, 'middle', 'malware: any software written to do harm; the deep threat theory rides the Cybersecurity book'))
  panels.forEach((p, i) => {
    const x0 = xs[i % 3]
    const y0 = ys[Math.floor(i / 3)]
    const cx = x0 + pw / 2
    s.push(`<rect x="${x0}" y="${y0}" width="${pw}" height="${ph}" rx="8" fill="${c73.white}" stroke="${c73.struct}" stroke-width="2"/>`)
    s.push(cf73Badge(x0 + 16, y0 + 16, i + 1))
    s.push(cf73T(cx, y0 + 20, 10.5, c73.ink, 'middle', p.t, true))
    s.push(cf73T(cx, y0 + 40, 9.5, c73.tealInk, 'middle', p.l1))
    s.push(cf73T(cx, y0 + 54, 9.5, c73.tealInk, 'middle', p.l2))
    if (p.t === 'TROJAN') {
      s.push(`<rect x="${cx - 60}" y="${y0 + 64}" width="120" height="17" rx="4" fill="${c73.white}" stroke="${c73.warn}" stroke-width="1.8"/>`)
      s.push(cf73T(cx, y0 + 76.5, 9, c73.warn, 'middle', 'invoice.pdf.exe', true))
    }
    s.push(cf73T(cx, y0 + 98, 9, c73.teal, 'middle', p.tag))
  })
  s.push(`<rect x="16" y="296" width="728" height="38" rx="8" fill="${c73.panelB}" stroke="${c73.conn}" stroke-width="2"/>`)
  s.push(cf73T(380, 310, 10, c73.ink, 'middle', 'the antivirus answer: signature scanning + behaviour watching - keep the definitions updated', true))
  s.push(cf73T(380, 324, 9.5, c73.tealInk, 'middle', 'the scanner reads the census: name the member, name the cure'))
  s.push('</svg>')
  return s.join('')
}

/* ================================================================== */
/* SOLUTION FIGURE 1 — the 500 GB marketing audit board                */
/* ================================================================== */
const cf73Audit500Svg = (): string => {
  const W = 760
  const H = 240
  const s: string[] = []
  const boxes = [
    { x: 40, t: 'SOLD AS', n: '500 GB', d1: 'decimal label:', d2: '5 x 10¹¹ bytes', col: c73.accent },
    { x: 275, t: 'OS REPORTS', n: '465.66 GiB', d1: 'binary units:', d2: '5 x 10¹¹ / 2³⁰', col: c73.ink },
    { x: 510, t: 'THE SHORTFALL', n: '34.34 GiB', d1: 'against 500 GiB:', d2: '500 - 465.66', col: c73.warn },
  ]
  s.push(`<svg viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg" font-family="${f73}" role="img" aria-label="The 500 gigabyte marketing audit: three boxes. The drive is sold as 500 GB, a decimal label meaning 5 times 10 to the 11 bytes. The operating system reports 465.66 gibibytes, dividing those bytes by 2 to the 30. The shortfall against 500 gibibytes is 34.34 gibibytes. The law: reported gibibytes equal label bytes divided by 2 to the 30.">`)
  s.push(cf73T(W / 2, 26, 11, c73.teal, 'middle', 'THE 500 GB MARKETING AUDIT - ONE HONEST DIVISION', true))
  boxes.forEach((b) => {
    const cx = b.x + 105
    s.push(`<rect x="${b.x}" y="44" width="210" height="104" rx="8" fill="${c73.white}" stroke="${c73.struct}" stroke-width="2"/>`)
    s.push(cf73T(cx, 64, 10, c73.ink, 'middle', b.t, true))
    s.push(cf73T(cx, 92, 20, b.col, 'middle', b.n, true))
    s.push(cf73T(cx, 112, 9, c73.tealInk, 'middle', b.d1))
    s.push(cf73T(cx, 126, 9, c73.tealInk, 'middle', b.d2))
  })
  s.push(`<polygon points="252,90 252,102 264,96" fill="${c73.conn}"/>`)
  s.push(`<polygon points="487,90 487,102 499,96" fill="${c73.conn}"/>`)
  s.push(`<rect x="16" y="164" width="728" height="48" rx="8" fill="${c73.panelB}" stroke="${c73.conn}" stroke-width="2"/>`)
  s.push(cf73T(380, 182, 10, c73.ink, 'middle', 'the law: reported GiB = label bytes / 2³⁰ = 5 x 10¹¹ / 1,073,741,824 = 465.66', true))
  s.push(cf73T(380, 198, 9.5, c73.tealInk, 'middle', 'and the same honest division at 1 TB: 10¹² / 2³⁰ = 931.32 GiB, gap 92.68 GiB'))
  s.push('</svg>')
  return s.join('')
}

/* ================================================================== */
/* SOLUTION FIGURE 2 — the entropy computation board                   */
/* ================================================================== */
const cf73EntropyBoardSvg = (): string => {
  const W = 760
  const H = 260
  const s: string[] = []
  s.push(`<svg viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg" font-family="${f73}" role="img" aria-label="The entropy computation board, working the law E equals L times log base 2 of N twice. Row one: a 10-character lowercase password gives E = 10 x log2(26) = 10 x 4.7004 = 47.00 bits, the lowercase alphabet having 26 symbols. Row two: a 20-character full-mix password gives E = 20 x log2(62) = 20 x 5.9542 = 119.08 bits, the full mix having 62 symbols. The check: 10 lowercase doubled is 20 lowercase at 94.01 bits, twice 47.00, as the law promises.">`)
  s.push(cf73T(W / 2, 24, 11, c73.teal, 'middle', 'THE ENTROPY BOARD - E = L x log2(N), WORKED TWICE', true))
  s.push(`<rect x="30" y="44" width="700" height="74" rx="8" fill="${c73.white}" stroke="${c73.struct}" stroke-width="2"/>`)
  s.push(cf73T(46, 66, 10, c73.ink, 'start', '10 LOWERCASE', true))
  s.push(cf73T(46, 88, 9.5, c73.tealInk, 'start', 'E = 10 x log2(26) = 10 x 4.7004 = 47.00 bits', true))
  s.push(cf73T(714, 66, 9, c73.tealInk, 'end', 'the lowercase alphabet has N = 26 symbols'))
  s.push(`<rect x="30" y="132" width="700" height="74" rx="8" fill="${c73.white}" stroke="${c73.struct}" stroke-width="2"/>`)
  s.push(cf73T(46, 154, 10, c73.ink, 'start', '20 FULL MIX (a-z A-Z 0-9)', true))
  s.push(cf73T(46, 176, 9.5, c73.tealInk, 'start', 'E = 20 x log2(62) = 20 x 5.9542 = 119.08 bits', true))
  s.push(cf73T(714, 154, 9, c73.tealInk, 'end', 'the full mix has N = 62 symbols'))
  s.push(`<rect x="30" y="222" width="700" height="30" rx="6" fill="${c73.panelB}" stroke="${c73.conn}" stroke-width="2"/>`)
  s.push(cf73T(380, 241, 9.5, c73.tealInk, 'middle', 'check the linearity: 10 lowercase doubled is 20 lowercase = 94.01 bits - twice 47.00, as the law promises'))
  s.push('</svg>')
  return s.join('')
}

/* ================================================================== */
/* SOLUTION FIGURE 3 — the folder-copy illusion, audited and failed    */
/* ================================================================== */
const cf73IllusionSvg = (): string => {
  const W = 760
  const H = 270
  const s: string[] = []
  s.push(`<svg viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg" font-family="${f73}" role="img" aria-label="The folder-copy illusion, audited. A laptop SSD box contains the original photos folder and a backup folder copy on the same physical medium - one medium, one fate: 2 copies, 1 medium, 0 offsite. The verdict board fails all three numbers: 3 copies, no, the folder copy dies with the drive it lives on; 2 media kinds, no, everything sits on the one SSD; 1 offsite, no, nothing has left the room. The fix: add an external hard disk for the second medium and one cloud copy for the offsite one.">`)
  s.push(cf73T(W / 2, 24, 11, c73.teal, 'middle', 'THE FOLDER-COPY ILLUSION - A 3-2-1 AUDIT, FAILED', true))
  /* the laptop SSD with its two folder copies */
  s.push(`<rect x="30" y="48" width="250" height="120" rx="8" fill="${c73.white}" stroke="${c73.teal}" stroke-width="2"/>`)
  s.push(cf73T(155, 68, 10, c73.ink, 'middle', 'THE LAPTOP SSD', true))
  s.push(`<rect x="46" y="84" width="108" height="30" rx="5" fill="${c73.panelB}" stroke="${c73.conn}" stroke-width="1.5"/>`)
  s.push(cf73T(100, 103, 9, c73.tealInk, 'middle', 'original photos'))
  s.push(`<rect x="162" y="84" width="102" height="30" rx="5" fill="${c73.panelB}" stroke="${c73.conn}" stroke-width="1.5"/>`)
  s.push(cf73T(213, 103, 9, c73.tealInk, 'middle', 'backup copy'))
  s.push(cf73T(155, 132, 9, c73.tealInk, 'middle', 'one physical medium - one fate'))
  s.push(cf73T(155, 148, 9, c73.warn, 'middle', '2 copies, 1 medium, 0 offsite', true))
  /* the verdict board */
  s.push(`<rect x="310" y="48" width="420" height="120" rx="8" fill="${c73.paper}" stroke="${c73.warn}" stroke-width="2"/>`)
  s.push(cf73T(520, 68, 10.5, c73.warn, 'middle', 'THE VERDICT', true))
  s.push(cf73T(520, 90, 9.5, c73.ink, 'middle', '3 copies? NO - the folder copy dies with the drive it lives on'))
  s.push(cf73T(520, 108, 9.5, c73.ink, 'middle', '2 media kinds? NO - everything sits on the one SSD'))
  s.push(cf73T(520, 126, 9.5, c73.ink, 'middle', '1 offsite? NO - nothing has left the room'))
  /* the fix strip */
  s.push(`<rect x="30" y="186" width="700" height="58" rx="8" fill="${c73.panelB}" stroke="${c73.conn}" stroke-width="2"/>`)
  s.push(cf73T(380, 204, 10, c73.ink, 'middle', 'THE FIX', true))
  s.push(cf73T(380, 222, 9.5, c73.ink, 'middle', 'add an external HDD (the second medium) and one cloud copy (the offsite 1)'))
  s.push(cf73T(380, 238, 9.5, c73.tealInk, 'middle', 'then the count runs 3 copies on >= 2 media with 1 offsite - the rule satisfied'))
  s.push('</svg>')
  return s.join('')
}

/* ================================================================== */
/* SOLUTION FIGURE 4 — the conversion ladder, both systems             */
/* ================================================================== */
const cf73ConvertSvg = (): string => {
  const W = 760
  const H = 250
  const s: string[] = []
  const boxes = [
    { x: 40, t: '4,194,304 KiB', d: 'the starting pile' },
    { x: 285, t: '4,096 MiB', d: 'one rung down' },
    { x: 530, t: '4 GiB', d: 'the binary summit' },
  ]
  s.push(`<svg viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg" font-family="${f73}" role="img" aria-label="The conversion ladder: 4,194,304 kibibytes divided by 1,024 gives 4,096 mebibytes, divided by 1,024 again gives 4 gibibytes. A decimal aside notes the same digits read as kilobytes give 4.19 gigabytes. The ledger checks: 4 x 1,024 x 1,024 = 4,194,304 - every rung multiplies by 1,024. Both ladders are honest; name the one you climbed.">`)
  s.push(cf73T(W / 2, 24, 11, c73.teal, 'middle', 'THE CONVERSION LADDER - 4,194,304 KiB, CLIMBED HONESTLY', true))
  boxes.forEach((b) => {
    const cx = b.x + 95
    s.push(`<rect x="${b.x}" y="56" width="190" height="64" rx="8" fill="${c73.white}" stroke="${c73.struct}" stroke-width="2"/>`)
    s.push(cf73T(cx, 80, 10, c73.ink, 'middle', b.t, true))
    s.push(cf73T(cx, 98, 9, c73.tealInk, 'middle', b.d))
  })
  s.push(`<line x1="232" y1="88" x2="281" y2="88" stroke="${c73.conn}" stroke-width="2"/>`)
  s.push(`<polygon points="280,82 280,94 291,88" fill="${c73.conn}"/>`)
  s.push(cf73T(257, 78, 9, c73.accent, 'middle', '/ 1,024'))
  s.push(`<line x1="477" y1="88" x2="526" y2="88" stroke="${c73.conn}" stroke-width="2"/>`)
  s.push(`<polygon points="525,82 525,94 536,88" fill="${c73.conn}"/>`)
  s.push(cf73T(502, 78, 9, c73.accent, 'middle', '/ 1,024'))
  s.push(`<rect x="40" y="140" width="680" height="44" rx="8" fill="${c73.white}" stroke="${c73.mid}" stroke-width="2"/>`)
  s.push(cf73T(380, 158, 9.5, c73.ink, 'middle', 'the decimal reading of the same digits: 4,194,304 kB = 4,194,304 / 10⁶ = 4.19 GB'))
  s.push(cf73T(380, 174, 9.5, c73.tealInk, 'middle', 'both ladders are honest - name the one you climbed'))
  s.push(`<rect x="40" y="196" width="680" height="36" rx="8" fill="${c73.panelB}" stroke="${c73.conn}" stroke-width="2"/>`)
  s.push(cf73T(380, 218, 9.5, c73.ink, 'middle', 'the ledger: 4 x 1,024 x 1,024 = 4,194,304 - every rung multiplies by 1,024', true))
  s.push('</svg>')
  return s.join('')
}

/* ================================================================== */
/* SOLUTION FIGURE 5 — the 2 TB marketing audit board                  */
/* ================================================================== */
const cf73Audit2TbSvg = (): string => {
  const W = 760
  const H = 240
  const s: string[] = []
  const boxes = [
    { x: 40, t: 'SOLD AS', n: '2 TB', d1: 'decimal label:', d2: '2 x 10¹² bytes', col: c73.accent },
    { x: 275, t: 'OS REPORTS', n: '1,862.65 GiB', d1: 'binary units:', d2: '2 x 10¹² / 2³⁰', col: c73.ink },
    { x: 510, t: 'THE SHORTFALL', n: '185.35 GiB', d1: 'against 2,048 GiB:', d2: '2,048 - 1,862.65', col: c73.warn },
  ]
  s.push(`<svg viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg" font-family="${f73}" role="img" aria-label="The 2 terabyte marketing audit: three boxes. The drive is sold as 2 TB, meaning 2 times 10 to the 12 bytes. The operating system reports 1,862.65 gibibytes. The shortfall against 2,048 gibibytes is 185.35 gibibytes. The gap ladder grows with the rung: 2.34 percent at kilobytes, 4.63 at megabytes, 6.87 at gigabytes, 9.05 at terabytes.">`)
  s.push(cf73T(W / 2, 26, 11, c73.teal, 'middle', 'THE 2 TB MARKETING AUDIT - THE GAP LADDER AT WORK', true))
  boxes.forEach((b) => {
    const cx = b.x + 105
    s.push(`<rect x="${b.x}" y="44" width="210" height="104" rx="8" fill="${c73.white}" stroke="${c73.struct}" stroke-width="2"/>`)
    s.push(cf73T(cx, 64, 10, c73.ink, 'middle', b.t, true))
    s.push(cf73T(cx, 92, 20, b.col, 'middle', b.n, true))
    s.push(cf73T(cx, 112, 9, c73.tealInk, 'middle', b.d1))
    s.push(cf73T(cx, 126, 9, c73.tealInk, 'middle', b.d2))
  })
  s.push(`<polygon points="252,90 252,102 264,96" fill="${c73.conn}"/>`)
  s.push(`<polygon points="487,90 487,102 499,96" fill="${c73.conn}"/>`)
  s.push(`<rect x="16" y="164" width="728" height="48" rx="8" fill="${c73.panelB}" stroke="${c73.conn}" stroke-width="2"/>`)
  s.push(cf73T(380, 182, 10, c73.ink, 'middle', 'the law again: reported GiB = label bytes / 2³⁰ - 2 x 10¹² / 1,073,741,824 = 1,862.65', true))
  s.push(cf73T(380, 198, 9.5, c73.tealInk, 'middle', 'and the gap ladder grows with the rung: kB 2.34%, MB 4.63%, GB 6.87%, TB 9.05%'))
  s.push('</svg>')
  return s.join('')
}

/* ================================================================== */
/* the lesson                                                          */
/* ================================================================== */
export const lesson73: Lesson = {
  id: 'cf-managing-and-protecting-your-digital-space',
  number: '7.3',
  title: 'Managing and Protecting Your Digital Space',
  concepts: [
    'the workspace craft: folder architecture, naming, honest versioning',
    'the storage-unit ladder: binary 1,024 rungs and decimal 1,000 rungs',
    'the marketing witness: 1 TB = 931.32 GiB and the gap ladder',
    'backup and the 3-2-1 rule: three copies, two media, one offsite',
    'password entropy and the NIST guidance: length beats complexity',
    'encryption, the malware census and your digital footprint',
  ],
  objectives: [
    'By the end of this lesson you can design a folder tree your future self can navigate months later - projects by subject, then by date - name files in lowercase with hyphens, zero-pad versions v01..v10, and write ISO dates such as 2026-11-29 that sort chronologically as strings, and refuse the report-final-FINAL-v2 anti-pattern.',
    'By the end of this lesson you can climb the storage-unit ladder in both families: $1$ KiB $= 1{,}024$ B, $1$ MiB $= 1{,}048{,}576$ B, $1$ GiB $= 1{,}073{,}741{,}824$ B and $1$ TiB $= 1{,}099{,}511{,}627{,}776$ B, each rung $\\times 1{,}024$, next to the decimal kB, MB, GB, TB whose rungs go $\\times 1{,}000$ - and read an older book\'s KB honestly by asking which family it means.',
    'By the end of this lesson you can run the marketing witness yourself: a drive sold as 1 TB holds $10^{12}/2^{30} = 931.32$ GiB, a gap of $92.68$ GiB; a 500 GB drive shows $465.66$ GiB; and the gap ladder grows $2.34\\%$, $4.63\\%$, $6.87\\%$, $9.05\\%$ as you climb the rungs - nobody stole anything.',
    'By the end of this lesson you can audit any arrangement against the 3-2-1 rule - 3 copies (1 original + 2 backups) on at least 2 kinds of media with 1 copy offsite - recite the six-kind media census, and price the optical ladder: CD 700 MB, DVD 4.7 GB, Blu-ray 25 GB.',
    'By the end of this lesson you can price password entropy with $E = L \\times \\log_2 N$ (8 lowercase $= 37.60$ bits, 8 full-mix $= 47.63$, 16 lowercase $= 75.21$, 16 full-mix $= 95.27$), say why length beats complexity, and apply the NIST SP 800-63B guidance: minimum 8 characters, systems should allow at least 64, no forced composition rules, no forced rotation.',
    'By the end of this lesson you can define encryption, plaintext, ciphertext and key, classify all six members of the malware census - virus, worm, trojan, ransomware, spyware, adware - and sort your digital footprint into active and passive, while reciting the four-item privacy hygiene census.',
  ],
  prerequisites: ['cf-file-management-files-folders-and-the-desktop-metaphor', 'cf-file-formats-the-extension-contracts'],
  sources: ['cs-cf-web-ground-ch07'],
  blocks: [
    // ================================================================
    // 1. THE WORKSPACE CRAFT
    // ================================================================
    { kind: 'heading', text: 'The Craft of a Tidy, Findable Workspace' },
    { kind: 'para', text: 'Lessons 7.1 and 7.2 laid the ground for you. Lesson 7.1 gave you files, folders and the desktop metaphor. Lesson 7.2 gave the extension contracts - the endings that let a file say what it is. Now one practical question is left, and it closes the chapter. You own a digital space. How do you keep it worth living in? Think of a bedroom. Toys all over the floor is one kind of room. A shelf with a label on every box is another kind. Your computer offers you the same choice. Managing your digital space is a craft with three parts. First, arrange it so future-you can find things again. Second, measure it in the honest units. Third, protect it against the honest dangers. The machinery underneath - how the file system really stores a folder, what a directory entry is - belongs to the **Operating Systems** book on this shelf. This lesson stays at the craft level. That is the level every computer user needs.' },
    { kind: 'para', text: 'Start with the plainest test there is. It is six months from now. Open your Documents folder. Can you find the biology notes you wrote in the second week of term? If that thought frightens you, the arrangement is wrong. The fix is boring and old, and it works: **one folder per subject, then dates or units inside**. Picture a toy shelf. One box for the cars, one box for the puzzles, and inside each box the small things sit in order. A **folder architecture** - the plan of your folders, like a map of the rooms in a house - is a promise you make to your future self. The promise is cheap to keep: a root folder for the year, one child folder per subject, and inside each subject the units or the months, in order. Depth of two or three is plenty. Deeper trees are where files go to be forgotten.' },
    { kind: 'table', caption: 'One school year, one tree - our own worked example. Every path is two small hops from the root, and every name sorts the way time really flows.', head: ['Path', 'What lives there', 'Why it earns its place'], rows: [
      ['school-2026/', 'the root for the whole year', 'the year in the name keeps 2026 beside 2025, never inside it'],
      ['school-2026/biology/', 'one folder per subject, lowercase', 'a subject is the first thing you remember; the name is the second'],
      ['school-2026/biology/unit-01-cell-basics/', 'one folder per unit, zero-padded', 'unit-10 sorts after unit-02 because the padding forces it to'],
      ['school-2026/mathematics/mocks/', 'the practice runs, kept apart', 'work in progress must never blend with the marked record'],
      ['school-2026/projects/science-fair-2027/', 'the long-running project', 'projects outlive units; they get their own branch'],
      ['school-2026/archive/', 'last term\'s finished units', 'done things move down and out of the way, never deleted in anger'],
    ] },
    { kind: 'para', text: 'Naming is the second half of the craft, and it has one law: **lowercase, hyphens, no spaces**. Why so strict? A name like biology-field-notes-october survives every tool you will ever point at it - command lines, URLs, scripts, other operating systems. Spaces do not. The moment a URL carries a space, the space becomes %20. And a terminal makes you wrap spaced names in a quotation dance, every single time. Capital letters are a private code only you know. A hyphen is a public code every machine reads the same way. One more move inside the name: order the parts from big to small - subject, then topic, then date. Then alphabetical order and logical order agree. Sorted by letter, sorted by sense - the same list.' },
    { kind: 'para', text: 'Versions deserve their own paragraph, because files breed. You draft. A teacher comments. You redraft. By Friday there are seven files pretending to be the report. Which one is real? The honest discipline is a **zero-padded version counter** - padding means adding zeros at the front, so v1 becomes v01. So: report-v01, report-v02, ... report-v10. Padding keeps string order equal to number order: v10 sorts after v09 and never wedges itself between v1 and v2 the way an unpadded v10 does. Dates belong in the name too, but only in **ISO order** - 2026-11-29, year first, month second, day last - for the same reason: a string sort of ISO dates is a chronological sort, always. Write 29-11-2026 instead, and the sort happily puts the 9th of November before the 15th of March. Why? It is comparing characters, not calendars.' },
    { kind: 'example', title: 'Illustration 1. Sort these the way the computer actually lists them, and say which orders lie about time: (a) report-v1.docx, report-v2.docx, report-v10.docx; (b) notes-2026-03-15.txt, notes-2026-11-29.txt, notes-2025-12-31.txt; (c) the same two March and November dates written day-first, 15-03-2026 and 09-11-2026.', steps: [
      'Take (a) first: the computer sorts strings, one character at a time.',
      'So, report-v1, then report-v10, then report-v2 - the \'1\' of v10 beats the \'2\' of v2. That order is a lie about time.',
      'Now, the fix is padding: report-v01, report-v02, report-v10 - which sorts exactly as the numbers do.',
      'Take (b): ISO dates sort as strings into notes-2025-12-31, notes-2026-03-15, notes-2026-11-29 - and that is also the true order in time.',
      'And (c) shows the trap from the other side: day-first, the sort puts 09-11-2026 before 15-03-2026, because it reads November\'s \'09\' as smaller than March\'s \'15\'.',
      'Hence two rules only: pad the version counter, and year-month-day the date - then every sort tells the truth.',
    ] },
    { kind: 'algorithm', title: 'The yearly workspace drill', lines: [
      { code: 'school-2026/                 # one root for the year', note: 'the year in the name: 2026 sorts beside 2025, never inside it' },
      { code: '  biology/  chemistry/  mathematics/ ...', note: 'one folder per subject, lowercase, hyphens only - no spaces, no capitals' },
      { code: '  biology/unit-01-cell-basics/', note: 'units zero-padded: unit-10 must sort after unit-02' },
      { code: '  mathematics/mocks/', note: 'practice runs quarantined from the marked record' },
      { code: 'file name: 2026-11-29-lab-observations-v01.odt', note: 'ISO date first, then topic, then a padded version counter' },
      { code: 'final draft: report-v03.docx (never report-final-FINAL-v2)', note: 'one honest counter; adjectives are not version numbers' },
      { code: 'term end: move finished units to school-2026/archive/', note: 'done work moves down and out of sight, never deleted in anger' },
    ], note: 'Run the drill once a term and the tree stays navigable; skip it and by spring the root folder is a landfill.' },
    { kind: 'callout', tone: 'warn', title: 'Caution - report-final-FINAL-v2 is a cry for help', text: 'Look at the filename report-final-FINAL-v2.docx. It is the honest archive of a person who stopped trusting their own versioning. It says final twice, in two different cases, plus a version number that argues with both. A week later, a report-final-FINAL-v2-REAL will sit beside it. Can you hear the panic grow? The cure is one zero-padded counter and nothing else: report-v03 is unambiguous, sortable, and calm. Adjectives are not version numbers. Only counters are.' },
    { kind: 'callout', tone: 'insight', title: 'Note - the sort is the story', text: 'Every naming rule in this section is secretly one rule: make the computer\'s simple alphabetical sort tell the truth about time and importance. Lowercase-hyphens keep names portable between tools. Zero-padding lets number order survive a string sort. ISO dates let the calendar survive it. You are not decorating filenames - you are arranging for the day six months from now, when the only thing searching your digital space is a sorted list.' },
    { kind: 'para', text: 'One more habit completes the craft, and it is the smallest: **the download folder is a waiting room, not a home**. Files land there. They get their proper name. Then they move to their proper subject folder, the same day or week. Let the waiting room become the archive, and every rule above dies at the front door. The space is arranged now - so the next question is how to measure it. That is where the honest arithmetic of this chapter begins.' },

    // ================================================================
    // 2. THE STORAGE-UNIT LADDER
    // ================================================================
    { kind: 'heading', text: 'Climbing the Storage-Unit Ladder - Twice' },
    { kind: 'para', text: 'Ask how big a gigabyte is, and you will get two honest answers - because there are two ladders of storage units in the world. The trouble between them is the most-asked practical question in this chapter. The **binary ladder** - the counting-in-twos family - is what your software speaks: operating systems, file managers and memory counters have always counted bytes in powers of two, because memory and addressing are binary machinery. The **decimal ladder** is what drive makers print on the box. Its SI prefixes kilo, mega, giga and tera mean 1,000, 1,000,000, 1,000,000,000 and 1,000,000,000,000 - clean powers of ten, marketing-friendly, and legally defensible. Both ladders are honest. They are just not the same ladder.' },
    { kind: 'callout', tone: 'definition', title: 'Definition - the binary storage units', text: 'In the binary ladder, **1 KiB (one kibibyte) is said to be** $2^{10} = 1{,}024$ bytes, and each rung above is $1{,}024$ times the one below: $1$ MiB (mebibyte) $= 1{,}048{,}576$ B, $1$ GiB (gibibyte) $= 1{,}073{,}741{,}824$ B, $1$ TiB (tebibyte) $= 1{,}099{,}511{,}627{,}776$ B. Symbolically: $1$ KiB $= 2^{10}$ B, $1$ MiB $= 2^{20}$ B, $1$ GiB $= 2^{30}$ B, $1$ TiB $= 2^{40}$ B - every rung an exact power of two, every climb a factor of $1{,}024$. In five-year-old words: every step up this ladder multiplies by 1,024. Step one is the kibibyte, then the mebibyte, the gibibyte, the tebibyte - the same climb, again and again. This is the ladder your software climbs when it counts bytes.' },
    { kind: 'para', text: 'For example, walk the binary ladder the way an examination wants - one honest rung at a time:' },
    { kind: 'list', marker: 'roman', items: [
      '(i) 1 KiB = 1,024 B - the first rung, 2¹⁰;',
      '(ii) 1 MiB = 1,024 KiB = 1,024 x 1,024 = 1,048,576 B - 2²⁰;',
      '(iii) 1 GiB = 1,024 MiB = 1,073,741,824 B - 2³⁰;',
      '(iv) 1 TiB = 1,024 GiB = 1,099,511,627,776 B - 2⁴⁰;',
      '(v) and one rung beyond the exam: 1 PB (petabyte) = 1,024 TiB = 2⁵⁰ = 1,125,899,906,842,624 B.',
    ] },
    { kind: 'table', caption: 'The binary ladder in full, in the rungs your software reports. Learn the powers of two and the comma-formatted byte counts; both are exam currency.', head: ['Unit', 'Name', 'In bytes', 'As a power of 2', 'The climb'], rows: [
      ['1 KiB', 'kibibyte', '1,024', '$2^{10}$', 'x 1,024 up'],
      ['1 MiB', 'mebibyte', '1,048,576', '$2^{20}$', 'x 1,024 up'],
      ['1 GiB', 'gibibyte', '1,073,741,824', '$2^{30}$', 'x 1,024 up'],
      ['1 TiB', 'tebibyte', '1,099,511,627,776', '$2^{40}$', 'x 1,024 up'],
      ['1 PB', 'petabyte', '1,125,899,906,842,624', '$2^{50}$', 'x 1,024 up'],
    ] },
    { kind: 'equation', latex: '1\\ \\text{KiB} = 2^{10}\\ \\text{B} = 1{,}024\\ \\text{B};\\quad 1\\ \\text{MiB} = 2^{20}\\ \\text{B};\\quad 1\\ \\text{GiB} = 2^{30}\\ \\text{B};\\quad 1\\ \\text{TiB} = 2^{40}\\ \\text{B} \\tag{1}', note: 'The binary ladder in one line: every rung is an exact power of two, and every climb is x 1,024. This is the ladder your operating system\'s file manager speaks when it reports sizes.' },
    { kind: 'para', text: 'Now climb the other ladder. The **decimal units** borrow the SI prefixes the way physicists use them: kilo is a thousand, mega a million, giga a billion, tera a trillion. A drive sold as 500 GB is sold as 500 x $10^9$ bytes - 500,000,000,000 of them, counted in tens. The label is not lying. The table of this ladder is almost too easy - and that easiness is exactly why the two ladders tangle. The words sound identical while the numbers differ by up to ten percent, as the next section prices precisely.' },
    { kind: 'table', caption: 'The decimal ladder - what the drive makers print on the box. The SI prefixes are clean powers of ten, and the gap against the binary rungs grows with every step.', head: ['Unit', 'Prefix meaning', 'In bytes', 'As a power of 10'], rows: [
      ['1 kB', 'kilo = thousand', '1,000', '$10^{3}$'],
      ['1 MB', 'mega = million', '1,000,000', '$10^{6}$'],
      ['1 GB', 'giga = billion', '1,000,000,000', '$10^{9}$'],
      ['1 TB', 'tera = trillion', '1,000,000,000,000', '$10^{12}$'],
    ] },
    { kind: 'equation', latex: '1\\ \\text{kB} = 10^{3}\\ \\text{B},\\quad 1\\ \\text{MB} = 10^{6}\\ \\text{B},\\quad 1\\ \\text{GB} = 10^{9}\\ \\text{B},\\quad 1\\ \\text{TB} = 10^{12}\\ \\text{B} \\tag{2}', note: 'The decimal ladder: the SI family, every rung x 1,000. This is the ladder printed on the box the drive ships in.' },
    { kind: 'figure', caption: 'The storage ladder, climbed twice: the binary family (software, rungs x 1,024) beside the decimal family (drive labels, rungs x 1,000), with the 1 TB = 931.32 GiB witness joining them at the foot. Read one rung from each family, and the whole 1000-versus-1024 story sits on the page: same words, different arithmetic, and a gap that grows with every rung you climb.', svg: cf73LadderSvg() },
    { kind: 'callout', tone: 'historical', title: 'Historical note - the IEC resolution of 1998', text: 'For decades everybody wrote KB and meant 1,024, because early machines counted in binary and the SI words were simply borrowed. The borrowing got awkward as drives grew, and the two readings drifted apart in the courts as well as the shops. In 1998 the International Electrotechnical Commission (IEC) resolved it the honest way: the 1,024 family received its OWN names - kibibyte KiB, mebibyte MiB, gibibyte GiB, tebibyte TiB - leaving kB, MB, GB and TB free to mean exactly 1,000-family quantities, as SI intends. Software, standards bodies and (slowly) the world have been adopting the distinction since. Older books - and many examinations - still write KB for both readings. Read the context before you answer.' },
    { kind: 'para', text: 'That last sentence is worth rehearsing, because examinations have not all caught up with 1998. When an older paper writes **1 GB = 1,048,576 KB**, it is using the binary reading - $1{,}024 \\times 1{,}024$ - and calling both rungs by old names. When a drive box writes **500 GB**, it is using the decimal reading. The skill is not memorising one convention. It is naming the one a given source is using: look for the tell-tale IEC spellings (KiB with the capital I), the powers of two, or the SI words - then answer in the source\'s own system. Our engine pins both readings, so the arithmetic never depends on the spelling.' },
    { kind: 'example', title: 'Illustration 2. Climb within the binary ladder: (a) 1 KiB into bytes; (b) 512 KiB into bytes; (c) 1 GiB into MiB; (d) 1 TiB into GiB.', steps: [
      'Take each rung as $\\times 1{,}024$ over the one below.',
      'So, (a) $1$ KiB $= 2^{10} = 1{,}024$ B.',
      'Now, (b) $512$ KiB $= 512 \\times 1{,}024 = 524{,}288$ B.',
      'And, (c) climbing to gibibytes changes nothing but the name: $1$ GiB $= 1{,}024$ MiB.',
      'Then, (d) $1$ TiB $= 1{,}024$ GiB - the same factor at every rung, which is the whole ladder.',
      'Hence 1,024 B; 524,288 B; 1,024 MiB; 1,024 GiB - four conversions, one multiplier.',
    ] },
    { kind: 'example', title: 'Illustration 3. Spot the family first, then convert: (a) an old syllabus states 1 GB = 1,048,576 KB - which ladder is that? (b) A drive label states 2 TB - which ladder? (c) How many MiB is 0.5 GiB?', steps: [
      'Take (a): the number $1{,}048{,}576 = 1{,}024 \\times 1{,}024$ is a power of two, $2^{20}$ - the binary ladder wearing old KB/GB names.',
      'So the paper is climbing binary rungs even though it spells the units the SI way.',
      'Now, (b) the drive label 2 TB is the decimal ladder by trade custom: $2 \\times 10^{12}$ bytes on the box.',
      'And, (c) $0.5$ GiB $= 0.5 \\times 1{,}024 = 512$ MiB, a clean halving of the rung.',
      'Hence (a) binary, (b) decimal, (c) 512 MiB - name the ladder first, then convert.',
    ] },

    // ================================================================
    // 3. THE MARKETING WITNESS
    // ================================================================
    { kind: 'heading', text: 'The Marketing Witness - Why a 1 TB Drive Reports Less' },
    { kind: 'para', text: 'Here is the scene every buyer meets. The box says **1 TB**. The drive is installed. The operating system - counting in binary rungs, as it always has - reports about 931 GB. The missing 69-odd gigabytes feel like theft, and the internet is full of people saying so. The truth is quieter and more interesting. The label counted $10^{12}$ bytes in the decimal ladder. The software divided those same bytes by $2^{30}$ to name them in gibibytes. The two ladders simply disagree about what a "giga" is. The bytes never changed. Only the measuring stick did. This section runs that division honestly, once, so you can re-run it for any drive on any shelf.' },
    { kind: 'derivation', title: 'The marketing witness', statement: 'A drive is sold as 1 TB. Show what the operating system reports in binary units. Then price the gap. (Our own computation; the engine pins every digit.)', steps: [
      { label: 'Write the advertised size in bytes', formula: '10^{12}\\ \\text{B}', explanation: 'The decimal label means exactly one trillion bytes. The box is honest in its own ladder.' },
      { label: 'Name the binary rung', formula: '1\\ \\text{GiB} = 2^{30} = 1{,}073{,}741{,}824\\ \\text{B}', explanation: 'The software reports gibibytes. That rung is a binary billion - about 7.4 percent larger than the decimal one.' },
      { label: 'Divide bytes by the rung', formula: '\\frac{10^{12}}{2^{30}} = 931.32\\ \\text{GiB}', explanation: 'One honest division converts the label to the software\'s units: 931.32 GiB, to two decimal places.' },
      { label: 'Price the gap', formula: '1{,}024 - 931.32 = 92.68\\ \\text{GiB}', explanation: 'Had the drive held a full binary tebibyte, it would show 1,024 GiB. The shortfall against that expectation is 92.68 GiB.' },
    ], result: 'Hence a drive sold as 1 TB holds $10^{12}/2^{30} = 931.32$ GiB, and the gap against a full tebibyte is $1{,}024 - 931.32 = 92.68$ GiB - nobody stole anything; two number systems met at a checkout.' },
    { kind: 'equation', latex: '1\\ \\text{TB} = \\frac{10^{12}}{2^{30}}\\ \\text{GiB} = 931.32\\ \\text{GiB};\\quad \\text{gap} = 1{,}024 - 931.32 = 92.68\\ \\text{GiB} \\tag{3}', note: 'The marketing witness: divide the decimal label\'s bytes by the binary rung. The same law prices any drive: a 500 GB label shows 5 x 10¹¹ / 2³⁰ = 465.66 GiB.' },
    { kind: 'para', text: 'The gap is not a flat number - it is a percentage that **grows with the rung**, because each decimal step multiplies by 1,000 while each binary step multiplies by 1,024, and the 2.4 percent head start compounds at every climb. At the kilobyte rung the two ladders differ by only 2.34 percent - 1,000 against 1,024 bytes, easy to forgive. At the megabyte rung it is 4.63 percent. At the gigabyte rung, 6.87 percent. At the terabyte rung, 9.05 percent - which is exactly why a modern terabyte drive "loses" more, proportionally, than the old 40 MB drive your parents argued about. The ladder of gaps is worth one slow look: it explains a decade of forum anger in four numbers.' },
    { kind: 'table', caption: 'The gap ladder - how far the binary rung sits above the decimal one, rung by rung. The percentage is the decimal unit\'s shortfall against the binary one, and it compounds upward.', head: ['Rung', 'Binary unit', 'Decimal unit', 'The gap'], rows: [
      ['kilo', '$2^{10} = 1{,}024$ B', '$10^{3} = 1{,}000$ B', '2.34%'],
      ['mega', '$2^{20} = 1{,}048{,}576$ B', '$10^{6} = 1{,}000{,}000$ B', '4.63%'],
      ['giga', '$2^{30} = 1{,}073{,}741{,}824$ B', '$10^{9} = 1{,}000{,}000{,}000$ B', '6.87%'],
      ['tera', '$2^{40} = 1{,}099{,}511{,}627{,}776$ B', '$10^{12} = 1{,}000{,}000{,}000{,}000$ B', '9.05%'],
    ] },
    { kind: 'formula', name: 'The marketing conversion law', latex: '\\text{reported GiB} = \\frac{\\text{bytes on the label}}{2^{30}}', note: 'Take the decimal label\'s bytes and divide by the binary rung: 1 TB shows 931.32 GiB, 500 GB shows 465.66 GiB, and 2 TB shows 1,862.65 GiB.' },
    { kind: 'callout', tone: 'insight', title: 'Note - nobody stole anything', text: 'Say it plainly: the other theory - the manufacturer skimmed 92.68 GiB off your drive - is false, and worth refusing in an examination viva. The drive holds exactly $10^{12}$ bytes, every one of them addressable - reachable when needed. Multiply our 931.32 GiB back by $2^{30}$, and the full trillion returns. What changed at the checkout was the unit, not the goods: the label spoke SI, the software spoke binary. The honest complaint is not theft. It is the industry\'s late adoption of the IEC spellings that would have ended the confusion in 1998.' },
    { kind: 'example', title: 'Illustration 4. Re-run the witness for a drive sold as 1 TB, quoting every intermediate: the bytes on the label, the binary rung, the reported gibibytes, and the gap.', steps: [
      'Take the label at its word: $1$ TB means $10^{12} = 1{,}000{,}000{,}000{,}000$ bytes.',
      'So, name the software\'s rung: $1$ GiB $= 2^{30} = 1{,}073{,}741{,}824$ B.',
      'Now, divide: $10^{12} / 1{,}073{,}741{,}824 = 931.32$ GiB, to two decimal places.',
      'And, price the gap against a full tebibyte: $1{,}024 - 931.32 = 92.68$ GiB.',
      'Check the round trip: $931.32 \\times 1{,}073{,}741{,}824 \\approx 10^{12}$ - the bytes all come home.',
      'Hence the drive reports 931.32 GiB with a 92.68 GiB gap, and no byte was stolen.',
    ] },
    { kind: 'example', title: 'Illustration 5. Re-run the witness for the student drive sold as 500 GB: what does the operating system report, and what is the shortfall against 500 GiB?', steps: [
      'Take the label: $500$ GB $= 500 \\times 10^{9} = 5 \\times 10^{11}$ bytes.',
      'So, divide by the binary rung: $5 \\times 10^{11} / 2^{30} = 465.66$ GiB.',
      'Now, the shortfall against the naive expectation of 500 GiB: $500 - 465.66 = 34.34$ GiB.',
      'And, the percentage: the giga rung gap is 6.87%, which is just this shortfall seen as a ratio.',
      'Hence the 500 GB drive reports 465.66 GiB, short by 34.34 GiB - the same honest division, smaller digits.',
    ] },
    { kind: 'para', text: 'A word about where this arithmetic is examined, because it is a genuine favourite. Banking and SSC computer-awareness papers ask the ladder itself - 1 GB is how many bytes, 1 TB is how many GB - and expect the binary reading in the old spellings: $1$ GB $= 2^{30} = 1{,}073{,}741{,}824$ bytes, and $1$ TB $= 1{,}024$ GB. School boards and Cambridge-style papers increasingly ask the honest version: why does the label differ from the report? Both asks are answered by the same two ladders. The exercise set at the end drills each in its own dialect.' },

    // ================================================================
    // 4. BACKUP - THE 3-2-1 RULE
    // ================================================================
    { kind: 'heading', text: 'Backup: The 3-2-1 Rule' },
    { kind: 'para', text: 'Arrangement keeps your digital space navigable; **backup** - keeping extra copies of your files somewhere safe - keeps it existing. A file that lives in exactly one place is a file you have decided to lose. The drive will fail eventually. The laptop will be stolen eventually. Ransomware, when it comes, encrypts everything it can reach. The discipline that answers all three at once is old, small and famous: the **3-2-1 rule**. It has three clauses, each a number, and the numbers are the whole rule - which makes it auditable, like counting spare house keys. That is why this lesson loves it.' },
    { kind: 'callout', tone: 'definition', title: 'Definition - the 3-2-1 rule', text: 'A collection of important data is said to be **3-2-1 protected** if it exists in at least **3** copies - the 1 original plus 2 backups - stored on at least **2** different kinds of storage media, with at least **1** copy kept offsite, away from the room the others live in. Symbolically: copies $\\geq 3$, media kinds $\\geq 2$, offsite $\\geq 1$ - three inequalities, one habit. In five-year-old words: make three copies of anything you love. Keep them on two different kinds of storage. Keep one copy somewhere else entirely - like a friend\'s house. Three numbers, one habit.' },
    { kind: 'figure', caption: 'The 3-2-1 triangle. The original on the laptop SSD and backup 1 on an external HDD live inside the house; backup 2 rides the cloud outside it. The rule\'s numbers sit in the badges - 3 copies, 2 media kinds (this audit runs 3), 1 offsite. The red line is the whole point: ransomware and fire reach every drive in the room, and only the copy that left the room survives them.', svg: cf73TriangleSvg() },
    { kind: 'para', text: 'Why does each number earn its place? **Three copies** - because a backup you have never tested is a hope, not a plan. With three copies, losing any one still leaves two, and the third is there to be restored onto. **Two media kinds** - because media fail in families: a faulty flash-batch, a head-crash, a file system that corrupts. Two copies on one device are one copy wearing a disguise. **One offsite** - because the disasters that take your data are usually not picky: fire, flood, theft and ransomware reach every drive in the room together. The offsite copy is the one ransomware cannot encrypt and the fire cannot touch. And it is the clause people skip - which is the clause this lesson will keep asking about.' },
    { kind: 'table', caption: 'The media census - six kinds of storage your backups can live on. The rule asks for at least 2 kinds; the census is the menu you choose them from.', head: ['Medium', 'One honest line', 'Where it usually sits'], rows: [
      ['Internal SSD/HDD', 'fast, always attached - and it IS the original, so it cannot be its own backup', 'inside the machine'],
      ['External HDD', 'cheap per gibibyte, slow-ish, the classic first backup', 'on your desk'],
      ['USB flash drive', 'pocket-sized, easy to lose, fine for small sets', 'in your bag'],
      ['Optical disc (CD/DVD/Blu-ray)', 'write-once media that ransomware cannot rewrite - CD 700 MB, DVD 4.7 GB, Blu-ray 25 GB', 'in a drawer, or another building'],
      ['NAS (network-attached storage)', 'a small always-on file server of its own, several disks in one box', 'on the home network'],
      ['Cloud storage', 'someone else\'s machines, far away - the offsite clause\'s easiest answer', 'across the Internet'],
    ] },
    { kind: 'para', text: 'The optical rung of that census carries its own little ladder. Memorise it, because exams and shops both quote it: a **CD holds 700 MB**, a **DVD holds 4.7 GB**, and a single-layer **Blu-ray disc holds 25 GB** - decimal units, as disc labels always are. The ladder is honest arithmetic too: a DVD is about 6.71 CDs ($4{,}700/700$), and a Blu-ray is a little over five DVDs. Write-once optical discs even earn a security footnote. Ransomware can encrypt files on discs it can rewrite. But it cannot chase your data onto a finalised CD-R that is no longer in the drive.' },
    { kind: 'example', title: 'Illustration 6. Audit the arrangement. A student keeps the original photo collection on the laptop SSD, one backup on an external HDD at home, and one copy in cloud storage. Does it satisfy 3-2-1?', steps: [
      'Take the three clauses as a checklist and count, honestly.',
      'So, copies: the SSD original, the external HDD, the cloud - that is 3 copies, the 1 original plus 2 backups.',
      'Now, media kinds: flash inside the laptop, magnetic disk in the HDD, the provider\'s data-centre storage - at least 2 kinds, satisfied with room to spare.',
      'And, offsite: the cloud copy lives on someone else\'s machines, far from the room - 1 offsite, satisfied.',
      'Check the disaster: ransomware takes the laptop and (if plugged in) the HDD - the cloud copy survives.',
      'Hence 3 copies, >= 2 media kinds, 1 offsite: the rule is satisfied, and the cloud copy is the one that saves the year.',
    ] },
    { kind: 'example', title: 'Illustration 7. The optical ladder, spent. A teacher has 2.1 GB of photographs to archive on CDs (700 MB each). How many CDs, exactly? And how many CDs would one 4.7 GB DVD replace?', steps: [
      'Take the CD\'s capacity as printed: $700$ MB decimal.',
      'So, the archive: $2{,}100 / 700 = 3$ CDs, dividing exactly.',
      'Now, the DVD: $4.7$ GB $= 4{,}700$ MB, and $4{,}700 / 700 = 6.71$ CDs.',
      'And, a Blu-ray at $25$ GB would hold $25{,}000 / 700 \\approx 35.7$ CDs - the ladder is steep.',
      'Hence 3 CDs for the archive; one DVD replaces about 6.71 CDs - and one Blu-ray, thirty-five of them.',
    ] },
    { kind: 'algorithm', title: 'The monthly 3-2-1 drill', lines: [
      { code: 'plug in the external HDD and copy the changed folders', note: 'backup 1: the fast local copy, on a second medium' },
      { code: 'let the cloud sync app finish, then open its web view', note: 'backup 2: the offsite copy - watching it finish is the habit' },
      { code: 'spot-check one random file from EACH backup', note: 'an untested backup is a hope, not a plan' },
      { code: 'count: 3 copies? >= 2 media kinds? 1 offsite?', note: 'the audit takes ten seconds once the counts are habit' },
      { code: 'eject and shelf the HDD; note the date of the drill', note: 'an unplugged drive survives ransomware that arrives at night' },
    ], note: 'Five lines, once a month: this is the entire operational cost of never losing a file to a dead drive.' },
    { kind: 'callout', tone: 'insight', title: 'Note - the rule has grown honest extensions', text: 'The ransomware era added digits to the rule - and the extensions deserve naming honestly as extensions, not replacements. **3-2-1-1-0** keeps the original triple and adds one immutable copy - storage ransomware cannot rewrite, such as a finalised optical disc or a locked snapshot - plus zero restore errors, meaning every backup has actually been tested. **4-3-2** raises the counts for organisations: four copies, three media, two offsite. The family is endorsed by CISA/US-CERT guidance in the United States and echoed in NIST publications, but the 1990s-vintage 3-2-1 remains the baseline every extension stands on. Learn the triple first, and the extensions read like amendments - which is what they are.' },
    { kind: 'formula', name: 'The 3-2-1 rule', latex: '\\text{copies} \\geq 3,\\quad \\text{media kinds} \\geq 2,\\quad \\text{offsite copies} \\geq 1', note: 'Three inequalities, one habit: 3 copies = 1 original + 2 backups; 2 media kinds out of the six-kind census; 1 copy beyond the room\'s reach.' },
    { kind: 'para', text: 'Notice what the rule does NOT say. It does not say "buy a bigger drive" - a second copy on the same disk is not a backup, and the exercise set audits exactly that illusion. It does not say "sync is backup" - a sync that mirrors a deletion the moment it happens has faithfully protected your disaster. And it does not say the cloud alone is enough - the cloud is one medium, one provider, one login between you and your files. Three numbers, honestly counted, beat any single clever arrangement. The exercises will make you count them.' },

    // ================================================================
    // 5. PASSWORDS - THE ENTROPY LADDER
    // ================================================================
    { kind: 'heading', text: 'Passwords: Climbing the Entropy Ladder' },
    { kind: 'para', text: 'Backup protects your files from losing themselves; **passwords** - your secret words for logging in - protect your accounts from being taken. And the strength of a password is not a matter of taste or theatre. It is a number you can compute before you ever type the password, from just two facts: how long it is, and how many symbols you drew from. That number is **entropy**, measured in bits, and it measures the size of the haystack a password-cracker must search: every extra bit doubles the work. One small law prices every password you will ever choose.' },
    { kind: 'callout', tone: 'definition', title: 'Definition - password entropy', text: 'The **entropy** of a password of length $L$, whose characters are chosen freely and uniformly from an alphabet of $N$ symbols, is said to be $E = L \\times \\log_2 N$ **bits**. Symbolically: $E = L \\log_2 N$ - length times the logarithm of the alphabet size. Each bit doubles the search space, so entropy is exactly the count of fair coin-flips whose guessing work your password matches. In five-year-old words: every character hides one more coin-flip from the guesser. A short password hides a few flips. A long one hides a mountain of them. The formula counts the flips.' },
    { kind: 'equation', latex: 'E = L \\times \\log_2 N \\tag{4}', note: 'The entropy law: L characters over an alphabet of N symbols carry L x log2(N) bits. Lowercase English gives N = 26; the full mix a-z, A-Z, 0-9 gives N = 26 + 26 + 10 = 62.' },
    { kind: 'para', text: 'The two alphabets that matter are small enough to memorise. Lowercase English letters: $N = 26$, and $\\log_2 26 \\approx 4.7004$, so each lowercase letter buys about 4.7 bits. The **full mix** - lowercase, capitals and digits, $N = 26 + 26 + 10 = 62$ - gives $\\log_2 62 \\approx 5.9542$, so each mixed character buys about 5.95 bits. Notice the awkward truth hiding in those two logarithms. The ENTIRE benefit of capitals-and-digits is the jump from 4.7004 to 5.9542 bits per character - a mere 1.25 bits - while adding plain letters costs nothing and multiplies the length. Hold that thought; the table will make it unavoidable.' },
    { kind: 'table', caption: 'The entropy ladder, engine-pinned to two decimal places. Read the fourth and sixth rows together, and the lesson of the section is already taught.', head: ['Password shape', 'L', 'N', 'E = L x log2(N)'], rows: [
      ['8 lowercase letters', '8', '26', '37.60 bits'],
      ['8 full-mix characters', '8', '62', '47.63 bits'],
      ['12 lowercase letters', '12', '26', '56.41 bits'],
      ['12 full-mix characters', '12', '62', '71.45 bits'],
      ['16 lowercase letters', '16', '26', '75.21 bits'],
      ['20 lowercase letters', '20', '26', '94.01 bits'],
      ['16 full-mix characters', '16', '62', '95.27 bits'],
    ] },
    { kind: 'derivation', title: 'Sixteen lowercase letters, priced', statement: 'Compute the entropy of a 16-character lowercase password, showing every intermediate. (The engine pins each digit.)', steps: [
      { label: 'Count the alphabet', formula: 'N = 26', explanation: 'Lowercase English letters: twenty-six equally likely symbols per position.' },
      { label: 'Take the logarithm', formula: '\\log_2 26 = 4.7004', explanation: 'Each character therefore carries about 4.7004 bits of choice - $26 \\approx 2^{4.7004}$.' },
      { label: 'Multiply by the length', formula: 'E = 16 \\times 4.7004 = 75.21', explanation: 'Sixteen independent choices multiply the space; to two decimal places, 75.21 bits.' },
      { label: 'Compare honestly', formula: '75.21 > 47.63', explanation: 'An 8-character full-mix password carries only 47.63 bits - the long plain password wins by 27.58 bits.' },
    ], result: 'Hence $E = 16 \\times \\log_2 26 = 75.21$ bits - and this beats the 8-character full-mix password\'s 47.63 bits by 27.58 bits, each bit a doubling of the attacker\'s work.' },
    { kind: 'figure', caption: 'Length beats complexity, drawn. The entropy rows appear as bars, with the 8-full-mix level (47.63 bits) dashed across the chart. The 16-lowercase bar towers over that dashed line. The 20-lowercase bar stands level with the 16-full-mix giant. Four extra plain letters bought what capitals and digits never could.', svg: cf73EntropySvg() },
    { kind: 'callout', tone: 'theorem', title: 'Theorem - length beats complexity', text: 'For the two alphabets in service, **16 lowercase letters (75.21 bits) beat 8 full-mix characters (47.63 bits)**, and 20 lowercase letters (94.01 bits) come within 1.26 bits of 16 full-mix characters (95.27 bits). The reason is in the law: each extra character multiplies the space by $N$, while switching alphabets multiplies it by only $62/26 \\approx 2.4$ once. Symbolically: growing $L$ compounds; growing $N$ is a single step - so grow $L$.' },
    { kind: 'example', title: 'Illustration 8. Compute, to two decimal places, the entropy of (a) an 8-character lowercase password; (b) an 8-character full-mix password; (c) state the gain the mix bought.', steps: [
      'Take the law and the two logarithms: $\\log_2 26 = 4.7004$, $\\log_2 62 = 5.9542$.',
      'So, (a) $E = 8 \\times 4.7004 = 37.60$ bits.',
      'Now, (b) $E = 8 \\times 5.9542 = 47.63$ bits.',
      'And, the gain: $47.63 - 37.60 = 10.03$ bits - about a ten-thousandfold harder search.',
      'Hence 37.60 bits against 47.63 bits: the mix bought 10.03 bits, which four extra lowercase letters (adding $4 \\times 4.7 \\approx 18.8$) would outrun easily.',
    ] },
    { kind: 'example', title: 'Illustration 9. Judge, then defend with numbers: which is stronger - 16 lowercase letters, or 8 full-mix characters? And which of 20 lowercase letters or 16 full-mix characters would you back?', steps: [
      'Take the first pair to the law: $16 \\times \\log_2 26$ against $8 \\times \\log_2 62$.',
      'So, $16 \\times 4.7004 = 75.21$ bits, while $8 \\times 5.9542 = 47.63$ bits - the lowercase password wins by 27.58 bits.',
      'Now, the second pair: $20 \\times 4.7004 = 94.01$ bits against $16 \\times 5.9542 = 95.27$ bits.',
      'And, the verdict: the full-mix password edges it by only 1.26 bits - one doubling - despite four capitals-and-digits\' worth of effort.',
      'Hence back the 16-lowercase over the 8-full-mix without hesitation, and call the 20-versus-16 contest a practical tie - length is the lever that moves the number.',
    ] },
    { kind: 'para', text: 'To feel the scale these bits describe, price the search spaces directly. A 4-digit bank PIN draws from $N = 10$ with $L = 4$: the space is $10^4 = 10{,}000$ secrets, small enough to exhaust by hand on a bad afternoon. An 8-character full-mix password has $62^8 = 218{,}340{,}105{,}584{,}896$ secrets - about 2.18 x 10¹⁴, which is 21.8 billion PIN-spaces deep. Length compounds the drama. $26^{16}$ is about 4.36 x 10²² secrets, and $62^{16}$ about 4.77 x 10²⁸. The table is the entropy ladder again, seen from the attacker\'s side.' },
    { kind: 'table', caption: 'The search spaces behind the entropy rows. Each row is the alphabet raised to the length - the honest haystack an attacker must sift.', head: ['Secret', 'Space', 'In full, or by magnitude'], rows: [
      ['4-digit PIN', '$10^{4}$', '10,000'],
      ['8-char full mix', '$62^{8}$', '218,340,105,584,896 = about 2.18 x 10¹⁴'],
      ['16-char lowercase', '$26^{16}$', 'about 4.36 x 10²²'],
      ['16-char full mix', '$62^{16}$', 'about 4.77 x 10²⁸'],
    ] },
    { kind: 'para', text: 'Scale those spaces into time, and the drama completes without a single new number. A guessing rate that walks through the PIN space before tea still needs a thousand-fold longer for the six-letter password. The sixteen-character spaces - lowercase or mixed - hold out for spans no patient attacker budgets. This is why the entropy table, not the folklore, is the honest guide to choosing secrets: the folklore decorates; the table counts.' },
    { kind: 'callout', tone: 'insight', title: 'Note - what NIST SP 800-63B actually says', text: 'The modern guidance - NIST\'s Special Publication 800-63B on digital identity - is calmer than the password folklore you grew up with, and worth stating honestly. User-chosen passwords must be at least **8** characters. Systems should **allow at least 64**, so that passphrases - long, memorable strings of ordinary words, like a silly sentence you made up - work. Forced composition rules ("one capital, one digit, one symbol") and scheduled rotation without a breach are to be dropped, because they push users into predictable patterns and trivial re-spellings. Add the habits the standard encourages: no reuse across sites, screening against known-breached passwords, and a second factor. The full text of password mathematics rides the **Cryptography** book; the habit-level guidance is this paragraph.' },
    { kind: 'para', text: 'Three habits fall out of the mathematics and the guidance together. **The reuse domino**: one leak on one site opens every site sharing that password, because attackers try known credential pairs everywhere within hours - so unique passwords per site are arithmetic self-defence, not perfectionism. **The password manager** - a little helper that remembers one strong master passphrase and generates a long random password for every site. That is precisely the length-over-cleverness the theorem prescribes. **Two-factor authentication (2FA/MFA)** - something you know plus something you have, like a code from a device or a hardware key - so a stolen password alone no longer opens the door. None of the three is optional in 2026; all three are cheaper than one afternoon of account recovery.' },
    { kind: 'formula', name: 'The entropy law', latex: 'E = L \\log_2 N', note: 'Length times log-base-2 of the alphabet: 8 lowercase = 37.60 bits, 16 lowercase = 75.21, 16 full-mix = 95.27. Length compounds; the alphabet is a one-time step.' },

    // ================================================================
    // 6. ENCRYPTION AND DECRYPTION
    // ================================================================
    { kind: 'heading', text: 'Encryption and Decryption' },
    { kind: 'para', text: 'You have measured the space, backed it up, and locked its doors with passwords. One protecting idea is left - the one that guards data even when it travels, or when the drive itself is stolen: **encryption**. The concept is exactly three words big, and every examination in this subject asks it in exactly these three words. Encryption turns readable **plaintext** into scrambled **ciphertext** using a **key**. Decryption is the reverse journey: ciphertext back to plaintext, with the key. Without the key, the ciphertext is noise. With it, the original returns - like a diary only the key-holder can read. That asymmetry is the entire invention.' },
    { kind: 'callout', tone: 'definition', title: 'Definition - encryption, plaintext, ciphertext, key', text: '**Encryption** is said to be the transformation of readable **plaintext** into scrambled **ciphertext** by an algorithm together with a **key** - a secret that selects the transformation; **decryption** is the inverse transformation, recovering the plaintext from the ciphertext using the key. Symbolically: plaintext $\\xrightarrow{\\ \\text{encrypt, key}\\ }$ ciphertext $\\xrightarrow{\\ \\text{decrypt, key}\\ }$ plaintext - same key pair on the classical journey, and the ciphertext between them is unreadable noise to anyone without it. In five-year-old words: it is a diary with a lock. Snap the lock shut - that is encrypting. Open it with the little key - that is decrypting. Anyone may carry the locked diary around. Only the key-holder may read it.' },
    { kind: 'para', text: 'The picture worth keeping is the padlock. Anyone can snap a padlock shut - that is encryption, a public operation - but only the key-holder can open it. You use this daily without ceremony. The **padlock icon in the browser\'s address bar** means the connection runs HTTPS - encrypted transport: the page data travels as ciphertext that only your browser and the server can read. The cafe\'s Wi-Fi eavesdropper sees nothing but noise. And modern phones ship with **full-disk encryption**: the entire storage is ciphertext on the drive, decrypted as you use it, so a stolen phone yields its photographs to no one without the unlock. Note the division of labour honestly. HTTPS protects the road. Full-disk protects the room. Neither protects a password you type into a phishing page.' },
    { kind: 'example', title: 'Illustration 10. Name the roles: (a) the message "marks out on Friday" before any change; (b) the same message after the algorithm and key have done their work; (c) the secret that undoes the change; (d) what the browser padlock tells you; (e) what full-disk encryption protects.', steps: [
      'Take the vocabulary one role at a time.',
      'So, (a) is the **plaintext** - readable, the original.',
      'Now, (b) is the **ciphertext** - the scrambled form that travels or rests.',
      'And, (c) is the **key** - the secret selecting the transformation; with it, decryption returns the plaintext.',
      'Then, (d): the padlock says the transport is HTTPS - encrypted in transit; it vouches for the road, not the recipient\'s honesty.',
      'Hence (e): full-disk encryption protects data at rest - a stolen device holds ciphertext, useless without the unlock.',
    ] },
    { kind: 'callout', tone: 'insight', title: 'Note - we open the door, then stop at it', text: 'How do the algorithms themselves work? That story - the mathematics of keys, the public-key idea behind HTTPS, certificate authorities, and the cryptanalysis that tests it all - is the province of the **Cryptography** book on this shelf, with the attack-side theory in **Cybersecurity**. This lesson needs only the vocabulary and the habits: name plaintext, ciphertext and key; know what the padlock does and does not promise; then let the specialists\' books take the mathematics from here.' },

    // ================================================================
    // 7. VIRUSES, THE MALWARE UMBRELLA AND THE SCANNER
    // ================================================================
    { kind: 'heading', text: 'Sick Software: the Malware Umbrella and the Scanner' },
    { kind: 'para', text: 'The threats named so far - the drive failure, the thief, the ransomware note - come from the world. The last family is software itself: **malware**, any program written to do harm. Its six-member census is the vocabulary every examination expects. The umbrella term matters. "Virus" is what everyone says, and it is only one member of the family - the way "Hoover" is one brand of vacuum. Learn the six one-liners, and identification questions answer themselves.' },
    { kind: 'callout', tone: 'definition', title: 'Definition - malware', text: '**Malware** is said to be any software deliberately written to cause harm - and its working census has **6 members**: the **virus**, which attaches to files and replicates when you run the host; the **worm**, which self-spreads over networks needing no click; the **trojan**, which masquerades as something useful until run; the **ransomware**, which encrypts your files and demands payment; the **spyware**, which watches you silently; and the **adware**, which pushes advertisements at you. Symbolically: malware = the umbrella; the six members are its spokes. In five-year-old words: malware is the sick-software family, and there are six cousins. One hides in your files. One crawls the wires alone. One wears a gift costume at your door. One locks your toys and demands pocket money. One hides and watches. One shouts adverts all day.' },
    { kind: 'table', caption: 'The malware census, one honest line each, with the tie-ins this chapter has already built. The trojan and ransomware rows carry the connections to 7.2 and to the 3-2-1 rule.', head: ['Member', 'The one-line duty', 'The remembered tie-in'], rows: [
      ['Virus', 'attaches to files, replicates when the host runs', 'the hitchhiker - needs you'],
      ['Worm', 'self-spreads over networks, no click needed', 'the traveller - needs nobody'],
      ['Trojan', 'masquerades as something useful until run', 'the 7.2 double-extension trick, invoice.pdf.exe'],
      ['Ransomware', 'encrypts your files, demands payment', 'the reason the 3-2-1 rule has an offsite clause'],
      ['Spyware', 'watches silently - keystrokes, habits, data', 'the observer - the passive footprint\'s ugly cousin'],
      ['Adware', 'pushes ads, hijacks the browsing day', 'the nuisance - rarely alone'],
    ] },
    { kind: 'figure', caption: 'The malware census in six panels: virus, worm, trojan, ransomware, spyware, adware - one line each. The trojan panel carries the invoice.pdf.exe strip from lesson 7.2. The ransomware panel names its answer: the 3-2-1 rule. The bottom strip is the scanner\'s two-part watch - signature scanning plus behaviour watching, with definitions kept updated.', svg: cf73MalwareSvg() },
    { kind: 'example', title: 'Illustration 11. Sort the six witnesses into the family: (a) a program that arrives as a game and, once run, encrypts every document with a payment demand; (b) a program that e-mails itself to every address in your contact list; (c) a keylogger quietly reporting your keystrokes; (d) a document macro that infects other documents when opened; (e) a toolbar that floods the browser with pop-ups; (f) a "free antivirus" that is itself the infection.', steps: [
      'Take each witness to the census, one line at a time.',
      'So, (a) arrives disguised (a trojan\'s delivery) but its payload encrypts and demands payment: **ransomware** - the exam answer names the payload.',
      'Now, (b) self-spreads over the network by e-mail: **worm**, no click needed by the next victim.',
      'And, (c) watches keystrokes silently: **spyware**.',
      'Then, (d) attaches to documents and replicates when the host runs: **virus** - the original member.',
      'And, (e) pushes advertisements: **adware**; while (f) masquerades as something useful until run: **trojan**.',
      'Hence the run: ransomware, worm, spyware, virus, adware, trojan - six witnesses, six members, none repeated.',
    ] },
    { kind: 'callout', tone: 'warn', title: 'Caution - the double extension is still wearing a mask', text: 'Lesson 7.2 met the file invoice.pdf.exe. It showed how the display hides the final extension, dressing an executable as a harmless PDF. That disguise is the trojan\'s favourite suit, and no amount of storage arithmetic protects against clicking it. The habit-level defence is the one 7.2 taught (make extensions visible, read the LAST dot) plus this lesson\'s census knowledge: a file that arrives unasked, wearing a mask, is a trojan until proven otherwise. Strangers at the door work exactly this way.' },
    { kind: 'para', text: 'The **antivirus** - the standing scanner that guards your machine - is the standing answer, and its method is honestly two-part. **Signature scanning** compares files against a dictionary of known-malware byte patterns - fast and precise, but blind to anything not yet in the dictionary. That is why the definitions must be updated continuously. **Behaviour watching** monitors what running programs actually do - a document editor suddenly encrypting thousands of files is suspicious whatever its bytes say - and this half catches the new arrivals the signatures have not met. Keep both halves honest: an antivirus with stale definitions is a museum, and one that watches nothing behavioural misses the novel worm. The full threat theory - evasion, zero-days, the economics of the attacker - belongs to the **Cybersecurity** book. The census plus the two-part scanner is this lesson\'s share.' },

    // ================================================================
    // 8. YOUR DIGITAL FOOTPRINT
    // ================================================================
    { kind: 'heading', text: 'Your Digital Footprint' },
    { kind: 'para', text: 'The last item to manage is not a file or a drive - it is you. Everything you do with a connected machine leaves traces, like footprints on a sandy beach. The sum of those traces is your **digital footprint**: the record of your online life that others can find, buy or infer. The census is small and sharp. An **active footprint** is what you deliberately post - the photograph, the comment, the review. A **passive footprint** is data collected about you - browsing logs, cookies, location history - gathered as a by-product of your moving around the network. You chose the first; the second chose you. Both persist longer than your interest in them, which is the whole reason this section exists.' },
    { kind: 'callout', tone: 'definition', title: 'Definition - digital footprint', text: 'A **digital footprint** is said to be the total trail of data a person leaves through the use of digital services - of two kinds: the **active** footprint, content deliberately published by the person, and the **passive** footprint, data collected about the person as a by-product of their activity. Symbolically: footprint = active (what you post) + passive (what is logged about you) - and both halves outlive the moment that made them. In five-year-old words: some marks you make on purpose, like a sandcastle. Some marks just happen, like the trail your shoes leave behind you. The internet writes both down - and the tide washes them away far more slowly than you would like.' },
    { kind: 'para', text: 'For example, sort four everyday witnesses into the two kinds:' },
    { kind: 'list', marker: 'roman', items: [
      '(i) the photograph you upload and caption - **active**; you published it on purpose;',
      '(ii) the cookie a shopping site leaves in your browser to remember - and profile - you - **passive**; collected, not chosen;',
      '(iii) the review you write of a hotel - **active**; deliberate publication under your name;',
      '(iv) the browsing logs your Internet provider keeps about your traffic - **passive**; the by-product you never see.',
    ] },
    { kind: 'para', text: 'The management of the footprint is a four-item census, and every item is a habit rather than a purchase. **Strong, unique passwords** - the entropy section\'s arithmetic, applied per site so one leak is one leak. **Think before posting** - the active half of the footprint is the half you control at the moment of posting and at no moment after; the internet\'s memory outlasts your regret. **Review your privacy settings** - the defaults of every service are set for the service, not for you; the half-hour audit is the cheapest privacy you will ever buy. **Log out of shared machines** - a browser left logged in on a library or lab computer hands the next user your active life. Four habits, recitable in one breath - which is exactly how examinations ask for them.' },
    { kind: 'para', text: 'One more honesty note, because this chapter cannot close without it: **cloud storage**. The cloud earns its place in the media census - it is the 3-2-1 rule\'s easiest offsite clause, and for convenience it has no rival. But say the other half plainly: your cloud files live on someone else\'s machines, under someone else\'s terms of service, reachable with your password alone (see the reuse domino) and read-able by whoever compels the provider. That is not a reason to refuse the cloud; it is a reason to give it one copy of the data, not the only copy - and to know that the deep story of how data actually crosses the network to reach it belongs to the **Computer Networks** book on this shelf.' },
    { kind: 'callout', tone: 'insight', title: 'Note - the footprint is a notebook, not a verdict', text: 'It is easy to hear "digital footprint" as an accusation. Hear it instead as a notebook of choices: some pages you wrote, and some pages were written about you. The notebook can be audited and partly amended. The active half answers to your judgement before you post. The passive half answers to the settings you audit and the services you allow. Manage both halves, and the footprint becomes what a footprint should be - evidence that you walked somewhere, not a cage you built by accident.' },

    // ================================================================
    // 9. CLOSING
    // ================================================================
    { kind: 'heading', text: 'What You Now Carry Forward' },
    { kind: 'para', text: 'Take stock, because this closes the chapter and the craft it taught. You can now arrange a digital space worth navigating - subject folders, ISO dates, padded versions. You can measure it in both honest ladders - binary KiB to TiB on rungs of $1{,}024$, decimal kB to TB on rungs of $1{,}000$ - and convert between them with one division ($1$ TB $= 931.32$ GiB, gap $92.68$ GiB; the gap ladder 2.34 to 9.05 percent). You can protect it with the 3-2-1 rule, audited clause by clause. You can lock its doors with passwords priced by $E = L \\times \\log_2 N$ and guided by NIST\'s 8-and-64. You can name encryption\'s three words - plaintext, ciphertext, key. You can classify the six-member malware census and the two-part scanner that watches it. And you can audit the footprint you leave, active and passive, with four habits. What this lesson deliberately did NOT do is walk through the doors it named. **Operating Systems** owns the file-system machinery. **Computer Networks** owns the cloud\'s transport. **Cryptography** owns the mathematics of keys. **Cybersecurity** owns the full threat theory. This lesson pinned the vocabulary to each door. The rest of your shelf walks through them.' },
    { kind: 'callout', tone: 'exam', title: 'Where this lesson is examined', text: 'Banking and SSC computer-awareness sections take this material as rapid-fire memory units and security one-liners: the storage ladder (1 GB = 1,073,741,824 bytes; 1 TB = 1,024 GB), the full forms (kibibyte, plaintext, ciphertext), the virus-versus-worm-versus-trojan distinctions, and what the HTTPS padlock means. CBSE classes IX-X, in the Computer Applications 165 syllabus\'s "basics of IT" ground, ask for the security toolkit in exactly this lesson\'s vocabulary - virus scanners, encryption tools, backup habits and safe browsing practice. Cambridge 9618-style asks extend it to judgement: recommending storage media for a scenario, or justifying a password policy with numbers. Every item in the exercise sets below marked exam-style is OUR OWN composition in the style of these papers - never a quotation from any real paper.' },
    { kind: 'terms', items: [
      { term: 'backup', def: 'an extra copy of important data, kept safe so that a dying original costs you nothing; a copy living on the very same device does not count as one.' },
      { term: '3-2-1 rule', def: 'the backup baseline: at least 3 copies of important data (1 original + 2 backups) on at least 2 different kinds of media with at least 1 copy offsite.' },
      { term: 'offsite', def: 'stored away from the room the other copies share - out of the reach of fire, theft and ransomware; the clause that saves the year.' },
      { term: 'storage unit', def: 'a named quantity of bytes: the binary family (KiB, MiB, GiB, TiB - rungs x 1,024) or the decimal family (kB, MB, GB, TB - rungs x 1,000).' },
      { term: 'kibibyte', def: 'the binary kilo: 1 KiB = 2¹⁰ = 1,024 bytes; the IEC 1998 name that frees kB to mean exactly 1,000.' },
      { term: 'mebibyte', def: 'the binary mega: 1 MiB = 2²⁰ = 1,048,576 bytes.' },
      { term: 'gibibyte', def: 'the binary giga: 1 GiB = 2³⁰ = 1,073,741,824 bytes - the unit your operating system actually reports.' },
      { term: 'tebibyte', def: 'the binary tera: 1 TiB = 2⁴⁰ = 1,099,511,627,776 bytes.' },
      { term: 'gigabyte', def: 'in the decimal ladder, 1 GB = 10⁹ = 1,000,000,000 bytes, the drive-label reading; in older books, the binary 2³⁰ reading - read the context.' },
      { term: 'entropy', def: 'the guessing work of a password in bits: E = L x log2(N) for length L over an alphabet of N symbols; every bit doubles the search.' },
      { term: 'passphrase', def: 'a long, memorable string of ordinary words - the length-first answer to the entropy law; NIST\'s 64-character allowance exists to permit it.' },
      { term: 'two-factor authentication', def: 'login that demands something you know plus something you have, so a stolen password alone no longer opens the door; also called multi-factor authentication (MFA).' },
      { term: 'encryption', def: 'the transformation of readable plaintext into scrambled ciphertext by an algorithm with a key; decryption is the inverse journey with the key.' },
      { term: 'plaintext', def: 'the readable original - the message before encryption.' },
      { term: 'ciphertext', def: 'the scrambled form - what travels and what rests when encryption is doing its work.' },
      { term: 'malware', def: 'any software written to do harm; the six-member census: virus, worm, trojan, ransomware, spyware, adware.' },
      { term: 'virus', def: 'malware that attaches to files and replicates when the host program runs - the hitchhiker that needs you.' },
      { term: 'worm', def: 'malware that self-spreads over networks with no click needed - the traveller.' },
      { term: 'trojan', def: 'malware masquerading as something useful until run - the mask, favourite suit of the double extension.' },
      { term: 'ransomware', def: 'malware that encrypts your files and demands payment - the reason the 3-2-1 rule has an offsite clause.' },
      { term: 'spyware', def: 'malware that watches silently - keystrokes, habits, data - reporting as it goes.' },
      { term: 'adware', def: 'malware that pushes advertisements at you and hijacks the browsing day - the nuisance, rarely alone.' },
      { term: 'antivirus', def: 'the standing scanner: signature scanning against a dictionary of known malware plus behaviour watching for novel moves - keep the definitions updated.' },
      { term: 'digital footprint', def: 'the trail of data your connected life leaves: the active footprint you deliberately post plus the passive footprint collected about you.' },
    ] },

    // ================================================================
    // QUIZ
    // ================================================================
    { kind: 'quiz', title: 'Check yourself before you move on', items: [
      { q: 'A drive is sold as 1 TB. In binary units, what does the operating system report (to two decimal places)?',
        options: ['1,000.00 GiB', '1,024.00 GiB', '931.32 GiB', '92.68 GiB'],
        answer: 2,
        explain: 'The honest conversion divides the label\'s bytes by the binary rung: 10¹² / 2³⁰ = 931.32 GiB. So Option C is right. Option A fails because it relabels the decimal trillion in binary clothes without dividing - 1,000 belongs to the kB family, not the GiB count. Option B fails because 1,024.00 GiB is a full tebibyte, and the drive holds 10¹² bytes, not 2⁴⁰ of them. Option D fails because 92.68 GiB is the SIZE OF THE GAP - the shortfall against a tebibyte - not the capacity itself.' },
      { q: 'In the 3-2-1 backup rule, what exactly does the 1 require?',
        options: ['One password protecting every backup', 'One scan of the backups each month', 'One copy of the data in total', 'One copy kept offsite, away from the others'],
        answer: 3,
        explain: 'The 1 is the offsite clause: at least one copy must live away from the room the others share, beyond the reach of fire, theft and ransomware - Option D. Option A fails because a password guards access, not location. No password saves a drive from a house fire. Option B fails because scanning is good hygiene, but the rule counts copies, media kinds and location - a monthly scan is not one of its three numbers. Option C fails dangerously: one copy in total means NO backup at all, since the rule demands 3 copies - the 1 original plus 2 backups.' },
      { q: 'By the entropy law E = L x log2(N), which of these passwords is the strongest?',
        options: ['16 lowercase letters', '8 full-mix characters (a-z, A-Z, 0-9)', '8 lowercase letters', '12 lowercase letters'],
        answer: 0,
        explain: 'Compute each one: 16 lowercase = 16 x 4.7004 = 75.21 bits; 8 full-mix = 8 x 5.9542 = 47.63 bits; 8 lowercase = 37.60 bits; 12 lowercase = 56.41 bits. Option A wins. Option B fails because its capitals and digits add only 10.03 bits over the 8-lowercase baseline - nowhere near the 75.21 bits on offer. Option C fails because at 37.60 bits it is the weakest of the four. Option D fails because 12 lowercase reaches only 56.41 bits - length beats complexity, and sixteen plain letters outrank every eight-character trick.' },
      { q: 'A colleague opens an attachment named invoice.pdf.exe. Hours later, every file on the machine is scrambled, and a payment demand appears. Which member of the malware census has struck?',
        options: ['Virus', 'Worm', 'Spyware', 'Adware', 'Ransomware'],
        answer: 4,
        explain: 'The payload names the culprit: files encrypted and payment demanded is ransomware - Option E. (The delivery wore a trojan\'s disguise - the lesson 7.2 double extension - but the exam answer names the payload.) Option A fails because a virus attaches to files and replicates when the host runs. It does not hold data hostage for money. Option B fails because a worm self-spreads over networks with no click needed, and this attack needed the click. Option C fails because spyware watches silently and wants to stay unnoticed. Option D fails because adware pushes advertisements, not payment demands.' },
      { q: 'In the binary ladder, 1 MiB equals how many bytes?',
        options: ['1,000,000', '1,048,576', '1,024', '1,073,741,824', '1,099,511,627,776'],
        answer: 1,
        explain: 'One mebibyte is the second binary rung: 1 MiB = 2²⁰ = 1,048,576 bytes - Option B. Option A fails because 1,000,000 is the decimal megabyte of drive-label country. Option C fails because 1,024 is a kibibyte, one rung below. Option D fails because 1,073,741,824 is a gibibyte, 2³⁰, one rung above. Option E fails because 1,099,511,627,776 is a tebibyte, 2⁴⁰, two rungs above. The ladder climbs by 1,024 a step, and the mebibyte is the second step.' },
    ] },

    // ================================================================
    // EXERCISES
    // ================================================================
    { kind: 'exercises', title: 'Exercise Set 7.3', sets: [
      {
        level: 'L1',
        questions: [
          { q: 'Convert within the binary ladder: (a) 1 KiB into bytes; (b) 1 GiB into MiB; (c) 512 KiB into bytes; (d) 2 GiB into KiB.',
            solution: [
              'Take every rung as $\\times 1{,}024$ and climb or descend as asked.',
              'So, (a) $1$ KiB $= 2^{10} = 1{,}024$ B.',
              'Now, (b) $1$ GiB $= 1{,}024$ MiB - the same factor between any two neighbouring rungs.',
              'And, (c) $512$ KiB $= 512 \\times 1{,}024 = 524{,}288$ B.',
              'Then, (d) $2$ GiB $= 2 \\times 1{,}024$ MiB $= 2{,}048 \\times 1{,}024 = 2{,}097{,}152$ KiB.',
              'Hence (a) 1,024 B; (b) 1,024 MiB; (c) 524,288 B; (d) 2,097,152 KiB - four conversions, one multiplier.',
            ],
            answer: '(a) 1,024 B; (b) 1,024 MiB; (c) 524,288 B; (d) 2,097,152 KiB' },
          { q: 'State the optical ladder - the single-layer capacities of CD, DVD and Blu-ray - then compute how many CDs are needed to hold 2.1 GB exactly.',
            solution: [
              'Take the ladder as printed on the boxes: CD 700 MB, DVD 4.7 GB, Blu-ray 25 GB.',
              'So, work in one family: $2.1$ GB $= 2{,}100$ MB, both decimal.',
              'Now, divide: $2{,}100 / 700 = 3$, exactly.',
              'Hence CD 700 MB, DVD 4.7 GB, Blu-ray 25 GB - and 2.1 GB needs 3 CDs.',
            ],
            answer: 'CD 700 MB, DVD 4.7 GB, Blu-ray 25 GB; 2.1 GB needs 3 CDs' },
          { q: 'Name the six kinds of backup media in the census, one line each, and say which one is offsite by nature.',
            solution: [
              'Take the census from the media table: internal SSD/HDD, external HDD, USB flash drive, optical disc, NAS, cloud.',
              'So, line them up: the internal drive (which IS the original, never its own backup), the external HDD, the pocket flash drive, the write-once optical disc, the network-attached storage box, and the cloud.',
              'Now, the offsite question: only the cloud copy lives away from your buildings by default - an optical disc in another house also qualifies, if you carry it there.',
              'Hence the six: internal SSD/HDD, external HDD, USB flash, optical, NAS, cloud - and the cloud is offsite by nature.',
            ],
            answer: 'internal SSD/HDD, external HDD, USB flash drive, optical disc, NAS, cloud; the cloud copy is offsite by nature' },
          { q: 'Match the malware member to its one-line duty: (a) self-spreads over networks; (b) masquerades as something useful; (c) encrypts files and demands payment; (d) attaches to files and replicates when run; (e) watches you silently; (f) pushes ads at you.',
            solution: [
              'Take the census one line at a time and read the verb.',
              'So, (a) spreading with no click needed is the worm, and (b) the useful-looking mask is the trojan.',
              'Now, (c) encryption for payment is the ransomware, and (d) hitchhiking on files is the virus.',
              'And, (e) silent watching is the spyware, while (f) the advertising flood is the adware.',
              'Hence (a) worm, (b) trojan, (c) ransomware, (d) virus, (e) spyware, (f) adware.',
            ],
            answer: '(a) worm, (b) trojan, (c) ransomware, (d) virus, (e) spyware, (f) adware' },
          { q: 'Encryption terminology: name (a) the readable original of a message; (b) its scrambled form; (c) the secret that converts between them; (d) what the browser padlock tells you.',
            solution: [
              'Take the three-word vocabulary and the padlock.',
              'So, (a) the readable original is the plaintext, and (b) the scrambled form is the ciphertext.',
              'Now, (c) the secret selecting the transformation is the key - with it, decryption returns the plaintext.',
              'And, (d) the padlock says the connection runs HTTPS: encrypted transport - it vouches for the road, not for the recipient\'s honesty.',
              'Hence plaintext, ciphertext, key - and the padlock means encrypted transport.',
            ],
            answer: 'plaintext; ciphertext; key; the padlock means encrypted transport (HTTPS)' },
        ],
      },
      {
        level: 'L2',
        questions: [
          { q: 'A drive is sold as 500 GB. (a) How many GiB does the operating system report (two decimal places)? (b) What is the shortfall against 500 GiB?',
            solution: [
              'Take the label at its word: $500$ GB $= 500 \\times 10^{9} = 5 \\times 10^{11}$ bytes.',
              'So, divide by the binary rung: $5 \\times 10^{11} / 2^{30} = 465.66$ GiB.',
              'Now, the shortfall against the naive $500$ GiB: $500 - 465.66 = 34.34$ GiB.',
              'Hence the OS reports 465.66 GiB and the shortfall is 34.34 GiB - the honest division, not theft.',
            ],
            answer: '465.66 GiB reported; shortfall 34.34 GiB',
            figures: [{ caption: 'The 500 GB marketing audit: the decimal label means 5 x 10¹¹ bytes; dividing by 2³⁰ gives the 465.66 GiB the OS reports; the shortfall against 500 GiB is 34.34 GiB.', svg: cf73Audit500Svg() }] },
          { q: 'Compute the entropy, to two decimal places, of (a) a 10-character lowercase password; (b) a 20-character full-mix password (a-z, A-Z, 0-9).',
            solution: [
              'Take the law $E = L \\times \\log_2 N$ and the two logarithms: $\\log_2 26 = 4.7004$, $\\log_2 62 = 5.9542$.',
              'So, (a) $E = 10 \\times 4.7004 = 47.00$ bits.',
              'Now, (b) $E = 20 \\times 5.9542 = 119.08$ bits.',
              'Hence the 10-character lowercase password carries 47.00 bits and the 20-character full-mix password 119.08 bits.',
            ],
            answer: '47.00 bits; 119.08 bits',
            figures: [{ caption: 'The entropy board: E = 10 x log2(26) = 47.00 bits and E = 20 x log2(62) = 119.08 bits, with the linearity check - doubling the length doubles the bits.', svg: cf73EntropyBoardSvg() }] },
          { q: 'A student keeps the original photo collection on the laptop SSD, plus a copy in a folder named backup on the same SSD - and nothing else. Audit the arrangement against the 3-2-1 rule: which numbers fail, and why?',
            solution: [
              'Take the three clauses as a checklist and count honestly.',
              'So, copies: the original plus one folder copy $= 2$, not 3 - and the second copy dies with the very drive it pretends to back up.',
              'Now, media kinds: both copies live on the one SSD $= 1$ medium, not 2.',
              'And, offsite: nothing has left the machine, let alone the room - 0, not 1.',
              'Hence all three numbers fail: 2 copies on 1 medium with 0 offsite; the fix is an external HDD (the second medium) plus one cloud copy (the offsite 1).',
            ],
            answer: 'all three fail: 2 copies, 1 medium, 0 offsite',
            figures: [{ caption: 'The folder-copy illusion audited. Two copies on one SSD fail all three numbers - the verdict board crosses out 3, 2 and 1, and the fix strip adds the external HDD and the cloud copy.', svg: cf73IllusionSvg() }] },
          { q: 'Convert 4,194,304 KiB up the binary ladder into MiB and then GiB; then state what the same digits, read as kilobytes, give in decimal gigabytes.',
            solution: [
              'Take the binary ladder: each climb divides by $1{,}024$.',
              'So, $4{,}194{,}304 / 1{,}024 = 4{,}096$ MiB.',
              'Now, climb again: $4{,}096 / 1{,}024 = 4$ GiB.',
              'And, the decimal reading: $4{,}194{,}304$ kB $= 4{,}194{,}304 / 10^{6} = 4.19$ GB.',
              'Hence 4,194,304 KiB = 4,096 MiB = 4 GiB, and the decimal reading of the same digits is 4.19 GB.',
            ],
            answer: '4,096 MiB; 4 GiB; 4.19 GB',
            figures: [{ caption: 'The conversion ladder: 4,194,304 KiB divided by 1,024 twice reaches 4 GiB, while the same digits read decimally give 4.19 GB - both ladders honest, name the one you climbed.', svg: cf73ConvertSvg() }] },
          { q: 'The search-space gap. (a) How many secrets does a 4-digit PIN offer? (b) How many does an 8-character full-mix password offer? (c) How many does a 6-letter lowercase password offer? (d) How many times harder is the full-mix password than the PIN to exhaust?',
            solution: [
              'Take the spaces as alphabet-to-the-length.',
              'So, (a) the PIN: $10^{4} = 10{,}000$ secrets.',
              'Now, (b) the full mix: $62^{8} = 218{,}340{,}105{,}584{,}896$ secrets.',
              'And, (c) six lowercase letters: $26^{6} = 308{,}915{,}776$ secrets - twenty-one million PIN-spaces, yet far beneath the mix.',
              'Then, (d) the ratio: $218{,}340{,}105{,}584{,}896 / 10{,}000 \\approx 2.18 \\times 10^{10}$.',
              'Hence the PIN offers 10,000 secrets, the 6-letter lowercase password 308,915,776, and the full-mix password 218,340,105,584,896 - about 2.18 x 10¹⁰ times harder than the PIN to exhaust.',
            ],
            answer: '10,000; 218,340,105,584,896; 308,915,776; about 2.18 x 10¹⁰ times harder' },
        ],
      },
      {
        level: 'L3',
        questions: [
          { q: 'Exam-style: A drive is sold as 2 TB. (a) How many GiB does the operating system report (two decimal places)? (b) What is the shortfall against 2,048 GiB? (c) State the gap-ladder percentages this illustrates.',
            solution: [
              'Take the label: $2$ TB $= 2 \\times 10^{12}$ bytes.',
              'So, (a) divide by the binary rung: $2 \\times 10^{12} / 2^{30} = 1{,}862.65$ GiB.',
              'Now, (b) the shortfall: $2{,}048 - 1{,}862.65 = 185.35$ GiB.',
              'And, (c) the giga rung gap is 6.87% and the tera rung gap 9.05% - the ladder kB 2.34%, MB 4.63%, GB 6.87%, TB 9.05%.',
              'Hence the 2 TB drive reports 1,862.65 GiB, short by 185.35 GiB against 2,048 GiB - the gap ladder at work.',
            ],
            answer: '1,862.65 GiB reported; shortfall 185.35 GiB',
            figures: [{ caption: 'The 2 TB marketing audit: 2 x 10¹² bytes divide by 2³⁰ to 1,862.65 GiB, a shortfall of 185.35 GiB against 2,048 - and the gap ladder 2.34, 4.63, 6.87, 9.05 percent climbing beneath it.', svg: cf73Audit2TbSvg() }] },
          { q: 'Exam-style: Rank these four passwords by entropy, showing each value to two decimal places: 8 full-mix characters, 12 lowercase letters, 12 full-mix characters, 16 lowercase letters. State the headline the ranking demonstrates.',
            solution: [
              'Take each to the law with $\\log_2 26 = 4.7004$ and $\\log_2 62 = 5.9542$.',
              'So, 8 full-mix: $8 \\times 5.9542 = 47.63$ bits; 12 lowercase: $12 \\times 4.7004 = 56.41$ bits.',
              'Now, 12 full-mix: $12 \\times 5.9542 = 71.45$ bits; 16 lowercase: $16 \\times 4.7004 = 75.21$ bits.',
              'And, order them: $47.63 < 56.41 < 71.45 < 75.21$.',
              'Hence 8 full-mix 47.63 < 12 lowercase 56.41 < 12 full-mix 71.45 < 16 lowercase 75.21 bits - the headline: length beats complexity, the 16-lowercase password outranking every 12-character trick.',
            ],
            answer: '47.63 < 56.41 < 71.45 < 75.21; 16 lowercase is strongest - length beats complexity' },
          { q: 'Exam-style: Ransomware sweeps a student flat and encrypts every machine and drive in the room. The arrangement was: laptop SSD original, an external HDD backup in the same room, and a cloud copy. (a) What survives? (b) Which number in the 3-2-1 rule saved the data?',
            solution: [
              'Take the disaster\'s reach: ransomware encrypts every drive it can touch in the room - the laptop SSD and the external HDD both fall.',
              'So, (a) the cloud copy, on someone else\'s machines far away, survives untouched.',
              'Now, (b) name the saviour: the 1 in 3-2-1 - the offsite clause - is what the attack could not reach.',
              'And, note the arithmetic: 3 copies meant the disaster never met a sole survivor, but only the offsite 1 outlived it.',
              'Hence the cloud copy survives and restores everything; the offsite 1 saved the year.',
            ],
            answer: 'the cloud copy survives; the offsite 1 saved the data' },
          { q: 'Version hygiene: (a) In what order does a computer list report-v1.docx, report-v10.docx and report-v2.docx? (b) Give the zero-padded fix. (c) Explain why 2026-11-29 sorts after 2026-03-15 as strings.',
            solution: [
              'Take the naive string sort, character by character.',
              'So, (a) the listing runs report-v1, report-v10, report-v2 - the \'1\' of v10 beats the \'2\' of v2, a lie about time.',
              'Now, (b) pad the counter: report-v01, report-v02, report-v10 sorts exactly as the numbers do.',
              'And, (c) the ISO dates agree on the year, then compare month strings - \'03\' before \'11\' - so November\'s file sorts after March\'s, which is chronologically true; year precedes month precedes day, so the string sort is the calendar sort.',
              'Hence the honest order is report-v1, report-v10, report-v2; the fix is v01, v02, v10; and ISO dates sort truly because year precedes month precedes day.',
            ],
            answer: 'naive order: report-v1, report-v10, report-v2; fix: v01, v02, v10; ISO dates sort chronologically because year precedes month precedes day' },
          { q: 'The digital footprint: classify each witness as active or passive - (a) a photograph you post; (b) the cookies a site leaves on your machine; (c) a review you write; (d) the browsing logs your provider keeps - and recite the four-item privacy hygiene census.',
            solution: [
              'Take the dividing question: did you deliberately publish it (active), or was it collected about you (passive)?',
              'So, (a) you posted it - active; and (c) you wrote it - active.',
              'Now, (b) the site left them - passive; and (d) the provider kept them - passive.',
              'And, the census: strong unique passwords, think before posting, review privacy settings, log out of shared machines.',
              'Hence (a) and (c) are active, (b) and (d) are passive - and the hygiene census runs strong unique passwords, think before posting, review privacy settings, log out of shared machines.',
            ],
            answer: '(a) and (c) active; (b) and (d) passive; census: strong unique passwords, think before posting, review privacy settings, log out of shared machines' },
        ],
      },
    ] },
  ],
}
