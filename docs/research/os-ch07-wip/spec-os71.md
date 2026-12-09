# SPEC seat # SPEC7.1 — 'Files, Metadata and the Inode Census' (part files part-os71-a/b/c.ts, blocks71a/b/c)

**Lesson meta (orchestrator fills the Lesson object; you write only blocks + SVG builders):** id os-files-metadata-inode-census, number 7.1. Sources: cs-os-osc10e-ch11-14 (the banked extract osc-ch11-14-ref.txt — 13.1 + 14.1-14.2) + cs-os-hlw3e-ch1-5-6 (the banked HLW extracts).

**Arc (sections):**
1. Opening — ch.6's virtual memory promised a backing store; this chapter opens it. A file is the durable unit: the named collection of related information.
2. THE FILE CENSUS (banked 13.1): the attributes census (name, identifier, type, location, size, protection, owner, time/date); the internal structure honesty (the OS's view: a byte sequence — the structure is the application's business); the open()/close() file-operation census and the open-file table (the per-process descriptor, the current-offset pointer, the access rights, the share count).
3. THE NAME-INODE SPLIT (banked 13.1/14.2 — the seat's spine): the NAME lives in the directory (a mapping name to inode number); EVERYTHING ELSE lives in the inode (type, size, timestamps, protection, block pointers); the rename witness — renaming edits only the directory entry (the inode untouched: same number, same link count, same timestamps; the cheapest metadata operation in the book).
4. THE INODE REACH LADDER (the seat's engine): 4-KB blocks, 4-byte pointers, 1024 pointers per block — 12 direct pointers reach 48 KB; the single-indirect block adds 1024 pointers reaching 4 MB; the double-indirect adds 1024 × 1024 reaching 4 GB; the ladder read 48 KB + 4 MB + 4 GB with the triple-indirect squared once more; the small-file honesty (most files are small — the direct pointers cover them with ONE metadata read; the indirect blocks cost extra reads exactly when the file grows past them).
5. HARD LINKS AND SYMBOLIC LINKS (banked 13.4): the hard link as a second directory entry to the SAME inode (the link count 1 → 2; the data dies only at count zero AND no open handle); the symlink as a separate small file whose content is a path (delete the target and the symlink dangles); the honest trade (hard links cannot cross filesystems or name directories; symlinks can, and dangle).
6. Close: the file's body is blocks on the store; who arranges them is 7.2's allocation question. Forward to 7.2. GATE lens: the inode ladder arithmetic is a repeat mark with numerical answers.

**Pinned witnesses you may print (all engine-verified in pins-os7.txt section A):** the file census; the name-inode split; the reach ladder (48 KB / 4 MB / 4 GB); the small-file honesty; the hard-link census; the rename witness.

**Quiz key (V-OS71): [2, 0, 1, 3, 4]** — write the 5 quiz items so the correct option INDEXES are exactly these.

**Figure plan:** body: (1) THE NAME-INODE SPLIT — two directory entries pointing at one inode panel (name/number separation drawn); (2) THE REACH LADDER — the 12 direct pointers, the single- and double-indirect blocks as a tree with the byte reach printed at each level. SOLUTION figures (2-3): the hard-link panel (two names, one inode, the link count); the rename walk (one directory edit, the inode untouched); the ladder arithmetic for a given file size (which levels does a 5-MB file touch).

**Illustrations:** Illustration 1 the split walked; Illustration 2 the ladder computed; Illustration 3 the links audited. Word floor 7,300 (engine floor 7,000).

**Builder-name registry:** part-a: `os71NameInodeSplitSvg()`, `os71ReachLadderSvg()`; part-b: `os71HardLinkPanelSvg()`, `os71RenameWalkSvg()`; part-c: `os71LadderArithmeticSvg()`.

---
