import type { Lesson } from '../../../src/data/library/types'

/**
 * hindi — chapter 6 — lesson 6.2 "The Letter and the Nibandh" (SEAT B of the
 * hindi-ch06 authoring swarm; exam-gap lane RUN 61, 2026-12-31; the seat
 * died empty twice on the degraded gateway and the ORCHESTRATOR completed
 * the direct-write per the run-57/58/59/60 ladder, on the RUN-60 bank).
 *
 * The lesson carries the two letter frames (the personal letter's EXACTLY 6
 * parts; the official letter's EXACTLY 8 parts with the vishay line that is
 * the official frame's own) and the nibandh's 3-part architecture with the
 * pinned 60+180+60 = 300 fifths split (the 1-3-1 rule generalized as
 * (n/5)+(3n/5)+(n/5) = n), closed by the 5-row letter-vs-nibandh contrast.
 *
 * Prefix law: every helper and figure function carries the hin6B prefix.
 * Palette: BOOK_FORMAT vivid warm hues only (no blue/indigo, no retired hexes).
 */

/* ------------------------------------------------------------------ */
/* vivid palette + ink (BOOK_FORMAT vivid table — warm hues only)      */
/* ------------------------------------------------------------------ */
const hin6Bc = {
  ink: '#1c1917',
  deep: '#166534',
  green: '#16a34a',
  lime: '#65a30d',
  teal: '#0d9488',
  tealInk: '#0f766e',
  amber: '#d97706',
  orange: '#ea580c',
  red: '#dc2626',
  panel: '#fef3c7',
  panel2: '#ffedd5',
  sep: '#fcd34d',
  faint: '#5eead4',
  white: '#ffffff',
} as const

const hin6Bhalo = `paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"`

/* ------------------------------------------------------------------ */
/* body figure builders (5)                                            */
/* ------------------------------------------------------------------ */

function hin6BLetterSvg(): string {
  return `<svg viewBox="0 0 760 470" role="img" aria-label="The personal letter's six parts laid out on one letter sheet: the sender's address, the date, the salutation, the main content, the closing sentence, and the signature with name, each band labelled with its Hindi name">`
    + `<rect x="8" y="8" width="744" height="454" fill="${hin6Bc.white}" stroke="${hin6Bc.green}" stroke-width="2"/>`
    + `<text x="380" y="38" text-anchor="middle" font-size="18" font-weight="bold" fill="${hin6Bc.deep}" ${hin6Bhalo}>पारिवारिक पत्र — the personal letter, six parts on one sheet</text>`
    + `<text x="380" y="60" text-anchor="middle" font-size="13" fill="${hin6Bc.tealInk}" ${hin6Bhalo}>count the bands: six, always six, top to bottom</text>`
    + `<rect x="150" y="76" width="460" height="52" fill="${hin6Bc.panel}" stroke="${hin6Bc.green}" stroke-width="2" rx="6"/>`
    + `<text x="170" y="98" font-size="14" font-weight="bold" fill="${hin6Bc.deep}" ${hin6Bhalo}>1 — प्रेषक का पता</text>`
    + `<text x="170" y="118" font-size="12" fill="${hin6Bc.ink}" ${hin6Bhalo}>the sender's address — your own roof first</text>`
    + `<rect x="150" y="132" width="460" height="40" fill="${hin6Bc.white}" stroke="${hin6Bc.teal}" stroke-width="2" rx="6"/>`
    + `<text x="170" y="158" font-size="14" font-weight="bold" fill="${hin6Bc.tealInk}" ${hin6Bhalo}>2 — दिनांक — the date the letter was written</text>`
    + `<rect x="150" y="176" width="460" height="40" fill="${hin6Bc.panel2}" stroke="${hin6Bc.amber}" stroke-width="2" rx="6"/>`
    + `<text x="170" y="202" font-size="14" font-weight="bold" fill="${hin6Bc.amber}" ${hin6Bhalo}>3 — संबोधन — आदरणीय / प्यारे</text>`
    + `<rect x="150" y="220" width="460" height="76" fill="${hin6Bc.white}" stroke="${hin6Bc.orange}" stroke-width="2.2" rx="6"/>`
    + `<text x="170" y="246" font-size="14" font-weight="bold" fill="${hin6Bc.orange}" ${hin6Bhalo}>4 — मुख्य सामग्री — the main content</text>`
    + `<text x="170" y="268" font-size="12" fill="${hin6Bc.ink}" ${hin6Bhalo}>हाल-पूछा → मुख्य बात → आग्रह — three moves inside one band</text>`
    + `<text x="170" y="286" font-size="12" fill="${hin6Bc.tealInk}" ${hin6Bhalo}>ask after them, say the thing, make the small request</text>`
    + `<rect x="150" y="300" width="460" height="40" fill="${hin6Bc.white}" stroke="${hin6Bc.teal}" stroke-width="2" rx="6"/>`
    + `<text x="170" y="326" font-size="14" font-weight="bold" fill="${hin6Bc.tealInk}" ${hin6Bhalo}>5 — समापन-वाक्य — the closing sentence</text>`
    + `<rect x="150" y="344" width="460" height="40" fill="${hin6Bc.panel}" stroke="${hin6Bc.green}" stroke-width="2" rx="6"/>`
    + `<text x="170" y="370" font-size="14" font-weight="bold" fill="${hin6Bc.deep}" ${hin6Bhalo}>6 — हस्ताक्षर व नाम — the signature and the name</text>`
    + `<text x="380" y="416" text-anchor="middle" font-size="13" font-weight="bold" fill="${hin6Bc.deep}" ${hin6Bhalo}>छह भाग — six parts, the personal frame is complete</text>`
    + `<text x="380" y="440" text-anchor="middle" font-size="12" fill="${hin6Bc.lime}" ${hin6Bhalo}>no विषय line here — the subject line is NOT part of the personal frame</text>`
    + `</svg>`
}

function hin6BOfficialSvg(): string {
  return `<svg viewBox="0 0 760 520" role="img" aria-label="The official letter's eight parts stacked top to bottom with the vishay subject line highlighted in orange as the part the personal letter lacks: sender address, date, seva mein with designation, vishay, mahodaya salutation, main content, aapka aagyakaari closing, signature and name">`
    + `<rect x="8" y="8" width="744" height="504" fill="${hin6Bc.white}" stroke="${hin6Bc.green}" stroke-width="2"/>`
    + `<text x="380" y="36" text-anchor="middle" font-size="18" font-weight="bold" fill="${hin6Bc.deep}" ${hin6Bhalo}>राजकीय पत्र — the official letter, eight parts</text>`
    + `<text x="380" y="58" text-anchor="middle" font-size="13" fill="${hin6Bc.tealInk}" ${hin6Bhalo}>two parts the personal letter never carries are marked</text>`
    + `<rect x="170" y="72" width="420" height="40" fill="${hin6Bc.panel}" stroke="${hin6Bc.green}" stroke-width="2" rx="6"/>`
    + `<text x="190" y="98" font-size="14" font-weight="bold" fill="${hin6Bc.deep}" ${hin6Bhalo}>1 — प्रेषक का पता — the sender's address</text>`
    + `<rect x="170" y="116" width="420" height="34" fill="${hin6Bc.white}" stroke="${hin6Bc.teal}" stroke-width="2" rx="6"/>`
    + `<text x="190" y="139" font-size="14" font-weight="bold" fill="${hin6Bc.tealInk}" ${hin6Bhalo}>2 — दिनांक — the date</text>`
    + `<rect x="170" y="154" width="420" height="44" fill="${hin6Bc.panel2}" stroke="${hin6Bc.amber}" stroke-width="2.2" rx="6"/>`
    + `<text x="190" y="178" font-size="14" font-weight="bold" fill="${hin6Bc.amber}" ${hin6Bhalo}>3 — सेवा में + पदनाम</text>`
    + `<text x="190" y="192" font-size="11" fill="${hin6Bc.ink}" ${hin6Bhalo}>the official door-knock: seva mein, then the post held</text>`
    + `<rect x="170" y="202" width="420" height="56" fill="${hin6Bc.white}" stroke="${hin6Bc.orange}" stroke-width="3" rx="6"/>`
    + `<text x="190" y="226" font-size="15" font-weight="bold" fill="${hin6Bc.orange}" ${hin6Bhalo}>4 — विषय — the subject line</text>`
    + `<text x="190" y="248" font-size="12" font-weight="bold" fill="${hin6Bc.orange}" ${hin6Bhalo}>THE PART THE PERSONAL FRAME LACKS</text>`
    + `<rect x="170" y="262" width="420" height="40" fill="${hin6Bc.white}" stroke="${hin6Bc.teal}" stroke-width="2" rx="6"/>`
    + `<text x="190" y="288" font-size="14" font-weight="bold" fill="${hin6Bc.tealInk}" ${hin6Bhalo}>5 — संबोधन — महोदय / महोदया</text>`
    + `<rect x="170" y="306" width="420" height="56" fill="${hin6Bc.panel}" stroke="${hin6Bc.green}" stroke-width="2" rx="6"/>`
    + `<text x="190" y="330" font-size="14" font-weight="bold" fill="${hin6Bc.deep}" ${hin6Bhalo}>6 — मुख्य सामग्री — the main content</text>`
    + `<text x="190" y="350" font-size="11" fill="${hin6Bc.ink}" ${hin6Bhalo}>short, plain, one request, no greetings banquet</text>`
    + `<rect x="170" y="366" width="420" height="44" fill="${hin6Bc.panel2}" stroke="${hin6Bc.amber}" stroke-width="2" rx="6"/>`
    + `<text x="190" y="390" font-size="14" font-weight="bold" fill="${hin6Bc.amber}" ${hin6Bhalo}>7 — समापन — आपका आज्ञाकारी</text>`
    + `<text x="190" y="404" font-size="11" fill="${hin6Bc.ink}" ${hin6Bhalo}>the obedient closing the official register expects</text>`
    + `<rect x="170" y="414" width="420" height="40" fill="${hin6Bc.white}" stroke="${hin6Bc.teal}" stroke-width="2" rx="6"/>`
    + `<text x="190" y="440" font-size="14" font-weight="bold" fill="${hin6Bc.tealInk}" ${hin6Bhalo}>8 — हस्ताक्षर व नाम — signature and name</text>`
    + `<text x="380" y="484" text-anchor="middle" font-size="13" font-weight="bold" fill="${hin6Bc.deep}" ${hin6Bhalo}>आठ भाग — eight parts: the vishay line is the official frame's own</text>`
    + `</svg>`
}

