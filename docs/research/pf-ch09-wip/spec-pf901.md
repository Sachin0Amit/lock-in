# BRIEF seat 901 — lesson 9.1 'Reflection and Plane Mirrors' (part-pf901.ts, letter S)

Read `docs/research/pf-ch09-wip/SPEC_CORE.md` FIRST and obey every rule. This brief adds YOUR arc.
REFERENCE ON DISK (study before writing; study-never-reproduce absolute): `docs/research/pf-ch09-wip/jesc109.txt` (class 10 ch.9 §§9.1-9.2 opening — the laws of reflection recall, plane mirror image properties, 'light seems to travel in straight lines', the diffraction caveat box) and `docs/research/pf-ch09-wip/hesc113.txt` (class 8 ch.13 §§13.1-13.5 — what makes things visible, laws of reflection, regular and diffused reflection, multiple images, the kaleidoscope). The chapter sits at SCHOOL first-pass depth (the no-duplication contract — the deep optics book owns the class 11-12 arc).

## Identity
- File: `docs/research/pf-ch09-wip/part-pf901.ts`; export `lessonPf901`; harness `v-pf901.ts`.
- id `pf-reflection-and-plane-mirrors`, number `9.1`, title `Reflection and Plane Mirrors`.
- concepts (exact, 7): `['rectilinear propagation of light and shadows', 'the ray as the path of light', 'laws of reflection at any surface', 'regular versus diffused reflection', 'the plane mirror image and lateral inversion', 'multiple images from inclined mirrors', 'periscope and kaleidoscope']`
- sources (exact): `['ncert-class10-light-reflection', 'ncert-class8-light', 'ncert-leph201-ray-optics', 'school-light-web-register']`
- prerequisites: `['pf-the-wave-and-sound-register']`

## Arc (sections in order)
1. **Opening (2 paras):** ch.8 closed with the wave and sound register (`pf-the-wave-and-sound-register`) — energy travelling as a disturbance through air and steel. This chapter turns to the fastest traveller of all: LIGHT, and asks the first-pass questions — how it moves, how mirrors catch it, how lenses bend it, how the eye reads it. Link forward by naming the whole chapter ladder (reflection → spherical mirrors → refraction → lenses → prisms/dispersion/the eye → the register). Anchor: a dark room shows nothing; the moment a lamp lights, every object announces itself — because each reflects light into the eye.
2. **Light travels straight (and the honest caveat):** the sharp shadow of an opaque object before a small source says the path is straight — the RAY as the idealized straight path. The caveat box (class 10 'More to Know'): around very small obstacles light bends slightly (diffraction) — the ray picture is an excellent first-pass model, and the deep optics book owns the wave story. A beam = a bundle of rays.
3. **The laws of reflection:** the normal at the point of incidence; angles measured from the NORMAL, never from the surface; law (i) i = r; law (ii) incident ray, reflected ray and normal lie in one plane. Worked check: a ray strikes a plane mirror at 30° to the surface → i = 60° → r = 60°. The laws hold for ALL surfaces — plane, spherical, rough. An example block with a two-ray geometry check.
4. **Regular vs diffused reflection:** smooth surfaces (a mirror, still water) keep a parallel bundle parallel — REGULAR reflection, images form; rough surfaces (paper, a wall, cloth) scatter the bundle — DIFFUSED reflection, no image, but this is how we see most objects. The room is visible by scattered light; the mirror shows only itself-lit images. Callout: the moon shines by reflected sunlight.
5. **The plane mirror image:** virtual (the rays only APPEAR to come from behind the glass), erect, same size, as far behind the mirror as the object is before it, laterally inverted (the left-right swap; the text on a T-shirt). A terms block for virtual vs real images (real = rays actually meet; virtual = rays appear to diverge from a point — the definition carries the whole chapter). Worked with our own number: a 1.6 m person needs a plane mirror at least 0.8 m tall to see their full length (the ray-diagram proof: the mirror spans the two midpoints between eye and the extremities of the image) — this is an exercise too.
6. **Multiple images:** two plane mirrors inclined at θ form n = 360/θ − 1 images (when 360/θ is a whole number): 90° → 3, 60° → 5, 45° → 7; parallel facing mirrors → infinitely many (the barber-shop register). The kaleidoscope: three mirror strips about 15 cm × 4 cm taped as a triangular prism inside a tube — beautiful symmetric patterns from bits of coloured glass. The periscope: two plane mirrors fixed at 45° — how a submarine or a tank sees above itself; draw it.
7. **Close (1 para):** the laws are set; the next seat bends the mirror itself — a curved reflecting surface gathers rays to a focus and forms images no plane mirror can: `pf-images-in-spherical-mirrors`.

## Quiz key [2,0,3,1,2] — item plan
1. (key 2) Angles of incidence and reflection are measured from the normal (option 2), not from the surface/mirror/ray.
2. (key 0) A ray at 30° to the mirror surface: i = 60°, r = 60°.
3. (key 3) We see a sheet of paper because of DIFFUSED reflection from its rough surface.
4. (key 1) Two plane mirrors at 60° give 5 images (360/60 − 1).
5. (key 2) The plane mirror image is virtual, erect, same size and laterally inverted (as far behind as the object is in front).

## Exercises (12, L1..L6 x 2)
L1: state the two laws; define virtual image in one line. L2: classify six surfaces (still lake, notebook page, polished steel plate, asphalt road, mirror tile, cotton shirt) regular vs diffused; a ray at 40° to the surface → find i and r (50°, 50°). L3: the 30°-to-surface worked ray drawn and explained; the T-shirt letter reversal explained (lateral inversion, not up-down). L4: the 1.6 m full-length-mirror proof drawn (0.8 m); the periscope ray path at 45°-45° traced. L5: the multiple-images ladder (compute n for 90°, 60°, 45°, 30°, 120° — note 360/120 = 3 → 2 images; discuss the whole-number rule); why the barber shop shows a corridor of images. L6: 'a plane mirror image can be photographed' argued honestly (the camera catches the diverging cone like the eye does); 'the image lies ON the mirror surface' retired by the equal-distance law.

## Figure plan (body >= 2; solution figures where they aid)
- BODY 1 (the laws of reflection): a plane mirror as a horizontal line, the normal dashed and vertical at the point of incidence, incident and reflected rays at TRUE equal angles (draw at 50° each), the angle arcs labelled i and r, an eye receiving the reflected ray — all labels in clear whitespace.
- BODY 2 (regular vs diffused, twin panels): left — three parallel rays hitting a smooth line and leaving parallel (regular); right — the same three rays hitting a jagged surface and scattering at honestly different angles (diffused).
- BODY 3 (the plane mirror image): an arrow object before a vertical mirror, its image dashed behind at EQUAL distance, two construction rays from the arrow tip reflecting per the laws, the eye's sight-lines extended dashed to the virtual tip.
- SOLUTION figures: the full-length-mirror proof (L4) with the two midpoints marked; the inclined-mirrors image count (L5) for the 90° case (the 3 images sketched).

## Pinned numbers (pre-verified in scripts/pin_check_pf9.py; quote exactly)
i = r; 30° to surface → i = r = 60°; n = 360/θ − 1 (90° → 3, 60° → 5, 45° → 7, 120° → 2, parallel → infinite); kaleidoscope strips ~15 cm × 4 cm; periscope mirrors at 45°; 1.6 m person → 0.8 m mirror; plane mirror image: virtual, erect, same size, laterally inverted, equal distances. Only the 11 slate hexes.
