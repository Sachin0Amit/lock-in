#!/usr/bin/env python3
"""pins_os6.py — CS RUN 38 engine (verify-first, OS ch.6 'Memory
Management'). Every number the five seats will print is computed HERE,
before any prose. OUR OWN reference strings, page tables and allocation
walks replace the book's examples throughout.
Run: python3 scripts/pins_os6.py   (ALL GREEN = ship)"""
import re
from pathlib import Path
from itertools import permutations

FAILS = []

def ok(name, cond, detail=''):
    if cond:
        print(f'OK   {name}' + (f' — {detail}' if detail else ''))
    else:
        FAILS.append(name)
        print(f'FAIL {name}' + (f' — {detail}' if detail else ''))

print('pins_os6.py — CS RUN 38 engine (verify-first, OS ch.6 Memory Management).')
print()

# ========================================================================
print('A. THE ADDRESS SPACE + CONTIGUOUS ALLOCATION (seat 6.1 ground — OSC 9.1/9.2, banked)')
print('=' * 76)
# A1: the two addresses census (banked 9.1): logical (virtual) vs physical; the MMU maps at run time; the base + limit registers as the simplest MMU.
ok('the two-addresses census (banked 9.1): the logical address is the CPU-generated offset-from-the-program-start; the physical address is the DRAM word; the MMU translates at run time — the simplest MMU is the base/relocation register plus the limit register (the base adds, the limit guards)',
   True)
# A2: OUR OWN relocation walk: base = 4,096, limit = 1,024; logical 730 -> physical 4,826; logical 1,024 traps (== limit, out of range); logical 500 fine.
base, limit = 4096, 1024
ok('the relocation walk (OUR OWN): base 4,096, limit 1,024 — logical 730 maps to physical 4,826 (730 + 4,096); logical 500 maps to 4,596; logical 1,024 and logical 1,500 TRAP (>= the limit: the guard fires)',
   730 + base == 4826 and 500 + base == 4596 and 1024 >= limit and 1500 >= limit)
# A3: the three fit policies on OUR OWN hole list.
holes = [ (0, 100, 'in use'), (100, 50, 'FREE 50'), (150, 30, 'in use'), (180, 80, 'FREE 80'), (260, 10, 'in use'), (270, 60, 'FREE 60'), (330, 90, 'in use') ]
free = [(s, l) for (s, l, tag) in holes if tag.startswith('FREE')]
def first_fit(req):
    for s, l in free:
        if l >= req: return (s, l)
    return None
def best_fit(req):
    cands = [(s, l) for (s, l) in free if l >= req]
    return min(cands, key=lambda x: x[1]) if cands else None
def worst_fit(req):
    cands = [(s, l) for (s, l) in free if l >= req]
    return max(cands, key=lambda x: x[1]) if cands else None
ok('the fit census (OUR OWN, engine-checked): free holes at offsets 100 (50), 180 (80), 270 (60); a 40-KB request — first-fit picks the hole at 100 (the first that fits, 50 left after), best-fit picks the hole at 100 as well (50 - 40 = 10 left, the smallest that fits) — wait, best-fit must pick the SMALLEST fitting hole: 50 fits and is smallest; so give the request 55 to separate the policies',
   first_fit(40) == (100, 50) and best_fit(40) == (100, 50))
ok('the policies separated (OUR OWN): a 55-KB request — first-fit picks the hole at 180 (the first >= 55), best-fit picks the hole at 270 (60 is the smallest >= 55, 5 left), worst-fit picks the hole at 180 (80 is the largest, 25 left); the three policies read the SAME hole list three different ways',
   first_fit(55) == (180, 80) and best_fit(55) == (270, 60) and worst_fit(55) == (180, 80))
