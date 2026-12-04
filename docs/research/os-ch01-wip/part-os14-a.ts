import type { Block } from '../../../src/data/library/types'

/* ------------------------------------------------------------------ */
/* SVG builders — seat 1.4, A Linux Boots: the Live Tour               */
/* Palette law: #16a34a #166534 #65a30d #0d9488 #0f766e #d97706       */
/* #ea580c #dc2626, fills #fef3c7 #ffedd5, #fcd34d #5eead4,           */
/* #ffffff only inside filled bars.                                    */
/* ------------------------------------------------------------------ */

export function os14LadderSvg(): string {
  return `<svg viewBox="0 0 740 632" role="img" aria-label="The six-stage Linux boot ladder: from firmware at the bottom through the bootloader, kernel startup, initramfs, init and PID 1, to login at the top, with each stage's blind spot on the left and each hand-off arrow on the right.">
  <defs>
    <marker id="os14arrA" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
      <path d="M 0 0 L 10 5 L 0 10 z" fill="#ea580c"/>
    </marker>
  </defs>
  <g font-family="ui-sans-serif, system-ui, sans-serif">
    <text x="370" y="34" text-anchor="middle" font-size="15" font-weight="700" fill="#166534">The six-stage boot ladder</text>
    <text x="235" y="54" text-anchor="end" font-size="11" font-style="italic" fill="#0f766e">what this stage does not know yet</text>

    <rect x="250" y="64" width="240" height="66" rx="6" fill="#fef3c7" stroke="#16a34a" stroke-width="2"/>
    <text x="370" y="92" text-anchor="middle" font-size="13" font-weight="600" fill="#166534">Stage 6 · Login</text>
    <text x="370" y="114" text-anchor="middle" font-size="11" fill="#0f766e">getty or a display manager logs you in</text>

    <rect x="250" y="156" width="240" height="66" rx="6" fill="#ffedd5" stroke="#16a34a" stroke-width="2"/>
    <text x="370" y="184" text-anchor="middle" font-size="13" font-weight="600" fill="#166534">Stage 5 · init (PID 1)</text>
    <text x="370" y="206" text-anchor="middle" font-size="11" fill="#0f766e">systemd walks the unit dependency graph</text>

    <rect x="250" y="248" width="240" height="66" rx="6" fill="#fef3c7" stroke="#16a34a" stroke-width="2"/>
    <text x="370" y="276" text-anchor="middle" font-size="13" font-weight="600" fill="#166534">Stage 4 · initramfs</text>
    <text x="370" y="298" text-anchor="middle" font-size="11" fill="#0f766e">early user space loads root drivers</text>

    <rect x="250" y="340" width="240" height="66" rx="6" fill="#ffedd5" stroke="#16a34a" stroke-width="2"/>
    <text x="370" y="368" text-anchor="middle" font-size="13" font-weight="600" fill="#166534">Stage 3 · Kernel startup</text>
    <text x="370" y="390" text-anchor="middle" font-size="11" fill="#0f766e">vmlinuz decompresses itself, probes</text>

    <rect x="250" y="432" width="240" height="66" rx="6" fill="#fef3c7" stroke="#16a34a" stroke-width="2"/>
    <text x="370" y="460" text-anchor="middle" font-size="13" font-weight="600" fill="#166534">Stage 2 · Bootloader</text>
    <text x="370" y="482" text-anchor="middle" font-size="11" fill="#0f766e">GRUB2 finds the kernel on /boot</text>

    <rect x="250" y="524" width="240" height="66" rx="6" fill="#ffedd5" stroke="#16a34a" stroke-width="2"/>
    <text x="370" y="552" text-anchor="middle" font-size="13" font-weight="600" fill="#166534">Stage 1 · Firmware</text>
    <text x="370" y="574" text-anchor="middle" font-size="11" fill="#0f766e">BIOS or UEFI — the first code</text>

    <text x="238" y="93" text-anchor="end" font-size="11" fill="#0f766e">nothing left to load —</text>
    <text x="238" y="109" text-anchor="end" font-size="11" fill="#0f766e">the session starts here</text>
    <text x="238" y="185" text-anchor="end" font-size="11" fill="#0f766e">no user yet — the machine</text>
    <text x="238" y="201" text-anchor="end" font-size="11" fill="#0f766e">is still being built</text>
    <text x="238" y="277" text-anchor="end" font-size="11" fill="#0f766e">a borrowed root — not</text>
    <text x="238" y="293" text-anchor="end" font-size="11" fill="#0f766e">yet THE real root</text>
    <text x="238" y="369" text-anchor="end" font-size="11" fill="#0f766e">its root-disk driver may</text>
    <text x="238" y="385" text-anchor="end" font-size="11" fill="#0f766e">live on the root itself</text>
    <text x="238" y="461" text-anchor="end" font-size="11" fill="#0f766e">no kernel drivers — it</text>
    <text x="238" y="477" text-anchor="end" font-size="11" fill="#0f766e">borrows firmware access</text>
    <text x="238" y="553" text-anchor="end" font-size="11" fill="#0f766e">no filesystem, no files,</text>
    <text x="238" y="569" text-anchor="end" font-size="11" fill="#0f766e">no kernel — run sector 0</text>

    <path d="M 490 557 L 512 557 L 512 465 L 498 465" fill="none" stroke="#ea580c" stroke-width="2" marker-end="url(#os14arrA)"/>
    <path d="M 490 465 L 512 465 L 512 373 L 498 373" fill="none" stroke="#ea580c" stroke-width="2" marker-end="url(#os14arrA)"/>
    <path d="M 490 373 L 512 373 L 512 281 L 498 281" fill="none" stroke="#ea580c" stroke-width="2" marker-end="url(#os14arrA)"/>
    <path d="M 490 281 L 512 281 L 512 189 L 498 189" fill="none" stroke="#ea580c" stroke-width="2" marker-end="url(#os14arrA)"/>
    <path d="M 490 189 L 512 189 L 512 97 L 498 97" fill="none" stroke="#ea580c" stroke-width="2" marker-end="url(#os14arrA)"/>

    <text x="524" y="509" font-size="11" fill="#d97706">runs the loader's first piece —</text>
    <text x="524" y="525" font-size="11" fill="#d97706">sector 0, or a .efi program</text>
    <text x="524" y="417" font-size="11" fill="#d97706">loads vmlinuz + the initramfs</text>
    <text x="524" y="433" font-size="11" fill="#d97706">into memory, then jumps</text>
    <text x="524" y="325" font-size="11" fill="#d97706">unpacks the initramfs and</text>
    <text x="524" y="341" font-size="11" fill="#d97706">mounts it as the first root</text>
    <text x="524" y="233" font-size="11" fill="#d97706">pivot_root onto the real root,</text>
    <text x="524" y="249" font-size="11" fill="#d97706">then runs the real init</text>
    <text x="524" y="141" font-size="11" fill="#d97706">activates getty or the</text>
    <text x="524" y="157" font-size="11" fill="#d97706">display manager</text>

    <text x="370" y="614" text-anchor="middle" font-size="11" fill="#d97706">power enters at the bottom: RAM is empty, the CPU knows nothing</text>
  </g>
</svg>`
}

