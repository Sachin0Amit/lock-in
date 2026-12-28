import type { Lesson } from '../../src/data/library/types'

const c72 = {
  struct: '#2563eb', ink: '#1e293b', mid: '#64748b', teal: '#059669',
  tealInk: '#334155', conn: '#d97706', accent: '#7c3aed', warn: '#dc2626',
  panelA: '#e2e8f0', panelB: '#e2e8f0', faint: '#94a3b8', white: '#ffffff',
  paper: '#ffffff',
}
const f72 = 'ui-sans-serif, system-ui, sans-serif'

/* text helper — one canonical attribute order (x, y, weight, size,
   fill, anchor) so the engine's clip audit can parse every label */
function cf72T(x: number, y: number, size: number, fill: string, anchor: 'start' | 'middle' | 'end', txt: string, bold = false): string {
  return `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${x}" y="${y}"${bold ? ' font-weight="bold"' : ''} font-size="${size}" fill="${fill}" text-anchor="${anchor}">${txt}</text>`
}

/* small numbered badge — the census counter used on every figure */
const cf72Badge = (bx: number, by: number, n: number, r = 11): string =>
  `<circle cx="${bx}" cy="${by}" r="${r}" fill="${c72.teal}" stroke="${c72.tealInk}" stroke-width="1.5"/>` +
  cf72T(bx, by + 3.5, 10, c72.white, 'middle', String(n), true)

/* ================================================================== */
/* BODY FIGURE A — THE FORMAT-FAMILY MAP: 8 family panels, each with    */
/* its member extensions and its count, the census total 37 in a        */
/* corner badge                                                        */
/* ================================================================== */
const cf72Families: Array<[string, string[], string]> = [
  ['DOCUMENTS', ['.txt', '.odt', '.docx', '.pdf', '.md'], 'letters and pages'],
  ['SPREADSHEETS', ['.ods', '.xlsx', '.csv'], 'grids of cells'],
  ['PRESENTATIONS', ['.odp', '.pptx'], 'slides'],
  ['IMAGES', ['.png', '.jpg', '.jpeg', '.gif', '.svg', '.bmp', '.webp'], 'pixels and drawings'],
  ['AUDIO', ['.mp3', '.wav', '.flac', '.aac', '.ogg'], 'recorded sound'],
  ['VIDEO', ['.mp4', '.mkv', '.avi', '.mov', '.webm'], 'moving pictures'],
  ['ARCHIVES', ['.zip', '.rar', '.7z', '.tar', '.gz'], 'packages of files'],
  ['DATA + CODE', ['.json', '.xml', '.html', '.py', '.js'], 'text for machines'],
]

const cf72MapSvg = (): string => {
  const W = 760
  const H = 390
  const s: string[] = []
  const pw = 173
  const gap = 12
  const mx = 16
  const ph = 118
  const rowY = [64, 64 + ph + 14]
  s.push(`<svg viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg" font-family="${f72}" role="img" aria-label="The format-family map: eight labelled panels arranged in two rows of four, one per family, each listing its member file extensions and carrying a badge with its member count. Documents has 5 members, spreadsheets 3, presentations 2, images 7, audio 5, video 5, archives 5, data and code 5. A corner badge carries the census total of 37 extensions.">`)
  s.push(cf72T(W / 2, 26, 12, c72.teal, 'middle', 'THE FORMAT-FAMILY MAP - 8 FAMILIES, 37 EXTENSIONS', true))
  s.push(cf72T(W / 2, 44, 9.5, c72.tealInk, 'middle', 'the working-set census this lesson carries: every extension below is pinned in the engine'))
  /* the census-total corner badge */
  s.push(`<circle cx="716" cy="30" r="17" fill="${c72.accent}" stroke="${c72.conn}" stroke-width="1.5"/>`)
  s.push(cf72T(716, 34.5, 13, c72.white, 'middle', '37', true))
  cf72Families.forEach((fam, k) => {
    const col = k % 4
    const row = Math.floor(k / 4)
    const x0 = mx + col * (pw + gap)
    const y0 = rowY[row]
    const cx = x0 + pw / 2
    s.push(`<rect x="${x0}" y="${y0}" width="${pw}" height="${ph}" rx="7" fill="${c72.white}" stroke="${c72.struct}" stroke-width="2"/>`)
    s.push(cf72T(cx, y0 + 24, 10, c72.ink, 'middle', fam[0], true))
    s.push(cf72T(cx, y0 + 40, 9, c72.tealInk, 'middle', fam[2]))
    s.push(cf72Badge(x0 + pw - 18, y0 + 18, fam[1].length))
    /* extensions, three to a line — all geometry derived */
    const lines: string[] = []
    for (let i = 0; i < fam[1].length; i += 3) lines.push(fam[1].slice(i, i + 3).join(' '))
    lines.forEach((ln, i) => s.push(cf72T(x0 + 12, y0 + 62 + i * 16, 9.5, c72.tealInk, 'start', ln)))
    s.push(cf72T(cx, y0 + 110, 9, c72.mid, 'middle', `${fam[1].length} member${fam[1].length > 1 ? 's' : ''}`))
  })
  /* the census strip */
  s.push(`<rect x="${mx}" y="326" width="${W - 2 * mx}" height="54" rx="8" fill="${c72.panelB}" stroke="${c72.conn}" stroke-width="2"/>`)
  s.push(cf72T(36, 348, 10, c72.ink, 'start', 'THE CENSUS: 8 FAMILIES, 37 EXTENSIONS IN THE WORKING SET', true))
  s.push(cf72T(36, 368, 9.5, c72.tealInk, 'start', 'and .jpg with .jpeg are one format under two spellings - so 37 extensions name 36 distinct formats'))
  s.push('</svg>')
  return s.join('')
}

/* ================================================================== */
/* BODY FIGURE B — TEXT VS BINARY, BYTE BY BYTE: the .txt strip shows   */
/* readable characters above their byte cells; the .png strip shows     */
/* signature bytes then noise cells                                    */
/* ================================================================== */
const cf72StripSvg = (): string => {
  const W = 760
  const H = 300
  const s: string[] = []
  const txtChars = ['H', 'e', 'l', 'l', 'o', '!']
  const txtHex = ['48', '65', '6C', '6C', '6F', '21']
  const pngSig = ['89', '50', '4E', '47', '0D', '0A', '1A', '0A']
  const pngNoise = ['9A', '3F', '00', 'D7']
  s.push(`<svg viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg" font-family="${f72}" role="img" aria-label="Text versus binary, byte by byte. The notes.txt strip shows six cells each holding a readable character above its byte value in hex: H is 48, e is 65, l is 6C, l is 6C, o is 6F, exclamation is 21. The photo.png strip shows its first eight cells holding the PNG signature bytes 89 50 4E 47 0D 0A 1A 0A highlighted, followed by noise bytes. The caption strip pins that the extension is a label while the bytes are the truth.">`)
  s.push(cf72T(W / 2, 26, 12, c72.teal, 'middle', 'TEXT VS BINARY, BYTE BY BYTE', true))
  s.push(cf72T(W / 2, 44, 9.5, c72.tealInk, 'middle', 'same disk, same bytes-as-cells - one file reads back, the other only its owning program understands'))
  /* strip 1: notes.txt */
  s.push(`<rect x="24" y="70" width="110" height="54" rx="7" fill="${c72.faint}" stroke="${c72.tealInk}" stroke-width="2"/>`)
  s.push(cf72T(79, 92, 11, c72.tealInk, 'middle', 'notes.txt', true))
  s.push(cf72T(79, 110, 9, c72.tealInk, 'middle', 'plain text'))
  txtChars.forEach((ch, i) => {
    const x = 150 + i * 56
    s.push(`<rect x="${x}" y="70" width="52" height="54" rx="5" fill="${c72.white}" stroke="${c72.struct}" stroke-width="1.6"/>`)
    s.push(cf72T(x + 26, 92, 12, c72.ink, 'middle', ch, true))
    s.push(cf72T(x + 26, 112, 9.5, c72.tealInk, 'middle', txtHex[i]))
  })
  s.push(cf72T(500, 100, 9.5, c72.tealInk, 'start', 'every byte is a character code -'))
  s.push(cf72T(500, 116, 9.5, c72.tealInk, 'start', 'the strip reads back in any editor'))
  /* strip 2: photo.png */
  s.push(`<rect x="24" y="150" width="110" height="54" rx="7" fill="${c72.panelA}" stroke="${c72.accent}" stroke-width="2"/>`)
  s.push(cf72T(79, 172, 11, c72.accent, 'middle', 'photo.png', true))
  s.push(cf72T(79, 190, 9, c72.accent, 'middle', 'binary'))
  const pngCells = [...pngSig, ...pngNoise]
  pngCells.forEach((hx, i) => {
    const x = 150 + i * 40
    const isSig = i < pngSig.length
    s.push(`<rect x="${x}" y="150" width="36" height="54" rx="5" fill="${isSig ? c72.teal : c72.white}" stroke="${isSig ? c72.tealInk : c72.mid}" stroke-width="1.6"/>`)
    s.push(cf72T(x + 18, 174, 9.5, isSig ? c72.white : c72.ink, 'middle', hx, isSig))
    s.push(cf72T(x + 18, 194, 9, isSig ? c72.white : c72.mid, 'middle', isSig ? 'sig' : 'raw'))
  })
  s.push(cf72T(636, 170, 9.5, c72.tealInk, 'start', 'signature,'))
  s.push(cf72T(636, 186, 9.5, c72.tealInk, 'start', 'then raw'))
  s.push(cf72T(636, 202, 9.5, c72.tealInk, 'start', 'bytes'))
  s.push(cf72T(W / 2, 224, 9.5, c72.ink, 'middle', '89 50 4E 47 0D 0A 1A 0A = the PNG signature - then bytes only its owning program understands', true))
  /* the truth strip */
  s.push(`<rect x="24" y="240" width="${W - 48}" height="48" rx="8" fill="${c72.panelB}" stroke="${c72.conn}" stroke-width="2"/>`)
  s.push(cf72T(W / 2, 260, 10, c72.ink, 'middle', 'the extension is a label, the bytes are the truth', true))
  s.push(cf72T(W / 2, 278, 9.5, c72.tealInk, 'middle', 'rename report.pdf to report.txt and zero content bytes change - only the label lies'))
  s.push('</svg>')
  return s.join('')
}

/* ================================================================== */
/* BODY FIGURE C — THE MAGIC-NUMBER WITNESS: a hex-viewer strip of 16   */
/* cells per row for PNG / JPEG / PDF / ZIP, signature cells           */
/* highlighted, the ASCII decode beside each row                       */
/* ================================================================== */
const cf72MagicSvg = (): string => {
  const W = 760
  const H = 336
  const s: string[] = []
  const rows: Array<[string, string[], string, string[]]> = [
    ['PNG', ['89', '50', '4E', '47', '0D', '0A', '1A', '0A'], 'spells PNG', ['B4', '7F', 'E2', '00', '5D', '93', '28', '1A']],
    ['JPEG', ['FF', 'D8', 'FF'], 'no letters', ['E0', '00', '10', '4A', '46', '49', '46', '00', '01', '02', 'C0', 'A7', '3B']],
    ['PDF', ['25', '50', '44', '46'], 'reads %PDF', ['2D', '31', '2E', '34', '0A', '25', 'C7', 'EC', '8F', 'A2', '00', '9B']],
    ['ZIP', ['50', '4B', '03', '04'], 'spells PK', ['14', '00', '00', '00', '08', '00', '1B', '4E', '2F', '61', '5C', '8D']],
  ]
  s.push(`<svg viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg" font-family="${f72}" role="img" aria-label="The magic-number witness: four hex-viewer rows of sixteen byte cells each, for PNG, JPEG, PDF and ZIP. In each row the leading signature cells are highlighted in teal: PNG begins 89 50 4E 47 0D 0A 1A 0A, JPEG begins FF D8 FF, PDF begins 25 50 44 46 which reads percent P D F, and ZIP begins 50 4B 03 04 whose first two bytes spell P K. The note under the rows states that the extension can lie while the signature is what file-type checkers and antivirus actually read.">`)
  s.push(cf72T(W / 2, 26, 12, c72.teal, 'middle', 'THE MAGIC-NUMBER WITNESS - WHAT THE FIRST BYTES SAY', true))
  s.push(cf72T(W / 2, 44, 9.5, c72.tealInk, 'middle', 'a hex viewer reads the head of the file itself: the signature the creating program wrote, before any label is consulted'))
  rows.forEach((r, k) => {
    const y0 = 76 + k * 56
    s.push(cf72T(78, y0 + 16, 11, c72.ink, 'end', r[0], true))
    const cells = [...r[1], ...r[3]]
    cells.forEach((hx, i) => {
      const x = 88 + i * 36
      const isSig = i < r[1].length
      s.push(`<rect x="${x}" y="${y0}" width="32" height="24" rx="4" fill="${isSig ? c72.teal : c72.white}" stroke="${isSig ? c72.tealInk : c72.mid}" stroke-width="1.4"/>`)
      s.push(cf72T(x + 16, y0 + 16, 9.5, isSig ? c72.white : c72.ink, 'middle', hx, isSig))
    })
    s.push(cf72T(672, y0 + 16, 9.5, c72.tealInk, 'start', r[2]))
  })
  s.push(`<rect x="24" y="284" width="${W - 48}" height="40" rx="8" fill="${c72.panelB}" stroke="${c72.conn}" stroke-width="2"/>`)
  s.push(cf72T(W / 2, 302, 10, c72.ink, 'middle', 'the extension can lie; the signature is what file-type checkers and antivirus actually read', true))
  s.push(cf72T(W / 2, 318, 9.5, c72.tealInk, 'middle', 'one byte mostly decides the sniff - the seven pinned first bytes are pairwise distinct'))
  s.push('</svg>')
  return s.join('')
}

