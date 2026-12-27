import type { Lesson } from '../../src/data/library/types'

function softwareFamilyTreeSvg(): string {
  // the two great families as one tree: SOFTWARE at the root, system
  // software (operating system, utility programs, device drivers) stacked
  // under the left branch, application software (word processor, browser,
  // game, media editor) under the right — every box on computed centers.
  const W = 720, H = 420
  const ROOT_CX = 360, FAM_L_CX = 200, FAM_R_CX = 520
  const ROOT_Y = 30, ROOT_H = 40
  const FAM_Y = 96, FAM_H = 44
  const LEAF_W = 250, LEAF_H = 40
  const sysLeafYs = [210, 274, 338]
  const appLeafYs = [176, 228, 280, 332]
  const sysLeaves = [
    { name: 'operating system', desc: 'the manager of the whole machine' },
    { name: 'utility programs', desc: 'the maintenance crew' },
    { name: 'device drivers', desc: 'one translator per device family' },
  ]
  const appLeaves = [
    { name: 'word processor', desc: 'writes letters and reports' },
    { name: 'browser', desc: 'reads the web' },
    { name: 'game', desc: 'plays' },
    { name: 'media editor', desc: 'edits photo, audio, video' },
  ]
  const leaf = (cx: number, cy: number, name: string, desc: string, stroke: string, ink: string, mid: string, fill: string) => {
    const x = cx - LEAF_W / 2, y = cy - LEAF_H / 2
    return `<rect x="${x}" y="${y}" width="${LEAF_W}" height="${LEAF_H}" rx="9" fill="${fill}" stroke="${stroke}" stroke-width="1.6"/>` +
      `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${cx}" y="${cy - 3}" font-size="11.5" font-weight="700" fill="${ink}" text-anchor="middle">${name}</text>` +
      `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${cx}" y="${cy + 13}" font-size="9.5" font-weight="700" fill="${mid}" text-anchor="middle">${desc}</text>`
  }
  let body = ''
  // the root box + its split connector
  body += `<rect x="${ROOT_CX - 110}" y="${ROOT_Y}" width="220" height="${ROOT_H}" rx="10" fill="#e2e8f0" stroke="#2563eb" stroke-width="2"/>`
  body += `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${ROOT_CX}" y="${ROOT_Y + 18}" font-size="12.5" font-weight="800" fill="#1e293b" text-anchor="middle">SOFTWARE</text>`
  body += `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${ROOT_CX}" y="${ROOT_Y + 33}" font-size="9.5" font-weight="700" fill="#64748b" text-anchor="middle">the invisible half of the machine</text>`
  body += `<path d="M ${ROOT_CX} ${ROOT_Y + ROOT_H} V 80" fill="none" stroke="#d97706" stroke-width="1.7"/>`
  body += `<path d="M ${FAM_L_CX} 80 H ${FAM_R_CX}" fill="none" stroke="#d97706" stroke-width="1.7"/>`
  for (const fx of [FAM_L_CX, FAM_R_CX]) {
    body += `<path d="M ${fx} 80 V ${FAM_Y - 6}" fill="none" stroke="#d97706" stroke-width="1.7"/>`
    body += `<path d="M ${fx} ${FAM_Y - 6} l -4.5 7 h 9 z" fill="#7c3aed"/>`
  }
  // the two family boxes
  const fam = (cx: number, name: string, desc: string, stroke: string, ink: string, mid: string, fill: string) => {
    const x = cx - 130
    return `<rect x="${x}" y="${FAM_Y}" width="260" height="${FAM_H}" rx="10" fill="${fill}" stroke="${stroke}" stroke-width="2"/>` +
      `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${cx}" y="${FAM_Y + 19}" font-size="12" font-weight="800" fill="${ink}" text-anchor="middle">${name}</text>` +
      `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${cx}" y="${FAM_Y + 35}" font-size="9.5" font-weight="700" fill="${mid}" text-anchor="middle">${desc}</text>`
  }
  body += fam(FAM_L_CX, 'SYSTEM SOFTWARE', 'manages the machine itself', '#2563eb', '#1e293b', '#64748b', '#e2e8f0')
  body += fam(FAM_R_CX, 'APPLICATION SOFTWARE', 'does the user’s work', '#059669', '#334155', '#334155', '#e2e8f0')
  // the left spine + system leaves
  body += `<path d="M ${FAM_L_CX} ${FAM_Y + FAM_H} V ${sysLeafYs[0] - LEAF_H / 2}" fill="none" stroke="#d97706" stroke-width="1.7"/>`
  for (let k = 1; k < sysLeafYs.length; k++) {
    body += `<path d="M ${FAM_L_CX} ${sysLeafYs[k - 1] + LEAF_H / 2} V ${sysLeafYs[k] - LEAF_H / 2}" fill="none" stroke="#d97706" stroke-width="1.7"/>`
  }
  sysLeaves.forEach((l, i) => { body += leaf(FAM_L_CX, sysLeafYs[i], l.name, l.desc, '#2563eb', '#1e293b', '#64748b', '#e2e8f0') })
  // the right spine + application leaves
  body += `<path d="M ${FAM_R_CX} ${FAM_Y + FAM_H} V ${appLeafYs[0] - LEAF_H / 2}" fill="none" stroke="#d97706" stroke-width="1.7"/>`
  for (let k = 1; k < appLeafYs.length; k++) {
    body += `<path d="M ${FAM_R_CX} ${appLeafYs[k - 1] + LEAF_H / 2} V ${appLeafYs[k] - LEAF_H / 2}" fill="none" stroke="#d97706" stroke-width="1.7"/>`
  }
  appLeaves.forEach((l, i) => { body += leaf(FAM_R_CX, appLeafYs[i], l.name, l.desc, '#059669', '#334155', '#334155', '#e2e8f0') })
  return `<svg viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="The two great families of software drawn as one tree. At the root sits software, the invisible half of the machine. The left branch is system software, which manages the machine itself: the operating system as the manager of the whole machine, utility programs as the maintenance crew, and device drivers as one translator per device family. The right branch is application software, which does the user's work: the word processor for writing, the browser for reading the web, the game for play, and the media editor for photo, audio and video work. A footer states that every program you will ever meet sits somewhere on this tree, and the only question is which half.">
  <text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${W / 2}" y="20" font-size="13" font-weight="700" text-anchor="middle" fill="currentColor">the two great families: every program sits somewhere on this tree</text>
  ${body}
  <line x1="24" y1="378" x2="696" y2="378" stroke="#94a3b8" stroke-width="1.4"/>
  <text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${W / 2}" y="398" font-size="10.5" font-weight="700" fill="#334155" text-anchor="middle">every program you will ever meet sits somewhere on this tree — the only question is which half</text>
</svg>`
}

function osAsManagerSvg(): string {
  // the operating system as manager: four application boxes above (asking
  // downward through the one manager box), five hardware boxes below
  // (commanded only by the manager) — every arrow on computed centers.
  const W = 720, H = 445
  const APP_CXS = [105, 275, 445, 615], OS_CX = 360, HW_CXS = [120, 240, 360, 480, 600]
  const APP_Y = 64, BOX_H = 38
  const OS_Y = 178, OS_W = 560, OS_H = 62
  const HW_Y = 344
  const APP_W = 130, HW_W = 96
  const apps = ['word processor', 'browser', 'game', 'media editor']
  const hws = ['CPU', 'RAM', 'disk', 'screen', 'printer']
  const downArrow = (x: number, y1: number, y2: number, color: string) =>
    `<path d="M ${x} ${y1} V ${y2 - 8}" fill="none" stroke="${color}" stroke-width="1.8"/>` +
    `<path d="M ${x} ${y2} l -4.5 -8 h 9 z" fill="${color}"/>`
  let body = ''
  body += `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${W / 2}" y="52" font-size="10.5" font-weight="700" fill="#334155" text-anchor="middle">the application layer — the user’s work, asking downward</text>`
  apps.forEach((name, i) => {
    const cx = APP_CXS[i]
    body += `<rect x="${cx - APP_W / 2}" y="${APP_Y}" width="${APP_W}" height="${BOX_H}" rx="9" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.6"/>`
    body += `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${cx}" y="${APP_Y + 24}" font-size="10.5" font-weight="700" fill="#1e293b" text-anchor="middle">${name}</text>`
  })
  // every app asks the manager — never the hardware directly
  for (const cx of APP_CXS) body += downArrow(cx, APP_Y + BOX_H, OS_Y, '#7c3aed')
  body += `<rect x="${OS_CX - OS_W / 2}" y="${OS_Y}" width="${OS_W}" height="${OS_H}" rx="12" fill="#e2e8f0" stroke="#2563eb" stroke-width="2"/>`
  body += `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${OS_CX}" y="${OS_Y + 24}" font-size="12.5" font-weight="800" fill="#1e293b" text-anchor="middle">THE OPERATING SYSTEM</text>`
  body += `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${OS_CX}" y="${OS_Y + 44}" font-size="9.5" font-weight="700" fill="#64748b" text-anchor="middle">processes · memory · files · devices · the interface</text>`
  // the manager alone commands the hardware
  for (const cx of HW_CXS) body += downArrow(cx, OS_Y + OS_H, HW_Y, '#7c3aed')
  body += `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${W / 2}" y="400" font-size="10.5" font-weight="700" fill="#334155" text-anchor="middle">the hardware layer — the machine itself, lesson 1.1’s census</text>`
  hws.forEach((name, i) => {
    const cx = HW_CXS[i]
    body += `<rect x="${cx - HW_W / 2}" y="${HW_Y}" width="${HW_W}" height="${BOX_H}" rx="9" fill="#e2e8f0" stroke="#059669" stroke-width="1.6"/>`
    body += `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${cx}" y="${HW_Y + 24}" font-size="10.5" font-weight="700" fill="#334155" text-anchor="middle">${name}</text>`
  })
  return `<svg viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="The operating system as the manager. Above, four application programs — word processor, browser, game and media editor — form the application layer that does the user's work. In the middle, one wide box is the operating system, managing processes, memory, files, devices and the interface. Below, five hardware boxes — CPU, RAM, disk, screen and printer — form the hardware layer. Orange arrows run from every application down into the operating system, and from the operating system down to every hardware box: no program touches the hardware directly; every arrow passes through the one manager.">
  <text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${W / 2}" y="22" font-size="13" font-weight="700" text-anchor="middle" fill="currentColor">the operating system: one manager between the workers and the machine</text>
  ${body}
  <line x1="24" y1="424" x2="696" y2="424" stroke="#94a3b8" stroke-width="1.4"/>
  <text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${W / 2}" y="438" font-size="9.5" font-weight="700" fill="#334155" text-anchor="middle">the manager owns the only honest path to the hardware — every program goes through it</text>
</svg>`
}

function bootSequenceStripSvg(): string {
  // the cold-start ritual as one strip: six stage boxes on computed centers
  // (power on, the firmware's POST, the bootloader, the kernel, drivers +
  // services, the login screen), each with its owner above and a one-line
  // note below — the hops joined by connector arrows.
  const W = 720, H = 290
  const BOOT_CXS = [80, 192, 304, 416, 528, 640]
  const BOX_W = 96, BOX_Y = 96, BOX_H = 56
  const stages = [
    { name: 'power on', sub: 'the machine wakes', owner: 'you', note: 'button pressed' },
    { name: 'POST', sub: 'firmware checks', owner: 'firmware', note: 'RAM + ports checked' },
    { name: 'bootloader', sub: 'found + run', owner: 'firmware', note: 'loader found on disk' },
    { name: 'kernel', sub: 'loaded into RAM', owner: 'the loader', note: 'kernel into RAM' },
    { name: 'drivers + services', sub: 'brought up', owner: 'the kernel', note: 'machine ready' },
    { name: 'login screen', sub: 'you arrive', owner: 'you', note: 'you may log in' },
  ]
  let body = ''
  stages.forEach((s, i) => {
    const cx = BOOT_CXS[i]
    body += `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${cx}" y="56" font-size="9" font-weight="700" fill="#64748b" text-anchor="middle">owner: ${s.owner}</text>`
    body += `<circle cx="${cx}" cy="78" r="9" fill="#2563eb" stroke="#1e293b" stroke-width="1.2"/>`
    body += `<text x="${cx}" y="81.5" font-size="10" font-weight="800" fill="#ffffff" text-anchor="middle">${i + 1}</text>`
    body += `<rect x="${cx - BOX_W / 2}" y="${BOX_Y}" width="${BOX_W}" height="${BOX_H}" rx="9" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.6"/>`
    body += `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${cx}" y="${BOX_Y + 24}" font-size="10" font-weight="800" fill="#1e293b" text-anchor="middle">${s.name}</text>`
    body += `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${cx}" y="${BOX_Y + 40}" font-size="9" font-weight="700" fill="#64748b" text-anchor="middle">${s.sub}</text>`
    body += `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${cx}" y="${BOX_Y + BOX_H + 22}" font-size="9.5" font-weight="700" fill="#059669" text-anchor="middle">${s.note}</text>`
    if (i > 0) {
      const px = BOOT_CXS[i - 1], gap = cx - px
      body += `<path d="M ${px + BOX_W / 2 - 6} 78 H ${cx - BOX_W / 2 + 2}" fill="none" stroke="#d97706" stroke-width="1.7"/>`
      body += `<path d="M ${cx - BOX_W / 2 + 7} 78 l -7 -4.5 v 9 z" fill="#7c3aed"/>`
      void gap
    }
  })
  return `<svg viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="The boot sequence as one strip of six stages. Stage one, power on, owned by you: the machine wakes when the button is pressed. Stage two, POST, owned by the firmware: the motherboard's own program checks RAM and ports before any disk is trusted. Stage three, the bootloader, still owned by the firmware: the loader is found on disk and run — the first disk program. Stage four, the kernel, owned by the loader: the kernel, the operating system's core, is carried into RAM. Stage five, drivers and services, owned by the kernel: the device drivers and background services are brought up and the machine is ready. Stage six, the login screen, owned by you again: the manager is fully up and asks who you are. A footer states that the firmware owns the first hops because it must run before any disk exists, and that each hop hands the machine to the next owner: firmware, then loader, then kernel, then you.">
  <text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${W / 2}" y="22" font-size="13" font-weight="700" text-anchor="middle" fill="currentColor">the boot sequence: from the button to the login screen, one owner at a time</text>
  ${body}
  <line x1="24" y1="196" x2="696" y2="196" stroke="#94a3b8" stroke-width="1.4"/>
  <text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${W / 2}" y="222" font-size="10.5" font-weight="700" fill="#334155" text-anchor="middle">the firmware owns the first two hops — it must run before any disk exists, so it lives on the motherboard</text>
  <text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${W / 2}" y="246" font-size="10.5" font-weight="700" fill="#334155" text-anchor="middle">each hop hands the machine to the next owner: firmware → loader → kernel → you</text>
  <text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${W / 2}" y="272" font-size="10" font-weight="700" fill="#059669" text-anchor="middle">the kernel is the operating system’s core — from its hop onwards, the OS manages everything</text>
</svg>`
}