export function os14TwoRoadsSvg(): string {
  return `<svg viewBox="0 0 740 396" role="img" aria-label="Two roads to the same door: the BIOS road through the MBR, whose 512-byte sector splits into 446 bootstrap bytes, 64 bytes of partition table and a 2-byte signature, and the UEFI road through the GPT with 128 entries and a FAT32 EFI System Partition holding dot-efi loaders; both roads end at the same door where GRUB loads vmlinuz.">
  <defs>
    <marker id="os14arrB" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
      <path d="M 0 0 L 10 5 L 0 10 z" fill="#ea580c"/>
    </marker>
  </defs>
  <g font-family="ui-sans-serif, system-ui, sans-serif">
    <text x="370" y="30" text-anchor="middle" font-size="15" font-weight="700" fill="#166534">Two roads to the same door: BIOS → MBR, UEFI → GPT</text>

    <text x="190" y="58" text-anchor="middle" font-size="12" font-weight="600" fill="#166534">ROAD A — BIOS + MBR</text>
    <text x="550" y="58" text-anchor="middle" font-size="12" font-weight="600" fill="#166534">ROAD B — UEFI + GPT</text>

    <rect x="40" y="74" width="300" height="42" rx="6" fill="#ffedd5" stroke="#16a34a" stroke-width="2"/>
    <text x="190" y="94" text-anchor="middle" font-size="11.5" fill="#166534">BIOS — the 1980s PC firmware</text>
    <text x="190" y="110" text-anchor="middle" font-size="10.5" fill="#0f766e">reaches disks through legacy services</text>

    <rect x="400" y="74" width="300" height="42" rx="6" fill="#ffedd5" stroke="#16a34a" stroke-width="2"/>
    <text x="550" y="94" text-anchor="middle" font-size="11.5" fill="#166534">UEFI — a small firmware OS</text>
    <text x="550" y="110" text-anchor="middle" font-size="10.5" fill="#0f766e">navigates filesystems by itself</text>

    <path d="M 190 116 L 190 138" fill="none" stroke="#ea580c" stroke-width="2" marker-end="url(#os14arrB)"/>
    <path d="M 550 116 L 550 138" fill="none" stroke="#ea580c" stroke-width="2" marker-end="url(#os14arrB)"/>

    <rect x="40" y="142" width="300" height="126" rx="6" fill="none" stroke="#0d9488" stroke-width="1.5"/>
    <text x="190" y="160" text-anchor="middle" font-size="11" fill="#166534">BIOS reads sector 0 — the MBR</text>
    <rect x="54" y="170" width="216" height="26" fill="#16a34a"/>
    <rect x="270" y="170" width="42" height="26" fill="#d97706"/>
    <rect x="312" y="170" width="14" height="26" fill="#ea580c"/>
    <text x="162" y="188" text-anchor="middle" font-size="11" fill="#ffffff">446</text>
    <text x="291" y="188" text-anchor="middle" font-size="11" fill="#ffffff">64</text>
    <text x="319" y="188" text-anchor="middle" font-size="10.5" fill="#ffffff">2</text>
    <text x="54" y="212" font-size="10.5" fill="#166534">446 B — bootstrap code (boot.img)</text>
    <text x="54" y="226" font-size="10.5" fill="#166534">64 B — partition table: 4 × 16 B</text>
    <text x="54" y="240" font-size="10.5" fill="#166534">2 B — signature 0x55AA</text>
    <text x="54" y="258" font-size="11.5" font-weight="600" fill="#ea580c">446 + 64 + 2 = 512 bytes</text>

    <rect x="400" y="142" width="300" height="126" rx="6" fill="none" stroke="#0d9488" stroke-width="1.5"/>
    <text x="550" y="160" text-anchor="middle" font-size="11" fill="#166534">UEFI boots a .efi program from the ESP</text>
    <text x="550" y="179" text-anchor="middle" font-size="10.5" fill="#0f766e">the ESP is a FAT32 filesystem (grubx64.efi)</text>
    <text x="550" y="198" text-anchor="middle" font-size="11" fill="#166534">disk format GPT — 128 partition entries</text>
    <text x="550" y="214" text-anchor="middle" font-size="10.5" fill="#0f766e">entries of 128 bytes sit in LBA 2…33</text>
    <text x="550" y="231" text-anchor="middle" font-size="10.5" fill="#0f766e">a protective MBR at LBA 0 calms old tools</text>
    <text x="550" y="248" text-anchor="middle" font-size="10.5" fill="#65a30d">Secure Boot checks signatures first</text>

    <path d="M 190 268 L 190 282 L 300 282 L 300 296" fill="none" stroke="#ea580c" stroke-width="2" marker-end="url(#os14arrB)"/>
    <path d="M 550 268 L 550 282 L 440 282 L 440 296" fill="none" stroke="#ea580c" stroke-width="2" marker-end="url(#os14arrB)"/>

    <rect x="200" y="296" width="340" height="58" rx="6" fill="#fef3c7" stroke="#16a34a" stroke-width="2"/>
    <text x="370" y="318" text-anchor="middle" font-size="13" font-weight="600" fill="#166534">the same door</text>
    <text x="370" y="338" text-anchor="middle" font-size="11" fill="#0f766e">GRUB loads vmlinuz and jumps — from either road</text>

    <text x="370" y="384" text-anchor="middle" font-size="11" fill="#d97706">efibootmgr lists boot entries — no EFI variables, no UEFI: you are on the BIOS road</text>
  </g>
</svg>`
}