/* ================================================================== */
/* BODY FIGURE D — LOSSY VS LOSSLESS: the same source image flowing     */
/* into two pipelines, with the 12-byte -> 3-byte RLE witness strip    */
/* inset (and the ABABABAB failure)                                    */
/* ================================================================== */
const cf72PipeSvg = (): string => {
  const W = 760
  const H = 326
  const s: string[] = []
  s.push(`<svg viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg" font-family="${f72}" role="img" aria-label="Lossy versus lossless compression. One source image box at the top flows into two pipelines. The lossless pipeline, labelled PNG, ZIP, FLAC, states that every bit returns when the file is re-expanded, and that a ZIP that loses bits is simply corrupt. The lossy pipeline, labelled JPEG, MP3, states that discarded detail never returns and that re-saving a JPEG again and again causes generation loss. An inset shows the run-length witness: twelve A cells compress to the three cells 1, 2, A at ratio 4 to 1 saving 75 percent, while ABABABAB of eight bytes expands to sixteen bytes, a two-times blow-up.">`)
  s.push(cf72T(W / 2, 26, 12, c72.teal, 'middle', 'LOSSY VS LOSSLESS - TWO PIPELINES FROM ONE SOURCE', true))
  s.push(cf72T(W / 2, 44, 9.5, c72.tealInk, 'middle', 'the compression question every format answers before it is written: must every bit come back?'))
  /* the source */
  s.push(`<rect x="250" y="58" width="260" height="44" rx="7" fill="${c72.white}" stroke="${c72.struct}" stroke-width="2"/>`)
  s.push(cf72T(380, 76, 10.5, c72.ink, 'middle', 'THE SAME SOURCE IMAGE', true))
  s.push(cf72T(380, 93, 9, c72.tealInk, 'middle', 'a photograph you want to keep'))
  /* connectors */
  s.push(`<line x1="330" y1="102" x2="199" y2="124" stroke="${c72.tealInk}" stroke-width="1.6"/>`)
  s.push(`<line x1="430" y1="102" x2="561" y2="124" stroke="${c72.warn}" stroke-width="1.6"/>`)
  /* lossless panel */
  s.push(`<rect x="24" y="124" width="350" height="118" rx="8" fill="${c72.faint}" stroke="${c72.tealInk}" stroke-width="2"/>`)
  s.push(cf72T(199, 146, 10.5, c72.tealInk, 'middle', 'LOSSLESS - PNG, ZIP, FLAC', true))
  s.push(cf72T(199, 166, 9.5, c72.ink, 'middle', 'compress -> re-expand: every bit returns'))
  s.push(cf72T(199, 182, 9.5, c72.ink, 'middle', 'the file comes back bit for bit'))
  s.push(cf72T(199, 198, 9.5, c72.ink, 'middle', 'required for text, data and archives:'))
  s.push(cf72T(199, 218, 9.5, c72.tealInk, 'middle', 'a ZIP that loses bits is simply corrupt', true))
  /* lossy panel */
  s.push(`<rect x="386" y="124" width="350" height="118" rx="8" fill="${c72.panelA}" stroke="${c72.warn}" stroke-width="2"/>`)
  s.push(cf72T(561, 146, 10.5, c72.warn, 'middle', 'LOSSY - JPEG, MP3, AAC', true))
  s.push(cf72T(561, 166, 9.5, c72.ink, 'middle', 'discard detail -> smaller, forever poorer'))
  s.push(cf72T(561, 182, 9.5, c72.ink, 'middle', 'JPEG targets detail the eye barely misses'))
  s.push(cf72T(561, 198, 9.5, c72.ink, 'middle', 'MP3 removes barely-audible sound'))
  s.push(cf72T(561, 218, 9.5, c72.warn, 'middle', 're-saving again and again = generation loss', true))
  /* the RLE witness inset */
  const cell = (x: number, y: number, w: number, txt: string, hot: boolean): string =>
    `<rect x="${x}" y="${y}" width="${w}" height="18" rx="3" fill="${hot ? c72.teal : c72.white}" stroke="${hot ? c72.tealInk : c72.mid}" stroke-width="1.2"/>` +
    cf72T(x + w / 2, y + 13, 9.5, hot ? c72.white : c72.ink, 'middle', txt, hot)
  s.push(cf72T(24, 274, 9.5, c72.tealInk, 'start', 'RLE witness:', true))
  for (let i = 0; i < 12; i++) s.push(cell(110 + i * 17, 264, 15, 'A', false))
  s.push(`<line x1="320" y1="273" x2="344" y2="273" stroke="${c72.conn}" stroke-width="2"/>`)
  s.push(`<polygon points="342,268 342,278 350,273" fill="${c72.conn}"/>`)
  '12A'.split('').forEach((ch, i) => s.push(cell(354 + i * 17, 264, 15, ch, true)))
  s.push(cf72T(415, 277, 9.5, c72.ink, 'start', '12 -> 3 bytes : 4:1 : 75% saved', true))
  s.push(cf72T(24, 304, 9.5, c72.warn, 'start', 'the failure:', true))
  for (let i = 0; i < 8; i++) s.push(cell(110 + i * 17, 294, 15, i % 2 === 0 ? 'A' : 'B', false))
  s.push(`<line x1="250" y1="303" x2="274" y2="303" stroke="${c72.conn}" stroke-width="2"/>`)
  s.push(`<polygon points="272,298 272,308 280,303" fill="${c72.conn}"/>`)
  '1A1B1A1B1A1B1A1B'.split('').forEach((ch, i) => s.push(cell(284 + i * 17, 294, 15, ch, true)))
  s.push(cf72T(566, 307, 9.5, c72.warn, 'start', '8 -> 16 bytes : 2x expansion', true))
  s.push('</svg>')
  return s.join('')
}

/* ================================================================== */
/* SOLUTION FIGURE 1 — the magic-number sniff board                     */
/* ================================================================== */
const cf72SniffSvg = (): string => {
  const W = 760
  const H = 220
  const s: string[] = []
  const cards: Array<[string, string, string, string]> = [
    ['89 50 4E 47 ...', 'bytes 2-4 spell P-N-G', 'PNG', 'an image'],
    ['FF D8 FF ...', 'no readable letters', 'JPEG', 'a photograph'],
    ['25 50 44 46 ...', 'reads %PDF', 'PDF', 'a document'],
    ['50 4B 03 04 ...', 'spells PK', 'ZIP', 'or an office package'],
  ]
  s.push(`<svg viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg" font-family="${f72}" role="img" aria-label="The magic-number sniff board: four cards, each showing a file's leading bytes and the format they prove. Bytes 89 50 4E 47 prove a PNG image; FF D8 FF proves a JPEG photograph; 25 50 44 46 reads percent P D F and proves a PDF document; 50 4B 03 04 spells P K and proves a ZIP archive or an office document package.">`)
  s.push(cf72T(W / 2, 26, 11.5, c72.teal, 'middle', 'THE SNIFF BOARD - FOUR FILES, FOUR SIGNATURES', true))
  cards.forEach((c, k) => {
    /* the RUN 15 cosmetic rider: pitch 352 < width 356 fused the strokes at
       the column junction (376 < 380); width 352 at pitch 360 now leaves an
       8-unit gap with symmetric 24-unit side margins (24 + 352 + 8 + 352 + 24 = 760) */
    const x0 = 24 + (k % 2) * 360
    const y0 = 48 + Math.floor(k / 2) * 88
    s.push(`<rect x="${x0}" y="${y0}" width="352" height="76" rx="8" fill="${c72.white}" stroke="${c72.struct}" stroke-width="2"/>`)
    s.push(cf72T(x0 + 16, y0 + 30, 11, c72.tealInk, 'start', c[0], true))
    s.push(cf72T(x0 + 16, y0 + 52, 9.5, c72.tealInk, 'start', c[1]))
    s.push(`<rect x="${x0 + 236}" y="${y0 + 18}" width="104" height="40" rx="6" fill="${c72.faint}" stroke="${c72.tealInk}" stroke-width="1.8"/>`)
    s.push(cf72T(x0 + 288, y0 + 36, 12, c72.tealInk, 'middle', c[2], true))
    s.push(cf72T(x0 + 288, y0 + 52, 9, c72.tealInk, 'middle', c[3]))
  })
  s.push('</svg>')
  return s.join('')
}

/* ================================================================== */
/* SOLUTION FIGURE 2 — the RLE arithmetic board (encode + failure)      */
/* ================================================================== */
const cf72RleSvg = (): string => {
  const W = 760
  const H = 296
  const s: string[] = []
  const cell = (x: number, y: number, txt: string, hot: boolean): string =>
    `<rect x="${x}" y="${y}" width="17" height="20" rx="3" fill="${hot ? c72.teal : c72.white}" stroke="${hot ? c72.tealInk : c72.mid}" stroke-width="1.2"/>` +
    cf72T(x + 8.5, y + 14, 9.5, hot ? c72.white : c72.ink, 'middle', txt, hot)
  s.push(`<svg viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg" font-family="${f72}" role="img" aria-label="The run-length encoding arithmetic board. Row one: sixteen B cells compress to the three cells 1, 6, B, saving 13 of 16 bytes, which is 81.25 percent. Row two: twelve A cells compress to the three cells 1, 2, A, a ratio of 4 to 1 saving 75 percent. Row three, the failure: ABABABAB of eight alternating bytes expands to sixteen cells 1A1B1A1B1A1B1A1B, a two-times expansion. The caption notes that compression is a bet on pattern, never a law.">`)
  s.push(cf72T(W / 2, 26, 11.5, c72.teal, 'middle', 'THE RLE ARITHMETIC BOARD - ENCODE, THEN THE HONEST FAILURE', true))
  /* row 1: 16 B's */
  s.push(cf72T(24, 72, 9.5, c72.tealInk, 'start', '16 B\'s:', true))
  for (let i = 0; i < 16; i++) s.push(cell(130 + i * 19, 58, 'B', false))
  s.push(`<line x1="442" y1="68" x2="462" y2="68" stroke="${c72.conn}" stroke-width="2"/>`)
  s.push(`<polygon points="460,63 460,73 468,68" fill="${c72.conn}"/>`)
  '16B'.split('').forEach((ch, i) => s.push(cell(472 + i * 19, 58, ch, true)))
  s.push(cf72T(540, 72, 9.5, c72.ink, 'start', '16 -> 3 : saves 13 = 81.25%', true))
  /* row 2: 12 A's */
  s.push(cf72T(24, 126, 9.5, c72.tealInk, 'start', '12 A\'s:', true))
  for (let i = 0; i < 12; i++) s.push(cell(130 + i * 19, 112, 'A', false))
  s.push(`<line x1="366" y1="122" x2="386" y2="122" stroke="${c72.conn}" stroke-width="2"/>`)
  s.push(`<polygon points="384,117 384,127 392,122" fill="${c72.conn}"/>`)
  '12A'.split('').forEach((ch, i) => s.push(cell(396 + i * 19, 112, ch, true)))
  s.push(cf72T(464, 126, 9.5, c72.ink, 'start', '12 -> 3 : 4:1 : saves 9 = 75%', true))
  /* row 3: the failure */
  s.push(cf72T(24, 180, 9.5, c72.warn, 'start', 'failure:', true))
  for (let i = 0; i < 8; i++) s.push(cell(130 + i * 19, 166, i % 2 === 0 ? 'A' : 'B', false))
  s.push(`<line x1="290" y1="176" x2="310" y2="176" stroke="${c72.conn}" stroke-width="2"/>`)
  s.push(`<polygon points="308,171 308,181 316,176" fill="${c72.conn}"/>`)
  '1A1B1A1B1A1B1A1B'.split('').forEach((ch, i) => s.push(cell(320 + i * 19, 166, ch, true)))
  s.push(cf72T(636, 180, 9.5, c72.warn, 'start', '8 -> 16 : 2x', true))
  /* decode note + caption strip */
  s.push(cf72T(W / 2, 212, 9.5, c72.tealInk, 'middle', 'decode runs it back: 12A -> AAAAAAAAAAAA, and 6A4B -> AAAAAABBBB (10 bytes from 4)'))
  s.push(`<rect x="24" y="232" width="${W - 48}" height="52" rx="8" fill="${c72.panelB}" stroke="${c72.conn}" stroke-width="2"/>`)
  s.push(cf72T(W / 2, 252, 10, c72.ink, 'middle', 'compression is a bet on pattern, never a law', true))
  s.push(cf72T(W / 2, 272, 9.5, c72.tealInk, 'middle', 'no runs -> the count+symbol pairs cost more than the bytes they replace'))
  s.push('</svg>')
  return s.join('')
}

/* ================================================================== */
/* SOLUTION FIGURE 3 — the office-is-ZIP panel (the rename witness)     */
/* ================================================================== */
const cf72OfficeSvg = (): string => {
  const W = 760
  const H = 256
  const s: string[] = []
  s.push(`<svg viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg" font-family="${f72}" role="img" aria-label="The office-is-ZIP witness. On the left, a report.docx file box whose first four byte cells read 50 4B 03 04, highlighted, spelling P K. A rename arrow in the middle, labelled rename a copy to report.zip, leads to an archive-tool window on the right that lists the package parts: content types xml, word document xml and media photo png. The bottom strip lists the six office extensions docx, xlsx, pptx, odt, ods and odp, all of which sniff as PK, and states that the OASIS OpenDocument specification defines ODF files as ZIP packages.">`)
  s.push(cf72T(W / 2, 26, 11.5, c72.teal, 'middle', 'THE OFFICE-IS-ZIP WITNESS - SAME BYTES, TWO CONTRACTS', true))
  /* the .docx box */
  s.push(`<rect x="24" y="48" width="240" height="96" rx="8" fill="${c72.white}" stroke="${c72.struct}" stroke-width="2"/>`)
  s.push(cf72T(144, 68, 11, c72.ink, 'middle', 'report.docx', true))
  s.push(cf72T(144, 84, 9, c72.tealInk, 'middle', 'first bytes on disk:'))
  const zipBytes = ['50', '4B', '03', '04']
  zipBytes.forEach((hx, i) => {
    const x = 48 + i * 36
    s.push(`<rect x="${x}" y="92" width="32" height="20" rx="4" fill="${c72.teal}" stroke="${c72.tealInk}" stroke-width="1.4"/>`)
    s.push(cf72T(x + 16, 106, 9.5, c72.white, 'middle', hx, true))
  })
  s.push(cf72T(196, 106, 9.5, c72.tealInk, 'start', 'spells PK'))
  s.push(cf72T(144, 132, 9, c72.tealInk, 'middle', 'a ZIP package of XML parts'))
  /* the rename arrow */
  s.push(cf72T(330, 82, 9.5, c72.conn, 'middle', 'rename a COPY', true))
  s.push(`<line x1="290" y1="96" x2="386" y2="96" stroke="${c72.conn}" stroke-width="2"/>`)
  s.push(`<polygon points="384,90 384,102 396,96" fill="${c72.conn}"/>`)
  s.push(cf72T(338, 116, 9.5, c72.tealInk, 'middle', 'report.zip'))
  /* the archive window */
  s.push(`<rect x="400" y="48" width="336" height="96" rx="8" fill="${c72.white}" stroke="${c72.struct}" stroke-width="2"/>`)
  s.push(`<rect x="400" y="48" width="336" height="20" rx="8" fill="${c72.panelB}" stroke="${c72.conn}" stroke-width="1.4"/>`)
  s.push(cf72T(568, 62, 9.5, c72.ink, 'middle', 'archive tool - report.zip', true))
  s.push(cf72T(416, 84, 9.5, c72.tealInk, 'start', '[content_types].xml'))
  s.push(cf72T(416, 100, 9.5, c72.tealInk, 'start', 'word/document.xml - the prose you typed'))
  s.push(cf72T(416, 116, 9.5, c72.tealInk, 'start', 'media/photo1.png - the image you placed'))
  s.push(cf72T(568, 138, 9, c72.mid, 'middle', 'it opens - the bytes never changed'))
  /* the six-extension strip */
  s.push(`<rect x="24" y="160" width="${W - 48}" height="84" rx="8" fill="${c72.panelB}" stroke="${c72.conn}" stroke-width="2"/>`)
  s.push(cf72T(W / 2, 182, 10, c72.ink, 'middle', 'the 6 office extensions: .docx .xlsx .pptx (OOXML) + .odt .ods .odp (ODF)', true))
  s.push(cf72T(W / 2, 202, 9.5, c72.tealInk, 'middle', 'ALL sniff 50 4B = PK - modern office documents are ZIP packages of XML parts'))
  s.push(cf72T(W / 2, 222, 9.5, c72.tealInk, 'middle', 'the OASIS OpenDocument specification defines ODF files as ZIP packages'))
  s.push(cf72T(W / 2, 238, 9, c72.mid, 'middle', 'same bytes, two contracts - only the label changed'))
  s.push('</svg>')
  return s.join('')
}