function hin6BNibandhSvg(): string {
  return `<svg viewBox="0 0 760 400" role="img" aria-label="The nibandh's three-part architecture drawn as three stacked blocks sized sixty, one hundred eighty and sixty words over a three hundred word ruler, with the one-fifth three-fifths one-fifth split labelled on each block">`
    + `<rect x="8" y="8" width="744" height="384" fill="${hin6Bc.white}" stroke="${hin6Bc.green}" stroke-width="2"/>`
    + `<text x="380" y="38" text-anchor="middle" font-size="18" font-weight="bold" fill="${hin6Bc.deep}" ${hin6Bhalo}>निबंध की तीन मंज़िल — the nibandh, three parts, 300 words</text>`
    + `<rect x="240" y="66" width="280" height="46" fill="${hin6Bc.panel}" stroke="${hin6Bc.green}" stroke-width="2.4" rx="6"/>`
    + `<text x="380" y="86" text-anchor="middle" font-size="15" font-weight="bold" fill="${hin6Bc.deep}" ${hin6Bhalo}>भूमिका — 60 words</text>`
    + `<text x="380" y="104" text-anchor="middle" font-size="12" fill="${hin6Bc.ink}" ${hin6Bhalo}>the doorway — one fifth of the house</text>`
    + `<rect x="240" y="116" width="280" height="130" fill="${hin6Bc.panel2}" stroke="${hin6Bc.orange}" stroke-width="2.6" rx="6"/>`
    + `<text x="380" y="146" text-anchor="middle" font-size="16" font-weight="bold" fill="${hin6Bc.orange}" ${hin6Bhalo}>विषय-विस्तार — 180 words</text>`
    + `<text x="380" y="170" text-anchor="middle" font-size="13" fill="${hin6Bc.ink}" ${hin6Bhalo}>the wide floor — three fifths of the house</text>`
    + `<text x="380" y="192" text-anchor="middle" font-size="12" fill="${hin6Bc.tealInk}" ${hin6Bhalo}>two or three thoughts, each grown with one example</text>`
    + `<text x="380" y="214" text-anchor="middle" font-size="12" fill="${hin6Bc.tealInk}" ${hin6Bhalo}>this is where the marks live</text>`
    + `<rect x="240" y="250" width="280" height="46" fill="${hin6Bc.panel}" stroke="${hin6Bc.green}" stroke-width="2.4" rx="6"/>`
    + `<text x="380" y="270" text-anchor="middle" font-size="15" font-weight="bold" fill="${hin6Bc.deep}" ${hin6Bhalo}>उपसंहार — 60 words</text>`
    + `<text x="380" y="288" text-anchor="middle" font-size="12" fill="${hin6Bc.ink}" ${hin6Bhalo}>the landing — one fifth again</text>`
    + `<line x1="120" y1="316" x2="640" y2="316" stroke="${hin6Bc.sep}" stroke-width="6"/>`
    + `<text x="120" y="338" font-size="12" fill="${hin6Bc.amber}" ${hin6Bhalo}>0</text>`
    + `<text x="368" y="338" font-size="12" fill="${hin6Bc.amber}" ${hin6Bhalo}>150</text>`
    + `<text x="620" y="338" font-size="12" fill="${hin6Bc.amber}" ${hin6Bhalo}>300</text>`
    + `<text x="380" y="366" text-anchor="middle" font-size="14" font-weight="bold" fill="${hin6Bc.deep}" ${hin6Bhalo}>60 + 180 + 60 = 300 — एक-पाँचवाँ, तीन-पाँचवाँ, एक-पाँचवाँ</text>`
    + `</svg>`
}

function hin6BFifthsSvg(): string {
  return `<svg viewBox="0 0 760 330" role="img" aria-label="The one-three-one fifths split generalized on five bars for one hundred, one hundred fifty, two hundred, three hundred and five hundred words, each bar split into n-fifths, three n-fifths and n-fifths with the three counts printed">`
    + `<rect x="8" y="8" width="744" height="314" fill="${hin6Bc.white}" stroke="${hin6Bc.green}" stroke-width="2"/>`
    + `<text x="380" y="38" text-anchor="middle" font-size="18" font-weight="bold" fill="${hin6Bc.deep}" ${hin6Bhalo}>पाँचवें का नियम — the fifths rule at every size</text>`
    + `<text x="380" y="60" text-anchor="middle" font-size="13" fill="${hin6Bc.tealInk}" ${hin6Bhalo}>five sizes, one law: (n/5) + (3n/5) + (n/5) = n</text>`
    + (() => {
      const sizes: Array<[string, number, string]> = [['100', 100, '20 + 60 + 20'], ['150', 150, '30 + 90 + 30'], ['200', 200, '40 + 120 + 40'], ['300', 300, '60 + 180 + 60'], ['500', 500, '100 + 300 + 100']]
      let y = 80
      let out = ''
      for (const [label, n, split] of sizes) {
        const fifth = n / 5
        const w1 = 80
        const w2 = 240
        out += `<text x="60" y="${y + 18}" text-anchor="end" font-size="13" font-weight="bold" fill="${hin6Bc.ink}" ${hin6Bhalo}>${label}</text>`
        out += `<rect x="80" y="${y}" width="${w1}" height="30" fill="${hin6Bc.panel}" stroke="${hin6Bc.green}" stroke-width="2"/>`
        out += `<text x="${80 + w1 / 2}" y="${y + 20}" text-anchor="middle" font-size="11" fill="${hin6Bc.deep}" ${hin6Bhalo}>${fifth}</text>`
        out += `<rect x="${80 + w1}" y="${y}" width="${w2}" height="30" fill="${hin6Bc.panel2}" stroke="${hin6Bc.orange}" stroke-width="2"/>`
        out += `<text x="${80 + w1 + w2 / 2}" y="${y + 20}" text-anchor="middle" font-size="11" fill="${hin6Bc.orange}" ${hin6Bhalo}>${3 * fifth}</text>`
        out += `<rect x="${80 + w1 + w2}" y="${y}" width="${w1}" height="30" fill="${hin6Bc.panel}" stroke="${hin6Bc.green}" stroke-width="2"/>`
        out += `<text x="${80 + w1 + w2 + w1 / 2}" y="${y + 20}" text-anchor="middle" font-size="11" fill="${hin6Bc.deep}" ${hin6Bhalo}>${fifth}</text>`
        out += `<text x="${500}" y="${y + 20}" font-size="12" fill="${hin6Bc.tealInk}" ${hin6Bhalo}>= ${n} words — ${split}</text>`
        y += 44
      }
      return out
    })()
    + `<text x="380" y="308" text-anchor="middle" font-size="13" font-weight="bold" fill="${hin6Bc.deep}" ${hin6Bhalo}>the ends hold one fifth each at EVERY size — the law never bends</text>`
    + `</svg>`
}

