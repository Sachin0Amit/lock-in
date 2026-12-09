# SPEC seat # SPEC8.2 — 'Devices as Files' (part files part-os82-a/b/c.ts, blocks82a/b/c)

**Lesson meta (orchestrator fills the Lesson object; you write only blocks + SVG builders):** id os-devices-as-files, number 8.2. Sources: cs-os-hlw3e-ch3 (the banked extract hlw-ch3-devices-ref.txt) + cs-os-hlw3e-ch1-5-6.

**Arc (sections):**
1. Opening — 8.1's tree has strange leaves: entries that look like files but route somewhere else entirely. The Unix answer to hardware access: same verbs, different nouns.
2. THE DEVICE-FILE CENSUS (banked HLW ch.3): a device file's read/write the kernel routes to a DEVICE DRIVER, not to disk storage; block devices (random-access, buffered: disks /dev/sda) vs character devices (streams: terminals /dev/tty, the null sink /dev/null); ls -l shows a comma where the size would be.
3. THE MAJOR-MINOR CENSUS (banked): the MAJOR number names the driver (8 for the sd SCSI disk family), the MINOR number names the instance/partition (sda1 vs sda2 differ in minor); OUR OWN examples throughout.
4. THE DD HONESTY (banked): dd if=/dev/zero of=/dev/sdz — the byte mover that never asks what the bytes mean; the destructive joke named and disarmed; dd's honest uses (disk images, benchmarks).
5. MOUNT AND FSTAB (banked): mount grafts at a mount point; /etc/fstab records what mounts where with what options; umount flushes; /proc/mounts the live view.
6. UDEV (banked): the /dev of old was a static pile of every device that might exist; udev builds /dev dynamically from hotplug events — the same live-view philosophy as /proc (8.1's FHS census pays off).
7. Close: devices, mount, the live tree — the userland machinery is honest about what it does; 8.3 signals the processes. GATE lens: block vs character and the major/minor split are repeat marks.

**Pinned witnesses you may print (all engine-verified in pins-os8.txt section B):** the device-file census; the major-minor census; the dd honesty; the mount census; the udev census.

**Quiz key (V-OS82): [3, 0, 4, 2, 1]** — the 5 quiz items' correct option INDEXES are exactly these.

**Figure plan:** body: (1) THE DEVICE LEDGER — /dev/sda (block, major 8) against /dev/tty (character) against /dev/null (the sink), with the ls -l view drawn; (2) THE MOUNT GRAFT — the single tree with a filesystem grafted at a mount point. SOLUTION figures (2-3): the major/minor table for the sd family (sda, sda1, sda2); the udev flow (hotplug event → /dev entry); the dd pipeline (zero device → target).

**Illustrations:** Illustration 1 the device census read; Illustration 2 the mount grafted; Illustration 3 udev walked. Word floor 7,300 (engine floor 7,000).

**Builder-name registry:** part-a: `os82DeviceLedgerSvg()`, `os82MountGraftSvg()`; part-b: `os82MajorMinorSvg()`, `os82UdevFlowSvg()`; part-c: `os82DdPipelineSvg()`.

---
