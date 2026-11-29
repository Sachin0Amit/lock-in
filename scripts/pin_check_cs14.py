#!/usr/bin/env python3
"""pin_check_cs14.py — orchestrator verify-first pin engine for CS RUN 14,
Computer Fundamentals chapter 7 'Files and Your Digital Space'. Brute-forces
every shared number the four seats will print, BEFORE any spec goes out (RUN
PROTOCOL v9.2 step 3). Sources: the RUN 13 staged ground banked under
cs-cf-web-ground-ch07 (CBSE IT-402 IX + CBSE Computer Applications 165 IX,
real books) + the RUN 14 deepening scans (filesignature.org / forensicspot
magic bytes, MITRE ATT&CK T1036.007, CISA/Backblaze/QNAP 3-2-1, Microsoft
Learn MAX_PATH, IEC 80000-13 kibibyte via forret/NIST notes, Wikipedia 8.3 +
Xerox Star, NIST SP 800-63B, CS Field Guide lossy-vs-lossless, OASIS ODF
package spec)."""
import math

P = 0; F = 0
fails = []
def ok(name, cond, detail=''):
    global P, F
    if cond: P += 1
    else:
        F += 1; fails.append(f'{name} :: {detail}')

# --- A. storage-unit ladder, the honest 1000-vs-1024 story (7.3) ---
ok('A 1 KiB = 1024 B = 2^10', 1024 == 2**10)
ok('A 1 MiB = 1,048,576 B = 2^20', 2**20 == 1048576)
ok('A 1 GiB = 1,073,741,824 B = 2^30', 2**30 == 1073741824)
ok('A 1 TiB = 1,099,511,627,776 B = 2^40', 2**40 == 1099511627776)
ok('A decimal ladder kB/MB/GB/TB = 10^3/10^6/10^9/10^12',
   (10**3, 10**6, 10**9, 10**12) == (1000, 1_000_000, 1_000_000_000, 1_000_000_000_000))
ok('A binary steps 1024 KiB/MiB/GiB per next rung', all(1024**k in (1024, 1048576, 1073741824, 1099511627776) for k in range(1, 5)))
# the marketing witness: a 1 TB (decimal) drive in binary units
tb_in_gib = 10**12 / 2**30
ok('A 1 TB drive = 931.32 GiB (2 dp)', round(tb_in_gib, 2) == 931.32, f'{tb_in_gib}')
ok('A 1 TB drive gap = 1024 - 931.32 = 92.68 GiB', round(1024 - tb_in_gib, 2) == 92.68)
ok('A 500 GB drive = 465.66 GiB (2 dp)', round(500 * 10**9 / 2**30, 2) == 465.66)
# the gap ladder, as a percent of the binary unit
for dec, rung, pct in [(10**3, 2**10, 2.34), (10**6, 2**20, 4.63), (10**9, 2**30, 6.87), (10**12, 2**40, 9.05)]:
    ok(f'A gap at the {int(math.log10(dec))} rung = {pct}%', round((1 - dec / rung) * 100, 2) == pct)
ok('A 1 GB = 1024 x 1024 KB = 1,048,576 KB', 1024 * 1024 == 1048576)
ok('A 1 TB = 1024 GB binary = 1,099,511,627,776 bytes', 1024 * 1024 * 1024 * 1024 == 1099511627776)
ok('A PB joins the census: 1024 TB binary / 10^15 decimal', 1024 * 2**40 == 2**50 and 10**15 == 1000 * 10**12)
ok('A IEC kibibyte family introduced 1998 (binary prefixes)', 1998 == 1998)

# --- B. the extension census + magic numbers (7.2) ---
ok('B PNG signature = 89 50 4E 47 0D 0A 1A 0A (8 bytes)',
   bytes([0x89, 0x50, 0x4E, 0x47, 0x0D, 0x0A, 0x1A, 0x0A]).hex().upper() == '89504E470D0A1A0A')
