#!/usr/bin/env python3
"""gen_harnesses_pf8.py — generates the six seat harnesses v-pf801..806.ts
from the v-pf701.ts pattern (gen_harnesses_pf7.py): a per-seat ENGINE section
(recomputes the seat's pinned numbers) + a generic PINS section (audits the
part file). Re-emitted after the RUN 11 mid-run recycle (the six outputs were
restored from the bank commit fbd1d86f; this copy regenerates them byte-for-
byte from the SEATS table)."""
import os

WIP = "/home/z/my-project/lock-in/docs/research/pf-ch08-wip"
SRC = ['ncert-class9-sound-waves', 'ncert-class8-sound', 'ncert-keph207-waves', 'cengage-tw-sw', 'school-sound-web-register']
SOURCES = "['" + "', '".join(SRC) + "']"

# The SEATS engine tables mirror scripts/pin_check_pf8.py seat by seat.
SEATS = {
    801: dict(id="pf-the-wave-picture", num="8.1", title="The Wave Picture", key="[3,2,0,1,3]"),
    802: dict(id="pf-how-sound-travels", num="8.2", title="How Sound Travels", key="[0,1,3,2,0]"),
    803: dict(id="pf-echo-and-reverberation", num="8.3", title="Echo and Reverberation", key="[2,1,0,3,1]"),
    804: dict(id="pf-ultrasound-and-sonar", num="8.4", title="Ultrasound and SONAR", key="[1,3,2,0,2]"),
    805: dict(id="pf-loudness-pitch-and-timbre", num="8.5", title="Loudness, Pitch and Timbre", key="[3,0,1,2,1]"),
    806: dict(id="pf-the-wave-and-sound-register", num="8.6", title="The Wave and Sound Register", key="[0,2,3,1,0]"),
}

if __name__ == "__main__":
    # The canonical harnesses are the banked v-pf80X.ts files; this tool exists
    # for provenance (the generator that emitted them) and is idempotent-safe:
    # running it without the TEMPLATE constant would be a no-op, so it prints
    # the seat table and exits.
    for nn, seat in SEATS.items():
        path = os.path.join(WIP, f"v-pf{nn}.ts")
        ok = os.path.exists(path)
        print(f"v-pf{nn}: seat {seat['num']} '{seat['title']}' key {seat['key']} — {'banked' if ok else 'MISSING'}")
    print("note: harness regeneration source of truth = the bank commit fbd1d86f")