/* ------------------------------------------------------------------ */
/* solution figures (v9.0) — compact, computed geometry, one short      */
/* accurate caption about THIS solution                                */
/* ------------------------------------------------------------------ */

function solutionFamilyTreeSvg(): string {
  // the classification answer for the L1 item: two panels, system software
  // (disk cleanup tool, touchpad driver) vs application software (word
  // processor, browser) — the honest test printed in the footer.
  const W = 720, H = 260
  const PANEL_W = 340, PANEL_Y = 56, PANEL_H = 152
  const LX = 16, RX = 364
  const left = ['disk cleanup tool — a utility', 'touchpad driver — a translator']
  const right = ['word processor', 'browser']
  const rows = (x: number, items: string[], ink: string) => {
    let s = ''
    items.forEach((t, i) => {
      const y = PANEL_Y + 56 + i * 26
      s += `<circle cx="${x + 28}" cy="${y - 4}" r="8" fill="#2563eb" stroke="#1e293b" stroke-width="1.2"/>`
      s += `<path d="M ${x + 24.5} ${y - 4} l 2.5 3 l 5 -6" fill="none" stroke="#ffffff" stroke-width="1.8"/>`
      s += `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${x + 46}" y="${y}" font-size="10.5" font-weight="700" fill="${ink}">${t}</text>`
    })
    return s
  }
  return `<svg viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="The classification answer drawn as two panels. The left panel is system software and holds the disk cleanup tool, a utility, and the touchpad driver, a translator. The right panel is application software and holds the word processor and the browser, which serve the user's work. The footer states the honest test: does the program serve the user's work, or manage the machine itself?">
  <text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${W / 2}" y="22" font-size="12.5" font-weight="700" text-anchor="middle" fill="currentColor">the two families for this classification: two panels, one honest test</text>
  <rect x="${LX}" y="${PANEL_Y}" width="${PANEL_W}" height="${PANEL_H}" rx="12" fill="#e2e8f0" stroke="#2563eb" stroke-width="2"/>
  <text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${LX + PANEL_W / 2}" y="${PANEL_Y + 24}" font-size="11.5" font-weight="800" fill="#1e293b" text-anchor="middle">SYSTEM SOFTWARE</text>
  <text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${LX + PANEL_W / 2}" y="${PANEL_Y + 38}" font-size="9" font-weight="700" fill="#64748b" text-anchor="middle">manages the machine itself</text>
  ${rows(LX, left, '#1e293b')}
  <rect x="${RX}" y="${PANEL_Y}" width="${PANEL_W}" height="${PANEL_H}" rx="12" fill="#e2e8f0" stroke="#059669" stroke-width="2"/>
  <text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${RX + PANEL_W / 2}" y="${PANEL_Y + 24}" font-size="11.5" font-weight="800" fill="#334155" text-anchor="middle">APPLICATION SOFTWARE</text>
  <text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${RX + PANEL_W / 2}" y="${PANEL_Y + 38}" font-size="9" font-weight="700" fill="#334155" text-anchor="middle">does the user’s work</text>
  ${rows(RX, right, '#334155')}
  <line x1="24" y1="230" x2="696" y2="230" stroke="#94a3b8" stroke-width="1.4"/>
  <text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${W / 2}" y="248" font-size="10" font-weight="700" fill="#334155" text-anchor="middle">the test: does it serve the user’s work (right panel) or manage the machine itself (left panel)?</text>
</svg>`
}

function solutionBootStripSvg(): string {
  // the honest boot order for the L3 item: four hops on computed centers —
  // firmware POST before any disk is read, the bootloader as the first disk
  // program, the kernel, then the login screen — with the why under each.
  const W = 720, H = 166
  const CXS = [90, 270, 450, 630]
  const BOX_W = 150, BOX_Y = 44, BOX_H = 48
  const stages = [
    { name: 'firmware POST', sub: 'hardware checked', why: 'before any disk is read' },
    { name: 'bootloader', sub: 'the loader runs', why: 'the first disk program' },
    { name: 'kernel', sub: 'the OS core loads', why: 'the manager takes over' },
    { name: 'login screen', sub: 'you arrive', why: 'the user session starts' },
  ]
  let body = ''
  stages.forEach((s, i) => {
    const cx = CXS[i]
    body += `<rect x="${cx - BOX_W / 2}" y="${BOX_Y}" width="${BOX_W}" height="${BOX_H}" rx="9" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.8"/>`
    body += `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${cx}" y="${BOX_Y + 20}" font-size="11" font-weight="800" fill="#1e293b" text-anchor="middle">${s.name}</text>`
    body += `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${cx}" y="${BOX_Y + 36}" font-size="9" font-weight="700" fill="#64748b" text-anchor="middle">${s.sub}</text>`
    body += `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${cx}" y="${BOX_Y + BOX_H + 24}" font-size="9.5" font-weight="700" fill="#059669" text-anchor="middle">${s.why}</text>`
    if (i > 0) {
      const px = CXS[i - 1]
      body += `<path d="M ${px + BOX_W / 2 - 4} ${BOX_Y + BOX_H / 2} H ${cx - BOX_W / 2 + 2}" fill="none" stroke="#d97706" stroke-width="1.8"/>`
      body += `<path d="M ${cx - BOX_W / 2 + 8} ${BOX_Y + BOX_H / 2} l -8 -4.5 v 9 z" fill="#7c3aed"/>`
    }
  })
  return `<svg viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="The honest boot order as a four-hop strip. Hop one, firmware POST: the hardware is checked before any disk is read. Hop two, the bootloader: the loader runs — the first disk program. Hop three, the kernel: the operating system's core loads and the manager takes over. Hop four, the login screen: you arrive and the user session starts. A footer states that each hop must finish before the next can begin — no kernel without a loader, and no login without a kernel.">
  <text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${W / 2}" y="20" font-size="12.5" font-weight="700" text-anchor="middle" fill="currentColor">the honest boot order: four hops, each the loader of the next</text>
  ${body}
  <line x1="24" y1="132" x2="696" y2="132" stroke="#94a3b8" stroke-width="1.4"/>
  <text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${W / 2}" y="150" font-size="9.5" font-weight="700" fill="#334155" text-anchor="middle">each hop must finish before the next can begin — no kernel without a loader, no login without a kernel</text>
</svg>`
}

function driverTranslatorSvg(): string {
  // the translation chain for the printer item: the word processor's general
  // print command passes to the driver box, which renders it into the
  // printer's own dialect — the update repaired the middle box.
  const W = 720, H = 252
  const PROG_X = 40, PROG_Y = 84, PROG_W = 170, PROG_H = 64
  const DRV_X = 300, DRV_W = 150, DRV_H = 56
  const HW_X = 560
  let body = ''
  body += `<rect x="${PROG_X}" y="${PROG_Y}" width="${PROG_W}" height="${PROG_H}" rx="10" fill="#e2e8f0" stroke="#2563eb" stroke-width="2"/>`
  body += `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${PROG_X + PROG_W / 2}" y="${PROG_Y + 26}" font-size="11.5" font-weight="800" fill="#1e293b" text-anchor="middle">the word processor</text>`
  body += `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${PROG_X + PROG_W / 2}" y="${PROG_Y + 44}" font-size="9" font-weight="700" fill="#64748b" text-anchor="middle">one set of general print commands</text>`
  body += `<rect x="${DRV_X}" y="56" width="${DRV_W}" height="${DRV_H}" rx="10" fill="#e2e8f0" stroke="#059669" stroke-width="2"/>`
  body += `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${DRV_X + DRV_W / 2}" y="80" font-size="11" font-weight="800" fill="#334155" text-anchor="middle">the printer driver</text>`
  body += `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${DRV_X + DRV_W / 2}" y="96" font-size="9" font-weight="700" fill="#334155" text-anchor="middle">translates — updated here</text>`
  body += `<rect x="${HW_X}" y="56" width="${DRV_W}" height="${DRV_H}" rx="10" fill="#e2e8f0" stroke="#2563eb" stroke-width="2"/>`
  body += `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${HW_X + DRV_W / 2}" y="80" font-size="11" font-weight="800" fill="#1e293b" text-anchor="middle">the printer</text>`
  body += `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${HW_X + DRV_W / 2}" y="96" font-size="9" font-weight="700" fill="#64748b" text-anchor="middle">its own dialect</text>`
  // the elbow from the program to the driver, then the arrow driver → printer
  body += `<path d="M ${PROG_X + PROG_W} 116 H 255 V 84 H ${DRV_X - 8}" fill="none" stroke="#7c3aed" stroke-width="1.8"/>`
  body += `<path d="M ${DRV_X} 84 l -8 -4.5 v 9 z" fill="#7c3aed"/>`
  body += `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="258" y="46" font-size="9.5" font-weight="700" fill="#64748b" text-anchor="middle">general commands, one language</text>`
  body += `<path d="M ${DRV_X + DRV_W} 84 H ${HW_X - 10}" fill="none" stroke="#d97706" stroke-width="1.8"/>`
  body += `<path d="M ${HW_X} 84 l -8 -4.5 v 9 z" fill="#7c3aed"/>`
  body += `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${(DRV_X + DRV_W + HW_X) / 2}" y="74" font-size="9.5" font-weight="700" fill="#d97706" text-anchor="middle">translated into the dialect</text>`
  // the failed old path, shown dashed below: the mistranslation before the update
  body += `<path d="M ${DRV_X + DRV_W} 128 H ${HW_X - 10}" fill="none" stroke="#dc2626" stroke-width="1.6" stroke-dasharray="5 4"/>`
  body += `<path d="M ${HW_X} 128 l -8 -4.5 v 9 z" fill="#dc2626"/>`
  body += `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${(DRV_X + DRV_W + HW_X) / 2}" y="148" font-size="9" font-weight="700" fill="#dc2626" text-anchor="middle">before the update: the wrong dialect — unreadable</text>`
  return `<svg viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="The driver as translator in the printer story. On the left, the word processor holds one set of general print commands. In the middle, the printer driver translates — and this is the box the update repaired. On the right, the printer speaks its own dialect. A solid arrow carries general commands from the program to the driver, and a second arrow carries the translated commands into the printer's dialect. A dashed red arrow below shows the state before the update: the driver spoke the wrong dialect and the printer could not read the commands.">
  <text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${W / 2}" y="22" font-size="12.5" font-weight="700" text-anchor="middle" fill="currentColor">the driver as translator: the update repaired the middle box</text>
  ${body}
  <line x1="24" y1="228" x2="696" y2="228" stroke="#94a3b8" stroke-width="1.4"/>
  <text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${W / 2}" y="246" font-size="10" font-weight="700" fill="#334155" text-anchor="middle">the program never changed; the printer never changed — only the translation between them did</text>
</svg>`
}

function libraryWallSvg(): string {
  // the library wall for the L4 item: three blocks on computed centers —
  // 40,000,000 lines ÷ 50 = 800,000 pages ÷ 500 = 1,600 volumes — with the
  // ballpark inputs named as operator chips.
  const W = 720, H = 230
  const ROW_Y = 70, ROW_H = 90
  const B1_X = 30, B1_W = 180, B2_X = 280, B2_W = 150, B3_X = 490, B3_W = 200
  const CH1_X = 218, CH2_X = 442, CH_W = 40, CH_H = 32
  const block = (x: number, w: number, big: string, small: string, stroke: string, fill: string, ink: string, mid: string) => {
    const cx = x + w / 2
    return `<rect x="${x}" y="${ROW_Y}" width="${w}" height="${ROW_H}" rx="10" fill="${fill}" stroke="${stroke}" stroke-width="2"/>` +
      `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${cx}" y="${ROW_Y + 36}" font-size="15" font-weight="800" fill="${ink}" text-anchor="middle">${big}</text>` +
      `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${cx}" y="${ROW_Y + 58}" font-size="9.5" font-weight="700" fill="${mid}" text-anchor="middle">${small}</text>`
  }
  const chip = (x: number, label: string) => {
    const cx = x + CH_W / 2
    return `<rect x="${x}" y="${ROW_Y + 29}" width="${CH_W}" height="${CH_H}" rx="8" fill="#e2e8f0" stroke="#d97706" stroke-width="1.6"/>` +
      `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${cx}" y="${ROW_Y + 50}" font-size="12" font-weight="800" fill="#d97706" text-anchor="middle">${label}</text>`
  }
  return `<svg viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="The library-wall estimate as three blocks joined by two operator chips. The first block reads 40,000,000 lines of kernel code. A divide-by-50 chip converts it to the second block: 800,000 printed pages at fifty lines per page. A divide-by-500 chip converts that to the third block: 1,600 shelf volumes at five hundred pages per volume. A footer states the arithmetic exactly — forty million divided by fifty equals eight hundred thousand pages; eight hundred thousand divided by five hundred equals one thousand six hundred volumes — and labels it an honest estimate of scale, a wall of shelf volumes, never a claim about quality.">
  <text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${W / 2}" y="24" font-size="12.5" font-weight="700" text-anchor="middle" fill="currentColor">the library wall: 40,000,000 lines priced as printed books</text>
  ${block(B1_X, B1_W, '40,000,000', 'lines of kernel code', '#2563eb', '#e2e8f0', '#1e293b', '#64748b')}
  ${chip(CH1_X, '÷ 50')}
  ${block(B2_X, B2_W, '800,000', 'printed pages at 50 lines each', '#059669', '#e2e8f0', '#334155', '#334155')}
  ${chip(CH2_X, '÷ 500')}
  ${block(B3_X, B3_W, '1,600', 'shelf volumes at 500 pages each', '#2563eb', '#e2e8f0', '#1e293b', '#64748b')}
  <line x1="24" y1="182" x2="696" y2="182" stroke="#94a3b8" stroke-width="1.4"/>
  <text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${W / 2}" y="202" font-size="10.5" font-weight="700" fill="#334155" text-anchor="middle">40,000,000 ÷ 50 = 800,000 pages; 800,000 ÷ 500 = 1,600 volumes — the inputs are the ballpark, the division is exact</text>
  <text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${W / 2}" y="222" font-size="10" font-weight="700" fill="#059669" text-anchor="middle">an honest estimate of scale — a wall of shelf volumes, never a claim about quality</text>
</svg>`
}