/* ================================================================== */
/* SOLUTION FIGURE 4 — the lossy/lossless classification ladder         */
/* ================================================================== */
const cf72LadderSvg = (): string => {
  const W = 760
  const H = 298
  const s: string[] = []
  s.push(`<svg viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg" font-family="${f72}" role="img" aria-label="The classification ladder for choosing lossy or lossless by purpose. The left panel, lossy, when the eye or ear forgives, lists: a photo album for the web becomes JPEG, a music library on a phone becomes MP3 or AAC, and the detail discarded is gone for good. The right panel, lossless, when every bit must return, lists: a spreadsheet backup goes to ZIP or the already-ZIP xlsx, text and data go to ZIP, and a ZIP that loses bits is simply corrupt. The bottom strip asks: must this file come back bit for bit?">`)
  s.push(cf72T(W / 2, 26, 11.5, c72.teal, 'middle', 'THE CLASSIFICATION LADDER - LOSSY OR LOSSLESS, BY PURPOSE', true))
  /* lossy panel */
  s.push(`<rect x="24" y="48" width="356" height="170" rx="8" fill="${c72.panelA}" stroke="${c72.warn}" stroke-width="2"/>`)
  s.push(cf72T(202, 70, 10, c72.warn, 'middle', 'LOSSY - WHEN THE EYE OR EAR FORGIVES', true))
  s.push(cf72T(202, 96, 9.5, c72.ink, 'middle', 'photo album for the web -> JPEG'))
  s.push(cf72T(202, 116, 9.5, c72.ink, 'middle', 'music library on a phone -> MP3 / AAC'))
  s.push(cf72T(202, 136, 9.5, c72.ink, 'middle', 'video inside .mp4 / .mkv is usually lossy'))
  s.push(cf72T(202, 166, 9.5, c72.warn, 'middle', 'the detail discarded is gone for good', true))
  s.push(cf72T(202, 190, 9, c72.mid, 'middle', 'size bought with permanent detail'))
  /* lossless panel */
  s.push(`<rect x="380" y="48" width="356" height="170" rx="8" fill="${c72.faint}" stroke="${c72.tealInk}" stroke-width="2"/>`)
  s.push(cf72T(558, 70, 10, c72.tealInk, 'middle', 'LOSSLESS - EVERY BIT MUST RETURN', true))
  s.push(cf72T(558, 96, 9.5, c72.ink, 'middle', 'spreadsheet backup -> ZIP'))
  s.push(cf72T(558, 116, 9.5, c72.ink, 'middle', '(.xlsx is already a ZIP package)'))
  s.push(cf72T(558, 136, 9.5, c72.ink, 'middle', 'text, data, master archives -> ZIP / FLAC / PNG'))
  s.push(cf72T(558, 166, 9.5, c72.tealInk, 'middle', 'a ZIP that loses bits is simply corrupt', true))
  s.push(cf72T(558, 190, 9, c72.mid, 'middle', 'required for text, data, archives'))
  /* the deciding strip */
  s.push(`<rect x="24" y="234" width="${W - 48}" height="52" rx="8" fill="${c72.panelB}" stroke="${c72.conn}" stroke-width="2"/>`)
  s.push(cf72T(W / 2, 254, 10, c72.ink, 'middle', 'ask first: must this file come back bit for bit?', true))
  s.push(cf72T(W / 2, 274, 9.5, c72.tealInk, 'middle', 'if yes - lossless only; if the eye may forgive - lossy buys size'))
  s.push('</svg>')
  return s.join('')
}

/* ================================================================== */
/* SOLUTION FIGURE 5 — the double-extension strip (the disguise)        */
/* ================================================================== */
const cf72DoubleSvg = (): string => {
  const W = 760
  const H = 200
  const s: string[] = []
  s.push(`<svg viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg" font-family="${f72}" role="img" aria-label="The double-extension trick, anatomy of a disguise. The real name invoice.pdf.exe is drawn as three boxes: invoice, dot pdf, and dot exe, with exe marked in warning red as the hidden truth. Below, with known extensions hidden, Windows displays the name as invoice.pdf, and the exe is invisible. The final line states that the operating system launches by the final extension, so this file is an executable and not a document, documented as technique T1036.007.">`)
  s.push(cf72T(W / 2, 26, 11.5, c72.teal, 'middle', 'THE DOUBLE-EXTENSION TRICK - ANATOMY OF A DISGUISE', true))
  /* the real name */
  s.push(cf72T(200, 58, 9.5, c72.tealInk, 'middle', 'the real name - 2 dots:'))
  s.push(`<rect x="240" y="66" width="120" height="32" rx="6" fill="${c72.white}" stroke="${c72.ink}" stroke-width="1.8"/>`)
  s.push(cf72T(300, 87, 10.5, c72.ink, 'middle', 'invoice', true))
  s.push(`<rect x="364" y="66" width="84" height="32" rx="6" fill="${c72.panelB}" stroke="${c72.conn}" stroke-width="1.8"/>`)
  s.push(cf72T(406, 87, 10.5, c72.conn, 'middle', '.pdf', true))
  s.push(cf72T(406, 54, 9, c72.mid, 'middle', 'the visible bait'))
  s.push(`<rect x="452" y="66" width="84" height="32" rx="6" fill="${c72.panelA}" stroke="${c72.warn}" stroke-width="2"/>`)
  s.push(cf72T(494, 87, 10.5, c72.warn, 'middle', '.exe', true))
  s.push(cf72T(494, 54, 9, c72.warn, 'middle', 'the hidden truth'))
  /* what Windows shows */
  s.push(cf72T(200, 130, 9.5, c72.tealInk, 'middle', 'extensions hidden, it displays:'))
  s.push(`<rect x="352" y="112" width="150" height="32" rx="6" fill="${c72.white}" stroke="${c72.ink}" stroke-width="1.8"/>`)
  s.push(cf72T(427, 133, 10.5, c72.ink, 'middle', 'invoice.pdf', true))
  s.push(cf72T(580, 133, 9.5, c72.warn, 'start', 'the .exe is invisible'))
  /* the verdict */
  s.push(cf72T(W / 2, 172, 9.5, c72.ink, 'middle', 'the OS launches by the FINAL extension - this file is an executable, not a document', true))
  s.push(cf72T(W / 2, 190, 9, c72.mid, 'middle', 'documented as MITRE ATT&amp;CK technique T1036.007 - show your extensions, always'))
  s.push('</svg>')
  return s.join('')
}