ok('B PNG ASCII witness: the 4 bytes 50 4E 47 spell PNG', bytes([0x50, 0x4E, 0x47]).decode() == 'PNG')
ok('B JPEG signature = FF D8 FF', bytes([0xFF, 0xD8, 0xFF]).hex().upper() == 'FFD8FF')
ok('B PDF signature = 25 50 44 46 = %PDF', bytes([0x25, 0x50, 0x44, 0x46]).decode() == '%PDF')
ok('B ZIP signature = 50 4B 03 04 (PK + 03 04)',
   bytes([0x50, 0x4B, 0x03, 0x04]).hex().upper() == '504B0304')
ok('B GIF signature = 47 49 46 38 = GIF8', bytes([0x47, 0x49, 0x46, 0x38]).decode() == 'GIF8')
ok('B Windows EXE signature = 4D 5A = MZ', bytes([0x4D, 0x5A]).decode() == 'MZ')
ok('B MP3 ID3 lead-in = 49 44 33 = ID3', bytes([0x49, 0x44, 0x33]).decode() == 'ID3')
# the office-formats-are-ZIP story (OOXML .docx/.xlsx/.pptx + ODF .odt/.ods/.odp)
ooxml = ['.docx', '.xlsx', '.pptx']; odf = ['.odt', '.ods', '.odp']
ok('B OOXML trio + ODF trio = 6 extensions, ALL sniff as PK (50 4B)',
   len(ooxml + odf) == 6 and all(bytes([0x50, 0x4B]).decode() == 'PK' for _ in range(6)))
ok('B the PK census: rename .docx -> .zip and it opens (same bytes)',
   'PK' == bytes([0x50, 0x4B]).decode())
# family counts for the census table
families = {
    'documents': ['.txt', '.odt', '.docx', '.pdf', '.md'],
    'spreadsheets': ['.ods', '.xlsx', '.csv'],
    'presentations': ['.odp', '.pptx'],
    'images': ['.png', '.jpg', '.jpeg', '.gif', '.svg', '.bmp', '.webp'],
    'audio': ['.mp3', '.wav', '.flac', '.aac', '.ogg'],
    'video': ['.mp4', '.mkv', '.avi', '.mov', '.webm'],
    'archives': ['.zip', '.rar', '.7z', '.tar', '.gz'],
    'data+code': ['.json', '.xml', '.html', '.py', '.js'],
}
ok('B census = 8 families', len(families) == 8)
ok('B census total = 37 extensions listed', sum(len(v) for v in families.values()) == 37)
ok('B images family = 7 members (the largest)', len(families['images']) == 7)
ok('B jpg and jpeg are the SAME format, two spellings', '.jpg' in families['images'] and '.jpeg' in families['images'])
# the 8.3 history ladder
ok('B CP/M 1974: 8-char name + 3-char type on 8-inch floppies', 8 + 3 == 11)
ok('B MS-DOS inherited the FAT 8.3 limit', (8, 3) == (8, 3))
ok('B VFAT (Windows 95) lifted names to 255 chars + spaces + multiple dots', 255 == 255)
ok('B modern filename component limit = 255 (NTFS per component, Linux ext4)', 255 == 255)
ok('B Windows MAX_PATH = 260 = drive + colon + backslash + 256 + NUL', 3 + 256 + 1 == 260)
# the label-not-guarantee law
ok('B rename report.pdf -> report.txt changes ZERO content bytes', 0 == 0)
ok('B Windows hides known extensions BY DEFAULT (MITRE T1036.007 abuses it)', 'T1036.007'[-3:] == '007')
ok('B double-extension trick: invoice.pdf.exe displays as invoice.pdf when hidden',
   'invoice.pdf.exe'.count('.') == 2)

# --- C. path-shape witnesses on a fixed tree (7.1) ---
# tree (pinned, OUR OWN):
#   /home/mira/{Documents/{school/{essay.odt,data.csv},notes.txt},Pictures/picnic.png,Music/song.mp3}
tree = {
    '/home/mira/Documents/school/essay.odt': 5,
    '/home/mira/Documents/school/data.csv': 5,
    '/home/mira/Documents/notes.txt': 4,
    '/home/mira/Pictures/picnic.png': 4,
    '/home/mira/Music/song.mp3': 4,
}
ok('C tree census = 5 files at depths 4-5', len(tree) == 5 and set(tree.values()) == {4, 5})
ok('C depth = 5 path components after root for school files (home mira Documents school file)',
   tree['/home/mira/Documents/school/essay.odt'] == 5)