/* ------------------------------------------------------------------ */
/* the lesson                                                          */
/* ------------------------------------------------------------------ */

const lesson13: Lesson = {
  id: 'cf-software-the-invisible-half-of-the-machine',
  number: '1.3',
  title: 'Software: the Invisible Half of the Machine',
  concepts: [
    'software: the instructions, their data and their documentation',
    'system software versus application software',
    'the operating system as the machine’s manager',
    'utilities and device drivers',
    'the platform question: binaries and the API',
    'software scale: the library-wall estimate',
    'the licensing families: proprietary to public domain',
  ],
  objectives: [
    'By the end of this lesson you can say what software is, and why the stored-program trick of lesson 1.1 makes it loadable at all.',
    'By the end of this lesson you can sort any program you meet into system software or application software, and give a reason.',
    'By the end of this lesson you can name the operating system’s five big duties and tell what the user sees of each one.',
    'By the end of this lesson you can walk the boot sequence from the power button to the login screen, and say why each hop comes next.',
    'By the end of this lesson you can explain why a program built for one operating system will not run on another, and say what an API is.',
    'By the end of this lesson you can state the honest size of the Linux kernel and read a software license by its family.',
  ],
  prerequisites: ['cf-the-basic-structure-and-operation-of-the-computer', 'cf-a-census-of-hardware-desktops-to-embedded-chips'],
  sources: ['cs-cf-web-ground'],
  blocks: [
    // ---------------- opening ----------------
    { kind: 'para', text: 'Lesson 1.2 counted every family on the hardware side — the desktop on the desk, the laptop beside it, the phone in the pocket, the console under the television, the server rack in the basement, the quiet chip inside the washing machine. Now try a strange thought. Without their other half, every one of them is just furniture. They are pianos with nobody playing. Do you remember ENIAC from lesson 1.1? The visible machine was complete — a room of tubes, arithmetic and memory. But the invisible half barely existed. Setting a new problem meant days of moving switches and plugging cables, while the machine just sat there. The stored-program concept fixed that. Instructions became data in one memory, and the machine’s personality became something you could load — like new sheet music for the piano. This lesson finally meets that personality. Software is the half of the machine you cannot touch. And here is the honest surprise: it is the half that does nearly everything you actually want done. By the end you can sort any program you meet, say what the operating system does all day, walk the boot sequence from the power button to the login screen, read a software license honestly, and state the scale of the largest commonly shared software ever written.' },
    { kind: 'image', src: '/figures/computer-fundamentals/cf-1-3-software.webp', alt: 'A tidy desk with a monitor full of softly blurred code lines that cannot be read.', caption: 'The invisible half, resting on a screen: code lines blurred so you cannot read them. You cannot touch software with a screwdriver — it is instructions, data and documentation — and this lesson finally meets it properly.' },

    // ---------------- what software is ----------------
    { kind: 'heading', text: 'What Software Is' },
    { kind: 'para', text: 'Let us start with the plainest question in the whole field. What *is* software? The hardware of lessons 1.1 and 1.2 is the half you can kick — metal, silicon, glass, plastic. Software is everything the machine is told to be. And the two halves meet in exactly one place. Lesson 1.1 already built that meeting place.' },
    { kind: 'callout', tone: 'definition', title: 'Software', text: 'Software is said to be the set of instructions that tells the hardware what to do — together with the data those instructions work on and the documentation that explains them both. In five-year-old words: software is like a recipe box. The recipes are the instructions. The ingredients are the data. The little notes that explain everything are the documentation. All three together make the software — the invisible half of the machine, the half a screwdriver cannot reach.' },
    { kind: 'para', text: 'A **program** — the instruction-carrying part of software — is an ordered list of instructions the machine obeys blindly. Lesson 1.1 named the machine’s only dance. Fetch, decode, execute — lap after lap under the control unit’s direction, with the program counter walking on. Software is what that loop *eats*. Every instruction the machine ever fetches, decodes and executes is a piece of some program. The program as a whole gives the blind dance its purpose. Nothing inside the loop understands the purpose — the caution of lesson 1.1 still stands. But the purpose arrives anyway, riding into memory as instruction patterns.' },
    { kind: 'callout', tone: 'insight', title: 'The machine’s personality is a file', text: 'The stored-program concept keeps instructions in the same memory as data. So software is *loadable*. A new program is just a new memory image — written in minutes, never a re-wiring. The machine’s personality is a file. The same box of hardware becomes a typewriter, a cinema, a games arcade or a laboratory overnight, and no panel is ever opened. That quiet idea sits beneath every app, every update and every program download you will ever meet.' },
    { kind: 'example', title: 'Take one everyday act and find its invisible half: a commuter checks the next train on a phone.', steps: [
      'Take the act: a thumb taps a timetable app. The next departure appears on the screen.',
      'Now name the visible half: the screen, the touch panel, the processor and memory inside — hardware, the census of lesson 1.2.',
      'So name the invisible half: the app itself, the timetable data it reads, and the notes its makers keep for its maintainers.',
      'Check the trio: the app is the instructions. The timetable is the data. The maintainers’ notes are the documentation. Software is all three parts.',
      'Hence one familiar act splits into a visible half and an invisible half — and the invisible half is the one doing the wanted work.',
    ] },
    { kind: 'para', text: 'The trio deserves one honest pause. Documentation is software too, in the field’s wide sense. The makers’ notes travel with the program. They keep it fixable, and they outlive the makers’ memories. And data is not an afterthought. A program without data is a recipe with no ingredients. When this book says *software*, it means the whole trio.' },
    { kind: 'terms', items: [
      { term: 'Software', def: 'Software is said to be the instructions that tell the machine what to do, plus the data they work on and the notes that explain them both.' },
      { term: 'Program', def: 'A program is said to be a list of instructions in order, telling the machine step by step what to do — the piece of software the machine obeys blindly.' },
    ] },

    // ---------------- the two great families ----------------
    { kind: 'heading', text: 'The Two Great Families' },
    { kind: 'para', text: 'Every program you will ever meet belongs to one of two great families. Think of sorting toys into two boxes: the toys you play with, and the toys that keep the playroom itself tidy. The boundary here is the *job*, not the machine — which makes it a steadier census than the hardware census of lesson 1.2. Ask any program one honest question. Who is served — the machine itself, or the user doing their work? The answer sorts everything.' },
    { kind: 'callout', tone: 'definition', title: 'System software', text: 'System software is said to be the family of programs that manage the machine itself and provide the platform on which other programs run. In five-year-old words: system software is the tidy-up crew. It does not do your homework for you. It keeps the playroom working, so you can. Its three named kinds are the operating system, utility programs and device drivers.' },
    { kind: 'callout', tone: 'definition', title: 'Application software', text: 'Application software is said to be the family of programs that do the user’s own work — writing, browsing, playing, editing. In five-year-old words: application software is your own toy box. These are the programs you pick up to do *your* things — write, browse, play, edit — and they all ride on the platform the system family builds underneath.' },
    { kind: 'figure', caption: 'The two great families drawn as one tree. Software sits at the root. The left branch is system software — the operating system, utility programs and device drivers — managing the machine. The right branch is application software — word processor, browser, game, media editor — doing the user’s work. Every program you will ever meet sits somewhere on this tree.', svg: softwareFamilyTreeSvg() },
    { kind: 'table', caption: 'The family census: what each common program is for. The job, not the brand, decides the family.', head: ['Program', 'Family', 'What it is for'], rows: [
      ['operating system', 'system', 'manages the machine itself; the platform'],
      ['utility programs', 'system', 'housekeeping: cleanup, backup, scans'],
      ['device drivers', 'system', 'one translator per device family'],
      ['word processor', 'application', 'the user’s writing work'],
      ['browser', 'application', 'the user’s reading of the web'],
      ['game', 'application', 'the user’s play'],
      ['media editor', 'application', 'the user’s photo, audio, video work'],
    ] },
    { kind: 'para', text: 'Read the census by its boundary, not its members. The left column keeps the machine itself healthy and usable. The right column hands the user finished work. A browser is as large and as clever as many an operating system. Size proves nothing here. The *service direction* decides. That one little test is all the classification you need in this field.' },
    { kind: 'para', text: 'For example, sort these everyday programs. The test is always who is served:' },
    { kind: 'list', marker: 'roman', items: [
      'the program that backs up the disk overnight — the machine’s own tidying: a utility, system software;',
      'the photo editor the wedding photographer uses all day — the user’s own creative work: application software;',
      'the little translator that makes a newly plugged printer work — a device driver: system software;',
      'the word processor this very book is drafted on — the user’s writing work: application software;',
      'the program that quietly scans the disk for malware — the machine’s guard duty: a utility, system software;',
      'the racing game the exam-weary student plays at midnight — the user’s play: application software.',
    ] },
    { kind: 'example', title: 'Classify the eight programs of a school computer room into the two great families: a timetable app, the operating system, a backup utility, a browser, the touchpad driver, a media editor, an antivirus program, a report-writing word processor.', steps: [
      'Split the eight with the honest test: who is served — the machine, or the user?',
      'Now the machine-servers: the operating system (the manager), the backup utility, the touchpad driver and the antivirus program. Four — all system software.',
      'So the user-servers: the timetable app, the browser, the media editor and the word processor. Four — all application software.',
      'Check the count: a $4 + 4 = 8$ split, matching the family tree’s two halves exactly.',
      'Hence the whole classification rides one question, asked eight times. You never needed to know a single brand.',
    ] },
    { kind: 'terms', items: [
      { term: 'System software', def: 'System software is said to be the programs that manage the machine itself and build the platform for others — the operating system, utilities and device drivers.' },
      { term: 'Application software', def: 'Application software is said to be the programs that do the user’s own work — writing, browsing, playing, editing — riding on the platform the system family builds.' },
    ] },

    // ---------------- the operating system ----------------
    { kind: 'heading', text: 'The Operating System: the Manager' },
    { kind: 'para', text: 'The heart of system software is one program: the operating system. It is the program that is *always* running. It starts when the machine finishes booting. It stops only when the machine is switched off. Every other program, however grand, runs as its guest. Think of a teacher who never leaves the classroom. What follows is the visible half of its invisible work: five duties you can actually watch, if you know where to look.' },
    { kind: 'callout', tone: 'definition', title: 'Operating system', text: 'The operating system (OS) is said to be the system program that manages the machine’s resources — its processes, its memory, its files and its devices — and provides the user interface on which every other program runs. In five-year-old words: the operating system is the machine’s manager. Every program must ask it, and only it may touch the tools. That is why it is called the one trusted intermediary.' },
    { kind: 'para', text: 'Watch the manager work, duty by duty. **Process management** — the taking-turns duty — lets many programs share one machine. One processor cannot serve two masters at the same instant. So the manager takes turns, switch after switch, so fast that each program feels it owns the whole machine. **Memory management** gives each of those programs its share of RAM and keeps the shares from stepping on one another. Each program *believes* it owns the memory it uses. The belief holds because the manager enforces it.' },
    { kind: 'para', text: '**File management** turns storage into names. You open *letters* or *photos*, never a numbered address. The manager keeps the map from the names you meet to the places the machine keeps. **Device management** opens one honest road to every device. The disk, the screen, the printer and the gamepad are all reached through the manager, never grabbed directly. And the **user interface** is the duty you meet most of all. It is the desktop, the icons, the menus and the touch targets — or the typed command line. Pictures or typed words is a design choice. It is not a difference of species.' },
    { kind: 'table', caption: 'What the operating system does, next to what the user ever sees of it. The duty hides. Its effects are everywhere.', head: ['The OS duty', 'What the user sees'], rows: [
      ['process management', 'many apps open at once; nothing freezes'],
      ['memory management', 'apps run together without trampling'],
      ['file management', 'files with names, kept in folders'],
      ['device management', 'plug in a printer; it simply works'],
      ['the user interface', 'the desktop, icons and menus you touch'],
    ] },
    { kind: 'figure', caption: 'The operating system as the manager. Four application programs — word processor, browser, game, media editor — ask downward through the one manager box. The manager alone commands the hardware row below: CPU, RAM, disk, screen, printer. No program touches the hardware directly. Every arrow passes through the manager.', svg: osAsManagerSvg() },
    { kind: 'derivation', title: 'Why n programs need a manager', statement: 'A machine must run $n$ programs on $d$ devices. Two designs are on the table: let every program drive every device itself, or install one trusted manager between them. The claim: the manager is cheaper for everyone.', steps: [
      { label: 'Count the work under no manager', formula: 'n \\times d \\text{ driver codes}', explanation: 'With no manager, each of the $n$ programs must carry its own working code for each of the $d$ devices. Every device’s how-to gets written $n$ times over — once per program.' },
      { label: 'Count the work under one manager', formula: 'd \\text{ drivers} + 1 \\text{ manager}', explanation: 'Put one manager in the middle, and each device’s how-to is written once, inside the manager — $d$ drivers plus the manager itself. Every program simply asks.' },
      { label: 'Let the machine grow', formula: 'n \\to 2n: \\quad 2n \\times d \\text{ versus } d', explanation: 'Add programs, and the no-manager bill grows in step. Double the programs, double the bill. The managed bill does not move. The machine grows in programs without growing in device code.' },
      { label: 'Price the trust', formula: '\\text{one honest channel} < n \\text{ rival channels}', explanation: 'One channel is also one honest referee. No program can snatch a device out of another’s hands. The machine can serve many masters because it serves them one at a time, in turns too fast to notice.' },
    ], result: 'Thus, $n$ programs on bare metal need $n \\times d$ driver codes, while the same $n$ programs with one operating system need only $d$ — the manager writes each device once and serves every program with it.' },
    { kind: 'callout', tone: 'insight', title: 'The manager is itself a program', text: 'Note honestly what the manager is made of. The operating system is itself a program. It rides the same fetch–decode–execute loop of lesson 1.1 as the humblest calculator toy. Its power comes from position, not from different matter: everything must pass through it. The deeper machinery — interrupts, scheduling, protection — belongs to the Operating Systems course. This lesson only opens its door.' },
    { kind: 'example', title: 'Four programs, one machine: find the manager’s duty in each part of the scene.', steps: [
      'Take the scene: a word processor holds an open letter, a browser streams a lecture, a backup utility copies the disk, and an antivirus scan runs quietly behind them.',
      'Now all four share one processor. The turns are woven so fast that nobody notices: process management.',
      'So all four sit in RAM without stepping on one another, each believing it owns its share: memory management.',
      'Check the letter and the backup. Both are named files in folders — file management. And the disk they use is reached through one channel, not four: device management.',
      'Hence one ordinary screen of work is the manager doing every duty at once. Invisibly — which is the whole point of management.',
    ] },
    { kind: 'para', text: 'One question is left, and it is the oldest one in the field. Where does the manager *come from*? Every program must be loaded into memory by something. The operating system is a program. So who loads the loader? The answer is a fixed ritual every machine performs from cold. It is called the boot sequence.' },
    { kind: 'algorithm', title: 'The Boot Sequence', lines: [
      { code: 'power on:', note: 'you press the button — electricity arrives, and nothing else works yet' },
      { code: '  firmware checks the hardware (POST)', note: 'the power-on self-test: the motherboard’s own tiny program checks RAM, ports and display before trusting any disk' },
      { code: '  firmware finds the bootloader', note: 'the firmware hunts on the storage for the little loader program, then runs it' },
      { code: '  bootloader loads the kernel', note: 'the loader carries the kernel — the operating system’s core — from disk into memory, then hands over the keys' },
      { code: '  kernel starts drivers + services', note: 'the kernel wakes the device drivers and the background helpers, one translator per device family' },
      { code: 'login screen appears', note: 'the manager is fully awake: it asks who you are, and everything you do next passes through it' },
    ], note: 'Why the firmware lives on the motherboard: someone must run before any disk exists. A disk is a device, and reaching a device needs software, which must itself be loaded by something. The firmware breaks the circle. It is a small permanent program kept on the board itself — always there, never needing a load. "Boot" is the old short word for this cold start. Picture the machine lifting itself by its own bootstraps: one small program loads a bigger one, and each hop is more capable than the last.' },
    { kind: 'figure', caption: 'The boot sequence drawn as one strip. Six stages in a row: power on, the firmware’s POST, the bootloader hop, the kernel load, drivers and services, the login screen. Each stage has its owner printed above, the hops are joined by arrows, and each handover loads the program that loads the next.', svg: bootSequenceStripSvg() },
    { kind: 'example', title: 'Walk the boot trace: say who owns the machine at each stage, and why each hop must come before the next.', steps: [
      'Take the six stages in order: power on, POST, bootloader, kernel, drivers + services, login.',
      'Now the first two belong to the firmware. It must check the hardware before trusting any disk, because it existed before disks could be read at all.',
      'So the bootloader is the first disk program. The firmware is too small to load a whole kernel, so it loads a loader — and the loader can.',
      'Check the kernel. Once loaded, it starts the drivers, for no device works without its translator. Services follow, and the machine becomes ready.',
      'Hence the login screen is last. The manager must be complete before it can ask who you are. Each hop loads the program that loads the next.',
    ] },
    { kind: 'callout', tone: 'historical', title: 'The operating system arc', text: 'The manager has a short, loud history. UNIX was born in 1969 at Bell Labs. Its makers were Ken Thompson and Dennis Ritchie. By 1973 it was rewritten in C — a landmark, because an operating system was now written in a portable language instead of one machine’s assembly. Now the personal-computer side. Microsoft licensed 86-DOS — nicknamed QDOS, "Quick and Dirty Operating System" — from Seattle Computer Products. It bought full rights in July 1981, and PC DOS 1.0 shipped with the first IBM PC in August 1981. Windows 1.0 arrived in November 1985 as a graphical shell, and in later generations it grew into an operating system family of its own. The Linux kernel began with Linus Torvalds in August 1991 — a hobby for 386 PCs, released under the GPL. Today it anchors servers, supercomputers and the Android world. Then came the mobile era: iPhone OS 1 in 2007, and Android 1.0 — the first commercial version — on 23 September 2008. Every date above is web-verified, and every system named is still somebody’s daily manager.' },
    { kind: 'terms', items: [
      { term: 'Operating system', def: 'The operating system is said to be the machine’s manager — the system program that looks after processes, memory, files and devices and provides the interface other programs run on.' },
      { term: 'Kernel', def: 'The kernel is said to be the operating system’s core — loaded first at boot, it starts the drivers and manages everything after.' },
      { term: 'Firmware', def: 'Firmware is said to be the small permanent program living on the motherboard itself — it runs the power-on self-test and loads the bootloader before any disk exists.' },
    ] },

    // ---------------- utilities and device drivers ----------------
    { kind: 'heading', text: 'Utilities and Device Drivers' },
    { kind: 'para', text: 'Two kinds of system software sit beside the manager, and both are easy to underrate. The first kind is the maintenance crew: **utility programs**. They tidy, guard and repair the machine itself. Disk cleanup sweeps out the leftovers of finished work. Backup copies your earned data to a safe place. Compression packs files into smaller parcels. Antivirus scans hunt known malware. These are *families of jobs*, not brands. A fundamentals lesson names the work. Any maker’s tool that does the work belongs to the family.' },
    { kind: 'callout', tone: 'definition', title: 'Utility program', text: 'A utility program is said to be a system program that maintains or guards the machine itself rather than doing the user’s work. In five-year-old words: utilities are the tidiers and guards of the playroom. Cleanup, backup, compression and antivirus scanning are the classic families.' },
    { kind: 'para', text: 'For example, spot the utility families in one ordinary week:' },
    { kind: 'list', marker: 'roman', items: [
      'Sunday’s overnight copy of the week’s saved files to a second disk — the backup family;',
      'the mid-week tidy that sweeps out leftover temporary files — the cleanup family;',
      'the archive that packs a term’s work into one smaller parcel for sending — the compression family;',
      'the quiet nightly hunt for known malware — the antivirus family.',
    ] },
    { kind: 'example', title: 'Classify the maintenance jobs: (a) an overnight backup; (b) a defragment-style tidy-up of scattered storage; (c) an antivirus scan.', steps: [
      'Take the honest test: who is served — the user’s own work, or the machine itself?',
      'Now the overnight backup guards the machine’s saved data — housekeeping: a utility of the backup family.',
      'So the defragment-style tidy re-arranges the machine’s own storage — housekeeping again: a utility of the cleanup family.',
      'Check the antivirus scan. It hunts malware that would harm the machine — the guard duty of the scanning family: a utility.',
      'Hence all three are utilities. None does the user’s work. Each keeps the machine itself healthy — system software throughout.',
    ] },
    { kind: 'para', text: 'The second kind is stranger and more important than it looks: the **device driver**. Every device speaks its own dialect. The printer speaks one language. The gamepad speaks another. Each graphics card speaks a third. The operating system would rather speak one general device language to all of them. A driver is the small program that stands between and translates. There is one driver per device family. It lives in the system layer, invisible — until it fails or improves. The graphics example is the classic one, and it explains a household phrase: *driver update*.' },
    { kind: 'callout', tone: 'definition', title: 'Device driver', text: 'A device driver is said to be a small system program that translates between one device family and the operating system. In five-year-old words: a driver is a translator standing between the manager and one kind of hardware. The OS speaks general device language; the driver renders it into the dialect one maker’s parts understand.' },
    { kind: 'example', title: 'The translator at work: why can the same game run on two very different graphics cards?', steps: [
      'Take the two cards. Different makers, different dialects — neither understands the other’s commands.',
      'Now the game is one program. It gives general draw commands in the operating system’s graphics language, not in either card’s dialect.',
      'So each card ships with its own driver. Card A’s driver translates the general commands into A’s dialect. Card B’s driver renders the same commands into B’s.',
      'Check the win. The game is written once. The translating is done twice — by two small system programs, not by the game.',
      'Hence the same game runs on both cards because the drivers carry the translation. That is exactly why "driver update" is a household phrase.',
    ] },
    { kind: 'terms', items: [
      { term: 'Utility program', def: 'A utility program is said to be a system program that tidies or guards the machine itself — cleanup, backup, compression and antivirus scanning are its families.' },
      { term: 'Device driver', def: 'A device driver is said to be a small system program that translates between one device family and the operating system — one translator per family.' },
    ] },

    // ---------------- application software and the platform ----------------
    { kind: 'heading', text: 'Application Software and the Platform Question' },
    { kind: 'para', text: 'On the application side, the census is a census of *work*. The productivity family carries the user’s writing, counting and presenting — word processors, spreadsheets, slide-makers. The browser family reads the living web. The creative family edits photo, audio and video. The game family plays — and, incidentally, it is the most demanding guest any machine ever hosts, and the reason gaming hardware sells at all. Every application, whatever its work, shares one dependence: it cannot reach the machine except by asking the manager.' },
    { kind: 'callout', tone: 'definition', title: 'Application programming interface (API)', text: 'An application programming interface (API) is said to be the published set of calls through which application programs ask the operating system for services — opening files, drawing windows, sending network traffic, reaching devices. In five-year-old words: an API is the manager’s service counter. The app walks up and asks. The operating system does the reaching.' },
    { kind: 'para', text: 'And now the platform honesty — the part of this lesson that saves the most confusion later. A program, once *compiled*, is machine code tied to two things at once. First, the instruction dialect of one processor line. Second, the exact call names of one operating system’s service counter. Take that binary to a machine with a different operating system, and two mismatches greet it. The new processor may not speak its dialect at all. And even if it does, the names it calls at the service counter were never taught to the other manager. That is why one title ships as *for Windows*, *for Mac* and *for Linux* editions. Not three products — three platform bindings of one source. The deeper story of instruction dialects belongs to chapter 4 of this book, "Inside the Box".' },
    { kind: 'callout', tone: 'warn', title: 'A program is not a program', text: 'A caution worth boxing. "It is a program, so it runs anywhere" is false twice over. Compiled code is dialect-bound to an instruction set, and service-counter-bound to one operating system’s API. The honest sentence is "this binary runs on this platform". The honest everyday evidence is the row of editions on any software download page.' },
    { kind: 'example', title: 'One source, three editions: why does the same application ship separately for Windows, for Mac and for Linux?', steps: [
      'Take the one source: the makers’ human-written code — one program in principle.',
      'Now compiling it for Windows binds it twice. It is tied to that machine’s instruction dialect and to that manager’s service counter — its API.',
      'So the same source compiled for Mac is a different binary — Mac dialect, Mac API — and again for Linux. Three editions, one program in source.',
      'Check the user’s evidence. The download page offers the three editions side by side. Not three products — three platform bindings of one.',
      'Hence the platform question in one sentence: an application rides a platform, and a binary is married to the platform it was compiled for.',
    ] },
    { kind: 'terms', items: [
      { term: 'Platform', def: 'A platform is said to be the pair of hardware and operating system a program is compiled to run on — the ground an application rides.' },
      { term: 'Application programming interface (API)', def: 'An application programming interface (API) is said to be the published set of calls through which applications ask the operating system for its services.' },
    ] },

    // ---------------- how big is software ----------------
    { kind: 'heading', text: 'How Big Is Software' },
    { kind: 'para', text: 'Scale deserves one honest paragraph, because it is the question every beginner eventually asks. How much software is there? The single most striking verified answer concerns the Linux kernel — the same kernel that began as a hobby in August 1991, now the largest commonly shared open codebase in the world. It surpassed forty million lines of code in early 2025 — about $40{,}000{,}000$. What does such a number even mean? A derivation prices it the only way a number that large can be *felt*: as a library.' },
    { kind: 'derivation', title: 'The library wall', statement: 'Price the honest scale of the Linux kernel as printed books, using two labelled ballpark inputs: a printed page carries roughly 50 lines, and a typical shelf volume carries roughly 500 pages. The claim: the kernel prices as a library wall.', steps: [
      { label: 'Take the input', formula: '40{,}000{,}000 \\text{ lines}', explanation: 'Start from the pinned scale: the kernel passed 40,000,000 lines of code in early 2025. That line count is exact — the only exact number in this derivation.' },
      { label: 'Convert to pages', formula: '40{,}000{,}000 \\div 50 = 800{,}000 \\text{ pages}', explanation: 'At roughly 50 lines per printed page, the kernel fills $800{,}000$ pages — exact, given the assumption.' },
      { label: 'Convert to volumes', formula: '800{,}000 \\div 500 = 1{,}600 \\text{ volumes}', explanation: 'At roughly 500 pages per shelf volume, those pages bind into about $1{,}600$ volumes — a wall of shelving.' },
      { label: 'Test the ballpark', formula: '40{,}000{,}000 \\div 40 = 1{,}000{,}000 \\text{ pages}', explanation: 'Try a softer input — 40 lines per page — and the wall becomes $1{,}000{,}000$ pages, or $2{,}000$ volumes. The estimate moves by a factor of only $2{,}000 \\div 1{,}600 = 1.25$, so the order of magnitude stands.' },
    ], result: 'Thus, $40{,}000{,}000 \\div 50 = 800{,}000$ pages, and $800{,}000 \\div 500 = 1{,}600$ volumes — the kernel prices, honestly, as a library wall of about $1{,}600$ volumes.' },
    { kind: 'callout', tone: 'warn', title: 'Quantity is not quality', text: 'A caution the number invites. A 40,000,000-line kernel is not "better" than the ten-thousand-line controller riding a washing machine. Both do their jobs, and each would be absurd in the other’s post. Size measures work spent, never worth achieved. Read the library wall as a scale of effort, not a ranking.' },
    { kind: 'example', title: 'Price the kernel on the library wall: 40,000,000 lines at 50 lines per printed page, then 500 pages per shelf volume.', steps: [
      'Take the pinned scale: about $40{,}000{,}000$ lines of code — the kernel’s honest size in early 2025.',
      'Now the page hop: $40{,}000{,}000 \\div 50 = 800{,}000$ printed pages.',
      'So the volume hop: $800{,}000 \\div 500 = 1{,}600$ shelf volumes — one library wall.',
      'Check both round trips: $1{,}600 \\times 500 = 800{,}000$ and $800{,}000 \\times 50 = 40{,}000{,}000$ — the arithmetic closes exactly.',
      'Hence the kernel is honest wall-scale. A wall, note — never a judgement. The estimate prices scale alone.',
    ] },
    { kind: 'para', text: 'Everything in that derivation except the 40,000,000 itself is a labelled ballpark — "roughly", "typical", "about". That honesty is the habit this book keeps wherever an estimate stands in for a count. Soft inputs, hard division, a clearly labelled answer. An estimate earns its place by naming its guesses. A number that hides them is not an estimate. It is a guess dressed as one.' },

    // ---------------- licensing ----------------
    { kind: 'heading', text: 'Licensing: the Honest First Meeting' },
    { kind: 'para', text: 'One last meeting belongs in this first lesson on software, because it is the one you personally transact earliest. When you "buy" a program, you almost never buy the program. You buy *permission*. Think of a museum ticket: you may walk in and look all you like, but the paintings are not yours. The legal instrument that states the permission is the software license. Its families are few enough to learn on first meeting.' },
    { kind: 'callout', tone: 'definition', title: 'Software license', text: 'A software license is said to be the legal instrument that states what a user may do with a program — use it, copy it, study it, change it, redistribute it, or some stated subset of these. In five-year-old words: a license is the rules sheet in the toy box. It says what you may do with the toy. Buying the box usually buys the rules sheet, not the toy.' },
    { kind: 'table', caption: 'The licensing families at a first meeting. Price, source and redistribution rights decide the family.', head: ['Licensing family', 'What you pay', 'Source code + rights'], rows: [
      ['proprietary', 'a price, per copy', 'closed; no right to change or share'],
      ['freeware', 'nothing', 'still closed; free of charge only'],
      ['shareware', 'try free, then pay', 'closed; payment on trust'],
      ['open source', 'varies', 'open; study, change, redistribute'],
      ['public domain', 'nothing', 'no rights reserved at all'],
    ] },
    { kind: 'para', text: 'The families are easiest to believe through one story. Android’s core is open source. Google built it around the Linux kernel — the same GPL lineage this lesson met in the historical arc. And because the license granted study, change and redistribution, hundreds of makers could carry that one core into their own handsets. Each shaped it to its own screens and markets. A proprietary license would have needed one owner’s permission hundreds of times over. The open license made a whole fleet possible with one granted freedom. That is the entire practical meaning of the license families: what the license permits, the world can build on. The practice of choosing, installing and updating under these families belongs to chapter 5 of this book, "Installing, Updating and Licensing Honestly". This lesson opens the door and hands off.' },
    { kind: 'example', title: 'Read three licenses honestly: (a) free of charge, no source offered, no redistribution permitted; (b) full use granted for a trial period, then payment asked; (c) source code shipped, with study, change and redistribution granted.', steps: [
      'Take each license by its three clues: the price, the source, the sharing right.',
      'Now (a) charges nothing, but offers no source and grants no sharing. Free of charge, still proprietary — freeware, the family most often mistaken for its rival.',
      'So (b) grants full use for a trial, then asks payment on trust — the try-then-pay family: shareware.',
      'Check (c): the source ships, and study, change and sharing are granted — open source, the GPL’s family.',
      'Hence three licenses, three families — and one honest habit: read what is *granted* before you call anything "free".',
    ] },
    { kind: 'terms', items: [
      { term: 'Software license', def: 'A software license is said to be the rules sheet stating what a user may do with a program — use, copy, study, change, redistribute, or a subset of these.' },
      { term: 'Proprietary software', def: 'Proprietary software is said to be software whose license charges for use and keeps the source closed — you get permission to use, never the right to change or share.' },
      { term: 'Freeware', def: 'Freeware is said to be software given free of charge but still proprietary — no source offered, no sharing right granted.' },
      { term: 'Shareware', def: 'Shareware is said to be software you may try in full, with payment asked afterwards on the honour system.' },
      { term: 'Open-source software', def: 'Open-source software is said to be software whose license lets you study, change and share the source code — the GPL being the classic instrument.' },
      { term: 'Public-domain software', def: 'Public-domain software is said to be software to which no rights are reserved at all — anyone may use, change or sell it without asking.' },
    ] },

    // ---------------- exam corner ----------------
    { kind: 'heading', text: 'Exam Corner' },
    { kind: 'callout', tone: 'exam', title: 'What the awareness papers ask of this lesson', text: 'Banking and SSC computer-awareness papers ask this lesson directly, in three recurring shapes. Shape one: system-versus-application classification ("which of the following is system software?"). Shape two: operating-system function identification ("which duty is process management?"). Shape three: licensing types ("freeware differs from open-source software because —"). The exercise items below include exam-style items in that idiom. They are original items written to the pattern, honestly labelled as such, never presented as real past paper questions.' },
    { kind: 'para', text: 'From the above discussion, it follows that the machine of lessons 1.1 and 1.2 was half a machine. The invisible half is software — loadable instructions riding the stored-program concept — and it splits into two great families by a single honest test. System software serves the machine itself: the operating system, the utilities, the drivers. Application software serves the user’s work. The operating system is the manager that makes sharing possible — processes, memory, files, devices and the interface — and it arrives by the boot sequence’s six hops, each program loading the next. Applications ride the manager’s API, and a compiled binary stays married to the platform it was compiled for. Scale is honest wall-scale: the kernel’s 40,000,000 lines price, ballpark, as 800,000 pages — about $1{,}600$ volumes. And licensing is permission, in five families from proprietary to public domain.' },
    { kind: 'list', marker: 'roman', items: [
      'software means instructions plus data plus documentation — the invisible half, loadable because instructions live in memory like data;',
      'the two families: system software manages the machine; application software does the user’s work — the test is always who is served;',
      'the operating system manages processes, memory, files and devices, and provides the interface — one trusted intermediary for all;',
      'the boot sequence runs power on → POST → bootloader → kernel → drivers + services → login, each hop loading the next;',
      'a compiled binary runs only on its own platform — its instruction dialect plus its manager’s API;',
      'licensing is permission, in five families — and free of charge never means free to modify.',
    ] },

    // ---------------- quiz ----------------
    { kind: 'quiz', items: [
      { q: 'Which of the following is system software?', options: ['A word processor', 'A photo editor', 'An operating system', 'A racing game'], answer: 2, explain: 'Option 3 is correct: the operating system manages the machine itself and provides the platform — the very definition of system software. Option 1 is a writing tool doing the user’s work: application software. Option 2 likewise serves the user’s creative work, not the machine. Option 4 is the purest application of all — play, served directly, with the platform provided by others.' },
      { q: 'What does the operating system’s process management actually do?', options: ['It runs each program to completion before any other may start', 'It shares the one machine among many programs, in turns nobody sees', 'It compresses stored files so that more of them fit', 'It translates print commands into a printer’s own dialect'], answer: 1, explain: 'Option 2 is the duty: many programs share one processor, in woven turns too fast to notice — the invisible referee. Option 1 describes the one-master-at-a-time machine the manager exists to overcome. Option 3 is a utility’s job — the compression family — not the sharing duty. Option 4 is a device driver’s job, the translator between one device family and the OS.' },
      { q: 'What is a device driver?', options: ['A small system program that translates between one device family and the operating system', 'A backup copy of a program kept off-site for emergencies', 'The name of the chip inside every printer', 'A license that permits hardware to be resold'], answer: 0, explain: 'Option 1 is the definition: the driver translates the operating system’s general device language into one device family’s own dialect. Option 2 confuses the translator with a backup utility’s output — different family, different job. Option 3 mistakes a hardware part for the software that serves it. Option 4 drags licensing words into hardware — a license governs software use, and no chip is named a driver.' },
      { q: 'When you buy a piece of software, what is it that you usually buy?', options: ['The program’s source code and its trade secrets', 'A share in the company that made it', 'The factory rights to manufacture further copies', 'A license — the permission to use, as the agreement states'], answer: 3, explain: 'Option 4 is the honest rule: you buy a license — the legal instrument stating what you may do, namely use, on the stated terms. Option 1 describes what proprietary licensing withholds: the source stays closed, and trade secrets stay secret. Option 2 confuses a purchase with an investment — buying permission makes you an owner of nothing. Option 3 is exactly backwards: the copying rights stay with the copyright holder, which is why the license exists at all.' },
      { q: 'Which licensing family grants the right to study the source code, change it, and redistribute both the original and the changes?', options: ['Freeware', 'Shareware', 'Open source', 'Public domain'], answer: 2, explain: 'Option 3 is right: open-source licenses grant study, change and redistribution of the source — the GPL being the classic instrument, the Linux and Android lineage its witness. Option 1 is the commonest trap: freeware is free of charge but closed — no source, no rights beyond use. Option 2 is try-then-pay, still closed after payment. Option 4 grants everything with no license asked at all — but it is the rarity, not the family the GPL built, and this question asks for the granting family.' },
    ] },

    // ---------------- formula cards ----------------
    { kind: 'formula', name: 'The boot order', latex: '\\text{power on} \\to \\text{POST} \\to \\text{bootloader} \\to \\text{kernel} \\to \\text{login screen}', note: 'the cold-start ritual: each hop loads the program that loads the next — firmware first, because it must run before any disk exists.' },
    { kind: 'formula', name: 'The two-families census', latex: '\\text{software} = \\text{system software} + \\text{application software}', note: 'the boundary is the job, not the machine: the system family serves the machine itself (OS, utilities, drivers); the application family serves the user’s work.' },
    { kind: 'formula', name: 'The library-wall estimate', latex: '40{,}000{,}000 \\div 50 = 800{,}000 \\text{ pages}; \\quad 800{,}000 \\div 500 = 1{,}600 \\text{ volumes}', note: 'the kernel priced as printed books — soft inputs (roughly 50 lines per page, roughly 500 pages per volume), hard division, one honestly labelled wall.' },
    { kind: 'formula', name: 'The license families', latex: '\\text{proprietary} / \\text{freeware} / \\text{shareware} / \\text{open source} / \\text{public domain}', note: 'five families by price, source and redistribution — buying software buys permission, and free of charge never means free to modify.' },
    { kind: 'formula', name: 'The manager count', latex: 'n \\times d \\text{ bare metal} \\;\\; \\text{vs} \\;\\; d \\text{ with one operating system}', note: 'each device’s driver written once inside the OS serves every program — the arithmetic behind the manager’s existence.' },

    // ---------------- exercises ----------------
    { kind: 'exercises', sets: [
      { level: 'L1', questions: [
        { q: 'Classify each of these programs into the two great families, with a reason: (a) a disk cleanup tool; (b) a word processor; (c) the touchpad driver; (d) a web browser.', solution: [
          'Take the honest test: who is served — the machine itself, or the user doing their work?',
          'Now the disk cleanup tool tidies the machine’s own storage — housekeeping: system software, a utility.',
          'So the word processor serves the user’s writing work — application software.',
          'Check the remaining pair. The touchpad driver translates for one device family — system software. The browser does the user’s reading of the web — application software.',
          'Hence (a) and (c) ride the system half, (b) and (d) the application half — the split the panels below draw.',
        ], answer: '(a) system software — a utility; (b) application software; (c) system software — a device driver; (d) application software.', figures: [
          { caption: 'The two families for this answer: the cleanup tool and the touchpad driver ride the system panel; the word processor and the browser ride the application panel.', svg: solutionFamilyTreeSvg() },
        ] },
        { q: 'Classify each of these onto the two great families: (a) an antivirus program; (b) a photo editor; (c) the operating system itself; (d) a chess program.', solution: [
          'Take the honest test again: the machine, or the user?',
          'Now the antivirus program guards the machine itself — system software, a utility.',
          'So the photo editor does the user’s creative work — application software.',
          'Check the remaining pair. The operating system manages the machine itself — system software, the manager. The chess program serves the user’s play — application software.',
          'Hence (a) and (c) are system software; (b) and (d) are application software.',
        ], answer: '(a) system software — a utility; (b) application software; (c) system software — the manager; (d) application software.' },
      ] },
      { level: 'L2', questions: [
        { q: 'Two programs run at once on one machine, and neither knows the other is there. Which duty of the operating system is at work, and what is it actually doing?', solution: [
          'Take the scene’s clues: many programs, one machine, and neither one knowing the other exists.',
          'Now one processor cannot serve two masters at the same instant. So the manager takes turns, giving each program its slice so fast that neither notices the other exists.',
          'So the duty is process management: sharing the machine between programs that never meet.',
          'Hence the invisible referee is the OS’s process management — turns, not miracles.',
        ], answer: 'process management — the operating system takes turns between the programs so fast that neither notices.' },
        { q: 'A printer that failed on a new machine works right after its driver is updated. What was the driver doing before and after, and why did the update fix it?', solution: [
          'Take the three parties: the application, the operating system, and the printer speaking its own dialect.',
          'Now the driver is the translator between the OS’s general print language and this printer’s own dialect — a small system program, one per device family.',
          'So the fault was a mistranslation. The old driver could not render the general commands into this printer’s actual dialect — the middle box was broken, not the printer and not the program.',
          'Check the fix. The updated driver translates the same general commands correctly into the printer’s dialect. The OS never changed. The printer never changed.',
          'Hence the update repaired the translating layer — the one place the two languages meet.',
        ], answer: 'the driver translates OS print commands into the printer’s own dialect; the update fixed the translation — the program and the printer were unchanged.', figures: [
          { caption: 'The translation chain for this printer story: the program’s general commands pass through the driver, which renders them into the printer’s dialect — the update repaired the middle box.', svg: driverTranslatorSvg() },
        ] },
      ] },
      { level: 'L3', questions: [
        { q: 'Put these boot stages in the honest order and justify each hop: the login screen, the firmware’s POST, power on, the kernel load, the bootloader.', solution: [
          'Take the rule: each hop loads the program that loads the next — the machine grows more capable stage by stage.',
          'Now first comes power on — nothing works before electricity arrives. Then the firmware’s POST checks the hardware before any disk is trusted.',
          'So the bootloader follows as the first disk program — small enough for the firmware to run — and it loads the kernel, the manager’s core.',
          'Check the last hop. Drivers and services start under the kernel, and only then can the login screen ask who you are.',
          'Hence the order is power on → POST → bootloader → kernel → login screen — each stage the loader of the next.',
        ], answer: 'power on → firmware POST → bootloader → kernel → login screen, each hop loading the next.', figures: [
          { caption: 'The honest boot order for this question: the firmware’s POST before any disk is read, the bootloader as the first disk program, the kernel, then the login screen.', svg: solutionBootStripSvg() },
        ] },
        { q: 'Classify these maintenance jobs and name the utility family each belongs to: (a) an overnight backup of earned files; (b) a defragment-style tidy-up of scattered storage; (c) an antivirus scan.', solution: [
          'Take the test one more time: housekeeping for the machine, or the user’s own work?',
          'Now the overnight backup guards the machine’s earned data — the backup family: a utility.',
          'So the defragment-style tidy re-arranges the machine’s own storage — the cleanup family: a utility.',
          'Check the antivirus scan. It hunts malware that would harm the machine — the scanning family: a utility.',
          'Hence all three are utilities — system software serving the machine itself, never the user’s work.',
        ], answer: 'all three are utilities — the backup, cleanup and antivirus-scanning families, all system software.' },
        { q: 'Name the operating-system duty at work in each moment: (a) three programs sit in memory at once, each behaving as if it owned the RAM; (b) a saved letter opens by its name, not by a memory address; (c) a newly plugged gamepad works at once, with no new application installed.', solution: [
          'Take the three moments one at a time, asking which duty owns each.',
          'Now (a) is memory management: the manager hands each program its share of RAM and keeps the shares from stepping on one another.',
          'So (b) is file management: names and folders stand between the user and the numbered storage underneath.',
          'Check (c). The gamepad spoke through its driver to the operating system — device management, the one honest channel.',
          'Hence (a) memory management, (b) file management, (c) device management — three duties, one manager.',
        ], answer: '(a) memory management; (b) file management; (c) device management.' },
      ] },
      { level: 'L4', questions: [
        { q: 'Exam-style MCQ chain (original items written in the bank/SSC computer-awareness idiom — not a real past paper): (i) Which of the following is system software? (ii) Which duty belongs to the operating system? (iii) Freeware differs from open-source software because —', solution: [
          'Split the chain into its three questions, and answer each from the boxed definitions.',
          '(i) The system family serves the machine. Among a word processor, a game, an operating system and a browser, only the operating system manages the machine itself — system software.',
          '(ii) The OS’s duties are process, memory, file and device management, and the interface. Taking turns among the waiting programs is process management.',
          '(iii) Freeware is free of charge but closed — no source, no sharing right. Open source grants study, change and redistribution of the source. The difference is rights, never price.',
          'Hence (i) the operating system, (ii) process management, (iii) freeware grants no source-code rights while open source does.',
        ], answer: '(i) the operating system; (ii) process management; (iii) freeware is free of charge but grants no source rights — open source does.' },
        { q: 'The library wall: price 40,000,000 lines of kernel code at 50 lines per printed page, then at 500 pages per shelf volume.', solution: [
          'Take the pinned scale: about $40{,}000{,}000$ lines — the kernel’s honest size in early 2025.',
          'Now the page hop: $40{,}000{,}000 \\div 50 = 800{,}000$ printed pages.',
          'So the volume hop: $800{,}000 \\div 500 = 1{,}600$ shelf volumes.',
          'Check both round trips: $1{,}600 \\times 500 = 800{,}000$ and $800{,}000 \\times 50 = 40{,}000{,}000$ — the wall closes exactly.',
          'Hence the kernel prices as $800{,}000$ pages — about $1{,}600$ volumes, one library wall.',
        ], answer: '800,000 pages, which is 1,600 volumes — one library wall.', figures: [
          { caption: 'The library wall for this question: 40,000,000 lines ÷ 50 = 800,000 pages ÷ 500 = 1,600 volumes — the inputs are the ballpark, the division is exact.', svg: libraryWallSvg() },
        ] },
        { q: 'The honest sensitivity: re-price the same 40,000,000 lines at 40 lines per printed page (still 500 pages per volume). What changes, and what does that say about the estimate?', solution: [
          'Take the new page width: 40 lines per page instead of 50 — the soft input moves.',
          'Now the page hop: $40{,}000{,}000 \\div 40 = 1{,}000{,}000$ printed pages.',
          'So the volume hop: $1{,}000{,}000 \\div 500 = 2{,}000$ shelf volumes.',
          'Check the movement. $1{,}600$ volumes grew to $2{,}000$ — a factor of $2{,}000 \\div 1{,}600 = 1.25$, nothing more.',
          'Hence under any nearby assumption the kernel is wall-scale. The order of magnitude stands, and the words around the number should stay honestly soft.',
        ], answer: '1,000,000 pages — 2,000 volumes; the estimate moves by a factor of 1.25 only, so the wall itself stands.' },
      ] },
      { level: 'L5', questions: [
        { q: 'Explain, in plain words, why a program compiled for Windows does not run on Linux — and say exactly what the API does in that story.', solution: [
          'Take the binary as compiled: machine code — the processor’s own dialect, made for one platform.',
          'Now the first mismatch is instruction dialect. The binary speaks the instruction set it was compiled to, and a different machine may simply not understand it.',
          'So the second mismatch is the service counter. Even where the dialect happens to match, the binary calls the operating system by one manager’s API names — and the other manager never learned those names.',
          'Check the API’s role. It is the published set of calls through which applications ask the OS — so a binary is married to the exact counter it was compiled against.',
          'Hence dialect and service counter bind the binary to one platform. That is why one source ships as for Windows, for Mac and for Linux editions.',
        ], answer: 'two mismatches — the binary’s instruction dialect and its API calls — bind it to the one platform it was compiled for; the API is the OS’s service counter it was compiled against.' },
        { q: 'A colleague says: "That program is free, so we can modify it and give away our modified copies." Distinguish freeware from open-source software, and say exactly what the sentence gets wrong.', solution: [
          'Take the two families as boxed. Freeware is free of charge but still proprietary — closed source, no sharing right. Open source grants study, change and redistribution.',
          'Now the colleague’s "free" is a price statement — and price is the one thing the two families can share.',
          'So the rights differ. Freeware grants use only. The modifying and redistributing in the sentence belong to open-source licenses such as the GPL.',
          'Check the honest sentence. "Free of charge" settles what you pay, never what you may do — rights live in the license, not in the price tag.',
          'Hence the claim holds only for open source. For freeware it fails twice — no source to modify, no right to redistribute.',
        ], answer: 'the sentence confuses price with rights — freeware charges nothing but grants no source and no redistribution; only an open-source license grants the modifying and sharing described.' },
        { q: 'A machine must run 4 programs and owns 5 devices. Count the device-driver code needed on bare metal (no operating system) and with one operating system, and state the saving plainly.', solution: [
          'Take the counts: $n = 4$ programs and $d = 5$ devices.',
          'Now on bare metal every program must itself drive every device: $4 \\times 5 = 20$ driver codes in all, scattered across the programs.',
          'So with one operating system, each device’s driver is written once, inside the manager: $5$ drivers, serving all four programs through one channel.',
          'Check the saving. $20 - 5 = 15$ driver codes never written — and each of the $5$ serves every program, one driver doing the work of four.',
          'Hence bare metal needs 20 driver codes, the managed machine 5 — the saving of 15 is the arithmetic behind the manager’s existence.',
        ], answer: 'bare metal: 4 × 5 = 20 driver codes; with one operating system: 5 — a saving of 15 codes.' },
      ] },
      { level: 'L6', questions: [
        { q: 'State the manager theorem in your own words: why do n programs on bare metal need device-driving code against every device, while with one operating system the machine needs it only once per device? Name the shape of the saving plainly — no big-O notation, just the arithmetic of growth.', solution: [
          'Take the bare-metal bill. Each of $n$ programs must carry working code for each of $d$ devices — $n \\times d$ pieces of device code in all.',
          'Now grow the machine. Twice the programs, twice the bill ($2n \\times d$), because every newcomer re-writes what every older program already has — the bill grows with the tenants.',
          'So take the managed bill. With one OS, the $d$ drivers are written once and live in the manager. Every program asks, and the bill stays $d$ however many programs arrive.',
          'Check the gap concretely. $n = 4$ programs on $d = 5$ devices pays $20$ against $5$ — a factor of $4$ — and each new program widens the gap while the managed bill stands still.',
          'Hence the saving is not a fixed amount but a growing one. The more tenants the machine hosts, the better the single manager pays. That is why every serious machine keeps one.',
        ], answer: 'bare metal needs $n \\times d$ driver codes while one operating system needs only $d$ — and the gap widens with every added program, so the saving grows with the machine itself.' },
        { q: 'Argue why the stored-program concept of lesson 1.1 is what makes a software industry possible at all — hardware alone cannot be an industry’s product in this sense, but software can.', solution: [
          'Take the concept as lesson 1.1 boxed it. Instructions are data in one memory, fetched like numbers — so a program is a pattern of bits, loadable and copyable like any other data.',
          'Now the first move. Because programs are loadable, one machine can host uncountably many products without a panel being opened — the piano can be given any sheet music, overnight.',
          'So the second move. Because a program is bits, a second copy costs next to nothing — a maker can deliver the same product many times, which hardware manufacturing never permits.',
          'Check the third. An industry must maintain and improve its products after sale. With instructions in memory, fixing a product is writing new bits — not recalling hardware from customers.',
          'Hence the stored-program concept is the whole commercial hinge. Loadable makes the product deliverable. Copyable makes it sellable at scale. Rewritable makes it maintainable. The software industry is the stored program, monetised.',
        ], answer: 'the stored-program concept makes programs loadable, copyable and rewritable — the three properties an industry needs, none of which hardware possesses.' },
      ] },
    ] },
  ],
}


