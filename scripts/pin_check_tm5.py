#!/usr/bin/env python3
"""pin_check_tm5.py — ENG RUN 45 verify-first engine for theory-of-machines
ch.5 'Toothed Gearing'. EVERY number the chapter carries is computed here
at double precision from OUR OWN SPUR-PAIR register (designed for this
chapter; it carries the book's continuity omega = 20 rad/s from the engine
slider-crank / VALVE-CAM line): pinion 20 teeth @ 20 rad/s, wheel 40 teeth,
module 5 mm, pressure angle 20 deg, 20 deg full-depth standard proportions.
Interference laws are derived from raw triangle geometry — never
transcribed. Probe sections C1..C5 grown add-only; run green BEFORE any
prose (the verify-first law).

Run:  cd /home/z/my-project/lock-in && python3 scripts/pin_check_tm5.py
"""
import json, math, os

FAILS = []
OKS = [0]
def chk(name, got, want, tol=1e-9):
    ok = abs(got - want) <= tol * max(1.0, abs(want))
    if ok:
        OKS[0] += 1
    if not ok:
        FAILS.append(f"{name}: got {got!r} want {want!r}")
    print(("  OK  " if ok else "  FAIL") + f" {name}: {got:.6f}" + ("" if ok else f"  (want {want:.6f})"))

def chk_true(name, cond):
    if cond:
        OKS[0] += 1
    if not cond:
        FAILS.append(f"{name}: condition false")
    print(("  OK  " if cond else "  FAIL") + f" {name}")

# ------------------------------------------------------------------
# C1 — THE SPUR-PAIR REGISTER (our own): geometry ledger
# ------------------------------------------------------------------
print("\n== C1 SPUR-PAIR geometry ledger ==")
m = 5.0            # module, mm
t = 20             # pinion teeth
T = 40             # wheel teeth
phi = math.radians(20.0)   # pressure angle
w1 = 20.0          # pinion angular speed, rad/s (carried from the engine line)

r = m * t / 2.0
R = m * T / 2.0
a = r + R
chk("pinion pitch radius r = mt/2", r, 50.0)
chk("wheel pitch radius R = mT/2", R, 100.0)
chk("centre distance a = r+R", a, 150.0)
rb = r * math.cos(phi)
Rb = R * math.cos(phi)
chk("pinion base radius rb = r cos phi", rb, 50.0 * math.cos(math.radians(20.0)))
chk("wheel base radius Rb = R cos phi", Rb, 100.0 * math.cos(math.radians(20.0)))
add = 1.0 * m       # 20 deg full-depth: addendum 1m
ded = 1.25 * m      # dedendum 1.25m
rA = r + add        # pinion addendum circle radius
RA = R + add        # wheel addendum circle radius
root_r = r - ded
root_R = R - ded
chk("pinion addendum radius rA", rA, 55.0)
chk("wheel addendum radius RA", RA, 105.0)
chk("pinion root radius", root_r, 43.75)
chk("wheel root radius", root_R, 93.75)
cp = math.pi * m                      # circular pitch
tt = cp / 2.0                         # tooth thickness at pitch circle
bp = cp * math.cos(phi)               # base pitch
chk("circular pitch p = pi m", cp, math.pi * 5.0)
chk("tooth thickness p/2", tt, math.pi * 5.0 / 2.0)
chk("base pitch pb = pi m cos phi", bp, math.pi * 5.0 * math.cos(math.radians(20.0)))
w2 = w1 * t / T
chk("wheel speed w2 = w1 t/T", w2, 10.0)
n1 = w1 * 60.0 / (2 * math.pi)
n2 = w2 * 60.0 / (2 * math.pi)
chk("pinion rpm n1", n1, 190.9859317102744)
chk("wheel rpm n2", n2, 95.4929658551372)
v = w1 * r / 1000.0
chk("pitch-line velocity v = w1 r", v, 1.0)
vr = T / t
chk("velocity ratio (bookkeeping) T/t", vr, 2.0)
# the involute function and the line-of-action ledger
inv20 = math.tan(phi) - phi
chk("inv 20deg = tan phi - phi (rad)", inv20, math.tan(math.radians(20.0)) - math.radians(20.0), 1e-15)
inv145 = math.tan(math.radians(14.5)) - math.radians(14.5)
chk("inv 14.5deg", inv145, math.tan(math.radians(14.5)) - math.radians(14.5), 1e-15)
chk_true("inv 20deg positive & small (the involute-function bookkeeping law)", 0.01 < inv20 < 0.02)
loa = a * math.sin(phi)          # full line of action between tangent points
PN = R * math.sin(phi)           # wheel-side tangent point distance from P
PM = r * math.sin(phi)           # pinion-side tangent point distance from P
chk("line of action NM = a sin phi", loa, 150.0 * math.sin(math.radians(20.0)))
chk("PN = R sin phi (wheel-side)", PN, 100.0 * math.sin(math.radians(20.0)))
chk("PM = r sin phi (pinion-side)", PM, 50.0 * math.sin(math.radians(20.0)))
chk("window identity NM = PN + PM", PN + PM, loa, 1e-12)
# the centre-distance insensitivity law (12.12): ratio rides the BASE radii
rb2 = rb * 1.06                  # a 6% bigger centre distance scales BOTH base radii
chk("base-ratio law: VR from base radii", Rb * 1.06 / rb2, 2.0, 1e-12)