/* ================================================================== */
/* the lesson                                                          */
/* ================================================================== */
export const lesson72: Lesson = {
  id: 'cf-file-formats-the-extension-contracts',
  number: '7.2',
  title: 'File Formats: the Extension Contracts',
  concepts: [
    'the extension as a promise about file contents',
    'the format-family census: 8 families, 37 extensions',
    'plain text versus binary files',
    'lossless versus lossy compression',
    'run-length encoding and its honest failure',
    'magic numbers: signatures at the head of the file',
    'office documents as ZIP packages',
    'the double-extension trick and hidden extensions',
  ],
  objectives: [
    'By the end of this lesson you can say what a file extension is - the letters after the final dot of a file name, a promise about the contents that the OS and apps read to pick the icon and the opening program - and you can explain why it is a label, not a guarantee, proving it with the renaming witness: report.pdf renamed to report.txt changes zero content bytes.',
    'By the end of this lesson you can recite the format-family census - 8 families holding 37 extensions in the working set: documents 5, spreadsheets 3, presentations 2, images 7 (the largest), audio 5, video 5, archives 5, data and code 5 - and drop any of the 37 extensions into the right family on sight, remembering that .jpg and .jpeg are one format under two spellings.',
    'By the end of this lesson you can tell plain text files from binary files by their bytes, run the final-dot rule on any file name however many dots it carries, and explain why text survives sloppy round trips that corrupt binary files.',
    'By the end of this lesson you can sort formats into lossless (PNG, GIF, FLAC, ZIP - every bit returns) and lossy (JPEG, MP3, AAC - thrown-away detail never returns), do run-length encoding arithmetic (12 bytes to 3 bytes at 4:1 saving 75%, plus the ABABABAB failure at 2x expansion), and price a raw bitmap at $1920 \\times 1080 \\times 3 = 6{,}220{,}800$ bytes $= 5.93$ MiB $= 6.22$ MB.',
    'By the end of this lesson you can identify a file from its magic number - PNG 89 50 4E 47 0D 0A 1A 0A, JPEG FF D8 FF, PDF 25 50 44 46, ZIP 50 4B 03 04, GIF 47 49 46 38, EXE 4D 5A, ID3 49 44 33 - and explain why file-type checkers and antivirus trust the signature rather than the label.',
    'By the end of this lesson you can explain that the six office extensions .docx, .xlsx, .pptx, .odt, .ods and .odp all sniff as PK because office documents are ZIP packages of XML parts, and guard yourself against the double-extension trick (invoice.pdf.exe, MITRE ATT&CK T1036.007) by turning on extensions in your file manager.',
  ],
  prerequisites: ['cf-file-management-files-folders-and-the-desktop-metaphor'],
  sources: ['cs-cf-web-ground-ch07'],
  blocks: [
    // ================================================================
    // 1. THE CONTRACT AT THE END OF THE NAME
    // ================================================================
    { kind: 'heading', text: 'The Promise at the End of the Name' },
    { kind: 'para', text: 'Lesson 7.1 gave you the digital filing cabinet: files with names, folders as drawers, the desktop picture that makes both easy to see. That lesson answered where a file lives. It skipped one question on purpose - the question you ask the moment you actually find a file: what is inside? Picture two files sitting side by side in one folder. Both are named after the same holiday. Both are a few hundred kilobytes long. One opens in a photo viewer and shows a photograph. The other opens in a text editor and shows noise. What makes them different? Not the name. Not the size. It is the file\'s **format** - the agreed way the bytes inside are laid out. And the first clue the computer reaches for is written at the end of the name itself.' },
    { kind: 'para', text: 'That little clue works harder than it looks. Watch what happens when you double-click a file. The operating system reads the name\'s ending. It looks up which program promised to handle that ending. It draws the matching icon. It launches that program with the file. The same suffix does two more jobs. A web server announces the format in a header when it sends a page, so the browser knows how to draw it. And when your email provider refuses an attachment, it is usually the ending it refuses. One suffix, three duties: choose the icon, choose the program, announce the type. This lesson is about that suffix. What does it honestly promise? Where did it come from? How do you read the families of formats it names? And - most important of all - when does it lie?' },
    { kind: 'callout', tone: 'definition', title: 'Definition — file format and extension', text: 'A **file format** is said to be the agreed structure in which a file\'s bytes are laid out so that a program can read them back. The **extension** is said to be the suffix after the final dot in a filename - a promise about the format of the contents, a label the OS and apps read to choose the icon and the opening program. In five-year-old words: the format is the way the toys are packed inside the box; the extension is the sticker on the outside that says what is inside. For a name of the form *base.ext*, the extension is *ext* - and the dot separates the human-facing name from the machine-facing claim.' },
    { kind: 'para', text: 'Read the definition\'s last clause twice, because the whole lesson hangs on it. The extension is a **promise**. And a promise is not the thing promised. Can you feel the difference? When a file is named report.pdf, the name claims the contents follow the PDF format. Whether they really do is a separate fact about the bytes - checked in section 8 by reading the file\'s own head. So the extension is a **label, not a guarantee**. The gap between the label and the contents is where every confusion in this subject lives. Some of it is harmless: a mis-named file that will not open. Some of it is dangerous: a disguised executable that does open, in section 10.' },
    { kind: 'para', text: 'For example, run the renaming witness - the smallest experiment in the whole chapter. Take a genuine PDF called report.pdf. Rename it report.txt. What changes? The icon changes, because the OS now reads the .txt claim. The program that launches on a double-click changes, because the OS honours the new label. The content bytes? **Zero of them change.** The file does not become a text file. It becomes a PDF wearing a text file\'s name-tag. Reverse the rename, and the PDF is exactly itself again. Nothing was gained. Nothing was lost. The rename never touched the contents.' },
    { kind: 'list', marker: 'roman', items: [
      '(i) the **name** changed - report.txt now, where report.pdf was before;',
      '(ii) the **icon** changed - the OS draws what the label claims, not what the bytes are;',
      '(iii) the **launching program** changed - a text editor is invited instead of a PDF reader;',
      '(iv) the **bytes inside** changed not at all - zero content bytes, the promise and the truth now disagree.',
    ] },
    { kind: 'callout', tone: 'theorem', title: 'Theorem — the last dot wins', text: 'If a file name carries at least one dot, the extension is the part after the **final** dot - and that final suffix alone is what the OS consults when choosing the icon and the launching program. For the name *a.b.c*, the extension is *c*. Not *b*. Not *b.c*. Hence a file named invoice.pdf.exe is, to the operating system, an executable called invoice.pdf - never a PDF at all. The middle suffix is decoration: the eye reads it, the machine ignores it.' },
    { kind: 'para', text: 'The theorem sounds mild. It is not. It says the machine and your eye can disagree about what a file is. Your eye reads left to right and stops at the first sensible word. The OS reads backwards and stops at the last dot. Most of the time the disagreement is invisible - most files have one dot, and both readers agree. But the moment a name carries two dots, the disagreement becomes a weapon. Section 10 shows the classic one. For now, hold the rule itself: count the dots, ignore all but the last.' },
    { kind: 'example', title: 'Illustration 1. The renaming witness: report.pdf is renamed report.txt. What changes, what does not - and what is the file, really?', steps: [
      'Take the three things that could change: the name, the launch choice, the contents.',
      'So, the name changes - the label now claims plain text - and the OS draws a text icon and invites a text editor.',
      'Now, open that editor on the file and read: the first four characters are %PDF, then noise - the bytes are still a PDF, whatever the label says.',
      'Check the count of changed content bytes: zero - a rename rewrites the directory entry, never the file.',
      'Hence the file really is a PDF wearing a text name-tag - reverse the rename and everything works again. The label lied; the bytes never noticed.',
    ] },
    { kind: 'example', title: 'Illustration 2. The final-dot rule: find the extension of each name - (a) my.notes.txt, (b) archive.tar.gz, (c) resume, (d) Q3BUDGET.XLS.', steps: [
      'Take each name and ask only: where is the last dot?',
      'So, (a) my.notes.txt has dots after my and after notes; the last one precedes txt - the extension is .txt.',
      'Now, (b) archive.tar.gz: the last dot sits before gz - the extension is .gz, and the .tar before it is just part of the name your eye reads.',
      'And, (c) resume carries no dot at all - it has no extension, and the OS must guess from the bytes alone.',
      'Check (d): Q3BUDGET.XLS has one dot; the extension is .XLS, and the capitals are cosmetic - extensions are letters, not volume.',
      'Hence the rule pays out: count the dots, read only after the last - .txt, .gz, none, .XLS.',
    ] },
    // ================================================================
    // 2. A SHORT HISTORY OF THE DOT
    // ================================================================
    { kind: 'heading', text: 'Where the Dot Came From' },
    { kind: 'para', text: 'Where did this habit come from, and why does it look the way it does? The honest answer: your file name rules are a fifty-year-old compromise nobody can renegotiate now. In 1974, the operating system CP/M fixed the dot convention. A file name was at most 8 characters, then a dot, then an extension of at most 3 characters. That **8+3** budget gave the machine a tidy 12 characters in total. The three-letter suffix was expected to carry the format claim - TXT for text, BAS for BASIC source, ASM for assembler. It was a filing decision made for kilobyte-sized disks - disks so small that every character counted. And then it hardened into habit.' },
    { kind: 'callout', tone: 'historical', title: 'Historical note — from CP/M to the 255-character name', text: 'CP/M (1974) fixed the dot convention with **8+3** names. MS-DOS and its FAT file system inherited the convention wholesale, so a whole generation of software learned to expect three-letter extensions. Then VFAT, arriving with Windows 95 in **1995**, finally allowed long names and names with several dots - yet the reading rule did not move: the **LAST dot still starts the extension**. Modern file systems such as NTFS and the Linux family allow names up to **255 characters**, and .html, .docx and .webp would be impossible without that freedom. And here is a coincidence worth a smile: 1995 - 1974 = 21 years from the 12-character budget to the long name, and floor(255/12) = 21 - the same 21 again, now counting how many old budgets fit inside one new name.' },
    { kind: 'para', text: 'Notice what the history explains - and what it does not. It explains why so many extensions are exactly three letters (.txt, .pdf, .exe, .zip, .mp3): they are grandchildren of the 8+3 rule. It explains why the three-letter habit persisted even where longer suffixes became legal (.html, .docx, .webp, .flac). And it explains why the final-dot rule exists at all. When names could hold only one dot, there was nothing to decide. When VFAT allowed many dots, the backward-compatible reading was the one that kept old programs working - read backwards, stop at the last dot. What history does not explain is which formats exist and what they mean. That is not a convention. That is a census - and the census is next.' },
    { kind: 'para', text: 'File one specimen away in your head as the shape of the whole era. A 1980s accountant kept a file named Q3BUDGET.XLS: eight characters before the dot (Q3BUDGET - the quarter-three budget), three after (XLS - the spreadsheet claim). Everything the old system allowed, used to the last character. The modern child of that file might be called Q3-budget-final-revision.xlsx - 24 characters before the dot, four after. And the machine reads it by exactly the same rule the 1974 machine would have used, had it been able to see the name at all. The rule: find the last dot, read what follows.' },

    // ================================================================
    // 3. THE FORMAT-FAMILY CENSUS
    // ================================================================
    { kind: 'heading', text: 'Counting the Format Families' },
    { kind: 'para', text: 'You now know what an extension is and where it came from. The next honest step is a working set of the extensions themselves. Not an encyclopaedia - new formats are born faster than any list can stay young. Just a **census**: a count of the ones a computer-literate person actually meets, sorted into families by what they hold. The census below is the one this book carries: **8 families, 37 extensions**. It is deliberately small enough to memorise and large enough to be useful - a pocket map, not an atlas. And every count in it is pinned by the lesson\'s engine, so the arithmetic you are about to read is arithmetic you can trust.' },
    { kind: 'table', caption: 'The format-family census: 8 families, 37 extensions. Images is the largest family at 7; documents, audio, video, archives and data-and-code hold 5 each; spreadsheets hold 3 and presentations 2. With its counts column, this table is the most examinable object in the lesson - hold it firmly.', head: ['Family', 'Extensions in the working set', 'Count'], rows: [
      ['documents', '.txt, .odt, .docx, .pdf, .md', '5'],
      ['spreadsheets', '.ods, .xlsx, .csv', '3'],
      ['presentations', '.odp, .pptx', '2'],
      ['images (the largest)', '.png, .jpg, .jpeg, .gif, .svg, .bmp, .webp', '7'],
      ['audio', '.mp3, .wav, .flac, .aac, .ogg', '5'],
      ['video', '.mp4, .mkv, .avi, .mov, .webm', '5'],
      ['archives', '.zip, .rar, .7z, .tar, .gz', '5'],
      ['data and code', '.json, .xml, .html, .py, .js', '5'],
    ] },
    { kind: 'para', text: 'Check the census\'s own arithmetic before you trust it - a census you have checked is a census you own. The family counts run 5, 3, 2, 7, 5, 5, 5, 5. Their sum is $5 + 3 + 2 + 7 + 5 + 5 + 5 + 5 = 37$ - the total printed in the table\'s caption. The images family, at 7 members, is the largest of the eight. Presentations, at 2, is the smallest. Five families tie at 5. Now one honest footnote belongs inside the count itself. The extensions .jpg and .jpeg are **the same format under two spellings** - a JPEG image may carry either suffix, for reasons buried in old file name limits - so the 37 extensions name 36 distinct formats. Counting extensions and counting formats are different questions. The census answers the first and admits the second.' },
    { kind: 'figure', caption: 'The format-family map: 8 families, 37 extensions in the working set, each panel carrying its members and its count. Documents 5, spreadsheets 3, presentations 2, images 7 (the largest), audio 5, video 5, archives 5, data and code 5 - and .jpg with .jpeg are one format under two spellings, so the honest format count is 36. Hold the panel shapes, not the single cells: the map is for navigating, not for memorising.', svg: cf72MapSvg() },
    { kind: 'para', text: 'Walk the map once, family by family, saying what each is for in a single clause. **Documents** (.txt, .odt, .docx, .pdf, .md) hold prose - letters, reports, pages. **Spreadsheets** (.ods, .xlsx, .csv) hold grids of rows and columns; .csv is the plain-text dialect of the grid, readable by anything. **Presentations** (.odp, .pptx) hold slides for the projector. **Images** (.png, .jpg, .jpeg, .gif, .svg, .bmp, .webp) hold pixels and drawings - the largest family, because still images are the most varied cargo. **Audio** (.mp3, .wav, .flac, .aac, .ogg) holds recorded sound. **Video** (.mp4, .mkv, .avi, .mov, .webm) holds moving pictures with sound. **Archives** (.zip, .rar, .7z, .tar, .gz) hold packages of other files, squeezed for storage or travel. And **data and code** (.json, .xml, .html, .py, .js) holds structured text written for machines to read back - including the programs themselves.' },
    { kind: 'para', text: 'Two exam-shaped observations live inside the census, and each deserves its own paragraph. First, the **office pairs**. The LibreOffice trio .odt, .ods, .odp (the OpenDocument formats) faces the Microsoft trio .docx, .xlsx, .pptx across the same three duties: .odt and .docx for text documents, .ods and .xlsx for spreadsheets, .odp and .pptx for presentations. School syllabi in the CBSE IT-402 stream examine exactly this mapping, and section 9 will show these six extensions sharing a deeper secret than their names admit. Second, the **archive family\'s tar-and-gz habit**: .tar packs many files into one (a tape-archive idea), and .gz then squeezes that one file. That is why the name archive.tar.gz you met in Illustration 2 carries two suffixes - one for the packer, one for the squeezer. Only the last one starts the true extension.' },
    { kind: 'example', title: 'Illustration 3. The census run: place .xlsx, .odp, .flac, .webm, .7z and .md into their families.', steps: [
      'Take each extension and ask the family question: what kind of cargo does this suffix promise?',
      'So, .xlsx promises a spreadsheet grid - the Microsoft side of the office pair - and .odp promises a presentation - the LibreOffice side.',
      'Now, .flac promises audio, and .webm promises video; both are formats designed for the web era.',
      'And, .7z promises an archive package, while .md promises a document - the lightweight Markdown dialect of prose.',
      'Check against the census table: spreadsheets, presentations, audio, video, archives, documents - all six placements land in different families.',
      'Hence the placements: .xlsx spreadsheets, .odp presentations, .flac audio, .webm video, .7z archives, .md documents.',
    ] },

    // ================================================================
    // 4. PLAIN TEXT AND BINARY: TWO KINDS OF BYTES
    // ================================================================
    { kind: 'heading', text: 'Two Kinds of Bytes: Plain Text and Binary' },
    { kind: 'para', text: 'The census sorted formats by cargo. This section sorts them by a deeper property: what their bytes look like when you force a human reading on them. Imagine opening a file and reading it one byte at a time. Either every byte is a character code from some agreed alphabet (ASCII, UTF-8), so the file reads back as lines of text. Or the bytes are raw values - measurements, table entries, machine instructions - that only the owning program can interpret. The first kind is **plain text**. The second is **binary**. The split cuts straight across the census: .txt, .csv, .html, .json and .py are plain text; .png, .jpg, .docx, .exe and .mp3 are binary.' },
    { kind: 'callout', tone: 'definition', title: 'Definition — plain text and binary files', text: 'A **plain text** file is said to be one whose every byte is a character code in an agreed alphabet, so that any text editor reads it back as lines of characters - .txt, .csv, .html, .json and .py are the census\'s text members. A **binary** file is said to be one whose bytes are raw values meaningful only to the program that owns the format - .png, .jpg, .docx, .exe, .mp3 and friends. In five-year-old words: a plain text file is a letter anyone can open and read; a binary file is a music box only its owning program knows how to play. Text means byte $=$ character, everywhere; binary means byte $=$ whatever the format says it is.' },
    { kind: 'para', text: 'Take the smallest witness from each side and lay the bytes side by side. A file holding the word Hello carries the bytes 48 65 6C 6C 6F. And 48 is the code for H, 65 for e, 6C for l, 6C again, 6F for o. Every byte is a letter. Five little bytes, one friendly word - and it opens in any editor on any machine. Now a PNG file begins 89 50 4E 47 0D 0A 1A 0A. Only the middle of that, 50 4E 47, happens to spell P-N-G. The 89 is not a letter at all. The rest are numbers the PNG format assigns meanings to (you will read them properly in section 8). Open that PNG in Notepad and you see noise. Why? Not because the file is broken. Because you are reading bytes as letters, when only their owning program was ever invited to read them.' },
    { kind: 'figure', caption: 'Text versus binary, byte by byte. The .txt strip shows each readable character above its byte cell - H is 48, e is 65, l is 6C, l is 6C, o is 6F - every byte a character code. The .png strip shows the eight signature bytes 89 50 4E 47 0D 0A 1A 0A highlighted, then raw bytes only the owning program understands. The bottom strip pins the lesson\'s refrain: the extension is a label, the bytes are the truth.', svg: cf72StripSvg() },
    { kind: 'example', title: 'Illustration 4. The Notepad test: what do you see when (a) a .csv file and (b) a .jpg file are opened in a plain text editor? Explain the difference.', steps: [
      'Take the definition\'s dividing question to each file: is every byte a character code?',
      'So, (a) the .csv is plain text - its bytes are character codes, and the editor shows rows of values separated by commas: readable, if ugly.',
      'Now, (b) the .jpg is binary - its bytes are raw values the JPEG format assigns meanings to, and the editor shows noise: odd glyphs, fragments like JFIF perhaps, but no sense.',
      'Check the moral: the editor did not damage either file - it only read both as text, which is exactly right for one and exactly wrong for the other.',
      'Hence the test itself: text reads back everywhere; binary reads back only in its owning program - and the noise you see is the proof you opened the wrong door.',
    ] },
    { kind: 'para', text: 'The split matters for a thoroughly practical reason: **round trips** - sending a file out through a channel and getting it back intact. Plain text survives being copied through any channel that passes bytes faithfully - email bodies, copy-paste, version control, a pen drive. Binary files need more care. Some older channels were built for text, and they quietly "help" by translating what they believe are line endings. The classic failure is the old FTP story. FTP offered an ASCII mode intended for text, in which it rewrote line-ending bytes to suit the receiving system. A photograph sent through ASCII mode arrived with its bytes translated - and a translated binary file is a **corrupted** binary file. The rule the era taught is still the rule: text through text channels, binary through channels that promise to touch nothing.' },
    { kind: 'callout', tone: 'warn', title: 'Caution — the ASCII-mode trap', text: 'When a transfer tool offers you a text mode and a binary mode, the safe rule is: use binary mode (often called raw or image mode) unless you personally know the cargo is plain text. The old FTP ASCII mode rewrote line-ending bytes it assumed were text conventions. Run on a .png or .zip, it "fixed" bytes that were measurements - and the arrived file was corrupt. Often subtly. Sometimes visibly. Always preventably. Text survives translation; binary is destroyed by it.' },
    { kind: 'para', text: 'One more observation before the section closes, because it will pay off twice later. Look at the text-side formats - .csv, .json, .xml, .html, .py. They are exactly the formats meant to be read and written by **programs** as well as people: data interchange and source code. The binary side holds the formats meant for the senses: images, sound, video, and the packaged documents of the office suites. The split is not snobbery; it is engineering. Text that must survive every channel is kept as text. Everything else is free to lay its bytes out however its owning program finds fastest - and that freedom is what the next section spends.' },
    // ================================================================
    // 5. WHY FILES SHRINK: LOSSLESS AND LOSSY
    // ================================================================
    { kind: 'heading', text: 'Why Files Shrink: Lossless and Lossy' },
    { kind: 'para', text: 'Every binary format answers one question before its first byte is written. And the question is not "how do I store this?" - it is "what may I throw away?" **Compression** is the craft of storing a file in fewer bytes than its raw form needs, and it comes in exactly two honest kinds. **Lossless** compression keeps every bit: the squeezed file re-expands to the exact original, byte for byte, and nothing is ever missing. **Lossy** compression throws detail away forever: it keeps what the eye or ear is unlikely to miss and drops the rest. And what is dropped cannot be rebuilt. The census\'s formats sort cleanly: PNG, GIF, FLAC and ZIP are lossless. JPEG, MP3 and AAC are lossy. And the video carried inside .mp4 and .mkv is usually lossy too.' },
    { kind: 'callout', tone: 'definition', title: 'Definition — lossless and lossy compression', text: '**Lossless compression** is said to be compression that preserves every bit of the original, so that the file re-expands to the exact original - PNG, GIF, FLAC and ZIP are the census\'s lossless members, and lossless is *required* for text, data and archives: a ZIP that loses bits is simply corrupt. **Lossy compression** is said to be compression that discards detail permanently and irreversibly - JPEG targets high-frequency image detail the eye barely misses, MP3 and AAC remove barely-audible sound, and the discarded detail can never be rebuilt from the smaller file. In five-year-old words: lossless is a promise bracelet - every bead comes back when you unclip it; lossy is a shared cookie - once eaten, it is gone for good. Lossless means $\\text{decode}(\\text{encode}(x)) = x$ for every $x$; lossy means it holds only for the bits the format chose to keep.' },
    { kind: 'para', text: 'The two kinds buy the same thing - fewer bytes - at very different prices, and the price decides where each may be used. Lossless is the only honest choice whenever the bytes are *data*: text, spreadsheets, program code, database dumps. There is no "almost correct" version of your bank statement. An archive that loses a bit here and there is not a smaller archive - it is a broken one. The definition\'s blunt clause, a ZIP that loses bits is simply corrupt, is the whole rule. Lossy is licensed only where a human sense sits at the end of the chain and can forgive. A photograph may shed detail your eye will never find. A song may shed frequencies your ear will never hear. And the file shrinks dramatically in exchange.' },
    { kind: 'table', caption: 'The two kinds of compression, side by side. Read the last row first: the blunt clause is the dividing line every exam question secretly asks.', head: ['Property', 'Lossless (PNG, GIF, FLAC, ZIP)', 'Lossy (JPEG, MP3, AAC, video in .mp4/.mkv)'], rows: [
      ['What it keeps', 'every bit of the original', 'what the eye or ear barely misses'],
      ['What it costs', 'nothing lost; smaller savings on noisy content', 'detail discarded, permanently'],
      ['Round trip', 're-expands to the exact original', 're-expands to an approximation'],
      ['Licensed for', 'text, data, archives, masters', 'photographs, music, video for delivery'],
      ['The blunt clause', 'a ZIP that loses bits is simply corrupt', 'the discarded detail cannot be rebuilt'],
    ] },
    { kind: 'para', text: 'One lossy habit deserves its own warning, because it ruins work quietly. Open a JPEG. Edit it a little. Save it as JPEG again. Open it again next week, and save it again. Every save runs the lossy discard on an already-discarded image. The quality ratchets downward, generation by generation, and nothing recovers the lost ground. It is like photocopying a photocopy: each copy comes out a little fainter. The industry name is **generation loss**. The professional habit it teaches is simple. Keep a lossless master (.png for a graphic, or the camera\'s original) and export lossy copies for delivery - never re-compress the compressed. One master, many copies, and the master never leaves lossless ground.' },
    { kind: 'callout', tone: 'warn', title: 'Caution — generation loss', text: 'Re-saving a JPEG again and again degrades it further each time, because every save discards fresh detail from an image whose detail was already discarded. The discarded detail cannot be rebuilt - lossy compression is a one-way door. Keep a lossless master (a .png, or the camera original), edit that, and export JPEG copies for sending. Never make a career of compressing the compressed.' },
    { kind: 'figure', caption: 'Lossy versus lossless: one source image, two pipelines. The lossless pipeline (PNG, ZIP, FLAC) re-expands to the exact original - every bit returns - and is required for text, data and archives. The lossy pipeline (JPEG, MP3) buys its smaller size with detail that never returns, and re-saving compounds the loss. The inset carries the run-length witness: twelve A bytes become the pair 12A at ratio 4:1, saving 75% - while ABABABAB, with no runs at all, doubles to 16 bytes. Compression is a bet on pattern, never a law.', svg: cf72PipeSvg() },

    // ================================================================
    // 6. RUN-LENGTH ENCODING: THE HONEST WITNESS
    // ================================================================
    { kind: 'heading', text: 'Run-Length Encoding: the Smallest Squeeze' },
    { kind: 'para', text: 'What does a compression method actually *do*? The honest answer can be shown with the smallest method ever deployed: **run-length encoding**, RLE - it compresses runs, unbroken stretches of the same byte. The idea is one sentence: replace each run by the pair *count followed by symbol*. Picture packing a suitcase: you do not write shirt, shirt, shirt twelve times - you write 12 shirts. Twelve A bytes in a row become the three bytes 12A. The decoder reads the count, reads the symbol, writes the symbol that many times - and the original is back, bit for bit. RLE is lossless by construction. It promises nothing except a shorter way to say what was said, and it keeps that promise exactly.' },
    { kind: 'derivation', title: 'The RLE witness: twelve bytes become three', statement: 'A file holds the twelve bytes AAAAAAAAAAAA - one run of twelve identical symbols. Price the run-length encoding of this file: its length, its ratio, and its saving.', steps: [
      { label: 'Count the run', formula: 'A^{12} = \\text{AAAAAAAAAAAA}', explanation: 'The whole file is one maximal run: twelve copies of the same byte, and nothing else - exactly the terrain RLE was built for.' },
      { label: 'Write the pair', formula: '\\text{RLE} = 12A', explanation: 'The count goes first, the symbol second: the pair 12A says "twelve A" in three bytes - two digits and one letter.' },
      { label: 'Price the output', formula: '3\\ \\text{bytes} = 2\\ \\text{digits} + 1\\ \\text{symbol}', explanation: 'The honest cost of the compressed form is three bytes on disk, against the twelve the raw run occupied.' },
      { label: 'State the ratio', formula: '12 : 3 = 4 : 1', explanation: 'Original to compressed, the file shrank by a factor of four - four raw bytes for every one compressed byte.' },
      { label: 'State the saving', formula: '\\frac{12 - 3}{12} = \\frac{9}{12} = 75\\%', explanation: 'Nine of the twelve bytes were saved, and nine-twelfths is three-quarters: a 75% saving, pinned green by the engine.' },
    ], result: 'Hence the run AAAAAAAAAAAA encodes to the pair $12A$ - $3$ bytes for $12$, a ratio of $4{:}1$ and a saving of $9$ bytes $= 75\\%$ - and the decode $12A \\to AAAAAAAAAAAA$ returns every original bit.' },
    { kind: 'para', text: 'So far RLE looks like free money. And this is exactly the moment a textbook owes you the counter-example. Run the same encoder on a file with **no runs**: the eight alternating bytes ABABABAB. Every symbol differs from its neighbour, so every run has length exactly one. The encoder dutifully writes a pair for each: 1A, 1B, 1A, 1B, and so on to the end. The output is 1A1B1A1B1A1B1A1B - sixteen bytes to store eight. The "compressed" file is **twice the size** of the original: a 2x expansion. The method does its damage exactly where it promised to help.' },
    { kind: 'derivation', title: 'The honest failure: ABABABAB doubles', statement: 'A file holds the eight alternating bytes ABABABAB - no two adjacent bytes equal, hence no run longer than one. Price the run-length encoding of this file.', steps: [
      { label: 'Count the runs', formula: '\\text{8 runs, each of length } 1', explanation: 'Every byte differs from both its neighbours, so the file is eight maximal runs of one byte apiece - the worst terrain RLE can meet.' },
      { label: 'Write every pair', formula: '\\text{RLE} = 1A\\,1B\\,1A\\,1B\\,1A\\,1B\\,1A\\,1B', explanation: 'The encoder must emit a count and a symbol for each run, even when the count is one and the pair says nothing the byte did not.' },
      { label: 'Price the output', formula: '8 \\times 2 = 16\\ \\text{bytes}', explanation: 'Eight pairs at two bytes each: sixteen bytes on disk, against the eight the raw file occupied.' },
      { label: 'State the expansion', formula: '\\frac{16}{8} = 2', explanation: 'The compressed form is twice the original - an expansion factor of 2, the arithmetic sign flipped against the method\'s purpose.' },
    ], result: 'Hence ABABABAB encodes to $1A1B1A1B1A1B1A1B$ - $16$ bytes for $8$, a $2\\times$ **expansion** - so compression is a bet on pattern, never a law.' },
    { kind: 'equation', latex: '\\text{RLE}(x) = \\sum_{\\text{runs}} \\bigl(\\text{count}_i,\\ \\text{symbol}_i\\bigr) \\tag{1}', note: 'The run-length law: every maximal run of identical bytes becomes one count-plus-symbol pair. When runs are long the file shrinks (12 bytes to 3, a 4:1 ratio); when every run has length one the pairs cost double and the file grows (ABABABAB: 8 bytes to 16, a 2x expansion).' },
    { kind: 'equation', latex: '\\text{saving} = \\frac{o - c}{o} \\times 100\\% \\tag{2}', note: 'The compression saving, in the original size o and the compressed size c. The pinned witnesses: (12 - 3)/12 = 75% for the twelve-A run, and (16 - 3)/16 = 81.25% for a sixteen-B run - while ABABABAB manages (8 - 16)/8 = -100%, a saving of minus one hundred percent, which is to say a doubling.' },
    { kind: 'example', title: 'Illustration 5. The encode run: compress AAAAAAAAAAAA, then sixteen B bytes (BBBBBBBBBBBBBBBB) - state each ratio and saving.', steps: [
      'Take the first file: one run of twelve A\'s.',
      'So, the pair is 12A - three bytes for twelve, a ratio of $12 : 3 = 4{:}1$.',
      'Now, the saving: $(12 - 3)/12 = 9/12 = 75\\%$ - nine bytes kept in the pocket.',
      'And, the second file: one run of sixteen B\'s, so the pair is 16B - again three bytes.',
      'Check its arithmetic: ratio $16 : 3$, and the saving $(16 - 3)/16 = 13/16 = 81.25\\%$ - longer runs pay better, as the method bets they will.',
      'Hence 12A at 4:1 saving 75%, and 16B at 16:3 saving 81.25% - the same three-byte pair, richer as the run grows.',
    ] },
    { kind: 'example', title: 'Illustration 6. The failure run: compress ABABABAB, then decode 12A and 6A4B to show the way back.', steps: [
      'Take the alternating file ABABABAB: no two adjacent bytes match, so every run has length one.',
      'So, the encoder writes a pair for each single byte: 1A 1B 1A 1B 1A 1B 1A 1B.',
      'Now, price it: eight pairs of two bytes is $8 \\times 2 = 16$ bytes for the original 8 - a $2\\times$ expansion, compression running backwards.',
      'And, decoding proves the method keeps its word where it does work: 12A reads back as AAAAAAAAAAAA, and 6A4B reads back as AAAAAABBBB - six A\'s then four B\'s, ten bytes stored in four.',
      'Hence RLE is honest but conditional: long runs shrink (12 to 3), no runs swell (8 to 16) - a bet on pattern, never a law.',
    ] },
    { kind: 'formula', name: 'The RLE pair', latex: '\\text{run} \\to (\\text{count})(\\text{symbol})', note: 'Run-length encoding replaces each maximal run of identical bytes by its count then its symbol: AAAAAAAAAAAA becomes 12A (3 bytes, 4:1, 75% saved); ABABABAB becomes 1A1B1A1B1A1B1A1B (16 bytes for 8 - a 2x expansion when the file has no runs at all).' },
    { kind: 'formula', name: 'The compression saving', latex: '\\text{saving} = \\frac{o - c}{o} \\times 100\\%', note: 'Original size o, compressed size c. Pinned runs: 9/12 = 75% for 12A, 13/16 = 81.25% for 16B, and a negative saving (a doubling) for the ABABABAB failure.' },

    // ================================================================
    // 7. THE RAW BITMAP: WHY COMPRESSION EXISTS
    // ================================================================
    { kind: 'heading', text: 'The Raw Bitmap: Why We Squeeze at All' },
    { kind: 'para', text: 'Why does the format world bother with compression at all? Because the alternative is enormous - and the arithmetic of the alternative is worth doing once, slowly. A digital photograph at Full HD resolution is a grid of $1920 \\times 1080$ pixels. Each pixel stores its colour as three bytes - one for red, one for green, one for blue. Three tiny pots of paint for every tiny square. Store every one of those bytes with no cleverness whatsoever, and you have the **raw bitmap**: the honest, uncompressed floor beneath every image format. Price it, and the case for PNG and JPEG makes itself.' },
    { kind: 'derivation', title: 'The raw bitmap\'s honest size', statement: 'A Full HD image measures 1920 pixels wide by 1080 pixels high, and stores 3 bytes (RGB) per pixel. Compute the size of its raw bitmap in bytes, then read that size in both binary and decimal units.', steps: [
      { label: 'Count the pixels', formula: '1920 \\times 1080 = 2{,}073{,}600', explanation: 'The grid holds just over two million pixels - the pixel count is the width times the height, nothing more.' },
      { label: 'Price each pixel', formula: '3\\ \\text{bytes} = 1R + 1G + 1B', explanation: 'One byte of red, one of green, one of blue: three bytes buy one pixel its full colour.' },
      { label: 'Multiply', formula: '2{,}073{,}600 \\times 3 = 6{,}220{,}800\\ \\text{bytes}', explanation: 'Pixels times bytes per pixel: the raw bitmap is 6,220,800 bytes, and this is the number every exam answer should reach.' },
      { label: 'Read in binary units', formula: '\\frac{6{,}220{,}800}{2^{20}} = \\frac{6{,}220{,}800}{1{,}048{,}576} = 5.93\\ \\text{MiB}', explanation: 'Divide by the binary megabyte 2 to the 20 - 1,048,576 bytes - and the file reads as 5.93 MiB, the unit operating systems report.' },
      { label: 'Read in decimal units', formula: '\\frac{6{,}220{,}800}{10^{6}} = 6.22\\ \\text{MB}', explanation: 'Divide instead by the decimal million and the same file reads as 6.22 MB - the unit storage marketing prefers, and the reason the two figures disagree.' },
    ], result: 'Hence the raw bitmap is $1920 \\times 1080 \\times 3 = 6{,}220{,}800$ bytes, which reads as $5.93$ MiB in binary units or $6.22$ MB in decimal units - one file, two honest numbers, and the unit decides which.' },
    { kind: 'equation', latex: '\\text{raw bytes} = \\text{width} \\times \\text{height} \\times 3 = 1920 \\times 1080 \\times 3 = 6{,}220{,}800 \\tag{3}', note: 'The raw-bitmap law at the pinned Full HD run: pixel count times three bytes a pixel. In bits the same file is 6,220,800 x 8 = 49,766,400 bits - a figure examiners use to test the byte-bit boundary.' },
    { kind: 'equation', latex: '\\text{MiB} = \\frac{\\text{bytes}}{2^{20}}, \\qquad \\text{MB} = \\frac{\\text{bytes}}{10^{6}} \\tag{4}', note: 'The unit double-reading: the same 6,220,800 bytes is 5.93 MiB (binary, the OS convention) and 6.22 MB (decimal, the marketing convention). Name the unit when you state a size - 5.93 and 6.22 are both honest, and only the unit separates them.' },
    { kind: 'para', text: 'Now the case for the formats writes itself. That single photograph, raw, costs 6,220,800 bytes - over six megabytes for one picture, before you have taken a second. A photo library of a few thousand such images would demand terabytes. A web page carrying three of them would crawl. And every one of those bytes is stored with zero cleverness. **PNG** squeezes the bitmap losslessly. It finds patterns (runs of colour, repeated rows - cousins of the run-length idea you just priced) and stores those instead, returning every original bit on demand. **JPEG** throws detail away - the high-frequency fine texture your eye barely misses - and in exchange shrinks the same photograph to a few hundred kilobytes. Neither is "better". They are the two prices from section 5, offered for the same cargo.' },
    { kind: 'para', text: 'Notice, too, what the raw-bitmap arithmetic does for your judgement of every storage claim you will ever hear. When a drive is sold in decimal MB and your OS reports binary MiB, the "missing" space was never missing. The two megabytes are different megabytes, and $6{,}220{,}800$ bytes is genuinely both $5.93$ MiB and $6.22$ MB. When a camera boasts of RAW files at so many megabytes a shot, you can now price what that means in pixels and bytes per pixel. And when an examination asks for the size of an uncompressed image, the three-factor product - width, height, bytes per pixel - is the entire method. The rest, as with the transfer-rate genres of earlier chapters, is bookkeeping.' },
    { kind: 'example', title: 'Illustration 7. The raw-bitmap witness: price a 1920 x 1080 image at 3 bytes a pixel, in bytes, MiB and MB - then re-run the law for 800 x 600.', steps: [
      'Take the law: raw bytes $=$ width $\\times$ height $\\times$ bytes per pixel.',
      'So, the pixel count is $1920 \\times 1080 = 2{,}073{,}600$, and at three bytes a pixel the file is $2{,}073{,}600 \\times 3 = 6{,}220{,}800$ bytes.',
      'Now, read it both ways: $6{,}220{,}800 / 1{,}048{,}576 = 5.93$ MiB, and $6{,}220{,}800 / 1{,}000{,}000 = 6.22$ MB - same file, two honest units.',
      'And, re-run for $800 \\times 600$: that is $480{,}000$ pixels, so $480{,}000 \\times 3 = 1{,}440{,}000$ bytes - 1.44 MB decimal, 1.37 MiB binary.',
      'Check the shape of both answers: pixels first, bytes per pixel second, unit named last - and the two unit readings always straddle each other by about five percent.',
      'Hence the Full HD bitmap is 6,220,800 bytes = 5.93 MiB = 6.22 MB, and the 800 x 600 bitmap is 1,440,000 bytes = 1.44 MB = 1.37 MiB.',
    ] },
    { kind: 'formula', name: 'The raw-bitmap law', latex: '\\text{bytes} = \\text{width} \\times \\text{height} \\times \\text{bytes per pixel}', note: 'The pinned run: 1920 x 1080 x 3 = 6,220,800 bytes = 5.93 MiB = 6.22 MB. RGB images carry 3 bytes a pixel; re-run the law with whatever resolution you are given.' },
    { kind: 'formula', name: 'The unit double-reading', latex: '\\text{MiB} = \\frac{\\text{bytes}}{2^{20}}, \\quad \\text{MB} = \\frac{\\text{bytes}}{10^{6}}', note: 'One file, two honest readings: 6,220,800 bytes is 5.93 MiB to the OS and 6.22 MB to the decimal world. Always name the unit.' },
    // ================================================================
    // 8. MAGIC NUMBERS: THE REAL IDENTITY
    // ================================================================
    { kind: 'heading', text: 'Magic Numbers: What the File Really Is' },
    { kind: 'para', text: 'The lesson began with a promise that was not a guarantee. Now meet the guarantee. If the extension is what the file *claims* to be, what does the machine check when the claim matters? When an antivirus scans an attachment. When a file manager draws its honest preview. When a server decides whether an upload is really a photograph. The answer has been quietly visible in every figure since section 4. The first bytes of a well-formed file carry a fixed pattern, written there by the creating program itself. That pattern identifies the format whatever the name says. These leading bytes are called **magic numbers**, or the file\'s **signature**. They are the file\'s real identity - the secret handshake at the door, not the name-tag pinned at the front.' },
    { kind: 'callout', tone: 'definition', title: 'Definition — magic number (file signature)', text: 'A **magic number** is said to be the fixed sequence of bytes at the head of a well-formed file - written by the creating program, defined by the format\'s specification - that identifies the file\'s format regardless of its name. In five-year-old words: the extension is a name-tag someone pinned on from outside; the magic number is a birthmark the file was born with. The extension is a claim carried *beside* the bytes; the signature is a fact carried *inside* them. When the two disagree, the bytes are the file. (The name "magic" is old UNIX slang - the pattern lives in a database the file command historically called its magic file.)' },
    { kind: 'table', caption: 'The magic-number bank this lesson carries: seven pinned signatures, each a few bytes long, each living in the file\'s head. Read the "what it says" column aloud once - most of the signatures literally spell themselves. They are tiny name-tags written in the file\'s own hand.', head: ['Format', 'First bytes (hex)', 'What the bytes say', 'The file is'], rows: [
      ['PNG', '89 50 4E 47 0D 0A 1A 0A (8 bytes)', 'the middle three spell P-N-G', 'an image'],
      ['JPEG', 'FF D8 FF (3 bytes)', 'no readable letters', 'a photograph'],
      ['PDF', '25 50 44 46 (4 bytes)', 'reads %PDF', 'a document'],
      ['ZIP', '50 4B 03 04 (4 bytes)', 'the first two spell PK', 'an archive - or an office package'],
      ['GIF', '47 49 46 38 (4 bytes)', 'spells GIF8', 'an image'],
      ['Windows EXE', '4D 5A (2 bytes)', 'spells MZ', 'an executable program'],
      ['MP3 with an ID3 tag', '49 44 33 (3 bytes)', 'spells ID3', 'audio'],
    ] },
    { kind: 'para', text: 'Two of these signatures deserve a slow read, because their design is a lesson in itself. The PNG signature is **89 50 4E 47 0D 0A 1A 0A** - eight bytes, and not one of them accidental. The first, 89 hex (137), sits deliberately outside the 7-bit ASCII range: a file whose first byte is 89 cannot be plain text. So a text-mode transfer that mangles bytes is exposed at once. The 0D 0A in the middle is the CR LF pair - the exact bytes a text-mode channel would rewrite. So a PNG that survived a line-ending translation wrongly is caught by its own head. And the 1A is Ctrl+Z, the old end-of-file marker: a system that stopped reading at 1A would truncate the file at once and say so. The signature is not a mere name-tag; it is a minefield for sloppy transfers. The Windows EXE signature **4D 5A** spells MZ - by widely repeated account, the initials of Mark Zbikowski, one of MS-DOS\'s architects. Treat the namesake as honest folklore, but the two bytes as hard fact: every Windows program you have ever run begins its life on disk with MZ.' },
    { kind: 'figure', caption: 'The magic-number witness: four hex-viewer rows of sixteen byte cells each. PNG begins 89 50 4E 47 0D 0A 1A 0A - the middle three bytes spelling P-N-G; JPEG begins FF D8 FF with no readable letters; PDF begins 25 50 44 46, which reads %PDF; ZIP begins 50 4B 03 04, whose first two bytes spell PK. The extension can lie; the signature is what file-type checkers and antivirus actually read. Read the teal cells: each row opens with its own fingerprint.', svg: cf72MagicSvg() },
    { kind: 'para', text: 'Notice one more property of the bank, visible the moment you lay the rows side by side. The seven pinned first bytes - 89, FF, 25, 50, 47, 4D, 49 - are pairwise distinct. One byte, read once, mostly decides the sniff. That is not luck; it is why the signatures were chosen where they were. A file-type checker does not read your whole photograph to know it is a photograph. It reads eight bytes, consults a table like the one above, and knows. The procedure is worth writing down as an algorithm. It is the honest version of what your operating system quietly does every time it refuses to open a mislabelled file.' },
    { kind: 'algorithm', title: 'How a file-type checker identifies a file honestly', lines: [
      { code: 'read the first 8 bytes of the file', note: 'Every pinned signature lives in the first 8 bytes - PNG\'s is the longest, at exactly 8.' },
      { code: 'compare them against the signature table', note: 'PNG 89 50 4E 47 0D 0A 1A 0A; JPEG FF D8 FF; PDF 25 50 44 46; ZIP 50 4B 03 04; GIF 47 49 46 38; EXE 4D 5A; ID3 49 44 33.' },
      { code: 'if a signature matches, report that format', note: 'The bytes are the file\'s real identity - this verdict outranks whatever the name claims.' },
      { code: 'if none matches, only then consult the extension', note: 'The label is a fallback witness, not the primary one: honest for well-named files, worthless for renamed ones.' },
      { code: 'if label and signature disagree, flag the file', note: 'A PDF-named file sniffing as MZ (4D 5A) is not a typing accident - it is the classic disguise marker.' },
      { code: 'act on the signature, never on the label alone', note: 'Antivirus and upload filters follow exactly this order; so should your judgement.' },
    ], note: 'The whole check costs eight bytes of reading - which is why it can run on every file a mail server receives, without slowing the mail one bit.' },
    { kind: 'callout', tone: 'theorem', title: 'Theorem — the two-identity law', text: 'Every file carries two identities. The **label** - its extension, carried beside the bytes, chosen by whoever named the file. And the **signature** - its leading bytes, carried inside the file, written by the program that created it. When the two agree, the file is what it says. When they disagree, the bytes are the file and the label is a costume. Hence every trustworthy file-type decision - icon previews, antivirus verdicts, upload filters - reads the signature first and treats the extension as a claim to be checked, never as a fact to be obeyed.' },
    { kind: 'example', title: 'Illustration 8. The sniff run: identify each file from its first bytes alone - (a) 89 50 4E 47 0D 0A 1A 0A, (b) FF D8 FF, (c) 25 50 44 46, (d) 50 4B 03 04 - and say what the middle bytes spell.', steps: [
      'Take each head to the signature table and match it, byte for byte.',
      'So, (a) is the full eight-byte PNG signature - and its middle three bytes, 50 4E 47, spell P-N-G: an image.',
      'Now, (b) FF D8 FF is the three-byte JPEG head, no readable letters: a photograph.',
      'And, (c) 25 50 44 46 reads %PDF: a document.',
      'Check (d): 50 4B 03 04 is the ZIP signature - its first two bytes spell PK - so the file is an archive, or an office document package (section 9 explains why both answers are true).',
      'Hence (a) PNG, (b) JPEG, (c) PDF, (d) ZIP-or-office - four verdicts, eight bytes each at most, no label consulted.',
    ] },
    { kind: 'para', text: 'A boundary note before the section closes, so the lesson does not claim more than it owns. Signatures are convention, not physics: a format is *defined* by its specification, and most specifications *require* the signature in well-formed files. That is why the sniff works so reliably in practice. But a damaged file may lose its head. And a hostile file may embed one format inside another (a ZIP inside a PDF is legal and occasionally legitimate). The full theory of malicious file handling - extension spoofing, signature crafting, the malware census - belongs to the **Cybersecurity** book on this shelf. Lesson 7.3 walks the first stretch of that ground. This lesson\'s claim is the smaller, honest one: the label can lie, the head rarely does, and knowing both is knowing the file.' },

    // ================================================================
    // 9. OFFICE DOCUMENTS ARE ZIP PACKAGES
    // ================================================================
    { kind: 'heading', text: 'The Secret: Office Documents Are ZIP Packages' },
    { kind: 'para', text: 'Now the secret promised in section 3 - the best party trick in the format world. Take any modern office document: report.docx from a word processor, budget.xlsx from a spreadsheet, slides.pptx from a presentation - or their LibreOffice cousins report.odt, budget.ods, slides.odp. Read its first four bytes, exactly as section 8 taught you. Every one of them begins **50 4B 03 04**. The first two bytes spell PK. Every modern office document is, byte for byte, **a ZIP archive**.' },
    { kind: 'callout', tone: 'insight', title: 'Note — the office formats are ZIP packages of XML parts', text: 'The OOXML trio (.docx, .xlsx, .pptx) and the ODF trio (.odt, .ods, .odp) - **6 extensions** - ALL sniff as **50 4B** PK. Why? Because a modern office document is a ZIP package whose members are XML parts: the prose in one part, the styles in another, each embedded image sitting inside as its own PNG or JPEG file. The OASIS OpenDocument specification defines ODF files as ZIP packages outright; Microsoft\'s OOXML follows the same packaging idea. Rename a COPY of report.docx to report.zip and any archive tool opens it - same bytes, two contracts.' },
    { kind: 'para', text: 'Run the experiment properly, because seeing it once beats being told thrice. Copy report.docx - a copy, not the original, because a careful experimenter never risks the master. Rename the copy report.zip. Double-click. An archive tool opens it and lists the package. A part named for content types. A folder holding word/document.xml - the prose you typed, stored as XML. A media folder holding photo1.png exactly as you placed it. Style parts, setting parts, and friends. Nothing was converted. Nothing was extracted. The ZIP was always there - the document was a suitcase of small parts all along. Reverse the rename, and the word processor opens the document as if nothing had happened - because nothing has. The extension decided which *door* you walked through, and both doors open onto the same room.' },
    { kind: 'para', text: 'This is the cleanest witness in the whole lesson for the difference between a format and its label, and it earns the last definition of the chapter. A **container** is a format whose job is to hold other formats inside it. The ZIP package holds XML parts and images. The .mp4 and .mkv video files are containers holding one video stream and one or more audio streams - each itself compressed, usually lossily. The .tar archive holds whatever was packed into it. The container explains the census\'s odd couplets - .tar.gz (a tar container inside a gz squeeze) and .mp4 (an audio stream riding inside a video container). It also explains why a "video file" is really a small bundle of files wearing one name.' },
    { kind: 'example', title: 'Illustration 9. The office rename witness: copy report.docx, rename the copy report.zip - what do the first bytes show, what does the archive tool list, and what does the experiment prove?', steps: [
      'Take the copy\'s head to the signature table: the first four bytes are 50 4B 03 04 - PK - the ZIP signature, on a file whose label claims a word-processor document.',
      'So, the archive tool opens it at once and lists the package: the content-types part, word/document.xml holding the prose, media/photo1.png holding the placed image.',
      'Now, check the label side: the word processor also still opens the file - both doors open onto the same bytes.',
      'And, count the family: .docx, .xlsx, .pptx and .odt, .ods, .odp - 6 extensions, all sniffing PK, all ZIP packages of XML parts.',
      'Hence the proof: the extension is a door, not a room - same bytes, two contracts, and the signature told the truth first.',
    ] },

    // ================================================================
    // 10. THE DOUBLE-EXTENSION TRICK
    // ================================================================
    { kind: 'heading', text: 'The Double-Extension Trick' },
    { kind: 'para', text: 'Everything in this lesson now assembles into one caution, and it begins in a place you have almost certainly met. **Windows Explorer hides known extensions by default**: a file named invoice.pdf shows as invoice, because the OS decides the suffix is clutter your eye does not need. The intention is tidiness - and hide-and-seek is fun for children, not for file names. The consequence: the eye no longer sees the part of the name that carries the machine\'s contract. And where the eye cannot see the last dot, the last-dot theorem becomes an attack surface.' },
    { kind: 'callout', tone: 'warn', title: 'Caution — the double-extension trick', text: 'A hostile file named **invoice.pdf.exe** displays, with known extensions hidden, as **invoice.pdf** - a document icon and an innocent name. The eye reads "PDF"; the OS, obeying the last-dot rule, reads the final extension **exe** and launches an **executable**. The disguise is documented openly as technique **T1036.007** in the MITRE ATT&CK knowledge base (masquerading by double file extension), and the countermeasure is one setting: **show file extensions, always**. An extension you cannot see is a contract you cannot read; an extension you can read is a disguise that fails.' },
    { kind: 'para', text: 'Walk the trick\'s anatomy once, slowly - every part of it is a fact you already own. The name invoice.pdf.exe carries **2 dots**, so it has three parts: invoice, pdf, exe. The machine reads the extension after the **final** dot - exe, an executable - and launches accordingly, wearing whatever icon the attacker arranged. Your eye, reading left to right, stops at the first convincing word - invoice.pdf, a document - especially when the OS helpfully hides the true ending. With extensions hidden, the display is literally **invoice.pdf**: 11 characters, of which the entire .exe - the only part the machine will act on - is invisible. The gap between the two readers, which section 1 called a curiosity, is here the whole exploit.' },
    { kind: 'example', title: 'Illustration 10. The disguise counted: for the name invoice.pdf.exe - how many dots, what true extension, what the OS launches, and what the user sees with extensions hidden?', steps: [
      'Take the name and count the dots: invoice, then pdf, then exe - 2 dots, three parts.',
      'So, by the last-dot rule the true extension is **exe** - the file is an executable, whatever its middle name says.',
      'Now, the OS launches by that final extension: a program runs - this is not a document being viewed but an executable being started.',
      'And, with known extensions hidden, the display shows only **invoice.pdf** - 11 characters, the .exe invisible, the bait fully dressed.',
      'Check the countermeasure: show extensions, always - the name then displays in full, and the second dot is a warning sign no icon can hide.',
      'Hence 2 dots, extension exe, an executable launched, a disguised invoice.pdf displayed - and one setting that defeats the whole trick.',
    ] },
    { kind: 'para', text: 'The honest close of this caution is proportion, not panic. The trick is old, well documented, and reliably defeated by the display setting. The deeper theory - how disguised executables are social-engineered into mailboxes, what malware families do once launched, how defences layer against all of it - is the ground of the **Cybersecurity** book. Lesson 7.3 begins that census from this doorstep. What this lesson contributes is the mechanic. You now know exactly which part of a file name the machine obeys, and exactly which part your eye is tempted by. You know exactly why those two readers can be turned against each other. Show your extensions. Read the last dot first. And the trick is a spelling error rather than a trap.' },

    // ================================================================
    // 11. CLOSING
    // ================================================================
    { kind: 'heading', text: 'What You Now Carry Forward' },
    { kind: 'para', text: 'Take stock, because lesson 7.3 builds directly on this ground. You can now say what an extension is - the letters after the final dot, a label the OS and apps read to choose icon and program. And you can prove with the renaming witness that it changes zero content bytes. You can recite the format-family census: 8 families, 37 extensions, images the largest at 7. You can tell plain text from binary by asking one question of every byte, and explain why text survives the round trips that corrupt binary files. You can sort lossless (PNG, GIF, FLAC, ZIP - every bit returns) from lossy (JPEG, MP3, AAC - thrown-away detail never returns). You can price run-length encoding both ways: 12 bytes to 3 at 4:1 saving 75%, and ABABABAB doubled to 16, a 2x expansion. And you can compute a raw bitmap at $1920 \\times 1080 \\times 3 = 6{,}220{,}800$ bytes $= 5.93$ MiB $= 6.22$ MB. You can sniff a file from its magic numbers, name the six office extensions that all begin PK, and dismantle the double-extension trick by counting dots. The machinery beneath all this - how file systems actually store the names and the bytes - is **Operating Systems** ground on this shelf. The cloud that carries files between machines is **Computer Networks** ground. The threats that abuse names are **Cybersecurity** ground - and 7.3 walks in next.' },
    { kind: 'callout', tone: 'exam', title: 'Where this lesson is examined', text: 'Banking and SSC computer-awareness sections ask this material as identification: which extension belongs to which family, which of a listed set is an image/audio/video/archive format, which are executable, and what .jpg with .jpeg are (the same format, two spellings). CBSE\'s IT-402 stream examines the digital-documentation ground directly: .odt for text documents, .ods for spreadsheets, .odp for presentations - the LibreOffice OpenDocument trio against the Microsoft .docx/.xlsx/.pptx trio - and file-extension basics appear in its foundation papers. Cambridge 9618-style papers ask you to reason about file types and formats: lossy versus lossless for a stated purpose, the size of an uncompressed bitmap (width x height x bytes per pixel), and why compression suits one delivery and not another. Every item in this lesson\'s exercise sets marked exam-style is OUR OWN composition in the style of these papers - never a quotation from any real paper.' },
    { kind: 'terms', items: [
      { term: 'file format', def: 'the agreed way a file\'s bytes are laid out inside the file, so a program can read them back.' },
      { term: 'extension', def: 'the letters after the final dot of a file name - a promise about the contents; a label the OS and apps read to choose icon and program, not a guarantee.' },
      { term: 'plain text', def: 'a file whose every byte is a character code, so any editor reads it back - .txt, .csv, .html, .json, .py.' },
      { term: 'binary', def: 'a file whose bytes are raw values only the owning program interprets - .png, .jpg, .docx, .exe, .mp3; corrupted by text-mode translation.' },
      { term: 'lossless', def: 'compression that preserves every bit: the file re-expands to the exact original (PNG, GIF, FLAC, ZIP); required for text, data and archives.' },
      { term: 'lossy', def: 'compression that discards detail permanently (JPEG, MP3, AAC): the discarded detail cannot be rebuilt, and re-saving compounds the loss (generation loss).' },
      { term: 'compression', def: 'storing a file in fewer bytes than its raw form - a bet on pattern, never a law: AAAAAAAAAAAA shrinks to 12A, but ABABABAB doubles.' },
      { term: 'run-length encoding', def: 'the smallest lossless method: replace each maximal run of identical bytes by the pair count then symbol - 12 A bytes become 12A (3 bytes, 4:1, 75% saved).' },
      { term: 'magic number', def: 'the fixed leading bytes of a well-formed file that identify its format regardless of name - PNG 89 50 4E 47 0D 0A 1A 0A, JPEG FF D8 FF, PDF 25 50 44 46, ZIP 50 4B 03 04.' },
      { term: 'signature', def: 'the same leading bytes under their other name: the fact carried inside the file, which outranks the extension\'s claim when the two disagree.' },
      { term: 'archive', def: 'a package of other files squeezed for storage or travel - .zip, .rar, .7z, .tar, .gz; a ZIP that loses bits is simply corrupt.' },
      { term: 'container', def: 'a format whose job is to hold other formats inside: the office ZIP holding XML parts, or .mp4 holding video and audio streams together.' },
    ] },
    // ================================================================
    // QUIZ
    // ================================================================
    { kind: 'quiz', title: 'Check yourself before you move on', items: [
      { q: 'Which part of the file name invoice.pdf.exe does Windows read to decide which program to launch?',
        options: ['The final extension - .exe - chooses the program', 'The first extension - .pdf - chooses the program', 'The file\'s size in bytes chooses the program', 'The folder the file sits in chooses the program'],
        answer: 0,
        explain: 'The last-dot rule wins: the OS reads the extension after the FINAL dot, which here is .exe - so an executable program is launched - Option A. Option B fails because .pdf is the part before the last dot: to the machine it is decoration inside the base name, whatever the eye reads. Option C fails because the file\'s size has no vote in the launch decision - a 4 KB .txt and a 4 GB .txt both open in an editor. Option D fails because the folder only says where the file lives; the name alone decides the door.' },
      { q: 'A 1920 x 1080 photograph is stored as a raw bitmap at 3 bytes (RGB) per pixel, with no compression. How large is the file?',
        options: ['2,073,600 bytes', 'About 2.07 MB', '6,220,800 bits', '5.93 MB', '6,220,800 bytes'],
        answer: 4,
        explain: 'The raw-bitmap law says it plainly: 1920 x 1080 x 3 = 6,220,800 bytes - Option E. Option A fails because 2,073,600 is the pixel count, the product before the 3 bytes a pixel are paid. Option B fails for the same reason - it merely renames the pixel count in decimal megabytes. Option C fails because it confuses bytes with bits: 6,220,800 is the byte count, and in bits the file would be 6,220,800 x 8 = 49,766,400 bits. Option D fails because 5.93 is the binary reading in MiB, not MB - the decimal MB reading of the same file is 6.22; name the unit you used.' },
      { q: 'Run-length encoding compresses the twelve bytes AAAAAAAAAAAA. What is the honest output?',
        options: ['AAAA (4 bytes)', 'A12 (2 bytes)', '12A (3 bytes)', 'AA (2 bytes)'],
        answer: 2,
        explain: 'Each maximal run becomes the pair count then symbol. So twelve A\'s become 12A - three bytes, a 4:1 ratio and a 75% saving - Option C. Option A fails because it keeps a sample of the run, not its length: the decoder could not know how many A\'s to write back. Option B fails because it reverses the pair - the count must precede the symbol, and a decoder reading A12 would expand wrongly. Option D fails because it stores neither count nor claim - it is just a shorter run, and expansion is guesswork.' },
      { q: 'A file\'s first four bytes are 50 4B 03 04. What is the file?',
        options: ['A PNG image', 'A ZIP archive - or an office document package', 'A PDF document', 'A plain text file'],
        answer: 1,
        explain: '50 4B 03 04 is the ZIP signature - the first two bytes spell PK - and the same head is carried by every modern office package, so the file is a ZIP archive or an office document - Option B. Option A fails because a PNG begins 89 50 4E 47 0D 0A 1A 0A, whose first byte is 89, not 50. Option C fails because a PDF begins 25 50 44 46, which reads %PDF - a different first byte, 25. Option D fails because plain text begins with readable character codes, and 03 and 04 are control bytes no text file would lead with.' },
      { q: 'Which one of these four formats is lossy?',
        options: ['PNG', 'FLAC', 'ZIP', 'JPEG'],
        answer: 3,
        explain: 'JPEG is lossy: it discards high-frequency image detail permanently, which is why re-saving it again and again degrades it further - Option D. Option A fails because PNG is lossless: the file re-expands to the exact original, every bit returning. Option B fails because FLAC is lossless audio - the point of the format is the perfect return of the recording. Option C fails because ZIP is lossless by definition: an archive that lost bits would not be a smaller archive but a corrupt one.' },
    ] },

    // ================================================================
    // EXERCISES
    // ================================================================
    { kind: 'exercises', title: 'Exercise Set 7.2', sets: [
      {
        level: 'L1',
        questions: [
          { q: 'Sort these five extensions into their census families: (a) .xlsx, (b) .png, (c) .mp3, (d) .zip, (e) .odp.',
            solution: [
              'Take each suffix to the census table and ask the family question: what cargo does it promise?',
              'So, (a) .xlsx promises a spreadsheet - the Microsoft side of the office pair - and (b) .png promises an image.',
              'Now, (c) .mp3 promises audio, and (d) .zip promises an archive package.',
              'And, (e) .odp promises a presentation - the LibreOffice side of its pair.',
              'Hence the placements: (a) spreadsheets, (b) images, (c) audio, (d) archives, (e) presentations - five families, one member each.',
            ],
            answer: '(a) spreadsheets, (b) images, (c) audio, (d) archives, (e) presentations' },
          { q: 'Spot the odd one out, with a reason: .txt, .csv, .html, .jpg.',
            solution: [
              'Take the dividing question from section 4: is every byte a character code?',
              'So, .txt, .csv and .html are all plain text - their bytes are characters, readable in any editor.',
              'Now, .jpg is binary: its bytes are raw values only the JPEG format assigns meanings to.',
              'Hence .jpg is the odd one out - the only binary file among four, and the only one a text editor shows as noise.',
            ],
            answer: '.jpg - the only binary file; .txt, .csv and .html are plain text' },
          { q: 'Apply the final-dot rule: for each name, count the dots and name the true extension - (a) photo.album.png, (b) archive.tar.gz.',
            solution: [
              'Take each name and ask only: where is the last dot?',
              'So, (a) photo.album.png has 2 dots - after photo and after album - and the last precedes png: the extension is .png.',
              'Now, (b) archive.tar.gz also has 2 dots, and the last precedes gz: the extension is .gz, with .tar part of the name the eye reads.',
              'Hence both names carry 2 dots, and the true extensions are .png and .gz - the machine reads backwards and stops at the last dot.',
            ],
            answer: '(a) 2 dots, extension .png; (b) 2 dots, extension .gz' },
          { q: 'Classify each format as lossy or lossless, with the clause that proves it: PNG, JPEG, FLAC, MP3.',
            solution: [
              'Take the dividing question: must every bit come back?',
              'So, PNG re-expands to the exact original and FLAC returns the recording bit for bit - both lossless.',
              'Now, JPEG discards high-frequency image detail permanently and MP3 removes barely-audible sound - both lossy.',
              'Hence PNG and FLAC are lossless (every bit returns), JPEG and MP3 are lossy (the discarded detail cannot be rebuilt).',
            ],
            answer: 'PNG and FLAC lossless; JPEG and MP3 lossy' },
          { q: 'Name the office extension (both the LibreOffice and the Microsoft spelling) for each duty: (a) a text document, (b) a spreadsheet, (c) a presentation. Which trio is the OpenDocument family?',
            solution: [
              'Take the duties one at a time and read the office pairs from the census.',
              'So, (a) a text document is .odt (LibreOffice) or .docx (Microsoft).',
              'Now, (b) a spreadsheet is .ods or .xlsx, and (c) a presentation is .odp or .pptx.',
              'And, the OpenDocument trio is the LibreOffice side: .odt, .ods, .odp - defined by the OASIS specification as ZIP packages.',
              'Hence the pairs are .odt/.docx, .ods/.xlsx and .odp/.pptx, and the ODF trio is .odt, .ods, .odp.',
            ],
            answer: '(a) .odt / .docx, (b) .ods / .xlsx, (c) .odp / .pptx; the OpenDocument trio is .odt, .ods, .odp' },
          { q: 'A genuine report.pdf is renamed report.txt. How many content bytes change? What will a check of the file\'s first four bytes show?',
            solution: [
              'Take the renaming witness: a rename rewrites the directory entry, never the file.',
              'So, zero content bytes change - the icon and the invited program change, the bytes do not.',
              'Now, check the head: the first four bytes are still 25 50 44 46, which reads %PDF.',
              'Hence the file is a PDF wearing a text name-tag - the head still reads 25 50 44 46, the label lied, the bytes did not, and reversing the rename restores everything.',
            ],
            answer: 'zero content bytes change; the head still reads 25 50 44 46 (%PDF)' },
        ],
      },
      {
        level: 'L2',
        questions: [
          { q: 'A file\'s first eight bytes are 89 50 4E 47 0D 0A 1A 0A. Identify the format, decode the readable middle, and say what the 89 and the 0D 0A are doing there.',
            solution: [
              'Take the head to the signature table and match all eight bytes.',
              'So, it is the PNG signature - and the middle three bytes 50 4E 47 spell P-N-G.',
              'Now, the leading 89 (137) sits outside 7-bit ASCII, so a text-mode transfer that mangles the file is exposed at once.',
              'And, the 0D 0A is the CR LF pair - exactly what a line-ending translation would rewrite - so the signature doubles as a transfer detector.',
              'Hence the file is a PNG image - the middle three bytes 50 4E 47 spell P-N-G, and the leading 89 confirms it is binary.',
            ],
            answer: 'PNG - an image: the middle three bytes 50 4E 47 spell P-N-G',
            figures: [{ caption: 'The sniff board: four leading-byte cards and the formats they prove - 89 50 4E 47 is PNG, FF D8 FF is JPEG, 25 50 44 46 reads %PDF, and 50 4B 03 04 spells PK. One card, one verdict.', svg: cf72SniffSvg() }] },
          { q: 'Identify each file from its head alone: (a) 25 50 44 46, (b) FF D8 FF, (c) 50 4B 03 04 - and for (c) give both honest readings.',
            solution: [
              'Take each head to the signature table, byte for byte.',
              'So, (a) 25 50 44 46 reads %PDF - a document.',
              'Now, (b) FF D8 FF is the JPEG head, with no readable letters - a photograph.',
              'And, (c) 50 4B 03 04 spells PK - a ZIP archive, or an office document package, because the office six are ZIPs.',
              'Hence (a) PDF - 25 50 44 46 reads %PDF; (b) JPEG - FF D8 FF; (c) ZIP or an office package - 50 4B 03 04, PK.',
            ],
            answer: '(a) PDF, (b) JPEG, (c) ZIP - or an office document package' },
          { q: 'Run-length encode the sixteen bytes BBBBBBBBBBBBBBBB. State the output, its length, the ratio, and the saving (2 decimal places where needed).',
            solution: [
              'Take the run: sixteen identical B bytes - one maximal run, the terrain RLE loves.',
              'So, the pair is count then symbol: 16B - three bytes, two digits and one letter.',
              'Now, the ratio is original to compressed: 16 : 3.',
              'And, the saving: (16 - 3)/16 = 13/16 = 81.25% - thirteen bytes kept in the pocket.',
              'Hence the encoding is 16B - 3 bytes for 16, a ratio of 16:3 and a saving of 13 bytes = 81.25%.',
            ],
            answer: '16B - 3 bytes for 16: ratio 16:3, saving 13 bytes = 81.25%',
            figures: [{ caption: 'The RLE arithmetic board: sixteen B bytes compress to 16B saving 13 of 16 bytes (81.25%); twelve A bytes compress to 12A at 4:1 saving 75%; and ABABABAB, with no runs, doubles to 16 bytes. Count the cells if you doubt it.', svg: cf72RleSvg() }] },
          { q: 'Decode the run-length string 6A4B. How many bytes went in, how many come out, and what does the decode prove about the method?',
            solution: [
              'Take the string pair by pair: 6A then 4B.',
              'So, 6A writes six A bytes - AAAAAA - and 4B writes four B bytes - BBBB.',
              'Now, count the ledger: 4 bytes in (6, A, 4, B), 10 bytes out (AAAAAABBBB).',
              'And, the decode proves the round trip: run-length encoding is lossless - decode(encode(x)) returns x exactly.',
              'Hence 6A4B expands to AAAAAABBBB - 4 bytes in, 10 bytes out, and not a bit changed on the way.',
            ],
            answer: 'AAAAAABBBB - 4 bytes in, 10 bytes out' },
          { q: 'Price the raw bitmap of an 800 x 600 image at 3 bytes (RGB) per pixel: give the bytes, then both unit readings.',
            solution: [
              'Take the raw-bitmap law: bytes = width x height x bytes per pixel.',
              'So, the pixel count is 800 x 600 = 480,000, and at three bytes a pixel the file is 480,000 x 3 = 1,440,000 bytes.',
              'Now, read it both ways: 1,440,000 / 1,000,000 = 1.44 MB decimal, and 1,440,000 / 1,048,576 = 1.37 MiB binary.',
              'Hence the bitmap is 1,440,000 bytes - 1.44 MB to the decimal megabyte, 1.37 MiB to the binary - and both readings are honest.',
            ],
            answer: '1,440,000 bytes = 1.44 MB decimal = 1.37 MiB binary' },
        ],
      },
      {
        level: 'L3',
        questions: [
          { q: 'The honest failure: run-length encode ABABABAB, price the output, and explain why the method fails exactly here.',
            solution: [
              'Take the file: eight alternating bytes, no two adjacent equal - so every run has length one.',
              'So, the encoder writes a pair for each single byte: 1A 1B 1A 1B 1A 1B 1A 1B.',
              'Now, price it: eight pairs at two bytes each is 16 bytes, against the original 8 - a 2x expansion.',
              'And, the reason is structural: with no runs, every count+symbol pair costs double what the byte it names cost.',
              'Hence ABABABAB encodes to 1A1B1A1B1A1B1A1B - 16 bytes for 8, a 2x expansion - compression is a bet on pattern, never a law.',
            ],
            answer: '1A1B1A1B1A1B1A1B - 16 bytes for 8: a 2x expansion, because with no runs every pair costs double' },
          { q: 'A colleague insists a .docx file cannot be a ZIP because "the extension says document". Describe the experiment that settles the matter, what the first bytes show, and which six extensions share the signature.',
            solution: [
              'Take the colleague\'s claim seriously: the extension is a label, and labels are exactly what this lesson audits.',
              'So, copy report.docx - a copy, never the master - and rename the copy report.zip.',
              'Now, open it: any archive tool lists the package - the content-types part, word/document.xml, media/photo1.png - nothing was converted.',
              'And, the head settles it: the first four bytes are 50 4B 03 04, spelling PK - the ZIP signature, on a file labelled as a document.',
              'Hence the experiment stands: first bytes 50 4B 03 04 (PK), and the 6 office extensions .docx .xlsx .pptx .odt .ods .odp all share it - the label is a door, not the room.',
            ],
            answer: 'rename a copy to .zip and it opens: the head reads 50 4B 03 04 (PK); the 6 extensions .docx .xlsx .pptx .odt .ods .odp all sniff PK',
            figures: [{ caption: 'The office-is-ZIP witness: report.docx whose head reads 50 4B 03 04 (PK), renamed to report.zip and opened in an archive tool that lists the XML parts - same bytes, two contracts.', svg: cf72OfficeSvg() }] },
          { q: 'With known extensions hidden, a mail attachment displays as invoice.pdf. State the full anatomy of the worst-case file - dots, parts, true extension, what launches - and the one-setting countermeasure.',
            solution: [
              'Take the worst case the display admits: the true name could be invoice.pdf.exe.',
              'So, the anatomy: 2 dots, three parts - invoice, pdf, exe - and the true extension is .exe, the part after the final dot.',
              'Now, what launches: the OS obeys the last dot, so an executable program starts - the .pdf in the middle is bait for the eye.',
              'And, the countermeasure is one setting: show file extensions, always - the second dot then displays, and no icon can hide it.',
              'Hence the worst case is invoice.pdf.exe - 2 dots, true extension .exe, an executable launched - defeated by showing extensions (MITRE ATT&CK documents the trick as T1036.007).',
            ],
            answer: 'worst case invoice.pdf.exe - 2 dots, true extension .exe, an executable launches; countermeasure: show extensions',
            figures: [{ caption: 'The double-extension trick, anatomised: the real name invoice.pdf.exe carries 2 dots, the .exe is the hidden truth the OS launches, and with extensions hidden the display shows only invoice.pdf.', svg: cf72DoubleSvg() }] },
          { q: 'Exam-style. Choose and justify the format for each purpose: (a) a photo album delivered on a web gallery; (b) a spreadsheet backup kept for archival. Name the compression class in each case and the clause that decides it.',
            solution: [
              'Take the deciding question to each purpose: must this file come back bit for bit?',
              'So, (a) the album is for eyes - the eye forgives discarded detail, so JPEG (lossy) buys its small size legitimately.',
              'Now, (b) the spreadsheet is data - there is no "almost correct" version of a ledger, so lossless is required: ZIP it, or keep the .xlsx (already a ZIP package).',
              'And, the deciding clauses: lossy means the discarded detail cannot be rebuilt; lossless means every bit returns - and a ZIP that loses bits is simply corrupt.',
              'Hence (a) JPEG, lossy - the eye may forgive, and size wins; (b) ZIP (or the already-ZIP .xlsx), lossless - data must return exactly.',
            ],
            answer: '(a) JPEG, lossy - the eye forgives and size wins; (b) ZIP (or the already-ZIP .xlsx), lossless - a spreadsheet that loses bits is corrupt',
            figures: [{ caption: 'The classification ladder: lossy is licensed when the eye or ear forgives (JPEG for the web album, MP3 for a phone library); lossless is required when every bit must return (ZIP for the spreadsheet backup, and .xlsx is already a ZIP package).', svg: cf72LadderSvg() }] },
        ],
      },
    ] },
  ],
}


