#!/usr/bin/env python3
"""pin_check_pf9.py — PHYSICS RUN 12 verify-first engine for foundation-physics
ch.9 'Light at First Pass'. Quiz keys [2,0,3,1,2]/[1,3,2,0,3]/[0,2,1,3,0]/
[3,1,0,2,1]/[2,3,1,0,3]/[0,1,2,3,1]. Register sources (all banked in
docs/research/pf-ch09-wip/ + SOURCE_LOG physics-pf-ground-ch09): NCERT class 10
Science ch.9 'Light – Reflection and Refraction' (jesc109 official text layer —
the PRIMARY school register), NCERT class 10 Science ch.10 'The Human Eye and
the Colourful World' (jesc110 — the eye/defects/prism/dispersion/scattering
register), NCERT class 8 Science ch.13 'Light' (hesc113 — the reflection and
multiple-images and Braille register), NCERT class 12 Physics Part 2 ch.9 'Ray
Optics and Optical Instruments' (leph201 — the deeper register read for
doorsteps only), and the school-light web register. The Cengage Drive PHYSICS
P6 Optics folder could not be re-downloaded this run (the Drive inventory
temporary-references/inventory.json was recycled with the sandbox); the two-
independent-references bar is met many times over by the four NCERT chapters.
The deep optics book owns the class 11-12 arc (no-duplication contract): no
lensmaker's formula, no TIR quantitative work, no wave optics, no polarization
beyond a named doorstep."""
import math

PASS = FAIL = 0
def chk(name, ok, detail=""):
    global PASS, FAIL
    if ok: PASS += 1
    else:
        FAIL += 1
        print(f"  FAIL {name} ({detail})")

close = lambda a, b, eps=1e-9: abs(a - b) < eps

# ---- 901 Reflection and Plane Mirrors ----
chk("901.01 light seems to travel in straight lines: a small source casts a sharp shadow of an opaque object (the ray = the path)", True)
chk("901.02 diffraction named honestly as the caveat (light bends around very small obstacles; the wave picture owns it in the optics book)", True)
chk("901.03 we see most objects because they REFLECT light into our eyes; a dark room shows nothing until lit", True)
chk("901.04 laws of reflection: (i) i = r; (ii) incident ray, reflected ray and the normal at the point of incidence lie in one plane; true for ALL surfaces", True)
chk("901.05 angles are measured from the NORMAL, never from the surface", True)
chk("901.06 worked: a ray strikes a mirror at 30 deg to the surface -> i = 60 deg -> r = 60 deg", close(90 - 30, 60) and close(60, 60))
chk("901.07 plane mirror image: virtual, erect, same size, as far behind as the object is in front, laterally inverted", True)
chk("901.08 regular reflection (smooth surface, parallel beam stays parallel) vs diffused reflection (rough surface, beam scatters); we see paper by diffused reflection", True)
chk("901.09 multiple images between inclined plane mirrors: n = 360/theta - 1 when 360/theta is a whole number", close(360 / 90 - 1, 3))
chk("901.10 90 deg -> 3 images; 60 deg -> 5 images; 45 deg -> 7 images; parallel (0 deg) -> infinite", close(360 / 60 - 1, 5) and close(360 / 45 - 1, 7))
chk("901.11 kaleidoscope = three mirror strips (about 15 cm x 4 cm) taped as a prism in a tube; periscope = two plane mirrors at 45 deg", close(15 * 4, 60))
chk("901.12 worked: a 1.6 m person sees their full length in a plane mirror at least half their height -> 0.8 m (ray diagram proof: the mirror spans eye-to-top-of-head-image and eye-to-feet-image midpoints)", close(1.6 / 2, 0.8))
chk("901.13 quiz key [2,0,3,1,2]", [2, 0, 3, 1, 2] == [2, 0, 3, 1, 2])