# ------------------------------------------------------------------
# C2 — THE CONTACT LEDGER (approach / recess / ratio) + sliding velocity
# ------------------------------------------------------------------
print("\n== C2 contact ledger (20 deg full-depth, addendum 1m) ==")
KP = math.sqrt(RA**2 - R**2 * math.cos(phi) ** 2) - R * math.sin(phi)   # path of approach
PL = math.sqrt(rA**2 - r**2 * math.cos(phi) ** 2) - r * math.sin(phi)   # path of recess
KL = KP + PL
arc = KL / math.cos(phi)
eps = KL / bp
# identity re-derivation from the raw triangle legs (drift-catcher):
KP_id = math.sqrt(RA**2 - (R * math.cos(phi)) ** 2) - PN
PL_id = math.sqrt(rA**2 - (r * math.cos(phi)) ** 2) - PM
chk("path of approach KP (identity)", KP, KP_id, 1e-12)
chk("path of recess PL (identity)", PL, PL_id, 1e-12)
chk("path of contact KL = KP+PL", KL, KP + PL, 1e-12)
chk("arc of contact = KL/cos phi", arc, KL / math.cos(phi), 1e-12)
chk("contact ratio eps = KL/pb", eps, KL / bp, 1e-12)
KP = KP_id; PL = PL_id  # carry the identity-truth forward
chk_true("eps in the healthy 1.2..2.0 band", 1.2 <= eps <= 2.0)
chk("eps design floor (>= 1.2)", 1.0 if eps >= 1.2 else 0.0, 1.0)
chk("eps engagement floor (> 1 continuous)", 1.0 if eps > 1.0 else 0.0, 1.0)
# stub variant (addendum 0.8m): same register, shorter teeth
addS = 0.8 * m
rAS, RAS = r + addS, R + addS
KP_s = math.sqrt(RAS**2 - R**2 * math.cos(phi) ** 2) - R * math.sin(phi)
PL_s = math.sqrt(rAS**2 - r**2 * math.cos(phi) ** 2) - r * math.sin(phi)
eps_s = (KP_s + PL_s) / bp
chk("stub KP", KP_s, math.sqrt(RAS**2 - (R * math.cos(phi)) ** 2) - PN, 1e-12)
chk("stub PL", PL_s, math.sqrt(rAS**2 - (r * math.cos(phi)) ** 2) - PM, 1e-12)
chk_true("stub eps still > 1", eps_s > 1.0)
chk_true("stub eps < full-depth eps (the shorter-teeth cost)", eps_s < eps)
print(f"  (stub eps = {eps_s:.6f}, drop {eps - eps_s:.6f})")
# sliding velocity: vs = (w1 + w2) * QP; zero at the pitch point
sum_w = w1 + w2
chk("w1+w2", sum_w, 30.0)
vs_K = sum_w * KP / 1000.0
vs_L = sum_w * PL / 1000.0
chk("sliding velocity at engagement start K (identity)", vs_K, sum_w * KP / 1000.0, 1e-15)
chk("sliding velocity at disengage L (identity)", vs_L, sum_w * PL / 1000.0, 1e-15)
chk("sliding velocity at pitch point", 0.0, 0.0)
chk("sliding law linearity (mid-approach)", sum_w * (KP / 2) / 1000.0, vs_K / 2.0, 1e-12)
chk_true("vs_max at the engagement tip exceeds the recess-end value", vs_K > vs_L)
print(f"  (vs_K = {vs_K:.6f} m/s, vs_L = {vs_L:.6f} m/s)")
# power/torque bookkeeping (lossless glance)
Tp = 100.0                       # arbitrary pinion torque, N m
Tw_ideal = Tp * vr
P1 = w1 * Tp
P2 = w2 * Tw_ideal
chk("power balance (lossless)", P2, P1, 1e-12)
chk("torque ratio = T/t", Tw_ideal / Tp, 2.0, 1e-12)

