#!/usr/bin/env python3
"""
svg-audit/autofix.py — SAFE autofix pass over the flagged figures.

Only two patch families, both guarded by exact-once laws:
  1. VIEWBOX GROW  — a CLIP flag on a figure whose <svg> tag carries a
     LITERAL viewBox: grow the viewBox minimally so the flagged element
     (bbox + pad) fits.  Grow-only: never shrinks, never moves content.
     Skipped when the matched svg tag also carries width=/height=
     literals, or when the figure's viewBox is interpolated (${W} ${H}) —
     those are layout-math factories and go to the judgment report.
  2. HOUSE HALO    — a TEXT/<geo> flag on a literal <text> element with no
     paint-order halo: insert stroke="#ffffff" stroke-width="3"
     paint-order="stroke" stroke-linejoin="round".  Skipped when the tag
     already has stroke= (outline-styled text) or paint-order=.

TEXT/TEXT, STRUCT, and every flag that cannot be located EXACTLY ONCE in
the source are left untouched — the report lists them for judgment.

Usage: python3 scripts/svg-audit/autofix.py [--dry-run]
"""
import json
import os
import re
import sys

ROOT = '/home/z/my-project'
STATE = f'{ROOT}/scripts/svg-audit/state'
BOOKS = f'{ROOT}/src/data/library/books'
HALO = ' stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round"'
PAD_TEXT = 6.0
PAD_GEO = 4.0

def load_jsonl(path):
    out = []
    with open(path) as f:
        for line in f:
            line = line.strip()
            if not line:
                continue
            try:
                out.append(json.loads(line))
            except Exception:
                pass
    return out

def flexws(s):
    """escape a literal attr string into a regex tolerant of whitespace runs"""
    return re.escape(s).replace(r'\ ', r'\s+')

class FileBuf:
    def __init__(self, path):
        self.path = path
        with open(path, encoding='utf-8') as f:
            self.text = f.read()
        self.patches = []  # (start, end, replacement)

    def apply_at(self, start, end, repl):
        # refuse overlapping patches
        for s, e, _ in self.patches:
            if start < e and s < end:
                return False
        self.patches.append((start, end, repl))
        return True

    def flush(self):
        if not self.patches:
            return 0
        for s, e, r in sorted(self.patches, key=lambda p: -p[0]):
            self.text = self.text[:s] + r + self.text[e:]
        with open(self.path, 'w', encoding='utf-8') as f:
            f.write(self.text)
        return len(self.patches)

def find_all(hay, needle, start=0):
    out = []
    i = hay.find(needle, start)
    while i >= 0:
        out.append(i)
        i = hay.find(needle, i + 1)
    return out

def svg_tag_spans(text):
    """all <svg ...> open-tag spans (start of '<svg', end of '>')"""
    out = []
    for m in re.finditer(r'<svg\b', text):
        end = text.find('>', m.start())
        if end < 0:
            continue
        out.append((m.start(), end + 1, text[m.start():end + 1]))
    return out

def get_vb_attr(tag):
    m = re.search(r'viewBox="([^"]+)"', tag)
    return m.group(1) if m else None

def grow_viewbox(vb, boxes):
    """grow-only minimal extension to cover (x,y,w,h)+pad boxes; returns new vb string or None"""
    parts = vb.split()
    if len(parts) != 4:
        return None
    try:
        vx, vy, vw, vh = [float(p) for p in parts]
    except ValueError:
        return None
    nx, ny = vx, vy
    nx2, ny2 = vx + vw, vy + vh
    for (x, y, w, h, pad) in boxes:
        nx = min(nx, x - pad)
        ny = min(ny, y - pad)
        nx2 = max(nx2, x + w + pad)
        ny2 = max(ny2, y + h + pad)
    import math
    nx, ny, nx2, ny2 = math.floor(nx), math.floor(ny), math.ceil(nx2), math.ceil(ny2)
    if (nx, ny, nx2 - nx, ny2 - ny) == (vx, vy, vw, vh):
        return None
    return f'{nx} {ny} {nx2 - nx} {ny2 - ny}'