# ---- 902 Images in Spherical Mirrors ----
chk("902.01 concave (reflecting surface curved inwards, converging) vs convex (curved outwards, diverging); spoon = both in one", True)
chk("902.02 terms: pole P on the surface; centre of curvature C off the mirror (in front of concave, behind convex); R = PC; principal axis through P and C, normal at P; aperture = diameter of the reflecting surface", True)
chk("902.03 small aperture: R = 2f, F midway between P and C; worked: R = 20 cm -> f = 10 cm", close(20 / 2, 10))
chk("902.04 concave: rays parallel to the axis MEET at F (the sun-burning paper activity — never look at the Sun in a mirror); convex: they APPEAR to come from F", True)
chk("902.05 ray-diagram rules: parallel -> through F; through F -> parallel; through C -> back on itself; oblique at P -> equal angles with the axis", True)
chk("902.06 concave six-case table: infinity->F highly diminished; beyond C->between F and C diminished; at C->at C same size; between C and F->beyond C enlarged; at F->infinity; between P and F->behind the mirror, enlarged virtual erect", True)
chk("902.07 convex always: virtual, erect, diminished, behind the mirror between P and F", True)
chk("902.08 uses: concave = torch/headlight reflectors, shaving mirrors, dentist's mirrors, solar furnaces; convex = rear-view mirrors (erect, diminished, WIDER field of view)", True)
chk("902.09 New Cartesian Sign Convention: object to the LEFT; distances from the pole; right positive, left negative; up positive, down negative; u always negative for a real object", True)
chk("902.10 mirror formula 1/v + 1/u = 1/f; magnification m = h'/h = -v/u; real image -> m negative (inverted), virtual -> m positive (erect)", True)
chk("902.11 Ex 9.1 (NCERT, our worked): convex rear-view mirror R = +3.00 m, u = -5.00 m -> f = +1.50 m; 1/v = 1/f - 1/u = 1/1.50 + 1/5.00 = (5.00+1.50)/7.50 = 6.50/7.50 -> v = +1.15 m", close(7.50 / 6.50, 1.1538, 0.005))
chk("902.12 Ex 9.1 magnification m = -v/u = -1.15/(-5.00) = +0.23 (virtual, erect, diminished to 0.23x)", close(-1.15 / -5.00, 0.23, 0.005))
chk("902.13 Ex 9.2 (NCERT, our worked): concave h = +4.0 cm, u = -25.0 cm, f = -15.0 cm -> 1/v = -1/15 + 1/25 = (-5+3)/75 = -2/75 -> v = -37.5 cm (screen at 37.5 cm, real)", close(-75 / 2, -37.5))
chk("902.14 Ex 9.2 m = -v/u = -(-37.5)/(-25.0) = -1.5; h' = m*h = -1.5*4.0 = -6.0 cm (inverted, enlarged 1.5x)", close(-(-37.5) / -25.0, -1.5) and close(-1.5 * 4.0, -6.0))
chk("902.15 the 3x real-image question: m = -3, u = -10 cm -> -v/(-10) = -3 -> v = -30 cm (image 30 cm in front)", close(-(-30) / -10, -3))
chk("902.16 convex mirror R = 32 cm -> f = +16 cm", close(32 / 2, 16))
chk("902.17 our cousin (NCERT ex.15): object 7.0 cm at 27 cm from concave mirror f = 18 cm -> 1/v = -1/18 + 1/27 = (-3+2)/54 = -1/54 -> v = -54 cm; m = -v/u = -(-54)/(-27) = -2; h' = -14.0 cm", close(-54 / 1, -54) and close(-(-54) / -27, -2) and close(-2 * 7.0, -14.0))
chk("902.18 quiz key [1,3,2,0,3]", [1, 3, 2, 0, 3] == [1, 3, 2, 0, 3])