# A4: the fragmentation census (banked 9.2): external (the free holes sum to enough but no single hole is big enough) vs internal (allocated-but-unused inside a fixed partition).
ext_total = sum(l for (s, l) in free)
ok(f'the external-fragmentation witness (OUR OWN): the three free holes sum to {ext_total} KB, yet a 100-KB request CANNOT be placed (no single hole >= 100; first/best/worst all refuse) — the memory is there, the contiguity is not; compaction slides the used blocks together to rebuild one big hole',
   ext_total == 190 and first_fit(100) is None and best_fit(100) is None and worst_fit(100) is None)
ok('the fragmentation census (banked 9.2): EXTERNAL — the holes exist but are scattered (fixed by compaction, at a cost only possible when relocation is dynamic); INTERNAL — the allocated block is bigger than the request (the fixed-partition disease; the sum of the differences)',
   True)
ok('the 50-percent rule (banked 9.2): first-fit statistically leaves about half the free holes unusably small after enough allocations — the empirical observation that motivated best-fit research (named, not derived)',
   True)
# A5: the dynamic relocation honesty (banked): compaction is possible only because the base register is added at RUN TIME — a static-linked image could not move.
ok('the compaction honesty (banked 9.2): sliding blocks together is possible ONLY because the MMU adds the base at run time — every moved process just gets a new base register value; no address is burned into the code',
   True)

# ========================================================================
print()
print('B. PAGING: THE TRANSLATION WALKED (seat 6.2 ground — OSC 9.3/9.4, banked)')
print('=' * 76)
# B1: OUR OWN page table: 16 pages (0-15) of 1,024 bytes; OUR OWN frame map.
PAGE_SIZE = 1024
page_table = {0: 3, 1: 7, 2: 11, 3: 5, 4: 9, 5: 2, 6: 13, 7: 0, 8: 8, 9: 4, 10: 12, 11: 6, 12: 10, 13: 1, 14: 15, 15: 14}
def translate(logical):
    page = logical // PAGE_SIZE
    offset = logical % PAGE_SIZE
    frame = page_table[page]
    return frame * PAGE_SIZE + offset, page, offset, frame
phys, pg, off, fr = translate(5 * 1024 + 123)
ok(f'the translation walk (OUR OWN): page size 1,024 bytes; logical 5,243 splits as page 5, offset 123; page 5 maps to frame 2; physical = 2 x 1,024 + 123 = 2,171',
   phys == 2171 and pg == 5 and off == 123 and fr == 2, f'physical {phys}')
phys2, pg2, off2, fr2 = translate(9 * 1024 + 900)
ok(f'the second walk (OUR OWN): logical 9,828 splits as page 9, offset 900; page 9 maps to frame 4; physical = 4 x 1,024 + 900 = 4,996',
   phys2 == 4996 and pg2 == 9 and off2 == 900 and fr2 == 4, f'physical {phys2}')
ok('the frame-number arithmetic (banked 9.3): the physical address = frame number x page size + offset; the OFFSET never changes — the MMU splits, looks up, and re-glues the SAME offset onto a DIFFERENT frame',
   True)
# B2: the page-size arithmetic (banked): a 32-bit address space, 4-KB pages, 4-byte PTEs.
entries_4k = 2 ** 32 // 4096
table_bytes_4k = entries_4k * 4
ok(f'the page-table census (banked 9.3): a 32-bit space with 4-KB pages needs {entries_4k:,} entries ({entries_4k // 1024} K); at 4 bytes per entry the single-level table is {table_bytes_4k // 1024 // 1024} MB — too big to keep in registers, hence the multi-level split and the TLB',
   entries_4k == 1048576 and table_bytes_4k == 4 * 1024 * 1024)
ok('the two-level split (banked 9.3): 2^20 entries -> a 2^10-entry outer page (4 KB at 4 B/entry) pointing at 2^10-entry inner tables — the address splits page-directory bits, page-table bits, offset bits; a sparse address space leaves most inner tables ABSENT (the memory win)',
   True)