export function os14PivotSvg(): string {
  return `<svg viewBox="0 0 740 344" role="img" aria-label="The pivot moment in two panels: before, the initramfs is mounted as the root and its init loads RAID, LVM, NVMe and filesystem drivers to reach the real root named by root=UUID; after the pivot_root call, the real root is mounted read-only first, systemd becomes the true PID 1, and the initramfs contents are freed to save memory.">
  <defs>
    <marker id="os14arrC" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
      <path d="M 0 0 L 10 5 L 0 10 z" fill="#ea580c"/>
    </marker>
  </defs>
  <g font-family="ui-sans-serif, system-ui, sans-serif">
    <text x="370" y="28" text-anchor="middle" font-size="15" font-weight="700" fill="#166534">The pivot moment: a borrowed root hands / to the real root</text>

    <rect x="16" y="48" width="304" height="252" rx="6" fill="none" stroke="#0d9488" stroke-width="1.5"/>
    <text x="168" y="68" text-anchor="middle" font-size="12" font-weight="600" fill="#166534">before — stage 4 runs on the initramfs</text>
    <rect x="36" y="80" width="264" height="60" rx="6" fill="#fef3c7" stroke="#16a34a" stroke-width="2"/>
    <text x="168" y="103" text-anchor="middle" font-size="11.5" fill="#166534">mounted at /: the initramfs</text>
    <text x="168" y="123" text-anchor="middle" font-size="10.5" fill="#0f766e">a compressed cpio archive in RAM</text>
    <text x="168" y="158" text-anchor="middle" font-size="10.5" fill="#65a30d">its /init is PID 1 — for now</text>
    <path d="M 52 168 L 52 204" fill="none" stroke="#ea580c" stroke-width="2" marker-end="url(#os14arrC)"/>
    <text x="178" y="190" text-anchor="middle" font-size="10.5" fill="#166534">loads RAID · LVM · NVMe · fs modules</text>
    <rect x="36" y="210" width="264" height="62" rx="6" fill="#ffedd5" stroke="#d97706" stroke-width="2"/>
    <text x="168" y="234" text-anchor="middle" font-size="11" fill="#166534">the real root: root=UUID=…</text>
    <text x="168" y="254" text-anchor="middle" font-size="10.5" fill="#0f766e">on disk — not yet reachable</text>

    <rect x="420" y="48" width="304" height="252" rx="6" fill="none" stroke="#0d9488" stroke-width="1.5"/>
    <text x="572" y="68" text-anchor="middle" font-size="12" font-weight="600" fill="#166534">after — the real root takes over</text>
    <rect x="440" y="80" width="264" height="60" rx="6" fill="#fef3c7" stroke="#16a34a" stroke-width="2"/>
    <text x="572" y="103" text-anchor="middle" font-size="11.5" fill="#166534">the real root is now /</text>
    <text x="572" y="123" text-anchor="middle" font-size="10.5" fill="#0f766e">mounted read-only first (ro)</text>
    <text x="572" y="158" text-anchor="middle" font-size="10.5" fill="#65a30d">fsck checks it, then remounts read-write</text>
    <text x="572" y="182" text-anchor="middle" font-size="11" fill="#166534">the real init execs — systemd as PID 1</text>
    <rect x="440" y="210" width="264" height="62" rx="6" fill="#ffedd5" stroke="#d97706" stroke-width="2" stroke-dasharray="4 3"/>
    <text x="572" y="234" text-anchor="middle" font-size="11" fill="#166534">the initramfs: pivoted away</text>
    <text x="572" y="254" text-anchor="middle" font-size="10.5" fill="#0f766e">contents freed to save memory</text>

    <text x="370" y="138" text-anchor="middle" font-size="12.5" font-weight="700" fill="#ea580c">pivot_root</text>
    <path d="M 330 150 L 410 150" fill="none" stroke="#ea580c" stroke-width="2.5" marker-end="url(#os14arrC)"/>

    <text x="370" y="330" text-anchor="middle" font-size="11" fill="#d97706">the kernel never mounts a modular machine's real root directly — the detour is the price</text>
  </g>
</svg>`
}