function hin6BContrastSvg(): string {
  return `<svg viewBox="0 0 760 380" role="img" aria-label="The letter and the nibandh side by side on five contrast rows: audience, order, length, closing and register, with the letter column and the nibandh column each answered row by row">`
    + `<rect x="8" y="8" width="744" height="364" fill="${hin6Bc.white}" stroke="${hin6Bc.green}" stroke-width="2"/>`
    + `<text x="380" y="38" text-anchor="middle" font-size="18" font-weight="bold" fill="${hin6Bc.deep}" ${hin6Bhalo}>पत्र बनाम निबंध — letter versus nibandh, five rows</text>`
    + `<rect x="60" y="60" width="300" height="36" fill="${hin6Bc.panel}" stroke="${hin6Bc.green}" stroke-width="2" rx="6"/>`
    + `<text x="210" y="84" text-anchor="middle" font-size="14" font-weight="bold" fill="${hin6Bc.deep}" ${hin6Bhalo}>पत्र — the letter</text>`
    + `<rect x="400" y="60" width="300" height="36" fill="${hin6Bc.panel2}" stroke="${hin6Bc.orange}" stroke-width="2" rx="6"/>`
    + `<text x="550" y="84" text-anchor="middle" font-size="14" font-weight="bold" fill="${hin6Bc.orange}" ${hin6Bhalo}>निबंध — the nibandh</text>`
    + (() => {
      const rows: Array<[string, string, string]> = [
        ['audience', 'one known reader', 'many unknown readers'],
        ['order', 'the six or eight part frame', 'the three part architecture'],
        ['length', 'short — the paper is small', 'the set word budget rules'],
        ['closing', 'समापन-वाक्य or आज्ञाकारी', 'उपसंहार — the landing'],
        ['register', 'warm, home words', 'formal, public words'],
      ]
      let y = 104
      let out = ''
      for (const [dim, letter, nibandh] of rows) {
        out += `<rect x="60" y="${y}" width="640" height="44" fill="${hin6Bc.white}" stroke="${hin6Bc.sep}" stroke-width="1.6"/>`
        out += `<text x="80" y="${y + 28}" font-size="13" font-weight="bold" fill="${hin6Bc.amber}" ${hin6Bhalo}>${dim}</text>`
        out += `<text x="210" y="${y + 28}" text-anchor="middle" font-size="12" fill="${hin6Bc.ink}" ${hin6Bhalo}>${letter}</text>`
        out += `<text x="550" y="${y + 28}" text-anchor="middle" font-size="12" fill="${hin6Bc.ink}" ${hin6Bhalo}>${nibandh}</text>`
        y += 46
      }
      return out
    })()
    + `<text x="380" y="356" text-anchor="middle" font-size="12" fill="${hin6Bc.lime}" ${hin6Bhalo}>same pen, two different rooms — pick the room before you write</text>`
    + `</svg>`
}

function hin6BFrameMiniSvg(): string {
  return `<svg viewBox="0 0 420 200" role="img" aria-label="A mini strip of the personal letter's six parts as six small numbered bands, the vishay slot left empty to show the personal frame carries no subject line">`
    + `<rect x="6" y="6" width="408" height="188" fill="${hin6Bc.white}" stroke="${hin6Bc.green}" stroke-width="1.8"/>`
    + (() => {
      const bands: Array<[string, string]> = [['1', 'प्रेषक का पता'], ['2', 'दिनांक'], ['3', 'संबोधन'], ['4', 'मुख्य सामग्री'], ['5', 'समापन-वाक्य'], ['6', 'हस्ताक्षर व नाम']]
      let y = 18
      let out = ''
      for (const [n, name] of bands) {
        out += `<rect x="20" y="${y}" width="380" height="20" fill="${hin6Bc.panel}" stroke="${hin6Bc.green}" stroke-width="1.4"/>`
        out += `<text x="30" y="${y + 15}" font-size="11" font-weight="bold" fill="${hin6Bc.deep}" ${hin6Bhalo}>${n}</text>`
        out += `<text x="230" y="${y + 15}" text-anchor="middle" font-size="11" fill="${hin6Bc.ink}" ${hin6Bhalo}>${name}</text>`
        y += 24
      }
      return out
    })()
    + `<text x="210" y="184" text-anchor="middle" font-size="10" fill="${hin6Bc.tealInk}" ${hin6Bhalo}>six bands, no विषय slot</text>`
    + `</svg>`
}

function hin6BOrderMiniSvg(): string {
  return `<svg viewBox="0 0 420 170" role="img" aria-label="The main content band's three-move walk as three chained boxes: haal-poochha the greeting ask, mukhya baat the real matter, aagrah the small request, joined by arrows">`
    + `<rect x="6" y="6" width="408" height="158" fill="${hin6Bc.white}" stroke="${hin6Bc.teal}" stroke-width="1.8"/>`
    + `<rect x="20" y="40" width="110" height="66" fill="${hin6Bc.panel}" stroke="${hin6Bc.green}" stroke-width="2" rx="8"/>`
    + `<text x="75" y="68" text-anchor="middle" font-size="13" font-weight="bold" fill="${hin6Bc.deep}" ${hin6Bhalo}>हाल-पूछा</text>`
    + `<text x="75" y="90" text-anchor="middle" font-size="10" fill="${hin6Bc.ink}" ${hin6Bhalo}>the warm ask</text>`
    + `<defs><marker id="hin6BarrowO" markerWidth="10" markerHeight="10" refX="8" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6" fill="none" stroke="${hin6Bc.amber}" stroke-width="1.8"/></marker></defs>`
    + `<line x1="132" y1="73" x2="152" y2="73" stroke="${hin6Bc.amber}" stroke-width="2.2" marker-end="url(#hin6BarrowO)"/>`
    + `<rect x="155" y="40" width="110" height="66" fill="${hin6Bc.panel2}" stroke="${hin6Bc.orange}" stroke-width="2" rx="8"/>`
    + `<text x="210" y="68" text-anchor="middle" font-size="13" font-weight="bold" fill="${hin6Bc.orange}" ${hin6Bhalo}>मुख्य बात</text>`
    + `<text x="210" y="90" text-anchor="middle" font-size="10" fill="${hin6Bc.ink}" ${hin6Bhalo}>the real matter</text>`
    + `<line x1="267" y1="73" x2="287" y2="73" stroke="${hin6Bc.amber}" stroke-width="2.2" marker-end="url(#hin6BarrowO)"/>`
    + `<rect x="290" y="40" width="110" height="66" fill="${hin6Bc.panel}" stroke="${hin6Bc.green}" stroke-width="2" rx="8"/>`
    + `<text x="345" y="68" text-anchor="middle" font-size="13" font-weight="bold" fill="${hin6Bc.deep}" ${hin6Bhalo}>आग्रह</text>`
    + `<text x="345" y="90" text-anchor="middle" font-size="10" fill="${hin6Bc.ink}" ${hin6Bhalo}>the small request</text>`
    + `<text x="210" y="140" text-anchor="middle" font-size="12" font-weight="bold" fill="${hin6Bc.tealInk}" ${hin6Bhalo}>three moves, one band — never skip the ask first</text>`
    + `</svg>`
}

function hin6BScaleMiniSvg(): string {
  return `<svg viewBox="0 0 420 170" role="img" aria-label="The three hundred word nibandh split shown as a balanced scale: one fifth sixty on the left pan, three fifths one hundred eighty in the middle pan, one fifth sixty on the right pan, the beam labelled three hundred">`
    + `<rect x="6" y="6" width="408" height="158" fill="${hin6Bc.white}" stroke="${hin6Bc.amber}" stroke-width="1.8"/>`
    + `<line x1="60" y1="60" x2="360" y2="60" stroke="${hin6Bc.sep}" stroke-width="5"/>`
    + `<rect x="76" y="80" width="70" height="40" fill="${hin6Bc.panel}" stroke="${hin6Bc.green}" stroke-width="2"/>`
    + `<text x="111" y="106" text-anchor="middle" font-size="12" font-weight="bold" fill="${hin6Bc.deep}" ${hin6Bhalo}>60</text>`
    + `<rect x="175" y="80" width="70" height="40" fill="${hin6Bc.panel2}" stroke="${hin6Bc.orange}" stroke-width="2"/>`
    + `<text x="210" y="106" text-anchor="middle" font-size="12" font-weight="bold" fill="${hin6Bc.orange}" ${hin6Bhalo}>180</text>`
    + `<rect x="274" y="80" width="70" height="40" fill="${hin6Bc.panel}" stroke="${hin6Bc.green}" stroke-width="2"/>`
    + `<text x="309" y="106" text-anchor="middle" font-size="12" font-weight="bold" fill="${hin6Bc.deep}" ${hin6Bhalo}>60</text>`
    + `<text x="210" y="46" text-anchor="middle" font-size="12" fill="${hin6Bc.tealInk}" ${hin6Bhalo}>one fifth — three fifths — one fifth</text>`
    + `<text x="210" y="146" text-anchor="middle" font-size="13" font-weight="bold" fill="${hin6Bc.deep}" ${hin6Bhalo}>60 + 180 + 60 = 300 — the scale always balances</text>`
    + `</svg>`
}