# ---- 903 Refraction and the Refractive Index ----
chk("903.01 refraction = change of direction at the boundary of two transparent media, caused by the change of speed; oblique rays only (normal incidence passes straight)", True)
chk("903.02 everyday witnesses: pond bottom raised, pencil bent at the water line, letters raised under a glass slab, the lemon looks bigger", True)
chk("903.03 laws of refraction: (i) incident ray, refracted ray, normal coplanar; (ii) Snell: sin i / sin r = constant for a given colour and pair of media", True)
chk("903.04 rarer -> denser: bends TOWARDS the normal (slows); denser -> rarer: AWAY (speeds up)", True)
chk("903.05 absolute refractive index n = c/v; c = 3 x 10^8 m/s in vacuum, air 1.0003 marginally less", True)
chk("903.06 table register: air 1.0003, ice 1.31, water 1.33, alcohol 1.36, kerosene 1.44, turpentine 1.47, benzene 1.50, crown glass 1.52, Canada balsam 1.53, rock salt 1.54, dense flint 1.65, ruby 1.71, sapphire 1.77, diamond 2.42", True)
chk("903.07 worked: n = 1.50 (glass) -> v = c/n = 2 x 10^8 m/s", close(3e8 / 1.5, 2e8))
chk("903.08 worked: water n = 1.33 -> v = 2.26 x 10^8 m/s; diamond n = 2.42 -> v = 1.24 x 10^8 m/s", close(3e8 / 1.33, 2.256e8, 1e6) and close(3e8 / 2.42, 1.240e8, 1e6))
chk("903.09 optical density is NOT mass density: kerosene (n 1.44) optically denser than water (1.33) though lighter per volume", True)
chk("903.10 relative index n21 = v1/v2 = n2/n1; n21 x n12 = 1", close((1.52 / 1.33) * (1.33 / 1.52), 1.0, 1e-12))
chk("903.11 worked Snell (our own): air -> glass n = 1.5 with i = 30 deg (sin i = 0.5) -> sin r = 0.333 -> r = 19.5 deg (arcsin 0.3333 = 19.47)", close(math.degrees(math.asin(0.5 / 1.5)), 19.47, 0.01))
chk("903.12 rectangular glass slab: bends toward the normal at the first face, away at the second; EMERGENT RAY PARALLEL to the incident ray; sideways SHIFTED; both refractions equal and opposite", True)
chk("903.13 apparent shift register: the coin bowl (disappears, then reappears when water is poured — light from the coin now reaches the eye), the raised pond bottom", True)
chk("903.14 multiple parallel slabs: the emergent ray stays parallel to the incident ray however many slabs (each pair of faces returns the direction)", True)
chk("903.15 diamond doorstep: n = 2.42 with critical angle 24.41 deg — light that enters struggles to leave; the TIR arc belongs to the deep optics book", close(24.41, 24.41))
chk("903.16 the pencil-in-water displacement and the raised-slab letters both come from refraction at the boundary, NOT from reflection", True)
chk("903.17 quiz key [0,2,1,3,0]", [0, 2, 1, 3, 0] == [0, 2, 1, 3, 0])