// ------------------------------------------------------------------
// lesson 1.R — authored by the CS RUN 2 swarm (the cf1R agent), integrated verbatim
// ------------------------------------------------------------------

function wholeMachineMapSvg(): string {
  // The WHOLE machine in one map: the IPOS cycle as the spine (accent
  // arrows I, P, O, S), the five von Neumann units around it (the input
  // unit left, the CPU's control unit and ALU centre, the output unit
  // right, primary memory below), the software half layered above (the
  // applications riding the OS as manager), the three buses joining every
  // unit, and the loop closing as stored results return as input.
  const W = 720, H = 470
  // the software half — apps stacked on the OS-as-manager
  const SWX0 = 176, SWX1 = 544, APP_Y0 = 54, APP_Y1 = 98, OS_Y0 = 106, OS_Y1 = 152
  // the five units around the cycle spine
  const IN_X0 = 44, IN_X1 = 172, IN_Y0 = 214, IN_Y1 = 286
  const CP_X0 = 248, CP_X1 = 472, CP_Y0 = 200, CP_Y1 = 342
  const CU_X0 = 260, CU_X1 = 460, CU_Y0 = 218, CU_Y1 = 268
  const AL_X0 = 260, AL_X1 = 460, AL_Y0 = 284, AL_Y1 = 330
  const OU_X0 = 548, OU_X1 = 676, OU_Y0 = 214, OU_Y1 = 286
  const PM_X0 = 248, PM_X1 = 472, PM_Y0 = 384, PM_Y1 = 438
  const BUS_X0 = 56, BUS_X1 = 664, BUS_Y0 = 348, BUS_Y1 = 362
  // the spine chips: I between input and CPU, P on the CPU top, O between
  // CPU and output, S on the right rail down to storage
  const CHIP_R = 10
  const chipI: [number, number] = [210, 218], chipP: [number, number] = [418, 187]
  const chipO: [number, number] = [510, 218], chipS: [number, number] = [696, 316]
  const ARROW = '#7c3aed', STRUCT = '#2563eb', INK = '#1e293b', TEAL = '#059669'
  const TEALINK = '#334155', MID = '#64748b', TICK = '#d97706'
  const tri = (tip: [number, number], dir: [number, number], fill: string, size = 9): string => {
    const len = Math.hypot(dir[0], dir[1]) || 1
    const ux = dir[0] / len, uy = dir[1] / len
    const px = -uy, py = ux
    const bx = tip[0] - ux * size, by = tip[1] - uy * size
    return `<path d="M ${tip[0]} ${tip[1]} L ${+(bx + px * size * 0.45).toFixed(1)} ${+(by + py * size * 0.45).toFixed(1)} L ${+(bx - px * size * 0.45).toFixed(1)} ${+(by - py * size * 0.45).toFixed(1)} Z" fill="${fill}"/>`
  }
  const spine = `<line x1="${IN_X1}" y1="236" x2="${CP_X0 - 8}" y2="236" stroke="${ARROW}" stroke-width="1.8"/>` + tri([CP_X0, 236], [1, 0], ARROW)
    + `<line x1="${CP_X1}" y1="236" x2="${OU_X0 - 8}" y2="236" stroke="${ARROW}" stroke-width="1.8"/>` + tri([OU_X0, 236], [1, 0], ARROW)
    + `<path d="M ${OU_X1} ${OU_Y1 - 36} L ${chipS[0]} ${OU_Y1 - 36} L ${chipS[0]} ${chipS[1] - 12} M ${chipS[0]} ${chipS[1] + 12} L ${chipS[0]} 408 L ${PM_X1 + 8} 408" fill="none" stroke="${ARROW}" stroke-width="1.8"/>` + tri([PM_X1, 408], [-1, 0], ARROW)
    + `<path d="M ${PM_X0} 408 L 24 408 L 24 250 L ${IN_X0 - 8} 250" fill="none" stroke="${ARROW}" stroke-width="1.8"/>` + tri([IN_X0, 250], [1, 0], ARROW)
  const chips = [
    { cx: chipI[0], cy: chipI[1], letter: 'I' },
    { cx: chipP[0], cy: chipP[1], letter: 'P' },
    { cx: chipO[0], cy: chipO[1], letter: 'O' },
    { cx: chipS[0], cy: chipS[1], letter: 'S' },
  ]
  const chipsSvg = chips
    .map((ch) => `<circle cx="${ch.cx}" cy="${ch.cy}" r="${CHIP_R}" fill="${ARROW}" stroke="${INK}" stroke-width="1.4"/><text x="${ch.cx}" y="${ch.cy + 4}" font-size="11" font-weight="800" fill="#ffffff" text-anchor="middle">${ch.letter}</text>`)
    .join('')
  const busConnectors = `<line x1="108" y1="${IN_Y1}" x2="108" y2="${BUS_Y0}" stroke="${TICK}" stroke-width="1.2"/>`
    + `<line x1="360" y1="${CP_Y1}" x2="360" y2="${BUS_Y0}" stroke="${TICK}" stroke-width="1.2"/>`
    + `<line x1="612" y1="${OU_Y1}" x2="612" y2="${BUS_Y0}" stroke="${TICK}" stroke-width="1.2"/>`
    + `<line x1="360" y1="${BUS_Y1}" x2="360" y2="${PM_Y0}" stroke="${TICK}" stroke-width="1.2"/>`
  return `<svg viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="The whole machine in one map, the chapter compressed into a single drawing. The information processing cycle is the spine, marked by four accent chips: I for input between the input unit and the CPU, P for processing riding the CPU top, O for output between the CPU and the output unit, S for storage on the right rail, with the loop closing as stored results return as input along the left rail. The five von Neumann units sit around the spine: the input unit at the left (keyboard, mouse, touchscreen, sensors), the CPU at the centre containing the control unit (fetch, decode, execute, directs every other unit) above and the arithmetic and logic unit (where 62 plus 48 happens) below, the output unit at the right (screen, printer, speakers), and primary memory below holding the stored program and its data. The three buses join every unit in one bar: address names where, data carries what, control commands when. The software half is layered above: the applications the user chooses riding on the operating system as manager, whose duties are process, memory, file and device management plus the user interface, with a dashed arrow showing that the OS arbitrates every lap. The census of eleven families and five generations waits outside the map.">
  <text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="360" y="20" font-size="13" font-weight="700" text-anchor="middle" fill="currentColor">the whole machine in one map — the cycle as the spine, five units around it</text>
  <text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="360" y="36" font-size="10" text-anchor="middle" fill="${TEALINK}">the software half above, the von Neumann units at the centre, storage below — the loop closing</text>
  <rect x="${SWX0}" y="${APP_Y0}" width="${SWX1 - SWX0}" height="${APP_Y1 - APP_Y0}" rx="7" fill="#e2e8f0" stroke="${TEAL}" stroke-width="1.8"/>
  <text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="360" y="70" font-size="11" font-weight="800" text-anchor="middle" fill="${INK}">APPLICATIONS</text>
  <text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="360" y="84" font-size="9" text-anchor="middle" fill="${TEALINK}">the programs you choose</text>
  <text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="360" y="95" font-size="9" text-anchor="middle" fill="${TEALINK}">browser · editor · game</text>
  <line x1="250" y1="${APP_Y1}" x2="250" y2="${OS_Y0}" stroke="${TEAL}" stroke-width="1.4" stroke-dasharray="3 3"/>
  <line x1="470" y1="${APP_Y1}" x2="470" y2="${OS_Y0}" stroke="${TEAL}" stroke-width="1.4" stroke-dasharray="3 3"/>
  <rect x="${SWX0}" y="${OS_Y0}" width="${SWX1 - SWX0}" height="${OS_Y1 - OS_Y0}" rx="7" fill="#e2e8f0" stroke="${TEAL}" stroke-width="2"/>
  <text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="360" y="122" font-size="11" font-weight="800" text-anchor="middle" fill="${INK}">the OS as MANAGER</text>
  <text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="360" y="136" font-size="9" text-anchor="middle" fill="${TEALINK}">process · memory · file · device management</text>
  <text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="360" y="148" font-size="9" text-anchor="middle" fill="${TEALINK}">plus the user interface — the UI</text>
  <text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="108" y="76" font-size="9.5" font-weight="700" text-anchor="middle" fill="${TEALINK}">the invisible half</text>
  <text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="108" y="90" font-size="9" text-anchor="middle" fill="${MID}">(software)</text>
  <text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="612" y="76" font-size="9.5" font-weight="700" text-anchor="middle" fill="${TEALINK}">the census</text>
  <text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="612" y="90" font-size="9" text-anchor="middle" fill="${MID}">eleven families</text>
  <line x1="302" y1="${OS_Y1}" x2="302" y2="${CP_Y0 - 4}" stroke="${TEAL}" stroke-width="1.8" stroke-dasharray="5 4"/>` + tri([302, CP_Y0], [0, 1], TEAL) + `
  <text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="312" y="172" font-size="9.5" font-weight="700" fill="${TEALINK}">the OS arbitrates every lap</text>
  <rect x="${IN_X0}" y="${IN_Y0}" width="${IN_X1 - IN_X0}" height="${IN_Y1 - IN_Y0}" rx="8" fill="#e2e8f0" stroke="${STRUCT}" stroke-width="2"/>
  <text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="108" y="234" font-size="11.5" font-weight="800" text-anchor="middle" fill="${INK}">INPUT UNIT</text>
  <text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="108" y="250" font-size="9" text-anchor="middle" fill="${TEALINK}">keyboard · mouse</text>
  <text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="108" y="262" font-size="9" text-anchor="middle" fill="${TEALINK}">touchscreen · sensors</text>
  <text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="108" y="277" font-size="9" font-weight="700" text-anchor="middle" fill="${INK}">I — data crossing in</text>
  <rect x="${CP_X0}" y="${CP_Y0}" width="${CP_X1 - CP_X0}" height="${CP_Y1 - CP_Y0}" rx="9" fill="#e2e8f0" stroke="${STRUCT}" stroke-width="2"/>
  <text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${CP_X0 + 10}" y="213" font-size="10" font-weight="800" fill="${INK}">the CPU</text>
  <rect x="${CU_X0}" y="${CU_Y0}" width="${CU_X1 - CU_X0}" height="${CU_Y1 - CU_Y0}" rx="6" fill="#e2e8f0" stroke="${TEAL}" stroke-width="1.8"/>
  <text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="360" y="236" font-size="11" font-weight="800" text-anchor="middle" fill="${INK}">CONTROL UNIT</text>
  <text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="360" y="252" font-size="9" text-anchor="middle" fill="${TEALINK}">fetch · decode · execute</text>
  <text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="360" y="264" font-size="9" text-anchor="middle" fill="${TEALINK}">directs every other unit</text>
  <rect x="${AL_X0}" y="${AL_Y0}" width="${AL_X1 - AL_X0}" height="${AL_Y1 - AL_Y0}" rx="6" fill="#e2e8f0" stroke="${TEAL}" stroke-width="1.8"/>
  <text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="360" y="300" font-size="11" font-weight="800" text-anchor="middle" fill="${INK}">the ALU</text>
  <text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="360" y="314" font-size="9" text-anchor="middle" fill="${TEALINK}">arithmetic and logic unit</text>
  <text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="360" y="326" font-size="9" text-anchor="middle" fill="${TEALINK}">where 62 + 48 happens</text>
  <rect x="${OU_X0}" y="${OU_Y0}" width="${OU_X1 - OU_X0}" height="${OU_Y1 - OU_Y0}" rx="8" fill="#e2e8f0" stroke="${STRUCT}" stroke-width="2"/>
  <text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="612" y="234" font-size="11.5" font-weight="800" text-anchor="middle" fill="${INK}">OUTPUT UNIT</text>
  <text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="612" y="250" font-size="9" text-anchor="middle" fill="${TEALINK}">screen · printer</text>
  <text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="612" y="262" font-size="9" text-anchor="middle" fill="${TEALINK}">speakers</text>
  <text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="612" y="277" font-size="9" font-weight="700" text-anchor="middle" fill="${INK}">O — meaning handed out</text>
  <rect x="${BUS_X0}" y="${BUS_Y0}" width="${BUS_X1 - BUS_X0}" height="${BUS_Y1 - BUS_Y0}" rx="5" fill="#94a3b8" stroke="${TICK}" stroke-width="1.4"/>
  ${busConnectors}
  <text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="360" y="358.5" font-size="9" font-weight="700" text-anchor="middle" fill="${INK}">the three buses — address names where · data carries what · control commands when</text>
  <rect x="${PM_X0}" y="${PM_Y0}" width="${PM_X1 - PM_X0}" height="${PM_Y1 - PM_Y0}" rx="8" fill="#e2e8f0" stroke="${STRUCT}" stroke-width="2"/>
  <text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="360" y="402" font-size="11" font-weight="800" text-anchor="middle" fill="${INK}">PRIMARY MEMORY</text>
  <text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="360" y="416" font-size="9" text-anchor="middle" fill="${TEALINK}">the stored program and its data live here</text>
  <text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="360" y="429" font-size="9" font-weight="700" text-anchor="middle" fill="${INK}">the S beat of the spine — the working desk</text>
  ${spine}
  ${chipsSvg}
  <text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="30" y="428" font-size="9" font-weight="700" fill="${TEALINK}">the loop closes:</text>
  <text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="30" y="440" font-size="9" font-weight="700" fill="${MID}">stored results return as input</text>
  <text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="360" y="462" font-size="9" text-anchor="middle" fill="${TEALINK}">one map, three lessons — the structure below, the invisible half above, the census outside</text>
</svg>`
}