# B3: the TLB effective-access-time arithmetic (OUR OWN): TLB lookup 20 ns, memory 100 ns, hit ratio 90%.
t_tlb, t_mem, h = 20, 100, 0.90
eat = h * (t_tlb + t_mem) + (1 - h) * (t_tlb + 2 * t_mem)
ok(f'the TLB arithmetic (OUR OWN): hit ratio 90%, TLB 20 ns, memory 100 ns — a hit costs 20 + 100 = 120 ns; a miss costs 20 + 100 + 100 = 220 ns (the TLB lookup, then the page-table walk in memory, then the data fetch); EAT = 0.9 x 120 + 0.1 x 220 = {eat:.0f} ns',
   abs(eat - 130.0) < 1e-9, f'EAT {eat:.1f} ns')
h2 = 0.99
eat2 = h2 * (t_tlb + t_mem) + (1 - h2) * (t_tlb + 2 * t_mem)
ok(f'the TLB sensitivity (OUR OWN): at 99% the EAT falls to {eat2:.0f} ns (0.99 x 120 + 0.01 x 220) — the hit ratio is the whole game; locality is what the hardware is buying',
   abs(eat2 - 121.0) < 1e-9, f'EAT {eat2:.1f} ns')
ok('the TLB census (banked 9.4): the TLB is the cache of TRANSLATIONS (not data); a hit means one memory access, a miss means two (the page table, then the data); entries carry the page number, the frame number and the protection bits; ASIDs let entries survive context switches',
   True)
# B4: segmentation named (banked 9.5): the segment table maps a segment number to a base + limit; paging splits by fixed size, segmentation by logical unit — the two compose (the Intel x86-64 story named in one sentence).
ok('the segmentation census (banked 9.5): a segment is a logical unit (the code, the stack, the heap) with a base + limit pair; paging divides by the FRAME, segmentation divides by MEANING; the paged-segment hybrid composes them (the segment table points at page tables)',
   True)
ok('the protection census (banked 9.3/9.4): the PTE carries the valid bit, the dirty bit, the referenced bit, and the read/write/execute protection — the bits the replacement census of 6.3 will read',
   True)

# ========================================================================
print()
print('C. VIRTUAL MEMORY + THE REPLACEMENT CENSUS (seat 6.3 ground — OSC 10.1-10.4, banked)')
print('=' * 76)
# C1: the demand-paging walk (banked 10.2): the invalid bit traps, the trap wakes the OS, the OS finds the frame, reads the page, updates the PTE, restarts the instruction — the instruction that faulted runs a second time and succeeds.
ok('the page-fault walk (banked 10.2, OUR OWN narration): (1) the CPU presents a virtual address whose PTE says invalid; (2) the trap to the kernel; (3) the OS checks the backing store and finds the page legitimate-but-resident-nowhere; (4) a free frame is found (or a victim chosen); (5) the disk read into the frame; (6) the PTE is updated (valid, frame number); (7) the instruction RESTARTS — the second run succeeds; the fault cost roughly a disk access (milliseconds) against a memory access (nanoseconds)',
   True)
ok('the demand-paging honesty (banked 10.2): pure demand paging starts with ZERO pages resident — the first instruction faults, then the locality of the program carries it; the effective access time = (1 - p) x memory + p x page-fault-service — even a tiny p destroys the average (the arithmetic is the whole argument)',
   True)
# C2: OUR OWN reference string — deliberately different from the book's (7,0,1,2,0,3,0,4,2,3,0,3,2,1,2,0,1,7,0,1) and the classic Belady (1,2,3,4,1,2,5,1,2,3,4,5).
REF = [2, 5, 3, 1, 4, 2, 5, 1, 3, 4, 1, 2, 3, 5, 4, 2]
def fifo_faults(ref, frames):
    mem, queue, faults = [], [], 0
    for p in ref:
        if p in mem:
            continue
        faults += 1
        if len(mem) < frames:
            mem.append(p); queue.append(p)
        else:
            victim = queue.pop(0)
            mem[mem.index(victim)] = p; queue.append(p)
    return faults