export function os14LogAnatomySvg(): string {
  return `<svg viewBox="0 0 740 300" role="img" aria-label="Anatomy of two boot-log lines: the kernel command line BOOT_IMAGE=/boot/vmlinuz-4.15.0-112-generic root=UUID=17f12d53-… ro quiet splash with its fields labelled, and the systemd line systemd[1]: Detected architecture x86-64 with its fields labelled.">
  <g font-family="ui-sans-serif, system-ui, sans-serif">
    <text x="370" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#166534">Two boot-log lines, taken apart</text>

    <rect x="30" y="52" width="680" height="32" rx="4" fill="#fef3c7" stroke="#16a34a" stroke-width="1.5"/>
    <text x="44" y="72" font-size="11" fill="#166534">Command line: BOOT_IMAGE=/boot/vmlinuz-4.15.0-112-generic root=UUID=17f12d53-… ro quiet splash</text>

    <path d="M 250 84 L 250 98" stroke="#0d9488" stroke-width="1.5"/>
    <path d="M 425 84 L 425 98" stroke="#0d9488" stroke-width="1.5"/>
    <path d="M 560 84 L 560 98" stroke="#0d9488" stroke-width="1.5"/>
    <text x="250" y="112" text-anchor="middle" font-size="10.5" fill="#166534">BOOT_IMAGE — GRUB's file</text>
    <text x="425" y="112" text-anchor="middle" font-size="10.5" fill="#166534">root=UUID — the real root</text>
    <text x="585" y="112" text-anchor="middle" font-size="10.5" fill="#166534">ro · quiet · splash</text>
    <text x="250" y="134" text-anchor="middle" font-size="10.5" fill="#65a30d">the kernel image path</text>
    <text x="425" y="134" text-anchor="middle" font-size="10.5" fill="#65a30d">UUIDs never shuffle; /dev names can</text>
    <text x="600" y="134" text-anchor="middle" font-size="10.5" fill="#65a30d">read-only until fsck passes</text>

    <rect x="30" y="168" width="680" height="32" rx="4" fill="#ffedd5" stroke="#d97706" stroke-width="1.5"/>
    <text x="44" y="188" font-size="11" fill="#166534">systemd[1]: Detected architecture x86-64.</text>

    <path d="M 68 200 L 68 212" stroke="#0d9488" stroke-width="1.5"/>
    <path d="M 108 200 L 108 212" stroke="#0d9488" stroke-width="1.5"/>
    <path d="M 240 200 L 240 212" stroke="#0d9488" stroke-width="1.5"/>
    <text x="68" y="228" text-anchor="middle" font-size="10.5" fill="#166534">systemd speaks</text>
    <text x="160" y="228" text-anchor="middle" font-size="10.5" fill="#166534">[1] — PID 1</text>
    <text x="400" y="228" text-anchor="middle" font-size="10.5" fill="#166534">user space builds itself</text>
    <text x="155" y="250" text-anchor="middle" font-size="10.5" fill="#65a30d">every orphan is re-parented to it</text>
    <text x="400" y="250" text-anchor="middle" font-size="10.5" fill="#65a30d">this is init — systemd on this machine</text>

    <text x="370" y="284" text-anchor="middle" font-size="11" fill="#d97706">read the tour yourself: journalctl -b (this boot) · dmesg (the live kernel ring buffer)</text>
  </g>
</svg>`
}