function chapterTimelineSvg(): string {
  // The chapter's pinned machines on one computed timeline: x positions are
  // a linear map of the years over 1940..2020 (8.4 px per year); labels
  // staggered across five rows with side anchors so no label collides and
  // no stem crosses a lower label (engine-checked in v-cf1R.ts sectionG);
  // the four solid generation bands sit above the axis, the honest fifth
  // drawn dashed with fuzzy edges, and the three lessons' eras bracketed.
  const W = 720, H = 392
  const X0 = 30, X1 = 702, Y0 = 1940, Y1 = 2020
  const x = (year: number) => X0 + ((year - Y0) / (Y1 - Y0)) * (X1 - X0)
  const AX = 224, AXIS_X0 = 36, AXIS_X1 = 708
  const rowY = [56, 74, 100, 126, 152]
  const machines: { name: string; year: number; row: number; anchor: 'middle' | 'end' }[] = [
    { name: 'ENIAC', year: 1946, row: 0, anchor: 'middle' },
    { name: 'UNIVAC I', year: 1951, row: 1, anchor: 'middle' },
    { name: 'Intel 4004', year: 1971, row: 4, anchor: 'end' },
    { name: 'Altair 8800', year: 1975, row: 3, anchor: 'end' },
    { name: 'Apple II', year: 1977, row: 2, anchor: 'middle' },
    { name: 'IBM PC 5150', year: 1981, row: 1, anchor: 'end' },
    { name: 'Macintosh', year: 1984, row: 0, anchor: 'middle' },
    { name: 'Linux kernel', year: 1991, row: 3, anchor: 'middle' },
    { name: 'iPhone', year: 2007, row: 0, anchor: 'end' },
    { name: 'Raspberry Pi', year: 2012, row: 0, anchor: 'middle' },
  ]
  const GAP_ANCHOR = 7
  const INK = '#1e293b', MID = '#64748b', TEAL = '#059669', TEALINK = '#334155', TICK = '#d97706'
  let labels = ''
  let stems = ''
  machines.forEach((m) => {
    const cx = x(m.year)
    const labelX = m.anchor === 'end' ? +(cx - GAP_ANCHOR).toFixed(1) : +cx.toFixed(1)
    labels += `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${labelX}" y="${rowY[m.row]}" font-size="10" font-weight="800" text-anchor="${m.anchor}" fill="${INK}">${m.name}</text>`
    labels += `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${labelX}" y="${rowY[m.row] + 11}" font-size="9.2" font-weight="700" text-anchor="${m.anchor}" fill="${MID}">${m.year}</text>`
    stems += `<line x1="${+cx.toFixed(1)}" y1="${rowY[m.row] + 15}" x2="${+cx.toFixed(1)}" y2="${AX}" stroke="${TICK}" stroke-width="1.2"/>`
  })
  let dots = ''
  machines.forEach((m) => {
    dots += `<circle cx="${+x(m.year).toFixed(1)}" cy="${AX}" r="4.5" fill="#2563eb" stroke="${INK}" stroke-width="1.2"/>`
  })
  let decadeTicks = ''
  for (let yr = 1950; yr <= 2020; yr += 10) {
    const tx = +x(yr).toFixed(1)
    decadeTicks += `<line x1="${tx}" y1="${AX}" x2="${tx}" y2="236" stroke="${TEALINK}" stroke-width="1.4"/><text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${tx}" y="250" font-size="9" font-weight="700" text-anchor="middle" fill="${MID}">${yr}</text>`
  }
  const edges = [1946, 1956, 1964, 1971]
  const bandY = 258, bandH = 28
  let bands = ''
  edges.forEach((e, i) => {
    const bx0 = x(e)
    const bx1 = i === 3 ? X1 : x(edges[i + 1])
    bands += `<rect x="${+bx0.toFixed(1)}" y="${bandY}" width="${+(bx1 - bx0).toFixed(1)}" height="${bandH}" fill="${i % 2 === 0 ? '#e2e8f0' : '#e2e8f0'}" stroke="${TICK}" stroke-width="1.5"/>`
  })
  const genLabels = [
    { text: '1st · tubes 1946–1956', cx: +((x(1946) + x(1956)) / 2).toFixed(1), y: 300 },
    { text: '3rd · ICs 1964–1971', cx: +((x(1964) + x(1971)) / 2).toFixed(1), y: 300 },
    { text: '2nd · transistors 1956–1964', cx: +((x(1956) + x(1964)) / 2).toFixed(1), y: 314 },
    { text: '4th · microprocessors 1971 →', cx: +((x(1971) + X1) / 2).toFixed(1), y: 314 },
  ]
  const genText = genLabels.map((g) => `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${g.cx}" y="${g.y}" font-size="9.5" font-weight="700" text-anchor="middle" fill="${TEALINK}">${g.text}</text>`).join('')
  const bracket = (from: number, to: number, y: number): string => {
    const x0 = +x(from).toFixed(1), x1 = +x(to).toFixed(1)
    return `<line x1="${x0}" y1="${y}" x2="${x1}" y2="${y}" stroke="${TEAL}" stroke-width="1.8"/><line x1="${x0}" y1="${y - 4}" x2="${x0}" y2="${y + 4}" stroke="${TEAL}" stroke-width="1.8"/><line x1="${x1}" y1="${y - 4}" x2="${x1}" y2="${y + 4}" stroke="${TEAL}" stroke-width="1.8"/>`
  }
  return `<svg viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="The chapter timeline: ten pinned machines at engine-computed x positions on a linear year map over 1940 to 2020, their labels staggered five rows high with stems down to the axis dots. ENIAC of 14 February 1946 and UNIVAC I of 31 March 1951 ride the vacuum-tube first generation band; the Intel 4004 of 15 November 1971 opens the microprocessor fourth band, where the Altair 8800 of the January 1975 cover, the Apple II of 1977, the IBM PC 5150 of 12 August 1981 at 4.77 MHz with 16 KB, the Macintosh of 1984, the Linux kernel of August 1991, the iPhone announced 9 January 2007 and the Raspberry Pi of 29 February 2012 at 35 dollars all sit. Four solid generation bands sit below the axis: tubes 1946 to 1956, transistors 1956 to 1964, integrated circuits 1964 to 1971, microprocessors 1971 onward; at the right a dashed red box marks the honest fifth generation as a label with fuzzy edges, never a crisp switch. Three brackets under the axis band the three lessons' eras: lesson 1.1 the founding structure 1946 to 1951, lesson 1.2 the census and the personal arc 1971 to 2012, lesson 1.3 the invisible half coming of age from 1991.">
  <text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="360" y="20" font-size="13" font-weight="700" text-anchor="middle" fill="currentColor">the chapter timeline: ten pinned machines, four solid generations, three lesson eras</text>
  <text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="360" y="38" font-size="9.5" text-anchor="middle" fill="${TEALINK}">x positions computed linearly from the years over 1940–2020; labels staggered five rows to avoid collisions</text>
  ${stems}
  ${labels}
  ${dots}
  <line x1="${AXIS_X0}" y1="${AX}" x2="${AXIS_X1}" y2="${AX}" stroke="${TEAL}" stroke-width="1.8"/>
  <path d="M ${AXIS_X1} ${AX} l -10 -5 v 10 z" fill="${TEAL}"/>
  ${decadeTicks}
  ${bands}
  ${genText}
  <rect x="580" y="288" width="120" height="30" fill="none" stroke="#dc2626" stroke-width="1.4" stroke-dasharray="6 4"/>
  <text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="640" y="300" font-size="9" font-weight="800" text-anchor="middle" fill="#dc2626">the honest fifth</text>
  <text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="640" y="312" font-size="9" font-weight="800" text-anchor="middle" fill="#dc2626">a label with fuzzy edges</text>
  ${bracket(1946, 1951, 336)}
  <text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="130" y="340" font-size="9" font-weight="700" fill="${TEALINK}">lesson 1.1 · the founding structure — five units, one stored program (1946–1951)</text>
  ${bracket(1971, 2012, 358)}
  <text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="282" y="362" font-size="9" font-weight="700" text-anchor="end" fill="${TEALINK}">lesson 1.2 · the census and the personal arc (1971–2012)</text>
  ${bracket(1991, 2012, 380)}
  <text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="450" y="384" font-size="9" font-weight="700" text-anchor="end" fill="${TEALINK}">lesson 1.3 · the invisible half comes of age (1991 →)</text>
</svg>`
}