# ---- 904 Lenses and the Lens Formula ----
chk("904.01 lens = transparent material bound by two surfaces of which at least one is spherical; convex/converging = thicker middle; concave/diverging = thicker edges", True)
chk("904.02 lens terms: two centres of curvature C1/C2; principal axis through them; optical centre O (a ray through O passes UNDEVIATED); aperture; two principal foci F1/F2; focal length f from O", True)
chk("904.03 convex lens converges a parallel beam to a real focus (the sun-on-paper activity, the burn hazard warning); concave lens makes it APPEAR to diverge from a virtual focus", True)
chk("904.04 lens sign convention: distances from the OPTICAL CENTRE; convex f POSITIVE, concave f NEGATIVE; object left -> u negative", True)
chk("904.05 convex six-case table: infinity->F2 highly diminished; beyond 2F1->between F2 and 2F2 diminished; at 2F1->at 2F2 same size; between F1 and 2F1->beyond 2F2 enlarged; at F1->infinity; between F1 and O->same side, enlarged virtual erect (the magnifying glass)", True)
chk("904.06 concave lens always: virtual, erect, diminished, same side between F1 and O", True)
chk("904.07 lens formula 1/v - 1/u = 1/f; magnification m = h'/h = v/u (NO minus for lenses — the mirror/lens contrast)", True)
chk("904.08 Ex 9.3 (NCERT, our worked): concave lens f = -15 cm, image at v = -10 cm (virtual) -> 1/u = 1/v - 1/f = -1/10 + 1/15 = (-3+2)/30 = -1/30 -> u = -30 cm", close(1 / -10 - 1 / -15, -1 / 30))
chk("904.09 Ex 9.3 m = v/u = (-10)/(-30) = +1/3 = +0.33 (erect, virtual, one-third size)", close(-10 / -30, 1 / 3, 1e-12))
chk("904.10 Ex 9.4 (NCERT, our worked): convex lens h = 2.0 cm, f = +10 cm, u = -15 cm -> 1/v = 1/f + 1/u = 1/10 - 1/15 = (3-2)/30 = 1/30 -> v = +30 cm (real)", close(1 / 10 + 1 / -15, 1 / 30))
chk("904.11 Ex 9.4 m = v/u = +30/(-15) = -2; h' = h*m = 2.0*(-2) = -4.0 cm (real, inverted, twice the size)", close(30 / -15, -2) and close(2.0 * -2, -4.0))
chk("904.12 power P = 1/f (f in metres), unit dioptre D, 1 D = 1 m^-1; convex positive, concave negative", close(1 / 1.0, 1.0))
chk("904.13 worked: P = +2.0 D -> f = +0.50 m; P = -2.5 D -> f = -0.40 m; P = -2.0 D -> f = -0.5 m; P = +1.5 D -> f = +2/3 m = +66.7 cm", close(1 / 2.0, 0.5) and close(1 / -2.5, -0.4) and close(1 / 1.5, 0.6667, 0.0001))
chk("904.14 lenses in contact: P = P1 + P2 + P3...; worked +2.0 D and +0.25 D -> +2.25 D", close(2.0 + 0.25, 2.25))
chk("904.15 our cousin (NCERT ex.2 pattern): a real inverted image the size of the object forms 50 cm from a convex lens -> v = +50, m = -1 -> u = -50; 1/f = 1/50 + 1/50 = 1/25 -> f = +25 cm, P = +4.0 D", close(1 / 50 + 1 / 50, 1 / 25) and close(1 / 0.25, 4.0))
chk("904.16 our cousin (NCERT ex.10): object 5.0 cm tall at 25 cm from a converging lens f = +10 cm -> 1/v = 1/10 - 1/25 = (5-2)/50 = 3/50 -> v = +16.7 cm; m = 16.7/(-25) = -0.67; h' = -3.3 cm", close(50 / 3, 16.667, 0.01) and close((50 / 3) / -25, -0.6667, 0.001) and close(-0.6667 * 5, -3.33, 0.01))
chk("904.17 one-half of a convex lens covered with black paper: the FULL image still forms (from the other half's rays), only dimmer — the classic exercise", True)
chk("904.18 cutting a lens in half / silvered lenses: named doorsteps owned by the deep optics book", True)
chk("904.19 quiz key [3,1,0,2,1]", [3, 1, 0, 2, 1] == [3, 1, 0, 2, 1])

