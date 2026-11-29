#!/usr/bin/env python3
"""record_cellbio_ship.py — the RUN 3 research-duty registry upgrade:
neet-ug upgraded to researched with the BIOLOGY scope (the rotation's
slot-2 flagship verification duty) + the coverage map for cell-biology ch.1.
Run from /home/z/my-project."""
import json

p = 'docs/project/EXAM_REGISTRY.json'
r = json.load(open(p))
ex = r['exams'] if isinstance(r, dict) else r
for e in ex:
    if e.get('id') == 'neet-ug':
        e['status'] = 'researched'
        e['researched'] = (
            '2026-11-10 (mathematics scope: no maths section) + 2026-11-30 '
            '(BIOLOGY scope verified for the exam-gap lane ALL-SUBJECTS rotation '
            'slot 2: biology - the NTA NEET (UG) syllabus prices biology at HALF '
            'the paper: Botany + Zoology, 90 questions / 360 of 720 marks; '
            'Unit III "Cell Structure and Function" opens with "cell theory and '
            'cell as the basic unit of life", then the structure and function of '
            'the organelles; the techniques register (light and electron '
            'microscopy, cell fractionation) rides the same unit; cell-biology '
            'ch.1 "The Theory and the Tools" (cell101-104) closes this ground)'
        )
        e['coverageMap'] = [
            {
                'book': 'cell-biology',
                'chapter': 1,
                'lessons': [
                    'cell-the-doctrines-arc',
                    'cell-resolution-against-magnification',
                    'cell-the-two-electron-microscopes',
                    'cell-the-centrifuges-layers',
                ],
                'examUnit': 'Unit III Cell Structure and Function (cell theory; cell as the basic unit of life)',
            }
        ]
        e['note'] = (
            'kept for completeness since 2026-11-10; 2026-11-30 the biology '
            'discipline opened under the ALL-SUBJECTS law and NEET UG was '
            'upgraded to researched with the biology scope (the flagship '
            'driver of rotation slot 2)'
        )
        print('neet-ug upgraded: researched with the biology scope')

json.dump(r, open(p, 'w'), indent=2, ensure_ascii=False)
print('registry saved; total', len(ex))
