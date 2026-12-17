#!/usr/bin/env python3
"""update_registry_run32.py — the EXAM-GAP LANE RUN 32 research duty:
extend the fmge row's written-coverage census with the anatomy ch.5
'The Head and Neck' mapping (this fire's authored unit) + the honest
repair of the missing ch.3 mapping (the run-17 note said extended,
coverageDetail never carried it). Official NBEMS/NMC fetches failed
this fire (natboard.edu.in Error 408 + Html Convert Error; nmc.org.in
404) — the corroborated anatomy weightage (~17 marks, NBEMS syllabus
defined by reference to the NMC competency-based MBBS curriculum) is
logged with the honest fetch-failure note, the runs-4/31 precedent.
"""
import json

P = "/home/z/my-project/docs/project/EXAM_REGISTRY.json"
r = json.load(open(P, encoding="utf-8"))
fmge = next(e for e in r["exams"] if e["id"] == "fmge")

researched = fmge["researched"]
ADD = (
    "; 2026-12-18 (exam-gap lane RUN 32, the anatomy ch.5 close: the "
    "coverage census extended to the WRITTEN anatomy ch.5 'The Head and "
    "Neck' — the written-lesson set now carries the skull's foramina "
    "register, the parotid's facial-nerve craft, the twelve cranial "
    "nerves walked with their clinical signs, and the recurrent-laryngeal "
    "thyroid-surgery honesty (anat501-504); the honest repair: the run-17 "
    "note claimed a ch.3 coverageDetail extension that was never written — "
    "the ch.3 'The Thorax' mapping is added this fire alongside ch.5; "
    "OFFICIAL-SOURCE NOTE: natboard.edu.in returned Error 408 and an Html "
    "Convert Error and nmc.org.in returned 404 at fetch time this fire "
    "(the runs-4/31 honest-fetch-failure precedent) — the anatomy "
    "weightage (~17 marks of the 300-mark screening total, the NBEMS "
    "syllabus defined by reference to the NMC competency-based MBBS "
    "curriculum, head/neck/brain/spinal-cord named in the Anatomy line) "
    "stands CORROBORATED (the NBEMS-referenced 2026 blueprint corroboration "
    "in the run-4 note stands), the primary bulletin fetch re-rider logged"
)
if "RUN 32" not in researched:
    fmge["researched"] = researched + ADD

have = {d["chapter"] for d in fmge["coverageDetail"]}
if 3 not in have:
    fmge["coverageDetail"].append({
        "book": "anatomy",
        "chapter": 3,
        "lessons": [
            "anat-the-wall-and-the-intercostal-plane",
            "anat-the-pleural-recess-and-its-consequences",
            "anat-the-mediastinal-map-held",
            "anat-the-surface-anatomy-with-the-auscultation-points",
            "anat-veterinary-anatomy-four-divisions",
        ],
        "examUnit": "Pre-clinical: Anatomy — the thorax (the wall and the VAN intercostal plane, the pleural recesses and their consequences, the 4-compartment mediastinal map, the surface-auscultation ground; the veterinary comparative register)",
    })
if 5 not in have:
    fmge["coverageDetail"].append({
        "book": "anatomy",
        "chapter": 5,
        "lessons": [
            "anat-the-foraminas-honesty-by-drill",
            "anat-the-parotids-facial-nerve-craft",
            "anat-the-twelve-nerves-walked-with-their-signs",
            "anat-the-recurrent-laryngeal-honesty-priced",
        ],
        "examUnit": "Pre-clinical: Anatomy — the head and neck (the skull's foramina register, the parotid's facial-nerve craft, the twelve cranial nerves with their injury signs, the recurrent-laryngeal and thyroid-surgery honesty, the neck's triangles and fascial spaces)",
    })

json.dump(r, open(P, "w", encoding="utf-8"), indent=1, ensure_ascii=False)
print("fmge row updated: coverageDetail chapters now",
      sorted(d["chapter"] for d in fmge["coverageDetail"]))
print("researched length:", len(fmge["researched"]))
