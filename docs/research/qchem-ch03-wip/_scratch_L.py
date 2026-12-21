#!/usr/bin/env python3
"""scratch compute for seat L — every number the lesson will quote, to full precision."""
import math

h  = 6.62607015e-34
hh = 1.054571817e-34
c  = 299792458.0
e  = 1.602176634e-19
u  = 1.66053906660e-27
NA = 6.02214076e23
kB = 1.380649e-23

hc_over_k_cmK = h * c / kB * 100.0
kT300_eV = kB * 300.0 / e
print("hc/kB cm-K      ", f"{hc_over_k_cmK:.10f}", "-> round5", round(hc_over_k_cmK, 5))
print("kT 300 eV       ", f"{kT300_eV:.10f}", "-> round6", round(kT300_eV, 6))
print("kT300 in cm-1   ", f"{300.0/hc_over_k_cmK:.4f}")

H1 = 1.00782503223
Cl35 = 34.968852682
mu_HCl_u = H1 * Cl35 / (H1 + Cl35)
mu_HCl = mu_HCl_u * u
print("mu HCl u        ", f"{mu_HCl_u:.10f}", "-> round6", round(mu_HCl_u, 6), " round5", round(mu_HCl_u, 5))
print("mu HCl kg       ", f"{mu_HCl:.6e}")

nu_t = 2990.955 * 100.0
hw_eV = h * c * nu_t / e
print("hbar-omega eV   ", f"{hw_eV:.10f}", "-> round6", round(hw_eV, 6), " round5", round(hw_eV, 5))
print("ZPE eV          ", f"{0.5*hw_eV:.10f}", "-> round6", round(0.5*hw_eV, 6), " round5", round(0.5*hw_eV, 5))
print("ZPE kJ/mol      ", f"{0.5*h*c*nu_t*NA/1000.0:.6f}", "-> round2", round(0.5*h*c*nu_t*NA/1000.0, 2))
print("v=1 eV          ", f"{1.5*hw_eV:.10f}", "-> round6", round(1.5*hw_eV, 6))
print("v=2 eV          ", f"{2.5*hw_eV:.10f}", "-> round6", round(2.5*hw_eV, 6))

omega = 2 * math.pi * c * nu_t
k_HCl = mu_HCl * omega * omega
print("omega rad/s     ", f"{omega:.6e}")
print("k N/m           ", f"{k_HCl:.6f}", "-> round1", round(k_HCl, 1))

A0 = math.sqrt(hh / (mu_HCl * omega))
print("A0 pm           ", f"{A0*1e12:.6f}", "-> round2", round(A0*1e12, 2))

wexe = 52.82
def E_v_cm(v): return (v + 0.5) * 2990.955 - (v + 0.5) ** 2 * wexe
for v in range(0, 8):
    print(f"E_v({v}) cm-1     {E_v_cm(v):.6f}  round2 {round(E_v_cm(v),2)}")
print("fund 0->1       ", f"{E_v_cm(1)-E_v_cm(0):.6f}", "-> round2", round(E_v_cm(1)-E_v_cm(0), 2))
print("gap 1->2        ", f"{E_v_cm(2)-E_v_cm(1):.6f}", "-> round2", round(E_v_cm(2)-E_v_cm(1), 2))
print("gap 2->3        ", f"{E_v_cm(3)-E_v_cm(2):.6f}", "-> round2", round(E_v_cm(3)-E_v_cm(2), 2))
print("gap 3->4        ", f"{E_v_cm(4)-E_v_cm(3):.6f}", "-> round2", round(E_v_cm(4)-E_v_cm(3), 2))
print("gap 4->5        ", f"{E_v_cm(5)-E_v_cm(4):.6f}", "-> round2", round(E_v_cm(5)-E_v_cm(4), 2))
print("gap 5->6        ", f"{E_v_cm(6)-E_v_cm(5):.6f}", "-> round2", round(E_v_cm(6)-E_v_cm(5), 2))
print("fund shortfall  ", f"{2990.955 - (E_v_cm(1)-E_v_cm(0)):.6f}")
D_e_model_cm = 2990.955 ** 2 / (4 * wexe)
print("D_e model cm-1  ", f"{D_e_model_cm:.6f}", "-> round0", round(D_e_model_cm, 0))
D_e_model_eV = D_e_model_cm / 8065.544
print("D_e model eV    ", f"{D_e_model_eV:.6f}", "-> round3", round(D_e_model_eV, 3))
v_max = max(range(60), key=lambda v: E_v_cm(v))
print("v_max           ", v_max, " E_v(v_max) =", f"{E_v_cm(v_max):.4f}", " eV:", f"{E_v_cm(v_max)/8065.544:.5f}")
qstar = 2990.955 / (2 * wexe)
print("q* = nu/(2wexe) ", f"{qstar:.6f}")
D0_eV = 427.8 * 1000.0 / (NA * e)
print("D0 eV           ", f"{D0_eV:.6f}", "-> round3", round(D0_eV, 3))
D_e_HCl = D0_eV + 0.185416
print("D_e actual eV   ", f"{D_e_HCl:.6f}", "-> round3", round(D_e_HCl, 3))
print("D0 kJ->kJ check ", f"{D0_eV*96.485:.3f}", " (96.485 kJ/mol per eV)")
print("overprice eV    ", f"{D_e_model_eV - D_e_HCl:.6f}", " kJ/mol:", f"{(D_e_model_eV - D_e_HCl)*96.485:.2f}")