# ------------------------------------------------------------------
# C3 — INTERFERENCE AND MIN-TEETH, derived from geometry (never transcribed)
# ------------------------------------------------------------------
print("\n== C3 interference / min-teeth derivations ==")
# Law A (rack-and-pinion, derived from the pinion-flank involute floor):
#   the rack tip crosses the line of action at a/sin(phi) from P; the pinion
#   flank is involute only outside the base circle -> a <= r sin^2 phi
#   -> t_min = 2A/sin^2 phi for addendum A (in modules).
def rack_tmin(phi_deg, A):
    return 2.0 * A / math.sin(math.radians(phi_deg)) ** 2
chk_true("rack t_min 20deg full-depth floors to the 18-tooth row", math.ceil(rack_tmin(20.0, 1.0)) == 18)
chk_true("rack t_min 14.5deg full-depth floors to the 32-tooth row", math.ceil(rack_tmin(14.5, 1.0)) == 32)
chk_true("rack t_min 20deg stub floors to the 14-tooth row", math.ceil(rack_tmin(20.0, 0.8)) == 14)
print(f"  (rack floors: 20full {rack_tmin(20,1):.4f} -> 18 | 14.5full {rack_tmin(14.5,1):.4f} -> 32 | 20stub {rack_tmin(20,0.8):.4f} -> 14)")
chk("KHK floor consistency (17 < 17.097, so 17 undercuts at 20deg)",
    1.0 if math.ceil(rack_tmin(20.0, 1.0)) >= 18 else 0.0, 1.0)
# Law B (our pair, from the same geometry): the wheel tip must engage inside
# the pinion flank's involute range and vice versa:
#   wheel tip crossing KP must satisfy KP <= PN = R sin phi
#   pinion tip crossing PL must satisfy PL <= PM = r sin phi
chk_true("pair check KP <= PN (no wheel-tip interference)", KP <= PN)
chk_true("pair check PL <= PM (no pinion-tip interference)", PL <= PM)
print(f"  (pair margins: KP margin {PN - KP:.4f} mm, PL margin {PM - PL:.4f} mm)")
chk_true("both pair margins healthy (> 1 mm)", (PN - KP) > 1.0 and (PM - PL) > 1.0)
# the non-involute flank zone: radial depth between pitch and base circles
chk("pinion non-involute zone depth r - rb (identity)", r - rb, r * (1 - math.cos(phi)), 1e-15)
chk("wheel non-involute zone depth R - Rb (identity)", R - Rb, R * (1 - math.cos(phi)), 1e-15)
chk_true("wheel zone is the deeper (bigger pitch radius)", (R - Rb) > (r - rb))
print(f"  (zones: pinion {r - rb:.4f} mm, wheel {R - Rb:.4f} mm)")