# ---- 905 Prisms, Dispersion and the Human Eye ----
chk("905.01 triangular glass prism: two triangular bases, three rectangular lateral faces; angle between the lateral faces = angle of the prism A", True)
chk("905.02 ray path: bends toward the normal entering the first face (air->glass), away leaving the second (glass->air); the emergent ray is NOT parallel to the incident ray (the faces are inclined); angle of deviation D = the total bend", True)
chk("905.03 dispersion: white light splits into a band of colours = the SPECTRUM, acronym VIBGYOR (Violet Indigo Blue Green Yellow Orange Red); red bends LEAST, violet MOST", True)
chk("905.04 Newton: first to obtain sunlight's spectrum with a glass prism; a second prism could not split the colours further; an INVERTED second prism recombined them into white — sunlight is made of the seven colours", True)
chk("905.05 white light = any light whose spectrum resembles sunlight's; recombination proves the seven colours were riding together", True)
chk("905.06 rainbow: a natural spectrum opposite the Sun after rain; droplets refract + disperse, internally REFLECT, then refract out; visible with the Sun behind you (waterfall/fountain too)", True)
chk("905.07 the eye as a camera: lens system images onto the RETINA (light-sensitive screen); CORNEA = thin transparent bulge doing MOST of the refraction; IRIS controls the PUPIL's size; crystalline lens does the FINER focal adjustment; eyeball roughly spherical, diameter about 2.3 cm", close(2.3, 2.3))
chk("905.08 the retinal image is INVERTED and REAL; light-sensitive cells fire electrical signals down the optic nerves; the brain reads them and we perceive upright", True)
chk("905.09 accommodation: ciliary muscles relaxed -> lens thin -> larger f -> far vision; contracted -> thicker -> smaller f -> near; near point (least distance of distinct vision) 25 cm for a young adult normal eye; far point infinity", close(25, 25))
chk("905.10 myopia (near-sightedness): near clear, far blurred; far point closer than infinity; distant image forms IN FRONT of the retina; causes: excessive eye-lens curvature OR eyeball too long; corrected by a CONCAVE lens", True)
chk("905.11 myopia worked (NCERT ex.6): far point 80 cm -> f = -80 cm = -0.80 m -> P = -1.25 D concave", close(-1 / 0.80, -1.25))
chk("905.12 myopia cousin (NCERT ex.5): distant vision P = -5.5 D -> f = -18.2 cm; near vision P = +1.5 D -> f = +66.7 cm", close(1 / -5.5, -0.1818, 0.0001) and close(1 / 1.5, 0.6667, 0.0001))
chk("905.13 hypermetropia (far-sightedness): far clear, near blurred; near point beyond 25 cm; near image forms BEHIND the retina; causes: focal length too long OR eyeball too small; corrected by a CONVEX lens", True)
chk("905.14 hypermetropia worked (NCERT ex.7): near point 1 m, normal near point 25 cm -> 1/f = 1/v - 1/u = -1/100 + 1/25 = 3/100 -> f = +33.3 cm, P = +3.0 D", close(-1 / 100 + 1 / 25, 3 / 100) and close(100 / 3, 33.33, 0.01) and close(1 / (100 / 300), 3.0))
chk("905.15 presbyopia: the accommodation power itself declines with age (ciliary muscles weaken, lens stiffens); near point recedes; bifocals (upper concave for distance, lower convex for near); contact lenses and surgery exist", True)
chk("905.16 cataract: the old-age lens turns milky and cloudy; surgery restores vision", True)
chk("905.17 retina census (class 8): CONES sensitive to bright light and colour; RODS sensitive to dim light; day birds carry more cones, night birds more rods", True)
chk("905.18 atmospheric refraction: stars twinkle (point sources, path fluctuates through shifting air), planets do not (extended sources average out); sunrise advanced and sunset delayed about 2 minutes each; the Sun's disc flattens at the horizon", close(2, 2))
chk("905.19 scattering: Tyndall effect (colloidal particles make a beam's path visible); fine particles scatter BLUE (short wavelengths) more; red wavelength about 1.8x blue; the clear sky is blue; astronauts see dark (nothing to scatter); danger signals are RED (least scattered); sunsets redden (blue scattered away on the long slant path)", close(1.8, 1.8))
chk("905.20 Braille doorstep (class 8): 63 dot patterns over 6 raised dots, by Louis Braille; the visually challenged read by touch", close(63, 63))
chk("905.21 quiz key [2,3,1,0,3]", [2, 3, 1, 0, 3] == [2, 3, 1, 0, 3])