export function os14StageStripSvg(): string {
  return `<svg viewBox="0 0 780 232" role="img" aria-label="The six boot stages in order as a horizontal strip: firmware, bootloader, kernel startup, initramfs, init and PID 1, then login; arrows show each stage loading only the next.">
  <defs>
    <marker id="os14arrD" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
      <path d="M 0 0 L 10 5 L 0 10 z" fill="#ea580c"/>
    </marker>
  </defs>
  <g font-family="ui-sans-serif, system-ui, sans-serif">
    <text x="390" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#166534">The order, settled: what runs before what</text>
    <text x="25" y="50" font-size="10.5" fill="#65a30d">time flows →</text>

    <g>
      <rect x="25" y="62" width="110" height="120" rx="6" fill="#fef3c7" stroke="#16a34a" stroke-width="2"/>
      <rect x="25" y="62" width="110" height="20" rx="6" fill="#16a34a"/>
      <text x="80" y="76" text-anchor="middle" font-size="10.5" fill="#ffffff">stage 1</text>
      <text x="80" y="100" text-anchor="middle" font-size="11" font-weight="600" fill="#166534">firmware</text>
      <text x="80" y="118" text-anchor="middle" font-size="10.5" fill="#0f766e">BIOS or UEFI runs</text>
      <text x="80" y="132" text-anchor="middle" font-size="10.5" fill="#0f766e">the first boot code</text>
      <text x="80" y="146" text-anchor="middle" font-size="10.5" fill="#0f766e">(sector 0 or .efi)</text>
    </g>
    <g>
      <rect x="149" y="62" width="110" height="120" rx="6" fill="#ffedd5" stroke="#16a34a" stroke-width="2"/>
      <rect x="149" y="62" width="110" height="20" rx="6" fill="#16a34a"/>
      <text x="204" y="76" text-anchor="middle" font-size="10.5" fill="#ffffff">stage 2</text>
      <text x="204" y="100" text-anchor="middle" font-size="11" font-weight="600" fill="#166534">bootloader</text>
      <text x="204" y="118" text-anchor="middle" font-size="10.5" fill="#0f766e">GRUB2 finds /boot,</text>
      <text x="204" y="132" text-anchor="middle" font-size="10.5" fill="#0f766e">loads vmlinuz +</text>
      <text x="204" y="146" text-anchor="middle" font-size="10.5" fill="#0f766e">initramfs, jumps</text>
    </g>
    <g>
      <rect x="273" y="62" width="110" height="120" rx="6" fill="#fef3c7" stroke="#16a34a" stroke-width="2"/>
      <rect x="273" y="62" width="110" height="20" rx="6" fill="#16a34a"/>
      <text x="328" y="76" text-anchor="middle" font-size="10.5" fill="#ffffff">stage 3</text>
      <text x="328" y="100" text-anchor="middle" font-size="11" font-weight="600" fill="#166534">kernel startup</text>
      <text x="328" y="118" text-anchor="middle" font-size="10.5" fill="#0f766e">self-decompresses,</text>
      <text x="328" y="132" text-anchor="middle" font-size="10.5" fill="#0f766e">initializes,</text>
      <text x="328" y="146" text-anchor="middle" font-size="10.5" fill="#0f766e">probes devices</text>
    </g>
    <g>
      <rect x="397" y="62" width="110" height="120" rx="6" fill="#ffedd5" stroke="#16a34a" stroke-width="2"/>
      <rect x="397" y="62" width="110" height="20" rx="6" fill="#16a34a"/>
      <text x="452" y="76" text-anchor="middle" font-size="10.5" fill="#ffffff">stage 4</text>
      <text x="452" y="100" text-anchor="middle" font-size="11" font-weight="600" fill="#166534">initramfs</text>
      <text x="452" y="118" text-anchor="middle" font-size="10.5" fill="#0f766e">the initramfs is</text>
      <text x="452" y="132" text-anchor="middle" font-size="10.5" fill="#0f766e">first root; loads</text>
      <text x="452" y="146" text-anchor="middle" font-size="10.5" fill="#0f766e">drivers, pivot_root</text>
    </g>
    <g>
      <rect x="521" y="62" width="110" height="120" rx="6" fill="#fef3c7" stroke="#16a34a" stroke-width="2"/>
      <rect x="521" y="62" width="110" height="20" rx="6" fill="#16a34a"/>
      <text x="576" y="76" text-anchor="middle" font-size="10.5" fill="#ffffff">stage 5</text>
      <text x="576" y="100" text-anchor="middle" font-size="11" font-weight="600" fill="#166534">init · PID 1</text>
      <text x="576" y="118" text-anchor="middle" font-size="10.5" fill="#0f766e">systemd walks the</text>
      <text x="576" y="132" text-anchor="middle" font-size="10.5" fill="#0f766e">unit dependency</text>
      <text x="576" y="146" text-anchor="middle" font-size="10.5" fill="#0f766e">graph to the target</text>
    </g>
    <g>
      <rect x="645" y="62" width="110" height="120" rx="6" fill="#ffedd5" stroke="#16a34a" stroke-width="2"/>
      <rect x="645" y="62" width="110" height="20" rx="6" fill="#16a34a"/>
      <text x="700" y="76" text-anchor="middle" font-size="10.5" fill="#ffffff">stage 6</text>
      <text x="700" y="100" text-anchor="middle" font-size="11" font-weight="600" fill="#166534">login</text>
      <text x="700" y="118" text-anchor="middle" font-size="10.5" fill="#0f766e">getty or a display</text>
      <text x="700" y="132" text-anchor="middle" font-size="10.5" fill="#0f766e">manager starts the</text>
      <text x="700" y="146" text-anchor="middle" font-size="10.5" fill="#0f766e">login session</text>
    </g>

    <path d="M 137 122 L 145 122" fill="none" stroke="#ea580c" stroke-width="2" marker-end="url(#os14arrD)"/>
    <path d="M 261 122 L 269 122" fill="none" stroke="#ea580c" stroke-width="2" marker-end="url(#os14arrD)"/>
    <path d="M 385 122 L 393 122" fill="none" stroke="#ea580c" stroke-width="2" marker-end="url(#os14arrD)"/>
    <path d="M 509 122 L 517 122" fill="none" stroke="#ea580c" stroke-width="2" marker-end="url(#os14arrD)"/>
    <path d="M 633 122 L 641 122" fill="none" stroke="#ea580c" stroke-width="2" marker-end="url(#os14arrD)"/>

    <text x="390" y="210" text-anchor="middle" font-size="11" fill="#d97706">each stage is only smart enough to load the next — nothing skips ahead</text>
  </g>
</svg>`
}