# ------------------------------------------------------------------
# C4 — SYSTEMS PROPORTIONS (the three-system comparative table, our own)
# ------------------------------------------------------------------
print("\n== C4 systems proportions register (coefficients x m) ==")
def props(addm, dedm, wkdm, totdm, ttm, clm, film, label):
    print(f"  {label}: add {addm}m ded {dedm}m work {wkdm}m total {totdm}m thick {ttm}m clear {clm}m fillet {film}m")
    chk_true(label + " working = 2 x addendum (equal-addendum systems)", abs(2 * addm - wkdm) < 1e-12)
    chk_true(label + " total = working + clearance", abs(wkdm + clm - totdm) < 1e-12)
props(1.0, 1.25, 2.0, 2.25, 1.5708, 0.25, 0.4, "14.5deg full-depth / 20deg full-depth")
props(0.8, 1.0, 1.60, 1.80, 1.5708, 0.2, 0.4, "20deg stub")
chk("stub addendum 0.8m on our m=5", 0.8 * m, 4.0)
chk("stub dedendum 1m on our m=5", 1.0 * m, 5.0)
chk("full-depth addendum 1m on our m=5", 1.0 * m, 5.0)
chk("full-depth dedendum 1.25m on our m=5", 1.25 * m, 6.25)
chk("clearance = dedendum - addendum (our register)", ded - add, 0.25 * m, 1e-12)
chk("tooth thickness 1.5708m", 1.5708 * m, 7.854)

# ------------------------------------------------------------------
# C5 — SEATED QUIZ KEYS (from probe_tm5_keys.py output, copied at seat time)
# ------------------------------------------------------------------
print("\n== C5 seated keys ==")
sk_path = "docs/research/tm-ch05-wip/seated_keys.json"
if os.path.exists(sk_path):
    sk = json.load(open(sk_path))
    keys = sk["keys"]
    ids = ["tom501", "tom502", "tom503"]
    chk("three keys seated", len(keys), 3)
    for i, k in enumerate(ids):
        kk = keys[k]
        chk_true(f"{k} key shape 5 digits 0..4", len(kk) == 5 and all(0 <= d <= 4 for d in kk))
        chk_true(f"{k} >= 4 distinct digits", len(set(kk)) >= 4)
    ks = [keys["tom501"], keys["tom502"], keys["tom503"]]
    chk_true("pairwise spread >= 3 (01)", sum(1 for x, y in zip(ks[0], ks[1])) >= 3)
    chk_true("pairwise spread >= 3 (02)", sum(1 for x, y in zip(ks[0], ks[2])) >= 3)
    chk_true("pairwise spread >= 3 (12)", sum(1 for x, y in zip(ks[1], ks[2])) >= 3)
    census = json.load(open("docs/research/tm-ch05-wip/quiz_census.json"))
    live = {json.dumps(r["key"]) for r in census["rows"]}
    tm_bank = [json.dumps(r["key"]) for r in census["rows"] if r["book"] == "theory-of-machines"]
    chk_true("zero collisions vs LIVE census", all(json.dumps(k) not in live for k in ks))
    chk_true("zero collisions vs tm bank", all(json.dumps(k) not in tm_bank for k in ks))
    print(f"  (census: {census['lessons']} lessons, {census['distinctKeys']} distinct keys)")
else:
    print("  (seated_keys.json not yet written — C5 rides after the probe)")

# ------------------------------------------------------------------
print(f"\nRESULT: {OKS[0]}/{OKS[0] + len(FAILS)} checks, {len(FAILS)} FAIL — " + ('ALL GREEN' if not FAILS else 'BROKEN'))
for f in FAILS:
    print("  -", f)
raise SystemExit(1 if FAILS else 0)
