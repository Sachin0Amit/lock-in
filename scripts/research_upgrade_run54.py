#!/usr/bin/env python3
"""research_upgrade_run54.py — the EXAM-GAP LANE RUN 54 research duty.

Adds the IIT JAM Chemistry (CY) row to EXAM_REGISTRY.json from the
OFFICIAL source fetched this fire (jam2026.iitb.ac.in — IIT Bombay is the
Organizing Institute for JAM 2026; the official /files/syllabus_CY.pdf
downloaded and parsed with pdftotext). Add-only: nothing existing is
modified except the registry's 'updated' note. Ties the row's coverage to
the run's authored quantum-chemistry ch.4 (the hydrogen-atom lines of
syllabus 2.1 are literally the chapter's pinned register).
"""
import json

PATH = "/home/z/my-project/docs/project/EXAM_REGISTRY.json"
reg = json.load(open(PATH, encoding="utf-8"))

if any(e.get("id") == "iit-jam-chemistry" for e in reg["exams"]):
    raise SystemExit("iit-jam-chemistry already present — add-only, nothing to do")

row = {
    "id": "iit-jam-chemistry",
    "name": "IIT JAM (Chemistry CY)",
    "region": "India",
    "category": "pg-entrance-chemistry",
    "conductor": "IITs (rotating; JAM 2026 organized by IIT Bombay)",
    "status": "researched",
    "researched": (
        "2026-12-27 — exam-gap RUN 54 research duty, added adjacent->researched from the OFFICIAL "
        "source fetched live this fire: jam2026.iitb.ac.in (IIT Bombay, Organizing Institute JAM 2026) "
        "and the official /files/syllabus_CY.pdf (downloaded, parsed with pdftotext). VERBATIM ground, "
        "syllabus Section 2.1 'Atomic and Molecular Structure': \"Planck's black body radiation, "
        "Photoelectric effect, Bohr's theory, de Broglie postulate, Heisenberg's Uncertainty Principle; "
        "Schrodinger's wave equation (including mathematical treatment), postulates of quantum mechanics, "
        "normalized and orthogonal wave functions, its complex conjugate (idea of complex numbers) and "
        "significance of Psi2 ; Operators; Particle in one-dimension box, radial and angular wave functions "
        "for hydrogen atom, radial probability distribution; Finding maxima of distribution functions (idea "
        "of maxima and minima), energy spectrum of hydrogen atom; Shapes of s, p, and f orbitals; Pauli's "
        "Exclusion Principle; Hund's rule of maximum multiplicity.\" Also on the official paper: Section 1 "
        "Basic Mathematical Concepts (10+2 level) opens the CY syllabus."
    ),
    "chemUnits": [
        "basic mathematical concepts (10+2 level)",
        "atomic and molecular structure (2.1)",
        "gaseous state (2.2)",
        "chemical thermodynamics and kinetics (2.x)",
        "organic chemistry sections",
        "inorganic chemistry sections",
    ],
    "coverageMap": [
        "quantum-chemistry ch.1 'The Chemical Origins of Quantum' — the Planck/photoelectric/Bohr lines of 2.1 (WRITTEN, 5/5)",
        "quantum-chemistry ch.2 'Postulates and Operators' — the postulates/operators/psi2 lines of 2.1 (WRITTEN, 4/4)",
        "quantum-chemistry ch.3 'The Schrodinger Craft and the Model Systems' — the Schrodinger equation and the particle-in-a-box lines of 2.1 (WRITTEN, 6/6)",
        "quantum-chemistry ch.4 'The Hydrogen Atom's Orbitals' — the radial and angular wave functions, the radial probability distribution, the maxima of distribution functions, the energy spectrum of the hydrogen atom and the shapes of s/p/f orbitals, exactly the 2.1 lines (WRITTEN this fire, 6/6; Pauli's exclusion principle priced to ch.5 per the book plan)",
    ],
}
reg["exams"].insert(
    next(i for i, e in enumerate(reg["exams"]) if e.get("id") == "iit-jam-math") + 1,
    row,
)

old = reg.get("updated", "")
reg["updated"] = (
    "2026-12-27 (exam-gap RUN 54: the slot-10 chemistry debt paid in full — quantum-chemistry ch.4 "
    "closed 6/6; research duty: the IIT JAM Chemistry (CY) row ADDED from the official jam2026.iitb.ac.in "
    "syllabus PDF fetched live (2.1 'Atomic and Molecular Structure' transcribed verbatim; the hydrogen-atom "
    "lines are exactly the chapter this fire completed); details in SOURCE_LOG)"
)
json.dump(reg, open(PATH, "w", encoding="utf-8"), indent=2, ensure_ascii=False)
print("registry: iit-jam-chemistry row added after iit-jam-math;", len(reg["exams"]), "exams total")