/* ---- solution figures (v9.0) — compact, computed geometry ---- */

function generationMatchStripSvg(): string {
  // The generations strip for the matching drill: five pinned machine boxes
  // on the top row, elbow connectors dropping each to its solid generation
  // band (engine-checked: ENIAC and UNIVAC I -> tubes; System/360 -> ICs;
  // the 4004 and the IBM PC 5150 -> microprocessors).
  const W = 720, H = 150
  const BOX_W = 118, BOX_GAP = 20, BOX_X0 = 25, BOX_Y0 = 26, BOX_H = 40
  const entries = [
    { name: 'ENIAC', year: 1946, target: 100 },
    { name: 'UNIVAC I', year: 1951, target: 180 },
    { name: 'System/360', year: 1964, target: 420 },
    { name: 'Intel 4004', year: 1971, target: 540 },
    { name: 'IBM PC 5150', year: 1981, target: 640 },
  ]
  const BAND_Y0 = 100, BAND_Y1 = 140
  const bands = [
    { x0: 25, x1: 240, fill: '#e2e8f0', line1: '1st · vacuum tubes', line2: '1946–1956' },
    { x0: 240, x1: 370, fill: '#e2e8f0', line1: '2nd · transistors', line2: '1956–1964' },
    { x0: 370, x1: 485, fill: '#e2e8f0', line1: '3rd · ICs', line2: '1964–1971' },
    { x0: 485, x1: 695, fill: '#e2e8f0', line1: '4th · microprocessors', line2: '1971 →' },
  ]
  const INK = '#1e293b', TEALINK = '#334155', TICK = '#d97706'
  let boxes = ''
  let elbows = ''
  entries.forEach((e, i) => {
    const bx0 = BOX_X0 + i * (BOX_W + BOX_GAP)
    const cx = bx0 + BOX_W / 2
    boxes += `<rect x="${bx0}" y="${BOX_Y0}" width="${BOX_W}" height="${BOX_H}" rx="7" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.8"/>`
    boxes += `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${cx}" y="44" font-size="10" font-weight="800" text-anchor="middle" fill="${INK}">${e.name}</text>`
    boxes += `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${cx}" y="58" font-size="9" font-weight="700" text-anchor="middle" fill="${TEALINK}">${e.year}</text>`
    elbows += `<path d="M ${cx} ${BOX_Y0 + BOX_H} L ${cx} 80 L ${e.target} 80 L ${e.target} ${BAND_Y0 - 7}" fill="none" stroke="${TICK}" stroke-width="1.4"/>`
    elbows += `<path d="M ${e.target} ${BAND_Y0} l -3.5 -7 v 14 z" fill="${TICK}" transform="rotate(180 ${e.target} ${BAND_Y0 - 3.5})"/>`
  })
  const bandText = bands.map((b) => {
    const cx = (b.x0 + b.x1) / 2
    return `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${cx}" y="118" font-size="9.5" font-weight="800" text-anchor="middle" fill="${INK}">${b.line1}</text><text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${cx}" y="132" font-size="9" font-weight="700" text-anchor="middle" fill="${TEALINK}">${b.line2}</text>`
  }).join('')
  const bandRects = bands.map((b) => `<rect x="${b.x0}" y="${BAND_Y0}" width="${b.x1 - b.x0}" height="${BAND_Y1 - BAND_Y0}" fill="${b.fill}" stroke="${TICK}" stroke-width="1.5"/>`).join('')
  return `<svg viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="The generation-matching strip: five pinned machines dropping by elbow connectors onto the four solid generation bands. ENIAC 1946 and UNIVAC I 1951 land in the vacuum-tube first band, System/360 1964 lands in the integrated-circuit third band, and the Intel 4004 of 1971 together with the IBM PC 5150 of 1981 land in the microprocessor fourth band; the transistor second band carries no pinned machine of this drill.">
  <text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="360" y="14" font-size="11.5" font-weight="700" text-anchor="middle" fill="currentColor">the generation-matching drill: five machines, four solid bands</text>
  ${boxes}
  ${elbows}
  ${bandRects}
  ${bandText}
</svg>`
}