/* ------------------------------------------------------------------ */
/* Seat 1.4 — part A: the boot problem, the ladder, stage 1 firmware   */
/* ------------------------------------------------------------------ */

export const blocks14a: Block[] = [
  { kind: 'heading', text: 'The Boot Problem and the Six-Stage Ladder' },

  { kind: 'para', text: 'Press the power button on a laptop and a small miracle happens in less time than it takes you to lift your finger off the key. Yet the start is the coldest moment in computing. The CPU is a machine that does one thing with perfect obedience: it fetches an instruction from memory and executes it, then fetches the next. At power-on, RAM — random-access memory, the fast working store whose contents evaporate the instant power is removed — holds nothing. No kernel, no shell, no program of any kind. The disk is full of programs, but a disk is a passive slab of metal and flash: something must already be running in order to read it. So we may as well ask the question this entire lesson answers: where does the first instruction come from?' },

  { kind: 'para', text: 'Stated honestly, the difficulty is circular. To run an operating system, some program must load it from disk into memory. But reading a disk is itself the work of a program — one that understands the disk controller, the partition table and the filesystem layout. A program must be loaded before it can run, and something must run before anything can be loaded. This is the **boot problem**, and it cannot be solved by loading at all. It is solved by construction: a small body of code must exist that never needed loading in the first place. That code is the **firmware** — instructions permanently burned into a flash chip on the motherboard, wired so that the CPU\'s very first fetch lands inside them. Firmware is not the operating system; it is the hardware\'s own starter code, and everything else in this chapter grows out of it.' },

  { kind: 'para', text: 'Firmware, however, is tiny and knows almost nothing. It cannot read filesystems, it has no driver framework worth the name, and it was never meant to have them. The answer is one of the oldest patterns in systems design: a relay of ever-larger loaders, each one just smart enough to bring in the next. The firmware loads a **boot loader**; the boot loader understands just enough of one filesystem to find the kernel; the kernel understands everything else and never looks back. No single program solves the boot problem — a chain of six increasingly capable stages does, each handing the machine to a slightly cleverer successor and then stepping out of the story.' },

  { kind: 'para', text: 'This lesson walks a real Linux machine through that chain, stage by stage, and the census we keep is pinned to six stages. Memorize them as a ladder, because the order is not decoration: each rung exists only because the rung below it loaded the way.' },

  { kind: 'list', marker: 'decimal', items: [
    'Stage 1 — firmware (BIOS or UEFI): the first code the CPU runs.',
    'Stage 2 — the bootloader (GRUB2): finds and loads the kernel.',
    'Stage 3 — kernel startup: decompress, initialize, probe devices.',
    'Stage 4 — early user space (initramfs): drivers for the real root.',
    'Stage 5 — init, running as PID 1 (systemd): the dependency-graph bring-up.',
    'Stage 6 — login (getty or a display manager): the user session.',
  ] },

  { kind: 'para', text: 'Figure 1 draws the ladder, and the way to read it is bottom-up, the way power itself enters. The left column is the honest part: what each stage does not yet know. The firmware has no filesystem; the bootloader has no drivers; the kernel may not even be able to reach its own root directory yet. The right column names each hand-off — the one service each stage performs before it disappears forever. Every operating system solves this problem in its own dialect — Windows and macOS each have their own firmware expectations, their own loaders, their own first user process — but Linux is the tour we can take apart with free tools and open logs, and it is the tour the examination syllabus means when it says *system boot*.' },

  { kind: 'figure', caption: 'The six-stage boot ladder. Power enters at the bottom, where firmware is the only code that exists without being loaded. Each left-hand note names what that stage cannot yet do; each right-hand arrow names the single hand-off that lifts the machine to the next stage, from firmware to bootloader to kernel to initramfs to PID 1 to login.', svg: os14LadderSvg() },

  { kind: 'callout', tone: 'historical', title: 'Why we say boot', text: 'The word *boot* is short for *bootstrap* — the tall tale of lifting yourself off the ground by pulling your own bootstraps. The name stuck because that is precisely what a computer does at power-on: a little fixed code loads bigger code, which loads bigger code still. The 446 bytes of sector 0 on an MBR disk are called the **bootstrap** to this day, a small monument to the impossible feat they begin.' },

  { kind: 'callout', tone: 'exam', title: 'The exam line this seat serves', text: 'The GATE CSE section-8 and UGC NET unit-5 syllabi both name the same basics line: "Basics of operating systems: structure, operations and services, system calls, system boot." Seats 1.1 through 1.3 covered the services, the system calls and the structure; the phrase *system boot* is this lesson, and nothing else in the unit substitutes for it. When an examiner asks where the first instruction after power-on comes from, what PID 1 does, or why an initramfs exists, the answers are the six-stage census of this tour — learn the ladder and you own the line.' },

  { kind: 'para', text: 'A word on where this sits in the book. Lesson 1.1 defined the operating system as the manager layer and priced its three great illusions; lesson 1.2 drew the trust boundary — kernel mode versus user mode — and the system-call gate between them; lesson 1.3 counted the five ways to build a kernel and found Linux monolithic but modular. Here the manager wakes up. Notice, though, what the ladder implies about the four-layer sandwich from lesson 1.1: firmware sits below the operating system entirely, inside the hardware layer. The computer-fundamentals course called the layer above hardware *system software: operating system + utility programs + device drivers*, and firmware is none of those three — it is the machine\'s own first breath, present before the manager is alive. COA owns the circuits beneath it and DLD built their gates; the boot tour begins where their story ends.' },

  { kind: 'heading', text: 'Stage 1 · Firmware: Two Generations, Two Disk Roads' },

  { kind: 'para', text: 'The firmware\'s home is the motherboard. It lives in flash memory — the same kind of non-volatile chip that holds a USB stick\'s contents — so it survives every power-off, and the hardware is arranged so that the CPU\'s first instruction fetch lands inside it. On personal computers this firmware comes in two generations, and telling them apart explains most of the vocabulary of booting. The older generation is the **BIOS**, the Basic Input/Output System of the 1980s PC: a genuine survivor that still ships for compatibility. After power-on it runs its Power-On Self-Test — the **POST**, the beep-and-check pass over memory and basic devices — and then it does one disk-related thing well: through its legacy software-interrupt services it can read raw sectors from the first disks. That is all it needs. It reads the first sector of the first boot disk and jumps to it.' },

  { kind: 'para', text: 'The modern generation is **UEFI**, the Unified Extensible Firmware Interface — and the honest description is that it is a small firmware operating system of its own. Where the BIOS could only fetch raw sectors, UEFI can read partition tables and navigate filesystems. It boots programs — files with the .efi extension — from the **EFI System Partition**, or **ESP**: a dedicated FAT32 filesystem, usually mounted at /boot/efi once Linux is up, holding a subdirectory per operating system. GRUB installs on a UEFI machine as a .efi application (grubx64.efi) rather than by squeezing into a boot sector. Two further names belong here. **Secure Boot** is the UEFI mechanism that checks a boot loader\'s digital signature before running it — an unsigned loader is simply rejected, which is why the major distributions ship signed loaders (usually a small signed shim that runs GRUB). And **efibootmgr** is the Linux command that lists the firmware\'s boot entries: run it, and a printed list means your machine is on the UEFI road; an "EFI variables are not supported" complaint means it is on the BIOS road.' },

  { kind: 'para', text: 'Each firmware generation pairs with a disk-partitioning format, and the pairing is worth memorizing as two roads: BIOS → MBR and UEFI → GPT. The **MBR**, or Master Boot Record, is the first 512-byte sector of the disk, and its arithmetic is pinned by the tour: 446 bytes of bootstrap code, plus 64 bytes of partition table — four entries of 16 bytes each, which is why an MBR disk stops at four primary partitions — plus a 2-byte signature, 0x55AA, by which the firmware recognizes the sector as bootable. The **GPT**, or GUID Partition Table, is UEFI\'s format: it keeps 128 partition entries of 128 bytes, stored in the sectors at LBA 2 through 33, and it begins with a protective MBR at LBA 0 — a modest old-style record whose only job is to make MBR-era tools see one big unknown partition and decline to destroy the disk. **LBA** — logical block addressing — is simply the scheme by which both firmwares name disk sectors by number; it is slow and universal, which is exactly the right trade for code that reads a few hundred kilobytes precisely once.' },

  { kind: 'example', title: 'Illustration 1. Split the 512-byte sector', steps: [
    'Take the sector as a budget: one MBR sector is exactly 512 bytes, and three claimants want space inside it.',
    'Subtract the table first: four primary partitions at 16 bytes each cost 4 × 16 = 64 bytes.',
    'Now, subtract the signature: the final 2 bytes hold 0x55AA, the mark a firmware looks for before it trusts the sector as bootable.',
    'Check what remains: 512 − 64 − 2 = 446 bytes — the bootstrap range, where the first leg of a boot loader must live.',
    'Hence the pinned identity: 446 + 64 + 2 = 512 — code, table, signature, with nothing left over.',
  ], answer: 'The bootstrap owns bytes 0…445 (446 bytes), the partition table owns bytes 446…509 (64 bytes, four 16-byte entries), and the signature owns bytes 510…511 (the 2 bytes 0x55AA).' },

  { kind: 'para', text: 'Sit with the number 446 for a moment, because it explains the entire architecture of the next stage. Four hundred and forty-six bytes is less text than this paragraph. A kernel image is tens of megabytes; even a menu with a background image overflows it. Nothing useful fits in the MBR\'s code space — except the one thing that must: the first few instructions of a loader whose only talent is loading the next, larger piece. The whole GRUB design you will meet in stage 2 is a consequence of this byte budget. It is also worth asking why two roads exist at all. The BIOS is a creature of the 1980s, and its sector arithmetic runs out of describable disk near the 2-terabyte mark, while disks kept growing; GPT\'s 128-entry table was built for the disks the MBR could not describe. Large modern disks therefore arrive GPT-formatted, which in practice means UEFI booting — the two roads are really two eras.' },

  { kind: 'para', text: 'Figure 2 draws the two roads side by side, and the destination is the same door. On the left, the BIOS road: sector 0 split into its 446 + 64 + 2 bytes, the tiny bootstrap range doing the only work it can. On the right, the UEFI road: the FAT32 ESP with its .efi loaders, Secure Boot standing guard, the GPT with its 128 entries underneath. Either way, the road ends with GRUB in memory, the kernel image located, and the machine one hand-off from stage 3. When you troubleshoot a real machine, which road it is on is the first fact worth establishing — hence the efibootmgr test written under the door in the figure.' },

  { kind: 'figure', caption: 'Two roads to the same door. The BIOS road runs through the MBR, whose 512-byte sector splits into 446 bytes of bootstrap code, 64 bytes of partition table (4 × 16-byte entries) and a 2-byte signature 0x55AA — segment widths in the strip are schematic, the numbers are exact. The UEFI road runs through the GPT (128 entries of 128 bytes in LBA 2…33) and the FAT32 ESP holding .efi loaders, with Secure Boot checking signatures. Both roads deliver GRUB to the kernel.', svg: os14TwoRoadsSvg() },

  { kind: 'terms', items: [
    { term: 'firmware', def: 'code burned into the motherboard\'s flash memory — the first instructions the CPU executes at power-on, present without ever being loaded.' },
    { term: 'BIOS', def: 'Basic Input/Output System — the 1980s PC firmware generation; reaches disks through legacy services and boots by reading sector 0 and jumping to it.' },
    { term: 'POST', def: 'Power-On Self-Test — the BIOS\'s check of memory and basic devices before it goes looking for boot code.' },
    { term: 'UEFI', def: 'Unified Extensible Firmware Interface — the modern firmware: a small OS of its own that reads partition tables and filesystems and runs .efi programs.' },
    { term: 'EFI System Partition (ESP)', def: 'the FAT32 filesystem from which UEFI boots its .efi loaders; mounted at /boot/efi once Linux is running.' },
    { term: 'Secure Boot', def: 'the UEFI feature that verifies a boot loader\'s digital signature before running it; unsigned loaders are rejected outright.' },
    { term: 'MBR', def: 'Master Boot Record — sector 0 of a BIOS-booted disk: 446 bytes of bootstrap + 64 bytes of partition table (4 × 16) + the 2-byte signature 0x55AA, totalling 512 bytes.' },
    { term: 'GPT', def: 'GUID Partition Table — UEFI\'s format: 128 partition entries of 128 bytes in LBA 2…33, guarded by a protective MBR at LBA 0.' },
    { term: 'boot loader', def: 'the program that finds the kernel image on disk, loads it into memory, and starts it with a set of parameters.' },
    { term: 'efibootmgr', def: 'the Linux command that lists UEFI boot entries; a printed list means UEFI, an "EFI variables are not supported" error means BIOS.' },
  ] },
]