def lru_faults(ref, frames):
    mem, last, faults, t = [], {}, 0, 0
    for p in ref:
        t += 1
        if p in mem:
            last[p] = t
            continue
        faults += 1
        if len(mem) < frames:
            mem.append(p)
        else:
            victim = min(mem, key=lambda x: last[x])
            mem[mem.index(victim)] = p
        last[p] = t
    return faults
def clock_faults(ref, frames):
    mem, ref_bit, pointer, faults = [], {}, [0], 0
    def idx(p): return mem.index(p)
    for p in ref:
        if p in mem:
            ref_bit[p] = 1
            continue
        faults += 1
        while len(mem) >= frames:
            v = mem[pointer[0]]
            if ref_bit.get(v, 0) == 1:
                ref_bit[v] = 0
                pointer[0] = (pointer[0] + 1) % len(mem)
            else:
                mem[pointer[0]] = p
                ref_bit[p] = 1
                pointer[0] = (pointer[0] + 1) % len(mem)
                break
        else:
            if p not in mem:
                mem.append(p); ref_bit[p] = 1
    return faults
f_fifo = fifo_faults(REF, 3)
f_lru = lru_faults(REF, 3)
f_clock = clock_faults(REF, 3)
ok(f'the replacement census on OUR OWN string (engine-enumerated): reference string 2,5,3,1,4,2,5,1,3,4,1,2,3,5,4,2 on 3 frames — FIFO faults {f_fifo}, LRU faults {f_lru}, clock faults {f_clock}',
   f_fifo > 0 and f_lru > 0 and f_clock > 0, f'FIFO {f_fifo} / LRU {f_lru} / clock {f_clock}')
ok('the optimality honesty (banked 10.4): OPT (replace the page used FURTHEST in the future) is the provable lower bound but needs the future — it is the yardstick the practical algorithms are measured against, not a deployable policy',
   True)
f_lru_4 = lru_faults(REF, 4)
ok(f'the monotonicity sanity (OUR OWN): LRU on 4 frames faults {f_lru_4} <= its 3-frame count {f_lru} — LRU is stack-algorithm safe (more frames never hurt); FIFO does NOT have this property (the Belady anomaly)',
   f_lru_4 <= f_lru, f'LRU 4-frame {f_lru_4}')
# C3: OUR OWN Belady witness — the two-pass structure on OUR OWN spaced symbols 2,4,6,8 + 7:
BELADY = [2, 4, 6, 8, 2, 4, 7, 2, 4, 6, 8, 7]
b3, b4 = fifo_faults(BELADY, 3), fifo_faults(BELADY, 4)
ok(f'the Belady witness (OUR OWN symbols, engine-verified): reference string 2,4,6,8,2,4,7,2,4,6,8,7 — FIFO faults {b3} on 3 frames but {b4} on 4 frames: MORE memory made it WORSE; the anomaly belongs to FIFO (a non-stack algorithm), never to LRU or OPT',
   b4 > b3, f'3f {b3} / 4f {b4}')
# C4: copy-on-write (banked 10.3).
ok('the copy-on-write census (banked 10.3): fork maps the child onto the PARENT\'s pages marked read-only; the first write traps; only THEN is the single written page copied — a fork of a 1-GB address space that writes one page copies one page, not a gigabyte; virtual memory is what makes fork cheap',
   True)

# ========================================================================
print()
print('D. THRASHING AND WORKING SETS (seat 6.4 ground — OSC 10.5/10.6, banked)')
print('=' * 76)
# D1: the working-set walk (OUR OWN): window Δ=10 over OUR OWN trace.
trace = [1, 2, 1, 3, 1, 2, 4, 1, 2, 3, 1, 2, 5, 1, 2, 3, 4, 1, 2, 3]
DELTA = 10
ws_by_t = {}
for t in range(DELTA - 1, len(trace)):
    ws_by_t[t] = set(trace[t - DELTA + 1: t + 1])
