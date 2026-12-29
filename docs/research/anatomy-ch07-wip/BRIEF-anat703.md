# BRIEF anat703 — lesson 7.3 "The Arch-and-Pouch Craft" (RUN 58, anatomy ch.7)

Read `docs/research/anatomy-ch07-wip/SPEC-CORE.md` FIRST — it binds everything below.

- id: `anat-the-arch-and-pouch-craft`  number: '7.3'
- title: `The Arch-and-Pouch Craft`
- concepts (6-8): pharyngeal arch, Meckel cartilage, Reichert cartilage, arch-nerve pairs, pharyngeal pouch, ultimobranchial body, DiGeorge syndrome, first-arch syndrome
- prerequisites: `['anat-the-hearts-septation-registers']` (7.2 — in ship order, WRITTEN at assembly)
- sources: `['moore-developing-human-register', 'langman-embryology-register', 'teachmeanatomy-pharyngeal-arches', 'statpearls-digeorge']`
- quiz key PINNED: **[4, 3, 0, 1, 3]**
- engine file: v-anat703.ts; part file: part-anat703.ts; helpers/palette prefix: **a73** (const a73 = {...}, f73 helpers).

## CONTENT OUTLINE (EVERY number pinned in pin_check_anat7.py section (C); recompute each in YOUR engine)
1. **Opening**: the heart now beats; the head-and-neck's scaffolding is being assembled from a stack of swelling bars. One paragraph: the arches are the throat's version of the somites — repeated building blocks that the other chapters' adult structures came from.
2. **The census (the lesson's spine)**: six arches numbered, the FIFTH absent/vestigial in humans -> FIVE contribute (engine: 6 - 1 = 5); five pouches numbered, the fifth vestigial -> FOUR contribute (engine: 5 - 1 = 4). Figure F1: the arch stack side-view (five bars with their nerves) + the pouch pockets numbered 1-4 with the 5th dashed-vestigial.
3. **The nerve pairs**: arch 1 -> V (V2 + V3), arch 2 -> VII, arch 3 -> IX, arch 4 -> X (superior laryngeal), arch 6 -> X (recurrent laryngeal) — FIVE pairs (engine: the map has 5 entries; ch.5's recurrent-laryngeal honesty cross-referenced in prose).
4. **Arch 1, Meckel's cartilage**: malleus + incus + mandible (via Meckel) + sphenomandibular ligament (engine: the 4-item census); muscles of mastication by V3.
5. **Arch 2, Reichert's cartilage**: stapes + styloid process + stylohyoid ligament + lesser horn and upper body of the hyoid (engine: 4 items); the muscles of facial expression by VII.
6. **Arch 3 and the laryngeal arches**: arch 3 -> greater horn + lower body of the hyoid, stylopharyngeus by IX; arch 4 -> thyroid cartilage, cricothyroid by the superior laryngeal; arch 6 -> cricoid + arytenoids, the other intrinsic laryngeals by the recurrent (engine: the cartilage-to-arch mapping and the muscle split). Figure F2: the hyoid-stapes ladder — each arch's skeletal derivatives drawn as a vertical drop from its bar.
7. **The pouches and the descent irony**: pouch 1 -> middle ear cavity + auditory tube; pouch 2 -> palatine tonsil; pouch 3 -> inferior parathyroids + thymus; pouch 4 -> superior parathyroids + ultimobranchial body (the C cells); THE IRONY the lesson prices straight: the inferior parathyroids come from pouch 3 — numbered HIGHER than 4 yet ending LOWER — because the descending thymus drags them down. Figure F3: the descent diagram — pouches 3 and 4 with the thymus's drag arrow and the final superior/inferior gland positions.
8. **The failure receipts**: DiGeorge (3rd + 4th pouch failure; 22q11.2; the triad thymic aplasia + hypocalcaemia + conotruncal defects — the conotruncal link cross-referenced to 7.2's spiral septum); first-arch syndrome (Treacher Collins, Pierre Robin); only groove 1 persists (external acoustic meatus; membrane 1 -> tympanic membrane; grooves 2-4 buried into the cervical sinus).
9. **Worked Illustrations** (>= 3, >= 4 steps each): (a) the census arithmetic (6 - 1 = 5 arches; 5 - 1 = 4 pouches; why the 5th never shows); (b) the nerve-pair table walk (each arch, its nerve, its grown-up muscle — five rows walked); (c) the descent irony walk (pouch 3 -> inferior parathyroid: the drag path step by step).
10. **Exam corner** (tone 'exam'): NEET PG/FMGE/NEXT (the pouch table), USMLE Step 1 (DiGeorge + the arch-nerve pairs), MCAT (the derivative mapping).
11. Quiz (key [4,3,0,1,3]) + Exercises (15, 2/3/3/3/2/2; >= 3 solutions carry small SVGs — the arch-bar ladder, the pouch-pocket strip, the descent panel).

## FIGURE LAW
Body F1-F3 above; >= 3 solution SVGs. Vivid palette copied renamed a73/f73; SVG text PLAIN (minus U+2212, en dashes, no carets, no '*'); labels match the prose terms; strokes >= 1.2.