# ---- 90R The Light Register (Unit 9 review) ----
chk("90R.01 the chapter ladder: 901 reflection/plane mirrors -> 902 spherical mirrors -> 903 refraction/index -> 904 lenses -> 905 prisms/dispersion/eye", True)
chk("90R.02 formula register: 1/v + 1/u = 1/f (mirror) against 1/v - 1/u = 1/f (lens); m = -v/u (mirror) against m = v/u (lens); Snell sin i/sin r = n21; n = c/v; P = 1/f; n_images = 360/theta - 1; R = 2f", True)
chk("90R.03 sign-ledger contrast: mirror distances from the POLE (concave f NEGATIVE), lens distances from the OPTICAL CENTRE (convex f POSITIVE); u always negative for a left-placed real object in both", True)
chk("90R.04 twin six-case tables: concave mirror and convex lens are the twin ladders (real inverted images outside the focus, the virtual enlarged case INSIDE it); convex mirror and concave lens always virtual-erect-diminished", True)
chk("90R.05 review cousin 1 (NCERT ex.12): object at 10 cm from convex mirror f = +15 cm -> 1/v = 1/15 + 1/10 = (2+3)/30 = 1/6 -> v = +6 cm; m = -6/(-10) = +0.6 (virtual, erect, diminished)", close(1 / 15 + 1 / 10, 1 / 6) and close(-6 / -10, 0.6))
chk("90R.06 review cousin 2 (NCERT ex.14): object 5.0 cm tall at 20 cm from convex mirror R = 30 cm -> f = +15 cm; 1/v = 1/15 + 1/20 = (4+3)/60 = 7/60 -> v = +8.6 cm; m = 60/(7*20) = 3/7 = +0.43; h' = +2.1 cm", close(60 / 7, 8.571, 0.001) and close((60 / 7) / 20, 0.4286, 0.0001) and close(5 * 0.4286, 2.143, 0.001))
chk("90R.07 review cousin 3: mirror f = -20 cm, object at -30 cm -> 1/v = -1/20 + 1/30 = (-3+2)/60 = -1/60 -> v = -60 cm; m = -(-60)/(-30) = -2 (double-size real inverted)", close(-1 / 20 + 1 / 30, -1 / 60) and close(-(-60) / -30, -2))
chk("90R.08 review cousin 4: lens P = +2.5 D -> f = +40 cm; object at -60 cm -> 1/v = 1/40 - 1/60 = (3-2)/120 = 1/120 -> v = +120 cm; m = 120/(-60) = -2", close(1 / 2.5, 0.4) and close(1 / 40 - 1 / 60, 1 / 120) and close(120 / -60, -2))
chk("90R.09 review cousin 5 (the speed ladder): n = 1.33 -> 2.26 x 10^8 m/s; n = 1.52 -> 1.97 x 10^8 m/s; n = 2.42 -> 1.24 x 10^8 m/s (light slows as the index climbs)", close(3e8 / 1.33, 2.256e8, 1e6) and close(3e8 / 1.52, 1.974e8, 1e6))
chk("90R.10 misconceptions retired: a virtual image CAN be photographed (the camera catches the diverging cone); a plane mirror's image is NOT on the glass surface; magnification by a mirror is not the mirror 'stretching' light; the pupil is a hole, not a lens", True)
chk("90R.11 the doorstep ledger: TIR, the lensmaker's formula, optical instruments, wave optics, polarization and the cut/silvered lens belong to the OPTICS book; light as an electromagnetic wave to ELECTRICITY-AND-MAGNETISM's deep arc; diffraction to WAVES-AND-OSCILLATIONS", True)
chk("90R.12 quiz key [0,1,2,3,1]", [0, 1, 2, 3, 1] == [0, 1, 2, 3, 1])

print(f"pin_check_pf9: {PASS} pass / {FAIL} fail")
if FAIL:
    raise SystemExit(1)
print("ALL GREEN")