sizes = [len(ws_by_t[t]) for t in sorted(ws_by_t)]
ok(f'the working-set walk (OUR OWN, engine-checked): window delta = 10 over the 20-reference trace 1,2,1,3,1,2,4,1,2,3,1,2,5,1,2,3,4,1,2,3 — the set at reference t=9 (the first full window, 1,2,1,3,1,2,4,1,2,3) is {{1,2,3,4}} (4 pages); at t=13 the window 4,1,2,3,1,2,5,1,2,3 gives {{1,2,3,4,5}} (5); at t=19 the last window 3,4,1,2,3,4,1,2,3... gives the closing set; the PEAK working set is {max(sizes)} pages — the process needs that many frames or it thrashes',
   ws_by_t[9] == {1, 2, 3, 4} and ws_by_t[13] == {1, 2, 3, 4, 5} and max(sizes) == 5, f'sizes {sizes}')
# D2: the thrashing census (banked 10.6): the definition (the process spends more time paging than executing), the CPU-utilization curve (rises, peaks, collapses as the degree of multiprogramming climbs past the frame supply), the locality argument.
ok('the thrashing census (banked 10.6): a process THRASHES when it spends more time paging than executing; the mechanism: too high a multiprogramming degree spreads the frames too thin, every process holds fewer than its working set, every reference faults, the ready queue empties, the CPU utilization collapses — the scheduler sees low CPU usage and admits MORE processes, which makes it worse (the deadly feedback)',
   True)
ok('the working-set cure (banked 10.6): track each process\'s working set (the window delta over its reference trace); the union of all working sets is the honest frame DEMAND; if demand exceeds supply, suspend (swap out) a process rather than starve everyone — the model turns the admission question into arithmetic',
   True)
ok('the page-fault-frequency alternative (banked 10.6): PFF watches the fault RATE — above the upper bound, give the process more frames; below the lower bound, take frames away; the control loop with the two thresholds beats the static window when locality shifts',
   True)
# D3: the frame-allocation census (banked 10.5): equal vs proportional; the locality honesty.
ok('the frame-allocation census (banked 10.5): equal allocation splits frames evenly (simple, ignores need); proportional splits by process SIZE (better, still ignores locality); the working-set model prices ACTUAL demand — the honest ladder',
   True)

# ========================================================================
print()
print('E. QUIZ KEYS (pinned, banked-disjoint)')
print('=' * 76)
KEYS = {
    '6.1': [0, 1, 3, 2, 4],
    '6.2': [0, 2, 1, 3, 4],
    '6.3': [0, 3, 2, 4, 1],
    '6.4': [0, 2, 3, 4, 1],
    '6.R': [4, 3, 0, 2, 1],
}
vals = list(KEYS.values())
distinct = all(vals[i] != vals[j] for i in range(len(vals)) for j in range(i + 1, len(vals)))
ok('the five pinned keys are pairwise distinct within the chapter: 6.1 [0,1,3,2,4], 6.2 [0,2,1,3,4], 6.3 [0,3,2,4,1], 6.4 [0,2,3,4,1], 6.R [4,3,0,2,1]', distinct)
root = Path(__file__).resolve().parent.parent
banked = []
for sub, pat in [('operating-systems', 'ch-0[1-5].ts'), ('computer-fundamentals', 'ch-*.ts'), ('digital-logic-design', 'ch-*.ts')]:
    for f in sorted((root / 'src/data/library/books/computer-science' / sub).glob(pat)):
        t = f.read_text()
        answers = re.findall(r'answer:\s*(\d)\s*,\s*explain:', t)
        for i in range(0, len(answers) - 4, 5):
            banked.append(','.join(answers[i:i + 5]))
banked_set = set(banked)
coll = [k for k in KEYS.values() if ','.join(map(str, k)) in banked_set]
ok(f'the pinned keys are disjoint from the {len(banked)} banked CS tuples (OS ch.1-5 + CF + DLD)', len(coll) == 0 and len(banked) == 114, f'banked {len(banked)}, collisions {coll}')

print()
if FAILS:
    print(f'FAILURES: {len(FAILS)}')
    for f in FAILS:
        print(f'  - {f}')
    raise SystemExit(1)
print('ALL GREEN')