def fmt_num(v):
    return f'{v:g}'

def main():
    dry = '--dry-run' in sys.argv
    reg = json.load(open(f'{STATE}/registry.json'))
    lesson2book = {r['lessonId']: r for r in reg}
    results = load_jsonl(f'{STATE}/audit-results.jsonl')

    filebufs = {}
    applied = []
    deferred = []

    def buf_for(path):
        if path not in filebufs:
            filebufs[path] = FileBuf(path)
        return filebufs[path]

    # collect book-dir file listings lazily
    book_files = {}

    def files_of(bookdir):
        if bookdir not in book_files:
            acc = []
            for dirpath, _, names in os.walk(bookdir):
                for n in names:
                    if n.endswith('.ts'):
                        acc.append(os.path.join(dirpath, n))
            book_files[bookdir] = acc
        return book_files[bookdir]

    for res in results:
        lid = res.get('lessonId')
        reg_r = lesson2book.get(lid)
        if not reg_r:
            continue
        bookdir = f'{BOOKS}/{reg_r["discipline"]}/{reg_r["bookId"]}'
        if not os.path.isdir(bookdir):
            deferred.append((lid, '-', 'bookdir-missing', bookdir))
            continue

        for fig in res.get('figures', []):
            issues = fig.get('issues') or []
            if not issues:
                continue
            vb_str = fig.get('vb') or ''

            # ---- plan viewBox growth (literal only) --------------------
            grow_boxes = []
            literal_vb = bool(re.fullmatch(r'-?[\d.]+ -?[\d.]+ -?[\d.]+ -?[\d.]+', vb_str)) and vb_str.strip()
            for iss in issues:
                t = iss.get('type', '')
                if t.startswith('CLIP/') and literal_vb:
                    bb = iss.get('aAt') or iss.get('bb')
                    if bb and len(bb) == 4:
                        area = bb[2] * bb[3]
                        vb_area = 1.0
                        p = vb_str.split()
                        if len(p) == 4:
                            try:
                                vb_area = float(p[2]) * float(p[3])
                            except ValueError:
                                pass
                        if t == 'CLIP/text' or area <= 0.25 * vb_area:
                            pad = PAD_TEXT if t == 'CLIP/text' else PAD_GEO
                            grow_boxes.append((bb[0], bb[1], bb[2], bb[3], pad))
                        else:
                            deferred.append((lid, f"fig#{fig.get('i')}", 'CLIP/large-geo',
                                             f'{t} {bb} area {area:.0f} > 25% of {vb_area:.0f}'))

            new_vb = grow_viewbox(vb_str, grow_boxes) if grow_boxes else None
            if new_vb:
                # locate the figure's svg tag: a literal <svg ... viewBox="vb_str">
                # whose tag or near-following source contains a flag fingerprint
                fp_candidates = []
                for iss in issues:
                    for key in ('aFp', 'bFp'):
                        v = iss.get(key)
                        if v and len(v) > 25:
                            fp_candidates.append(v[:80])
                    lbl = iss.get('a') or iss.get('b')
                    if lbl and len(lbl) > 6:
                        fp_candidates.append(lbl[:60])
                chosen = None  # (buf, tag_start, tag_end, old_tag)
                for path in files_of(bookdir):
                    buf = buf_for(path)
                    if vb_str not in buf.text:
                        continue
                    tags = [sp for sp in svg_tag_spans(buf.text) if get_vb_attr(sp[2]) == vb_str]
                    if not tags:
                        continue
                    if len(tags) == 1:
                        chosen = (path, tags[0])
                        break
                    # disambiguate: tag nearest a fingerprint occurrence in this file
                    best = None
                    for fp in fp_candidates:
                        occ = [o for o in find_all(buf.text, fp) if o >= tags[0][1]]
                        if not occ:
                            # flexible whitespace fallback
                            m = re.search(flexws(fp), buf.text)
                            occ = [m.start()] if m else []
                        for o in occ:
                            prev = [t for t in tags if t[1] <= o]
                            if prev:
                                cand = prev[-1]
                                dist = o - cand[1]
                                if best is None or dist < best[0]:
                                    best = (dist, cand)
                    if best:
                        chosen = (path, best[1])
                        break
                if chosen:
                    path, (ts, te, tag) = chosen
                    buf = buf_for(path)
                    if re.search(r'\b(width|height)="', tag):
                        deferred.append((lid, f"fig#{fig.get('i')}", 'vb-growth',
                                         'svg tag carries width/height attrs — manual'))
                    else:
                        new_tag = tag.replace(f'viewBox="{vb_str}"', f'viewBox="{new_vb}"')
                        if buf.apply_at(ts, te, new_tag):
                            applied.append({'lesson': lid, 'fig': fig.get('i'), 'file': path.replace(ROOT + '/', ''),
                                            'action': f'viewBox {vb_str!r} -> {new_vb!r}'})
                            literal_vb = False  # consumed; don't re-patch for other flags
                        else:
                            deferred.append((lid, f"fig#{fig.get('i')}", 'vb-growth', 'patch overlap'))
                else:
                    deferred.append((lid, f"fig#{fig.get('i')}", 'vb-growth',
                                     f'no unique literal <svg viewBox="{vb_str}"> located' +
                                     (' (interpolated factory?)' if '${' in vb_str or not literal_vb else '')))

            # ---- halo patches -------------------------------------------
            for iss in issues:
                t = iss.get('type', '')
                if not t.startswith('TEXT/') or t in ('TEXT/TEXT',):
                    continue
                if iss.get('halo'):
                    continue
                aFp = iss.get('aFp') or ''
                lbl = iss.get('a') or ''
                patched = False
                for path in files_of(bookdir):
                    buf = buf_for(path)
                    # strategy 1: rendered attr fingerprint (first 90 chars), flexible ws
                    fp = aFp[:90]
                    occ = []
                    if len(fp) > 30:
                        occ = [(m.start(), m.end()) for m in re.finditer(flexws(fp), buf.text)]
                        occ = [(s, e) for (s, e) in occ if s > 0 and buf.text[s - 6:s] == '<text']
                    if len(occ) == 1:
                        s = occ[0][0] + len('<text')
                        if buf.apply_at(s, s, HALO):
                            applied.append({'lesson': lid, 'fig': fig.get('i'), 'file': path.replace(ROOT + '/', ''),
                                            'action': f'halo on «{lbl[:40]}» ({t})'})
                            patched = True
                            break
                    # strategy 2: label content  >label<  with a <text  opener
                    if lbl and len(lbl) >= 3:
                        needle = '>' + lbl
                        lo = find_all(buf.text, needle)
                        if len(lo) == 1:
                            o = lo[0]
                            ts = buf.text.rfind('<text', 0, o)
                            if ts >= 0:
                                tag_end = buf.text.find('>', ts)
                                tag = buf.text[ts:tag_end + 1]
                                if 'paint-order' in tag or re.search(r'\bstroke="', tag):
                                    deferred.append((lid, f"fig#{fig.get('i')}", 'halo',
                                                     f'«{lbl[:40]}» tag already stroked — manual'))
                                    patched = True
                                    break
                                if buf.apply_at(ts + len('<text'), ts + len('<text'), HALO):
                                    applied.append({'lesson': lid, 'fig': fig.get('i'), 'file': path.replace(ROOT + '/', ''),
                                                    'action': f'halo on «{lbl[:40]}» ({t})'})
                                    patched = True
                                    break
                if not patched:
                    deferred.append((lid, f"fig#{fig.get('i')}", 'halo',
                                     f'«{lbl[:50]}» ({t}) not located exactly-once'))

    n = 0
    if not dry:
        for buf in filebufs.values():
            n += buf.flush()

    json.dump({'applied': applied, 'deferred': deferred},
              open(f'{STATE}/autofix-result.json', 'w'), indent=1)
    print(f'autofix: {len(applied)} patches planned ({n} written), {len(deferred)} deferred to judgment')
    for a in applied[:40]:
        print(f"  + [{a['lesson'][:34]}] {a['action'][:90]}")

if __name__ == '__main__':
    main()