B = 10.5934
I_HCl = h / (8 * math.pi * math.pi * c * B * 100.0)
print("I kg m2 (e-47)  ", f"{I_HCl*1e47:.8f}", "-> round4", round(I_HCl*1e47, 4))
r0 = math.sqrt(I_HCl / mu_HCl)
print("r0 A            ", f"{r0*1e10:.8f}", "-> round4", round(r0*1e10, 4))
print("E_J1            ", f"{B*2:.6f}")
print("E_J2            ", f"{B*6:.6f}")
print("E_J3            ", f"{B*12:.6f}")
print("E_J4            ", f"{B*20:.6f}")
print("lam01 um        ", f"{1.0/(2*B)*1e4:.4f}", "-> round1", round(1.0/(2*B)*1e4, 1))
print("lam12 um        ", f"{1.0/(4*B)*1e4:.4f}", "-> round1", round(1.0/(4*B)*1e4, 1))
print("lam23 um        ", f"{1.0/(6*B)*1e4:.4f}", "-> round1", round(1.0/(6*B)*1e4, 1))
print("line J0 cm-1    ", f"{2*B:.4f}", " line J1:", f"{4*B:.4f}", " line J2:", f"{6*B:.4f}", " line J3:", f"{8*B:.4f}")
print("f0->1 GHz       ", f"{c/(1.0/(2*B)*1e-2)/1e9:.2f}")
print("f1->2 GHz       ", f"{c/(1.0/(4*B)*1e-2)/1e9:.2f}")

theta_rot = hc_over_k_cmK * B
theta_vib = hc_over_k_cmK * 2990.955
print("theta_rot K     ", f"{theta_rot:.6f}", "-> round2", round(theta_rot, 2))
print("theta_vib K     ", f"{theta_vib:.6f}", "-> round1", round(theta_vib, 1))

def pop(J, T): return (2 * J + 1) * math.exp(-hc_over_k_cmK * B * J * (J + 1) / T)
print("J_max 300       ", max(range(12), key=lambda J: pop(J, 300.0)))
print("J_max 100       ", max(range(12), key=lambda J: pop(J, 100.0)))
for J in range(0, 9):
    print(f"pop({J},300)       {pop(J,300.0):.4f}")
for J in range(0, 6):
    print(f"pop({J},100)       {pop(J,100.0):.4f}")

boltz_v1 = math.exp(-hw_eV / kT300_eV)
print("boltz v1 300K   ", f"{boltz_v1:.6e}", " 3sf string:", f"{boltz_v1:.3e}")
print("exponent hw/kT  ", f"{hw_eV/kT300_eV:.6f}")
print("theta_vib/300   ", f"{theta_vib/300.0:.4f}")
print("theta_rot/300   ", f"{theta_rot/300.0:.4f}")
print("theta_rot/100   ", f"{theta_rot/100.0:.4f}")
print("E_J3 eV         ", f"{B*12*1.239841984e-4:.6f}")
print("E_J3 vs kT300   ", f"{theta_rot*12/300.0:.5f}")

D1 = 2.01410177812
mu_DCl_u = D1 * Cl35 / (D1 + Cl35)
ratio_mu = mu_HCl_u / mu_DCl_u
print("mu DCl u        ", f"{mu_DCl_u:.8f}", "-> round5", round(mu_DCl_u, 5))
print("ratio mu        ", f"{ratio_mu:.8f}")
print("sqrt ratio      ", f"{math.sqrt(ratio_mu):.8f}", "-> round6", round(math.sqrt(ratio_mu), 6))
print("B DCl           ", f"{B*ratio_mu:.6f}", "-> round4", round(B*ratio_mu, 4))
print("nu DCl          ", f"{2990.955*math.sqrt(ratio_mu):.4f}", "-> round2", round(2990.955*math.sqrt(ratio_mu), 2))
print("DCl lam01 um    ", f"{1.0/(2*B*ratio_mu)*1e4:.3f}")
print("mu ratio D/H    ", f"{mu_DCl_u/mu_HCl_u:.5f}")

print("A0/r0 pm        ", f"{A0*1e12/(r0*1e10*100):.4f}")  # A0 pm vs r0 in pm
print("r0 pm           ", f"{r0*1e12:.3f}")
print("mu kg from round5", f"{0.97959*u:.6e}")
print("r0 from round5 I/mu:", f"{math.sqrt(2.6425e-47/(0.97959*u))*1e10:.5f}")
print("2B DCl cm-1     ", f"{2*B*ratio_mu:.4f}")
print("ZPE eV x 96.485 ", f"{0.5*hw_eV*96.485:.3f}", "kJ/mol")
print("overprice 61    ", f"{(D_e_model_eV-D_e_HCl)*96.485:.2f}")
print("hw eV x 96.485  ", f"{hw_eV*96.485:.3f}")
print("c nu~ THz       ", f"{c*nu_t*1e-2/1e12:.4f}")
print("E_J1 kJ/mol     ", f"{B*2*0.0119627:.4f}")  # 1 cm-1 = 0.0119627 kJ/mol
print("cm-1 to kJ/mol  ", f"{h*c*100*NA/1000:.7f}")