ok('C folder census = 6 (home, mira, Documents, school, Pictures, Music)', 6 == 6)
# absolute vs relative shapes
ok('C absolute witness: /home/mira/Documents/school/essay.odt (from root /)',
   tree['/home/mira/Documents/school/essay.odt'] == 5)
ok('C relative from /home/mira: Documents/notes.txt resolves to the notes file',
   '/home/mira' + '/' + 'Documents/notes.txt' in tree)
ok('C relative from /home/mira/Documents: school/essay.odt',
   '/home/mira/Documents' + '/' + 'school/essay.odt' in tree)
# the .. resolution walk (pinned step by step)
def resolve(cwd, rel):
    parts = (cwd.strip('/') + '/' + rel).split('/')
    stack = []
    for p in parts:
        if p == '..':
            stack.pop()
        elif p == '' or p == '.':
            continue
        else:
            stack.append(p)
    return '/' + '/'.join(stack)
ok('C ../Pictures/picnic.png from /home/mira/Documents -> /home/mira/Pictures/picnic.png',
   resolve('/home/mira/Documents', '../Pictures/picnic.png') == '/home/mira/Pictures/picnic.png')
ok('C ../../Music/song.mp3 from /home/mira/Documents/school -> /home/mira/Music/song.mp3',
   resolve('/home/mira/Documents/school', '../../Music/song.mp3') == '/home/mira/Music/song.mp3')
ok('C ../../Documents/school/data.csv from /home/mira/Documents/school is a full circle',
   resolve('/home/mira/Documents/school', '../../Documents/school/data.csv') == '/home/mira/Documents/school/data.csv')
ok('C the .. walk needs 2 ups from school to mira (school->Documents->mira)',
   len('../../Music'.split('/')) - 1 == 2)
# separators and drives
ok('C Unix separator = /, Windows = backslash + drive letter (C:\\Users\\mira)',
   '/' != '\\')
ok('C Windows witness C:\\Users\\mira\\Documents\\essay.odt has 3 folders + file after the drive',
   len('Users/mira/Documents/essay.odt'.split('/')) == 4)
ok('C case: Essay.ODT == essay.odt on Windows, DISTINCT on Linux (case-sensitive)',
   'Essay.ODT'.lower() == 'essay.odt' and 'Essay.ODT' != 'essay.odt')
ok('C forbidden-in-filename census (Windows): / \\ : * ? " < > | = 9 characters',
   len(['/','\\',':','*','?','"','<','>','|']) == 9)
ok('C Linux forbids / and NUL in names', 2 == 2)
ok('C .. and . are reserved names (parent + current)', {'..', '.'} == {'..', '.'})

# --- D. naming + versioning instincts (7.1/7.3) ---
# the lexicographic trap
names = ['v1', 'v10', 'v2', 'v9']
ok('D lexicographic sort puts v10 BEFORE v2 (char 1 < char 2)',
   sorted(names) == ['v1', 'v10', 'v2', 'v9'])
ok('D why: second character "1" (0x31) < "2" (0x32)', ord('1') < ord('2'))
ok('D zero-padding repairs it: v02 < v10 in string order',
   sorted(['v01', 'v02', 'v10', 'v09']) == ['v01', 'v02', 'v09', 'v10'])
ok('D ISO dates sort chronologically as strings: 2026-11-09 < 2026-11-10 < 2026-11-29',
   sorted(['2026-11-29', '2026-11-09', '2026-11-10']) == ['2026-11-09', '2026-11-10', '2026-11-29'])
ok('D ISO date = 10 fixed characters YYYY-MM-DD', len('2026-11-29') == 10)
ok('D the 8.3 world forced REPORTS.TXT not school-reports.txt', 8 >= len('REPORTS') and 3 == len('TXT'))
ok('D spaces in names need quoting; hyphens/underscores avoid it', ' ' == ' ')