/**
 * part-cf73.ts — CS RUN 14 seat cf73 (the MANAGEMENT lesson).
 *
 * Lesson 7.3 'Managing and Protecting Your Digital Space' of Computer
 * Fundamentals chapter 7 'Files and Your Digital Space'. The chapter's
 * closing lesson ties 7.1 (files, folders, the desktop metaphor) and 7.2
 * (formats and extension contracts) into practice: the workspace craft
 * (folder architecture by subject then date, lowercase-hyphen naming,
 * zero-padded versions v01..v10, ISO dates 2026-11-29 that sort as
 * strings), THE STORAGE-UNIT LADDER climbed twice (binary KiB/MiB/GiB/TiB
 * on rungs of 1,024 = 2^10/2^20/2^30/2^40; decimal kB/MB/GB/TB on rungs
 * of 1,000 = 10^3..10^12; the IEC 1998 kibibyte resolution), the
 * marketing witness (1 TB = 10^12/2^30 = 931.32 GiB, gap 92.68 GiB;
 * 500 GB = 465.66 GiB; the gap ladder 2.34/4.63/6.87/9.05 percent),
 * backup and the 3-2-1 rule (3 copies = 1 original + 2 backups, 2 media
 * kinds from the six-kind census, 1 offsite; optical ladder CD 700 MB,
 * DVD 4.7 GB, Blu-ray 25 GB; the honest 3-2-1-1-0 and 4-3-2
 * extensions), the entropy ladder (E = L x log2 N: 8/26 = 37.60,
 * 8/62 = 47.63, 12/26 = 56.41, 16/26 = 75.21, 12/62 = 71.45,
 * 16/62 = 95.27, 20/26 = 94.01 bits; the search spaces 10^4 = 10,000,
 * 62^8 = 218,340,105,584,896, 26^16 and 62^16; NIST SP 800-63B
 * minimum 8, allow 64), encryption and decryption (plaintext, ciphertext,
 * key, the HTTPS padlock, full-disk encryption), the six-member malware
 * census (virus, worm, trojan, ransomware, spyware, adware) and the
 * scanner's watch, and the digital footprint (active vs passive, the
 * four-item hygiene census, the cloud-storage honesty). The deep theory
 * rides the 'Cybersecurity', 'Cryptography', 'Computer Networks' and
 * 'Operating Systems' books on this shelf.
 *
 * Every number printed here is pinned green by v-cf73.ts (66 engine
 * checks ran GREEN before this prose was written; the pin block closes
 * the ring). All figures are self-contained computed SVGs in the house
 * palette; every geometry constant is derived, never eyeballed.
 * Study-never-reproduce: every roster, witness, figure, Illustration,
 * quiz item and exercise is OUR OWN.
 */

/* palette (vivid set; never blue/indigo) — SPEC_CORE */