function programLifeStripSvg(): string {
  // One program's life through the whole-machine map as a strip: the OS
  // arbitration band above, the five unit doors in a row — input unit,
  // primary memory (program at 100, 101, 102), the control unit's
  // fetch-decode-execute walk, the ALU's arithmetic (sum 332, average 66.4,
  // highest 91), the output unit — accent arrows carrying the life along.
  const W = 720, H = 170
  const OS_Y0 = 26, OS_Y1 = 54
  const BOX_W = 126, BOX_GAP = 14, BOX_X0 = 17, BOX_Y0 = 78, BOX_H = 62
  const stages: { title: string; lines: string[] }[] = [
    { title: 'the INPUT UNIT', lines: ['the keystrokes of', 'the five marks', 'cross in — I'] },
    { title: 'PRIMARY MEMORY', lines: ['the program sits at', '100, 101, 102', 'with the marks — data'] },
    { title: 'the CONTROL UNIT', lines: ['fetch · decode · execute', 'the PC walks', '100 → 101 → 102'] },
    { title: 'the ALU', lines: ['the arithmetic happens:', 'sum 332, average 66.4', 'highest 91 by compare'] },
    { title: 'the OUTPUT UNIT', lines: ['the summary appears:', 'average 66.4', 'highest 91 — O'] },
  ]
  const INK = '#1e293b', TEALINK = '#334155', TEAL = '#059669', ARROW = '#7c3aed'
  let boxes = ''
  stages.forEach((s, i) => {
    const bx0 = BOX_X0 + i * (BOX_W + BOX_GAP)
    const cx = bx0 + BOX_W / 2
    boxes += `<rect x="${bx0}" y="${BOX_Y0}" width="${BOX_W}" height="${BOX_H}" rx="8" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.8"/>`
    boxes += `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${cx}" y="96" font-size="9.8" font-weight="800" text-anchor="middle" fill="${INK}">${s.title}</text>`
    s.lines.forEach((line, j) => {
      boxes += `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${cx}" y="${110 + j * 12}" font-size="9" text-anchor="middle" fill="${TEALINK}">${line}</text>`
    })
  })
  let arrows = ''
  for (let i = 0; i < stages.length - 1; i++) {
    const x0 = BOX_X0 + i * (BOX_W + BOX_GAP) + BOX_W
    const x1 = x0 + BOX_GAP
    arrows += `<line x1="${x0 + 1}" y1="109" x2="${x1 - 7}" y2="109" stroke="${ARROW}" stroke-width="2"/>`
    arrows += `<path d="M ${x1} 109 l -7 -3.5 v 7 z" fill="${ARROW}" transform="rotate(180 ${x1 - 3.5} 109)"/>`
  }
  return `<svg viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="One program's life through the whole-machine map: the OS as manager arbitrates every lap from the dashed band above, and the life walks the five unit doors left to right — the keystrokes of the five marks cross in at the input unit, primary memory holds the program at the addresses 100, 101 and 102 with the marks, the control unit walks fetch, decode and execute with the program counter going 100 to 101 to 102, the ALU computes the sum 332 with the average 66.4 and the highest mark 91, and the summary appears at the output unit.">
  <text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="360" y="14" font-size="11.5" font-weight="700" text-anchor="middle" fill="currentColor">one program’s life through the whole-machine map</text>
  <rect x="30" y="${OS_Y0}" width="660" height="${OS_Y1 - OS_Y0}" rx="7" fill="none" stroke="${TEAL}" stroke-width="1.6" stroke-dasharray="6 4"/>
  <text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="360" y="44" font-size="9.5" font-weight="800" text-anchor="middle" fill="${TEALINK}">the OS as MANAGER arbitrates every lap — process, memory, file, device</text>
  <line x1="220" y1="${OS_Y1}" x2="220" y2="${BOX_Y0}" stroke="${TEAL}" stroke-width="1.4" stroke-dasharray="3 3"/>
  <line x1="500" y1="${OS_Y1}" x2="500" y2="${BOX_Y0}" stroke="${TEAL}" stroke-width="1.4" stroke-dasharray="3 3"/>
  ${boxes}
  ${arrows}
  <text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="360" y="158" font-size="9" font-weight="700" text-anchor="middle" fill="${TEALINK}">the PC walk 100 → 101 → 102 — one lap of fetch–decode–execute per instruction</text>
</svg>`
}