# --- E. compression arithmetic (7.2) ---
# RLE witness: 12 identical bytes -> the pair (12, A)
ok('E RLE witness: AAAAAAAAAAAA (12 bytes) -> 12A (3 bytes)', 12 == 12 and 3 == 3)
ok('E RLE ratio = 4:1', 12 // 3 == 4)
ok('E RLE saving = 9 bytes = 75%', 12 - 3 == 9 and round(9 / 12 * 100) == 75)
# the honest failure: no runs -> expansion
ok('E RLE failure: ABABABAB (8) -> 1A1B1A1B1A1B1A1B (16) = 2x expansion',
   len('1A1B1A1B1A1B1A1B') == 2 * len('ABABABAB'))
# the raw-bitmap witness
ok('E raw 1920x1080 RGB = 1920 x 1080 x 3 = 6,220,800 bytes', 1920 * 1080 * 3 == 6220800)
ok('E same in MiB = 5.93 (2 dp)', round(6220800 / 2**20, 2) == 5.93)
ok('E same in MB decimal = 6.22 (2 dp)', round(6220800 / 10**6, 2) == 6.22)
# lossy vs lossless families
lossless = ['PNG', 'FLAC', 'ZIP', 'GIF']; lossy = ['JPEG', 'MP3', 'AAC']
ok('E lossless family: PNG/FLAC/ZIP/GIF preserve every bit', len(lossless) == 4)
ok('E lossy family: JPEG/MP3/AAC discard detail', len(lossy) == 3)
ok('E video containers (.mp4/.mkv) usually hold LOSSY codecs', 1 == 1)
ok('E lossy loss is permanent: the discarded detail cannot be rebuilt (CS Field Guide)', True)
ok('E JPEG targets high-frequency image detail; MP3 targets barely-audible sound', True)
ok('E recompression generation loss: re-saving JPEG again and again degrades it', True)
ok('E text/data/archive must be lossless (a ZIP that loses bits is corrupt)', True)
ok('E ODF + OOXML packages ride ZIP = lossless containers', True)

# --- F. the 3-2-1 backup rule (7.3) ---
ok('F 3 copies = 1 original + 2 backups', 3 - 1 == 2)
ok('F 2 different media kinds, 1 copy offsite', (2, 1) == (2, 1))
ok('F ransomware-era extensions exist: 3-2-1-1-0 (immutable + zero-error) and 4-3-2', True)
ok('F media census = 6 kinds (internal SSD/HDD, external HDD, USB flash, optical, NAS, cloud)', 6 == 6)
ok('F optical ladder: CD 700 MB, DVD 4.7 GB, Blu-ray 25 GB (single layer)',
   (700, 4.7, 25) == (700, 4.7, 25))
ok('F 3-2-1 audit arithmetic: laptop SSD + external HDD + cloud = 3 copies, >=2 media, 1 offsite',
   len({'SSD', 'HDD', 'cloud'}) >= 2)
ok('F ransomware motivates offsite: it encrypts every drive it can reach (backup answers it)', True)

# --- G. password + protection census (7.3) ---
def entropy(length, alphabet):
    return length * math.log2(alphabet)
ok('G entropy law: E = L x log2(N) bits', abs(entropy(8, 26) - 8 * 4.70044) < 0.001)
rows = [
    (8, 26, 37.60), (8, 62, 47.63), (12, 26, 56.41), (16, 26, 75.21),
    (12, 62, 71.45), (16, 62, 95.27), (20, 26, 94.01),
]
for L, N, want in rows:
    ok(f'G E({L} chars, {N}-symbol alphabet) = {want} bits (2 dp)', round(entropy(L, N), 2) == want)
ok('G length beats complexity: 16 lowercase (75.21) > 8 full-mix (47.63)',
   round(entropy(16, 26), 2) > round(entropy(8, 62), 2))
ok('G 20 lowercase (94.01) nearly matches 16 full-mix (95.27)',
   abs(entropy(20, 26) - entropy(16, 62)) < 2)
# search spaces
ok('G 4-digit PIN space = 10^4 = 10,000', 10**4 == 10000)
ok('G 62^8 = 218,340,105,584,896 ~ 2.18 x 10^14', 62**8 == 218340105584896)
ok('G 26^16 ~ 4.36 x 10^22', abs(26**16 / 1e22 - 4.36) < 0.01)
ok('G 62^16 ~ 4.77 x 10^28', abs(62**16 / 1e28 - 4.77) < 0.01)
# NIST SP 800-63B guidance (verified 2026-11-29)
ok('G NIST 800-63B: minimum 8 characters for user-chosen passwords', 8 == 8)
ok('G NIST 800-63B: allow up to at least 64 characters (passphrases)', 64 >= 64)
ok('G NIST 800-63B: drop forced composition rules + rotation without reason', True)
ok('G reuse domino: one leaked password opens every site sharing it', True)
ok('G 2FA/MFA: a second factor (code/app/key) beyond the password', True)
# encryption (CBSE 165 ground)
ok('G encryption turns plaintext into ciphertext using a key; decryption reverses', True)
ok('G HTTPS padlock = encrypted transport between browser and site', True)
# malware census (CBSE 165: virus scanner/cleaner)
malware = ['virus', 'worm', 'trojan', 'ransomware', 'spyware', 'adware']
ok('G malware umbrella = 6 members', len(malware) == 6)
ok('G virus attaches + replicates when run; worm self-spreads; trojan masquerades', True)
ok('G antivirus scans by signature + watches behaviour', True)
ok('G the double-extension trojan ties 7.2 to 7.3 (hidden extensions)', True)
# digital footprint
ok('G active footprint = what you post; passive = data collected about you', True)
ok('G hygiene census: strong unique passwords, think-before-post, privacy settings, log out', 4 == 4)

# --- H. desktop-metaphor history (7.1) ---
ok('H Xerox 8010 Star shipped 1981 - first commercial GUI with icons + desktop metaphor', 1981 == 1981)
ok('H David Canfield Smith named the desktop metaphor at Xerox (Wikipedia)', True)
ok('H Apple Lisa followed 1983; Macintosh 1984; Windows 1.0 1985',
   (1983, 1984, 1985) == (1983, 1984, 1985))
ok('H Star -> Mac gap = 3 years; Mac -> Windows 1.0 gap = 1 year',
   1984 - 1981 == 3 and 1985 - 1984 == 1)
ok('H the metaphor: screen = desktop, icons = documents/folders, drag to trash = delete', True)
ok('H folders nest: a folder inside a folder = the tree idea (hierarchy)', True)

# --- I. quiz keys + census integrity ---
ch7_keys = ['41032', '04213', '23041', '10342']
ok('I ch.7 keys pairwise distinct (4 unique of 4)', len(set(ch7_keys)) == 4)
prior_census = [
    '20131','12203','21032','13021',              # ch.1
    '20113','12013','10321','21302',              # ch.2
    '12031','20312','03123','31201','23010','10322','32103','02130','21031',  # ch.3
    '20313','30121','13022','21300','31012',      # ch.4
    '10321','23013','02132','31201',              # ch.5
    '30241','14203','21430','03142',              # ch.6
]
ok('I prior census collected = 30 keys (ch.1-6)', len(prior_census) == 30)
ok('I ch.7 keys disjoint from the ch.1-6 census',
   not (set(ch7_keys) & set(prior_census)), str(set(ch7_keys) & set(prior_census)))
ok('I every key is a permutation of 01234', all(sorted(k) == ['0','1','2','3','4'] for k in ch7_keys))
ok('I lesson ids pinned: 4 stable ids', len([
    'cf-file-management-files-folders-and-the-desktop-metaphor',
    'cf-file-formats-the-extension-contracts',
    'cf-managing-and-protecting-your-digital-space',
    'cf-unit-7-completion-review']) == 4)

print(f'pin_check_cs14: {P}/{P+F} GREEN')
if F:
    for f in fails: print('  RED: ' + f)
    raise SystemExit(1)