/* ------------------------------------------------------------------ */
/* the lesson                                                          */
/* ------------------------------------------------------------------ */

export const lessonHin602: Lesson = {
  id: 'hin-letter-nibandh',
  number: '6.2',
  title: 'The Letter and the Nibandh',
  prerequisites: ['hin-reading-ladder'],
  sources: ['hin-ch06-ground'],
  concepts: ['the personal letter frame', 'the official letter frame', 'विषय the subject line', 'the nibandh architecture', 'the 1-3-1 fifths split', 'the letter-vs-nibandh contrast'],
  objectives: [
    'You can lay out the personal letter’s six parts in order, from प्रेषक का पता to हस्ताक्षर व नाम.',
    'You can lay out the official letter’s eight parts and name the two it adds — सेवा में + पदनाम and विषय.',
    'You can split any nibandh’s word budget by the 1-3-1 fifths rule and check it with (n/5) + (3n/5) + (n/5) = n.',
    'You can answer the five contrast rows — audience, order, length, closing, register — for a letter and a nibandh.',
    'You can write a short composed letter and a short composed nibandh opening in the right register, exam-style.',
  ],
  blocks: [
    { kind: 'heading', text: 'Two Rooms, One Pen' },
    { kind: 'para', text: 'Here is the door to this lesson, and here is the skill: writing in TWO rooms. Room one is the letter — a note that travels from one person to one person. Room two is the nibandh — an essay that stands on a stage and speaks to a whole hall. Same pen. Same language. Different rooms, different rules. You already climb the reading ladder of 6.1. Today you pick up the pen for the first time, and we give you the furniture of both rooms.' },
    { kind: 'para', text: 'Think of it like your own house. A letter is a whisper across a dinner table — small, warm, aimed at one pair of ears. A nibandh is the school announcement — loud, tidy, shaped for everyone. Can you whisper and announce with the same voice? Yes — but never at the same moment. The whole craft of this lesson is knowing WHICH room you are in BEFORE the first word lands on the page.' },
    { kind: 'para', text: 'The exam room cares about this skill more than almost any other. The boards ask for a letter of about 100 words. The competitive papers ask for the essay craft. Both give marks for SHAPE — the right parts in the right order — before they even read your sentences closely. So we learn the shapes first, the frames, and the frames are countable. Six parts for the personal letter. Eight for the official. Three for the nibandh. Count them like steps on your ladder.' },
    { kind: 'figure', caption: 'The lesson’s two rooms — the letter frame and the nibandh architecture, joined by one pen; the frame you pick decides every line that follows.', svg: hin6BLetterSvg() },
    { kind: 'heading', text: 'The Personal Letter — Six Parts' },
    { kind: 'para', text: 'Start with the room you already know. A personal letter is the one you write to your grandmother, your cousin, your friend who moved cities. In Hindi it has a name with two faces: पत्र (patra — the letter), and the home word चिट्ठी (chitthi — the same letter, warmer, in kitchen language). Both are the same object. The frame we teach here is the पारिवारिक पत्र — the family letter — and its frame carries EXACTLY six parts. Not five. Not seven. Six, and the order never shuffles.' },
    { kind: 'para', text: 'Why does a frame matter so much? Because the frame is the letter’s skeleton, and the skeleton carries the warmth, not fights it. When your grandmother opens your letter, her eye walks the page from top to bottom — your address first, so she knows who is speaking. Then the date, so she knows which day you were thinking of her. Then the greeting. Then the heart of the letter. Then the closing line. Then your name. Six stops on a small journey, and every stop has a job.' },
    { kind: 'table', caption: 'The personal letter frame — EXACTLY six parts, in order; the third part’s two faces and the fourth part’s three moves are priced below.', head: ['the part', 'what it does'], rows: [
      ['प्रेषक का पता', 'the sender’s address — the roof the letter is written under; it sits at the very top, and it also gives the reply somewhere to fly'],
      ['दिनांक', 'the date — the day the pen moved; a letter without a date is a photograph without a frame'],
      ['संबोधन (आदरणीय / प्यारे)', 'the greeting — आदरणीय (aadarneeya) for the respected elders, प्यारे (pyaare) for the dear and the young'],
      ['मुख्य सामग्री (हाल-पूछा -> मुख्य बात -> आग्रह)', 'the main content — three moves inside one band: the warm ask, the real matter, the small request'],
      ['समापन-वाक्य', 'the closing sentence — the hand on the door, one kind line before you go'],
      ['हस्ताक्षर व नाम', 'the signature and the name — the letter’s own name-tag, at the bottom left'],
    ] },
    { kind: 'para', text: 'Now look closely at part three, संबोधन, because it has two faces and the exam loves this question. आदरणीय is the respectful face — you use it for grandparents, teachers, any elder you address with folded hands. प्यारे is the loving face — for the cousin you grew up with, the friend you share snacks with. Pick the wrong face and the letter still works, the way a coat still buttons on the wrong hook. But the right face makes the whole letter feel fit. Ask yourself one tiny question before you write it: would I touch this person’s feet, or would I run to them?' },
    { kind: 'para', text: 'Part four is the biggest band, मुख्य सामग्री, and it walks three moves in a fixed order. Move one: हाल-पूछा (haal-poochha) — the warm ask. You ask after their health, their rain, their new calf, their exam. Move two: मुख्य बात (mukhya baat) — the real matter, the thing you actually sat down to say. Move three: आग्रह (aagrah) — the small request, gently made. Skipping the warm ask is the classic beginner mistake; it is like starting a phone call with your demand before you even say hello. The ask is not decoration. It is the handshake.' },
    { kind: 'example', title: 'Walk the six parts through a composed family letter', steps: [
      'Sol. — A composed drill example, six parts named as the pen passes each one.',
      'Now, — part 1, प्रेषक का पता: छात्रावास, जवाहर विद्यालय, नैनीताल — the hostel roof where the pen sits.',
      'Then, — part 2, दिनांक: 20 दिसंबर 2026 — the day the letter is written.',
      'So, — part 3, संबोधन: प्यारे नाना जी — the loving face, because grandmother’s husband is still family-warm.',
      'Then, — part 4, मुख्य सामग्री: हाल-पूछा (आपकी तबीयत अब कैसी है?) -> मुख्य बात (मैं गणित में सातवें स्थान पर आया हूँ) -> आग्रह (कृपया अपनी सेहत का ध्यान रखिए) — the three moves, in order.',
      'So, — part 5, समापन-वाक्य: नानी जी को मेरा प्रणाम कहिएगा — the hand on the door.',
      'Hence, — part 6, हस्ताक्षर व नाम: आपका पोता, मोहन — the name-tag, and the frame is complete.',
    ], answer: 'six parts in order: address, date, greeting, the three-move content, the closing line, the signature', figures: [{ caption: 'The three-move walk inside the main content band — the warm ask, the real matter, the small request.', svg: hin6BOrderMiniSvg() }] },
    { kind: 'callout', tone: 'definition', title: 'The personal letter frame, defined once', text: 'पारिवारिक पत्र की छह भागों की रूपरेखा (the personal letter’s six-part frame) is said to be the fixed order: प्रेषक का पता, दिनांक, संबोधन, मुख्य सामग्री, समापन-वाक्य, हस्ताक्षर व नाम — six parts, no विषय line, the content band walking हाल-पूछा -> मुख्य बात -> आग्रह. In five-year-old words: it is the six stops your grandmother’s eye makes on the page, always in the same order, like bedtime always ends with the same goodnight.' },
    { kind: 'heading', text: 'The Official Letter — Eight Parts and the विषय Line' },
    { kind: 'para', text: 'Now the second room, and it has a stricter doorman. The official letter — राजकीय पत्र (raajkeeya patra) or औपचारिक पत्र (aupachaarik patra) — is the letter you write to a principal, an office, a department, a headmaster you have never met. The room is public. The voice drops its warmth and picks up its uniform. And the frame GROWS: from six parts to EXACTLY eight. The two new parts are the lesson’s favourite question, so we price them carefully.' },
    { kind: 'para', text: 'New part one: सेवा में + पदनाम (seva mein — "in service of", followed by the post the reader holds). The personal letter greets a person. The official letter knocks on a DESK — सेवा में, प्रधानाचार्य महोदय — "in service of, the respected principal". You are not addressing a friend; you are addressing the chair. That is why the official frame never opens with प्यारे. The desk has no nickname.' },
    { kind: 'para', text: 'New part two — the bigger one: विषय (vishay — the subject line). One line, placed before the salutation, that states the letter’s business in a handful of words. It is the envelope’s label carried inside the letter. The personal letter never carries it, because a grandmother does not need a filing system — she reads everything twice. An office lives on hundreds of letters a day, and the विषय line is how each one finds its drawer. THIS is the part the personal frame lacks, and every board paper that tests the official letter tests exactly this line.' },
    { kind: 'table', caption: 'The official letter frame — EXACTLY eight parts, in order; the two the personal frame lacks are the सेवा में + पदनाम knock and the विषय line.', head: ['the part', 'what it does'], rows: [
      ['प्रेषक का पता', 'the sender’s address — still your roof, still at the top'],
      ['दिनांक', 'the date — offices file by it; without it your letter fell out of time'],
      ['सेवा में + पदनाम', 'the receiver line — सेवा में, then the post held; the knock on the desk'],
      ['विषय', 'the subject line — the letter’s business in one line; THE part the personal frame lacks'],
      ['संबोधन (महोदय / महोदया)', 'the salutation — महोदय (mahodaya) for the respected sir, महोदया (mahodaya) for the respected madam'],
      ['मुख्य सामग्री', 'the main content — short, plain, one request; no greetings banquet'],
      ['समापन (आपका आज्ञाकारी)', 'the closing — आपका आज्ञाकारी (aapka aagyaakaaree — your obedient), the official register’s sign-off'],
      ['हस्ताक्षर व नाम', 'the signature and the name — and often the designation written under it'],
    ] },
    { kind: 'figure', caption: 'The official frame’s eight parts with the विषय line highlighted — the subject line is the official frame’s own, the personal letter never carries it.', svg: hin6BOfficialSvg() },
    { kind: 'para', text: 'Walk a composed official letter once, slowly, counting parts. A student writes to the principal for three days’ leave. Part 1, the address: छात्रावास, जवाहर विद्यालय. Part 2, the date. Part 3, the knock: सेवा में, प्रधानाचार्य महोदय, जवाहर विद्यालय. Part 4, the विषय line: विषय — तीन दिन के अवकाष हेतु प्रार्थना. Part 5, the salutation: महोदय. Part 6, the content, three plain sentences: why, how long, what promise. Part 7, the closing: आपका आज्ञाकारी. Part 8, the name. Eight stops, none skipped, and the desk’s drawer opens on the first try — because the विषय line told it which drawer.' },
    { kind: 'para', text: 'Say the विषय line’s craft in one breath: name the THING, not the feeling. A good विषय line is a label, and a label has no please, no story, no weather. विषय — तीन दिन के अवकाष हेतु प्रार्थना says everything a drawer needs. It never says मुझे छुट्टी चाहिए क्योंकि घर पर लड़की की शादी है — that story belongs in the content band, politely told. The label routes; the letter persuades. Keep the two jobs apart and the whole letter stays tidy.' },
    { kind: 'para', text: 'And hear the सेवा में line’s music once more, because register hides inside small words. The personal letter opens with the reader’s name and a warm face. The official letter opens with the reader’s POST — प्रधानाचार्य महोदय, पुस्तकालयाध्यक्ष महोदय — because the desk outlives the person sitting at it. Write to the post, and your letter stays correct even when the officer changes. That is not coldness. That is what a public room needs to work: the chair matters, the name-day mood does not.' },
    { kind: 'callout', tone: 'warn', title: 'The two frame-mixing traps', text: 'Trap one: putting a विषय line in a letter to your grandmother. It reads like a tax notice delivered at dinner. Trap two is the opposite and it costs exam marks: forgetting the विषय line in the official letter. The examiner’s pencil hovers exactly there. If you write the seven other parts perfectly and drop the subject line, the frame is incomplete — seven of eight is a broken frame, the way a chair with three legs is not a wobbly chair but a fallen one.' },
    { kind: 'heading', text: 'The Nibandh — Three Parts and the Fifths Rule' },
    { kind: 'para', text: 'The third room is the biggest: निबंध (nibandh — the essay), the form the whole hall hears. A nibandh is not a longer letter. It is a different BUILDING — and its building has EXACTLY three parts: भूमिका (bhoomika — the introduction), विषय-विस्तार (vishay-vistaar — the body, the expansion of the subject), उपसंहार (upsanhaahr — the conclusion). Three parts. Learn them as a walk: the doorway, the wide floor, the landing. You enter through the doorway, you live on the floor, you leave by the landing.' },
    { kind: 'para', text: 'Each part also owns a share of the words, and the share is pinned arithmetic, not a guess. Take the classic 300-word nibandh. The भूमिका carries 60 words. The विषय-विस्तार carries 180. The उपसंहार carries 60 again. Sixty plus one-eighty plus sixty: 60 + 180 + 60 = 300. Look at the shape of that split: one fifth at the front, three fifths in the middle, one fifth at the end. We call it the 1-3-1 fifths split, and once you can count fifths, you can size ANY nibandh.' },
    { kind: 'formula', name: 'The 1-3-1 fifths rule', latex: '\\frac{n}{5} + \\frac{3n}{5} + \\frac{n}{5} = n', note: 'the introduction and the conclusion hold one fifth each, the body holds three fifths — at 300 words that is 60 + 180 + 60, and the law holds at every size the drill runs' },
    { kind: 'derivation', title: 'The fifths arithmetic — why 300 words split 60, 180, 60', statement: 'One fifth, three fifths, one fifth — the whole budget priced, nothing left over.', steps: [
      { label: 'Sol', explanation: 'Sol. — The 300-word nibandh’s budget, split by fifths.' },
      { label: 'Now,', explanation: 'Now, — one fifth of 300: 300 ÷ 5 = 60 — the भूमिका gets 60 words.' },
      { label: 'Then,', explanation: 'Then, — three fifths of 300: 3 × 60 = 180 — the विषय-विस्तार gets 180 words.' },
      { label: 'So,', explanation: 'So, — the उपसंहार again holds one fifth: 60 words.' },
      { label: 'Then,', explanation: 'Then, — check the sum: 60 + 180 + 60 = 300 — nothing left over, nothing borrowed.' },
      { label: 'Hence,', explanation: 'Hence, — the 1-3-1 split prices the whole nibandh: doorway 60, floor 180, landing 60.' },
    ], result: '60 + 180 + 60 = 300 — one fifth, three fifths, one fifth' },
    { kind: 'para', text: 'Does the rule bend at other sizes? Check it yourself, size by size. At 100 words: 20 + 60 + 20. At 150: 30 + 90 + 30. At 200: 40 + 120 + 40. At 500: 100 + 300 + 100. Every size passes the same test — the two ends hold one fifth each, the floor holds three fifths, and the sum lands exactly on the budget. That is what makes it a LAW and not a tip: (n/5) + (3n/5) + (n/5) = n, every time, with nothing left over. The figure below runs all five sizes so you can see the law hold at a glance.' },
    { kind: 'figure', caption: 'The fifths rule at five sizes — 100, 150, 200, 300 and 500 words, each bar split one-fifth, three-fifths, one-fifth with the counts printed; the law never bends.', svg: hin6BFifthsSvg() },
    { kind: 'para', text: 'And what does each part actually DO, beyond carrying its fifth of the words? The भूमिका opens the door with one clear step: name the subject, wake the reader’s interest, promise the walk — nothing more. The विषय-विस्तार is the floor you live on: two or three thoughts, each given room to breathe, each grown with one small example. The उपसंहार is the landing: gather the thoughts, say the one sentence you want remembered, stop. A nibandh that ends without an उपसंहार is a house without a front door — everyone inside, no way out.' },
    { kind: 'para', text: 'The उपसंहार deserves one secret of its own, because beginners waste it twice over. Waste one: repeating the whole essay in tiny pieces — the landing crowded with furniture. Waste two: announcing a NEW thought nobody met on the floor — a door that opens onto a room the house never had. The lawful landing does neither. It gathers what the floor already grew and hands back ONE sentence to carry home. If your reader can say that sentence at dinner, your उपसंहार worked. If they cannot, no amount of the 60-word budget will fix it.' },
    { kind: 'para', text: 'The विषय-विस्तार hides one more small tool: the ORDER of its thoughts. Put the strongest thought first, the second-strongest last, and let the middle carry the steady work — the hall remembers what came first and what came last. Then spend the example money where it pays: each thought gets ONE small example, concrete and homely — the mango tree, the bus that came late, the grandmother’s remedy. Two thoughts with two examples beat five thoughts with none. The 180-word floor is small on purpose; furnished well, it feels like a palace.' },
    { kind: 'callout', tone: 'insight', title: 'The budget is a kindness, not a cage', text: 'Beginners fear the word budget. Flip it. The budget does the worrying FOR you: if the floor holds 180 words, you know exactly how many thoughts fit — two, maybe three — and you stop trying to cram ten. The 1-3-1 rule turns "write an essay" into "fill one doorway, one floor, one landing". Small rooms are easy to furnish. That is the whole trick.' },
    { kind: 'heading', text: 'Letter versus Nibandh — Five Rows' },
    { kind: 'para', text: 'Now stand the two rooms side by side, because the exam loves this comparison and the comparison teaches the craft best. Five rows decide everything: WHO reads it, WHAT order it follows, HOW long it runs, HOW it closes, and WHICH words it wears. A letter whispers to one known reader; a nibandh addresses a hall of strangers. The letter follows its six or eight part frame; the nibandh builds doorway-floor-landing. The letter stays short; the nibandh lives on its word budget. The letter closes with a kind line or the obedient sign-off; the nibandh closes on its उपसंहार. The letter wears home words; the nibandh wears public words.' },
    { kind: 'table', caption: 'The five-row contrast — letter versus nibandh on audience, order, length, closing and register; the same pen serving two rooms.', head: ['the row', 'पत्र — the letter', 'निबंध — the nibandh'], rows: [
      ['audience', 'one known reader — grandmother, cousin, friend', 'many unknown readers — the examiner, the hall'],
      ['order', 'the six-part personal frame or the eight-part official frame', 'the three-part architecture — भूमिका, विषय-विस्तार, उपसंहार'],
      ['length', 'short — about 100 words in the boards’ drill', 'the set word budget rules — 300 words splits 60/180/60'],
      ['closing', 'समापन-वाक्य at home; आपका आज्ञाकारी at the desk', 'उपसंहार — the landing every nibandh must have'],
      ['register', 'warm, home words — the कहानी floor of ch.5', 'formal, public words — the tatsama floor lifts its voice'],
    ] },
    { kind: 'figure', caption: 'The contrast board — five rows, two columns; pick the room before the pen moves and every row answers itself.', svg: hin6BContrastSvg() },
    { kind: 'para', text: 'Read the register row twice, because it is the deepest. Hindi keeps its two word-floors — the tadbhava kitchen floor and the tatsama public floor — and 6.1’s news rung showed the register bending under the headline craft. The letter mostly walks the kitchen floor: प्यारे, हाल-पूछा, the words your family actually says. The nibandh climbs: भूमिका, विषय-विस्तार, उपसंहार — the words the stage expects. Neither floor is better. They serve different rooms, and the writer’s first decision is always the same one: WHICH room am I in?' },
    { kind: 'example', title: 'Price the five rows for a composed school-essay opening', steps: [
      'Sol. — A composed nibandh opening on "मेरा विद्यालय", priced against the five rows.',
      'Now, — the doorway: विद्यालय हमारा दूसरा घर है। — the subject named in one clean line, interest awake.',
      'Then, — the row check: audience = the hall (many readers), order = भूमिका first, length = the 60-word doorway kept short.',
      'So, — the register row: पढ़ाई, अनुशासन, मंज़िल — the public floor’s words, no kitchen diminutives.',
      'Then, — the closing row is already decided: this doorway promises an उपसंहार landing it must deliver.',
      'Hence, — the five rows all answered before the body starts: that is what "picking the room" means.',
    ], answer: 'audience the hall, order भूमिका-first, length the 60-word doorway, closing the उपसंहार promise, register the public floor' },
    { kind: 'callout', tone: 'exam', title: 'Where the exam meets this lesson', text: 'The CBSE class 9-10 Hindi Course A paper drills the informal (personal) letter at about 100 words and the अपठित गद्यांश — the unseen passage — at about 250 words; the UPSC’s compulsory Indian-language Paper A (300 marks, qualifying 25%) carries précis, comprehension, usage-vocabulary, short essay and translation, and the nibandh is that short essay’s home craft. These are exam-style frames from the registry research, not verbatim papers — the shapes are what recur: six parts or eight, and the 1-3-1 budget.' },
    { kind: 'callout', tone: 'insight', title: 'Why frames first, sentences second', text: 'You might ask: why spend a whole lesson on frames when the sentences matter too? Because the frame is checkable in five seconds and the sentences are not. An examiner walks the page once, counting parts — six? eight? three? — and the count is either right or wrong, like arithmetic. Get the frame right and the examiner arrives at your sentences already on your side. The frame is the handshake before the conversation. You never get a second handshake.' },
    { kind: 'para', text: 'One quiet word about the two faces of part three, because the exam asks it sideways. The question never says “choose आदरणीय or प्यारे”. It hides the choice inside a story: “write to your uncle about your results” or “write to the district office about the bus route”. Read the story, not the question mark. The uncle takes the warm face; the office takes the desk knock. Every letter question in the paper is really one tiny question in disguise: WHICH room? Answer that first and the frame builds itself.' },
    { kind: 'para', text: 'One more honest word before the drill set. Every letter and every essay walked in this lesson is a COMPOSED drill example, written for this book — Mohan’s hostel letter, the leave application, the school essay opening. No real correspondence is quoted, no real student’s paper is shown, and none of the exam frames printed above claim to be a dated question paper. The frames are real; the letters are practice. That honesty line is the same one 6.1 priced for its ladder, and it stands here too.' },
    { kind: 'para', text: 'How do you TRAIN the frames? The same way 6.1 trained the rungs: small and out loud, pen edition. Day one, copy a composed family letter and NAME each part as your pencil passes it — six names, twenty seconds. Day two, write the six labels from memory, then fill only the मुख्य सामग्री band with the three moves. Day three, do the same with the official eight, and make the विषय line your first act, not your last. Day four, budget a 300-word nibandh on paper: 60, 180, 60, and stop. Day five, write the doorway only. Frames first, furniture second, whole rooms last. Five small days, and the exam’s shape questions lose their teeth.' },
    { kind: 'para', text: 'And notice how the rooms hand you to each other. The letter taught you to aim words at ONE reader. The nibandh taught you to budget words for MANY. 6.3 picks up the next tool — the story’s five beats and the précis’s squeeze — and the squeeze you will learn there is the same discipline this lesson’s word budgets began: say everything the room needs, and not one word more. The ladder climbs; the pen grows lighter.' },
    { kind: 'list', items: [
      'the personal frame: six parts — प्रेषक का पता, दिनांक, संबोधन, मुख्य सामग्री, समापन-वाक्य, हस्ताक्षर व नाम',
      'the official frame: eight parts — the personal six grow सेवा में + पदनाम and विषय, and close आपका आज्ञाकारी',
      'the content band walks three moves: हाल-पूछा, then मुख्य बात, then आग्रह',
      'the nibandh builds three parts: भूमिका, विषय-विस्तार, उपसंहार',
      'the budget splits 1-3-1: (n/5) + (3n/5) + (n/5) = n — at 300 words, 60 + 180 + 60',
      'the five contrast rows: audience, order, length, closing, register',
    ] },
    { kind: 'terms', items: [
      { term: 'पत्र / चिट्ठी (patra / chitthi)', def: 'the letter — the official word and the home word for the same travelling note.' },
      { term: 'प्रेषक (preshak)', def: 'the sender — the roof the letter is written under; the address band is the प्रेषक का पता.' },
      { term: 'संबोधन (sambodhan)', def: 'the salutation — the greeting band; आदरणीय for the respected, प्यारे for the dear.' },
      { term: 'विषय (vishay)', def: 'the subject line — the official letter’s one-line label of its business; the part the personal frame lacks.' },
      { term: 'निबंध (nibandh)', def: 'the essay — the three-part form: doorway, floor, landing.' },
      { term: 'भूमिका (bhoomika)', def: 'the introduction — the nibandh’s doorway; one fifth of the budget.' },
      { term: 'विषय-विस्तार (vishay-vistaar)', def: 'the body — the expansion of the subject; three fifths of the budget.' },
      { term: 'उपसंहार (upsanhaahr)', def: 'the conclusion — the nibandh’s landing; the final one fifth.' },
    ] },
    { kind: 'formula', name: 'The frame-count law', latex: '\\text{personal} = 6, \\quad \\text{official} = 6 + 2 = 8, \\quad \\text{nibandh} = 3', note: 'the personal frame carries six parts; the official adds the receiver knock and the विषय line for eight; the nibandh builds three — the three counts this lesson is examined on' },
    { kind: 'quiz', title: 'Check Yourself', items: [
      { q: 'How many parts does the personal (family) letter frame carry, in this book’s census?', options: ['six parts, from प्रेषक का पता to हस्ताक्षर व नाम', 'five parts, ending at the closing sentence', 'seven parts, including a विषय line', 'eight parts, the same as the official letter', 'three parts, borrowed from the nibandh'], answer: 0, explain: 'The personal frame carries EXACTLY six parts — address, date, greeting, content, closing sentence, signature. Seven would smuggle in the विषय line, which belongs to the official frame alone; five drops a real part; the official frame is the one with eight.' },
      { q: 'Which part does the OFFICIAL letter frame carry that the personal letter frame lacks?', options: ['दिनांक — the date', 'प्रेषक का पता — the sender’s address', 'हस्ताक्षर व नाम — the signature', 'समापन-वाक्य — the closing sentence', 'विषय — the subject line'], answer: 4, explain: 'The विषय line is the official frame’s own — offices file hundreds of letters a day and the subject line routes each one. Date, address and signature exist in both frames; the closing sentence is the personal frame’s own warm exit, while the official frame closes with आपका आज्ञाकारी.' },
      { q: 'In the 300-word nibandh, how do the three parts split the word budget?', options: ['60 + 180 + 60 — the 1-3-1 fifths split', '100 + 100 + 100 — three equal floors', '50 + 200 + 50 — a thin doorway', '150 + 100 + 50 — a heavy doorway', '80 + 140 + 80 — the eighths split'], answer: 0, explain: 'The pinned split is 60 + 180 + 60 = 300: one fifth for the भूमिका, three fifths for the विषय-विस्तार, one fifth for the उपसंहार. Equal thirds ignore the body’s bigger job; 50 + 200 + 50 is not fifths at all (300/5 = 60, not 50).' },
      { q: 'The main content band of a personal letter walks three moves, in order. Which order?', options: ['आग्रह -> हाल-पूछा -> मुख्य बात — request first', 'मुख्य बात -> आग्रह -> हाल-पूछा — matter first', 'मुख्य बात only — the greeting moves are decoration', 'हाल-पूछा -> मुख्य बात -> आग्रह — ask, then matter, then request', 'आग्रह -> मुख्य बात -> हाल-पूछा — request, matter, ask'], answer: 3, explain: 'The walk is हाल-पूछा (the warm ask after their wellbeing) first, मुख्य बात (the real matter) second, आग्रह (the small request) last. Demanding before asking is the phone-call-without-hello mistake; the ask is the handshake, and handshakes come first.' },
      { q: 'On the five-row contrast, which row names the difference that कहानी-floor words versus public words belong to?', options: ['audience', 'order', 'register', 'length', 'closing'], answer: 2, explain: 'Register is the word-floor row: the letter walks the warm tadbhava kitchen floor (प्यारे, हाल-पूछा), the nibandh climbs the formal public floor (भूमिका, विषय-विस्तार). Audience is who reads, order is the frame, length is the budget, closing is the exit — the word-floor itself is register.' },
    ] },
    { kind: 'exercises', title: 'Exercises', sets: [
      { level: 'L1', questions: [
        { q: 'Name the six parts of the personal letter frame in order, one line each on what the part does.', solution: [
          'Sol. — Six parts, named in order, each with its one-line job.',
          'Now, — प्रेषक का पता: the sender’s address, the roof at the top.',
          'Then, — दिनांक: the date; संबोधन: आदरणीय or प्यारे.',
          'So, — मुख्य सामग्री: the three-move band; समापन-वाक्य: the closing line.',
          'Hence, — हस्ताक्षर व नाम: the signature — six parts, top to bottom.',
        ], answer: 'प्रेषक का पता, दिनांक, संबोधन, मुख्य सामग्री, समापन-वाक्य, हस्ताक्षर व नाम' },
        { q: 'Name the three parts of a nibandh and give each its plain one-line job.', solution: [
          'Sol. — Three parts, doorway to landing.',
          'Now, — भूमिका: the doorway; it names the subject and wakes interest.',
          'Then, — विषय-विस्तार: the wide floor; two or three thoughts, each with an example.',
          'So, — उपसंहार: the landing; gather and close with the one remembered sentence.',
          'Hence, — doorway, floor, landing: the nibandh’s whole architecture.',
        ], answer: 'भूमिका the doorway, विषय-विस्तार the floor, उपसंहार the landing' },
      ] },
      { level: 'L2', questions: [
        { q: 'A friend writes "प्यारे प्रधानाचार्य महोदय" at the top of an official leave application. Name the two frame errors and fix each.', solution: [
          'Sol. — Two errors hide in one greeting line.',
          'Now, — error one: प्यारे is the personal face; the official knock must be सेवा में + पदनाम.',
          'Then, — the fix: सेवा में, प्रधानाचार्य महोदय, जवाहर विद्यालय — the desk addressed through its post.',
          'So, — error two: the same letter also needs the विषय line before the salutation, or the frame is seven of eight.',
          'Hence, — knock with सेवा में, file with विषय: the official frame restored.',
        ], answer: 'सेवा में + पदनाम replaces प्यारे, and the विषय line must join the frame' },
        { q: 'Split a 200-word nibandh by the 1-3-1 rule and verify the sum.', solution: [
          'Sol. — The fifths rule at n = 200.',
          'Now, — one fifth: 200 ÷ 5 = 40 — the भूमिका gets 40 words.',
          'Then, — three fifths: 3 × 40 = 120 — the विषय-विस्तार gets 120 words.',
          'So, — the उपसंहार again holds one fifth: 40 words.',
          'Then, — check: 40 + 120 + 40 = 200 — nothing left over.',
          'Hence, — 40 + 120 + 40 = 200: the 1-3-1 split holds at 200.',
        ], answer: '40 + 120 + 40 = 200' },
        { q: 'Compose the विषय line for an official letter requesting a character certificate from your principal, in one clean line.', solution: [
          'Sol. — One subject line, one line of business.',
          'Now, — the business is the certificate; the reader is the principal.',
          'Then, — the line: विषय — चरित्र प्रमाण-पत्र हेतु प्रार्थना — the ask named without any sentence.',
          'So, — it sits before महोदय, as the eighth frame’s fourth part.',
          'Hence, — विषय — चरित्र प्रमाण-पत्र हेतु प्रार्थना: the drawer labelled before the letter opens.',
        ], answer: 'विषय — चरित्र प्रमाण-पत्र हेतु प्रार्थना', figures: [{ caption: 'The subject line’s slot — part four of the official frame, before the salutation, one line of business.', svg: hin6BFrameMiniSvg() }] },
      ] },
      { level: 'L3', questions: [
        { q: 'Write the six-part skeleton (labels only, one Hindi phrase each) of a personal letter to your cousin inviting him to your birthday, then mark which part carries the invitation itself.', solution: [
          'Sol. — The skeleton first, the invitation placed after.',
          'Now, — प्रेषक का पता: छात्रावास, जवाहर विद्यालय.',
          'Then, — दिनांक; संबोधन: प्यारे राहुल.',
          'So, — मुख्य सामग्री: हाल-पूछा -> मुख्य बात -> आग्रह — the invitation IS the मुख्य बात.',
          'Then, — समापन-वाक्य: बुलाऊँगा; हस्ताक्षर व नाम: आपका मित्र, मोहन.',
          'Hence, — the invitation sits inside part four’s मुख्य बात move, never in the greeting.',
        ], answer: 'six parts as named; the invitation is the मुख्य बात of part four' },
        { q: 'A 500-word nibandh on "समय का मूल्य" is to be budgeted. Apply the 1-3-1 rule, print the three sums, and say what each part buys.', solution: [
          'Sol. — The fifths rule at n = 500.',
          'Now, — one fifth: 500 ÷ 5 = 100 — the भूमिका buys the subject named and the interest awake.',
          'Then, — three fifths: 3 × 100 = 300 — the विषय-विस्तार buys two or three thoughts, each with an example.',
          'So, — the उपसंहार again holds one fifth: 100 words — the landing and the remembered sentence.',
          'Then, — check the sum: 100 + 300 + 100 = 500 — the budget closes exactly.',
          'Hence, — 100 + 300 + 100 = 500: doorway 100, floor 300, landing 100.',
        ], answer: '100 + 300 + 100 = 500', figures: [{ caption: 'The scale at 500 words — one fifth, three fifths, one fifth; the beam still balances.', svg: hin6BScaleMiniSvg() }] },
        { q: 'Your friend’s letter to your grandmother opens "विषय — मेरी पढ़ाई की जानकारी". Diagnose the error with the frame law and rewrite the opening correctly.', solution: [
          'Sol. — The error is a frame violation, not a spelling slip.',
          'Now, — the विषय line belongs to the OFFICIAL frame alone; the personal frame carries six parts and no subject line.',
          'Then, — the diagnosis: a tax-notice band delivered at the dinner table.',
          'So, — the fix: drop विषय entirely and open संबोधन — प्यारी दादी माँ, then walk the warm ask first.',
          'Hence, — the personal frame restored: no विषय, the greeting speaks, the ask follows.',
        ], answer: 'drop the विषय line and open with the संबोधन — प्यारी दादी माँ' },
      ] },
      { level: 'L4', questions: [
        { q: 'Compose the full main-content band (three moves, one sentence each) of a personal letter telling your mother you won the debate prize and asking her to send your woolen cap.', solution: [
          'Sol. — Three moves, in order, one sentence each.',
          'Now, — हाल-पूछा: माँ, घर में सब कुशल-मंगल है ना? — the warm ask opens.',
          'Then, — मुख्य बात: मुझे वाद-विवाद प्रतियोगिता में पहला पुरस्कार मिला है — the real matter said plain.',
          'So, — आग्रह: कृपया मेरी ऊनी टोपी डाक से भेज दीजिए — the small request, gently made.',
          'Then, — the order check: ask first, matter second, request last — the walk held.',
          'Hence, — the band complete: ask, matter, request — the handshake before the business.',
        ], answer: 'हाल-पूछा -> मुख्य बात -> आग्रह, one sentence each, in that order' },
        { q: 'Show that the fifths rule holds at 150 words, then explain in one sentence why the rule still holds even though 150 is not divisible into whole fifths the way 300 is.', solution: [
          'Sol. — The rule at n = 150, and why it generalises.',
          'Now, — one fifth: 150 ÷ 5 = 30 — whole and clean.',
          'Then, — three fifths: 3 × 30 = 90; the उपसंहार holds 30 again.',
          'So, — check: 30 + 90 + 30 = 150 — the budget closes.',
          'Then, — the general law: (n/5) + (3n/5) + (n/5) = n holds whenever n is a multiple of 5, because the three pieces reassemble to exactly n/5 × 5 = n.',
          'Hence, — 30 + 90 + 30 = 150, and the law holds because five fifths always rebuild the whole.',
        ], answer: '30 + 90 + 30 = 150; five fifths always rebuild the whole' },
        { q: 'Price the five contrast rows for a composed application to the library in-charge requesting two extra books, stating which frame it uses and why the register row forces the official floor.', solution: [
          'Sol. — Five rows priced for an official ask.',
          'Now, — audience: the library in-charge — a desk, not a friend; the official frame (eight parts) applies.',
          'Then, — order: प्रेषक का पता, दिनांक, सेवा में, विषय, महोदय, content, आपका आज्ञाकारी, name.',
          'So, — length: short — the ask is one line; closing: आपका आज्ञाकारी, never समापन-वाक्य warmth.',
          'Then, — register: the public floor — प्रार्थना, अनुरोध, ससम्मान; the kitchen words stay home.',
          'Hence, — desk, eight parts, विषय line, obedient close, public words: the row set answered.',
        ], answer: 'the official eight-part frame, विषय included, closing आपका आज्ञाकारी, public-floor words' },
      ] },
      { level: 'L5', questions: [
        { q: 'A nibandh opening must be cut from 90 words to its lawful doorway budget at 300 words. Using the 1-3-1 rule, state the lawful size, the cut of 30 words, and name which move the cut material belongs to (it becomes the body’s first thought).', solution: [
          'Sol. — The doorway’s lawful size priced first.',
          'Now, — the rule at n = 300: the भूमिका holds 300 ÷ 5 = 60 words.',
          'Then, — the opening drafted at 90 words is 30 words over: 90 − 60 = 30.',
          'So, — the cut: the second and third sentences of the draft are really BODY material — they begin the विषय-विस्तार, not the doorway.',
          'Then, — the rehome: those 30 words become the body’s first thought, where they had room to grow anyway.',
          'Hence, — doorway 60, the 30 cut words rehomed into the 180-word floor: the budget holds at 60 + 180 + 60.',
        ], answer: 'the doorway is 60 words; 30 cut words rehome into the 180-word विषय-विस्तार' },
        { q: 'Defend, in one paragraph each, (a) why the विषय line sits BEFORE the salutation in the official frame, and (b) why the personal frame can never adopt it.', solution: [
          'Sol. — Two defences, both from the frame’s logic.',
          'Now, — (a) the विषय line routes the letter: the desk’s reader sorts hundreds of letters by subject, so the label must land before the greeting — the drawer opens before the conversation starts.',
          'Then, — (a) placed after महोदय, the line reads as an afterthought and the filing moment is already lost.',
          'So, — (b) the personal frame serves ONE known reader who files nothing; the grandmother reads the whole letter twice, and a subject line between her name and yours would be a clipboard in a hug.',
          'Hence, — routing wants the label first at the desk; love wants no label at home: the two frames are answered.',
        ], answer: '(a) the विषय routes the letter before the greeting; (b) the personal frame files nothing, so it has no विषय slot' },
      ] },
      { level: 'L6', questions: [
        { q: 'Full synthesis: a 150-word exam answer must carry BOTH a two-line personal-style opening and a lawful nibandh shape. Budget it by the 1-3-1 rule, decide what the two warm lines displace, and defend the final shape with the frame counts (3) and the budget (30 + 90 + 30).', solution: [
          'Sol. — Two constraints reconciled: warmth and architecture.',
          'Now, — the lawful budget at n = 150: भूमिका 30, विषय-विस्तार 90, उपसंहार 30.',
          'Then, — the two warm lines must live INSIDE the 30-word doorway, not outside it — a doorway that forgets to open is a wall.',
          'So, — the doorway spends its 30 words on one warm wake-line plus the subject named; the displacement falls on decoration, never on the subject.',
          'Then, — the check: frame count 3 parts, budget 30 + 90 + 30 = 150 — both laws hold together.',
          'Hence, — doorway 30 (warmth inside), floor 90, landing 30: the nibandh shape with a human voice.',
        ], answer: '30 + 90 + 30 = 150 with the warm opening living inside the 30-word भूमिका', figures: [{ caption: 'The synthesis bar — the 150-word budget with the warm lines folded inside the doorway’s third, not outside the frame.', svg: hin6BFrameMiniSvg() }] },
        { q: 'Design a one-page exam drill card for a younger student: the personal six, the official eight (marking the two additions), the nibandh three with the 300 split, and the five contrast rows — one line per item, then one honesty line about what the card is.', solution: [
          'Sol. — The drill card, four blocks, one line each.',
          'Now, — personal six: प्रेषक का पता, दिनांक, संबोधन, मुख्य सामग्री, समापन-वाक्य, हस्ताक्षर व नाम.',
          'Then, — official eight: the six grow सेवा में + पदनाम and विषय; closing becomes आपका आज्ञाकारी.',
          'So, — nibandh three: भूमिका 60, विषय-विस्तार 180, उपसंहार 60 at the 300 budget — 1-3-1.',
          'Then, — contrast five: audience, order, length, closing, register — letter whispers, nibandh addresses the hall.',
          'Hence, — the honesty line: the card is our own drill summary of the frames — the frames are real, the card is this book’s.',
        ], answer: 'personal six, official eight (सेवा में + विषय added), nibandh three at 60/180/60, contrast five — the card is the book’s own drill summary' },
      ] },
    ] },
  ],
}