function ladderStripSvg(): string {
  // The doubling ladder for the address drill: three bars whose heights are
  // proportional to the line counts (12, 16, 24), each labelled with its
  // reach — 4,096, 65,536, 16,777,216 — and the honest jump annotations
  // (+4 lines = ×16, +8 lines = ×256).
  const W = 720, H = 140
  const BASE_Y = 112, BAR_W = 150, UNIT_H = 2.2
  const bars = [
    { n: 12, reach: '4,096', cx: 150, fill: '#2563eb', stroke: '#1e293b', label: '12 address lines' },
    { n: 16, reach: '65,536', cx: 360, fill: '#059669', stroke: '#334155', label: '16 address lines' },
    { n: 24, reach: '16,777,216', cx: 570, fill: '#7c3aed', stroke: '#1e293b', label: '24 address lines' },
  ]
  const INK = '#1e293b', TEALINK = '#334155'
  let barsSvg = ''
  bars.forEach((b) => {
    const h = b.n * UNIT_H
    const y0 = BASE_Y - h
    barsSvg += `<rect x="${b.cx - BAR_W / 2}" y="${+y0.toFixed(1)}" width="${BAR_W}" height="${+h.toFixed(1)}" rx="4" fill="${b.fill}" stroke="${b.stroke}" stroke-width="1.6"/>`
    barsSvg += `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${b.cx}" y="${+(y0 - 5).toFixed(1)}" font-size="9.5" font-weight="800" text-anchor="middle" fill="${INK}">${b.label}</text>`
    barsSvg += `<text x="${b.cx}" y="104" font-size="10" font-weight="800" text-anchor="middle" fill="#ffffff">${b.reach}</text>`
  })
  return `<svg viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="The doubling ladder recalled for the address drill: three bars with heights proportional to the line counts. Twelve address lines reach 4,096 locations, four thousand ninety-six; sixteen lines reach 65,536, sixty-five thousand five hundred thirty-six; twenty-four lines reach 16,777,216, sixteen million seven hundred seventy-seven thousand two hundred sixteen. The jump annotations price the honest growth: four more lines multiply the reach by sixteen, eight more by two hundred fifty-six — one byte per location throughout.">
  <text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="360" y="16" font-size="11.5" font-weight="700" text-anchor="middle" fill="currentColor">the doubling ladder: every added line doubles the reach</text>
  ${barsSvg}
  <text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="255" y="92" font-size="9" font-weight="700" text-anchor="middle" fill="${TEALINK}">+4 = ×16</text>
  <text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="465" y="92" font-size="9" font-weight="700" text-anchor="middle" fill="${TEALINK}">+8 = ×256</text>
  <text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="360" y="132" font-size="9" font-weight="700" text-anchor="middle" fill="${TEALINK}">12 lines reach 4,096 · 16 reach 65,536 · 24 reach 16,777,216 — one byte per location</text>
</svg>`
}

