#!/usr/bin/env python3
"""Extract every banked quiz key from the CS shelf's written books
(computer-fundamentals + digital-logic-design) for the OS ch.1 key
disjointness census. Prints keys per book/chapter/lesson."""
import re
from pathlib import Path

ROOT = Path('/home/z/my-project/src/data/library/books/computer-science')
BOOKS = ['computer-fundamentals', 'digital-logic-design']

total = []
for b in BOOKS:
    files = sorted((ROOT / b).glob('ch-*.ts'))
    for f in files:
        txt = f.read_text()
        # each quiz item: options array followed by answer: N
        # find lesson blocks boundaries via export const lessonNN
        lessons = re.split(r'export const lesson', txt)
        for chunk in lessons[1:]:
            m = re.match(r'(\d+)\w*: Lesson = \{', chunk)
            lid = re.search(r"id: '([^']+)'", chunk)
            name = lid.group(1) if lid else (m.group(1) if m else '?')
            keys = re.findall(r'answer: (\d+)', chunk)
            if keys:
                key = ','.join(keys)
                total.append(key)
                print(f"{b}/{f.name} {name}: [{key}] ({len(keys)} items)")

print(f"\nTOTAL BANKED KEYS: {len(total)}")
