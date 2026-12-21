# BEER 7e ch.9 'Deflection of Beams' — LIVE EXTRACT (sm-ch08-wip)
# Source: Beer_Mechanics-of-Materials.pdf (CVUT mirror kapradi.fd.cvut.cz, 45.8 MB, full 7e book), pdftotext -layout print pp. 552-597 (PDF pp. 576-621)
# Font-encoding artifacts of the text layer: '5' often encodes '=', '2' encodes '-', '1' encodes '('. u = theta (slope).
# Read live 2026-12-22, ENG RUN 31 ground bank. STUDY-NEVER-REPRODUCE: concepts only.

## TOC (print pp.)
9.1 Introduction 550 | 9.2 Deformation of a Beam under Transverse Loading 552 | 9.3 Equation of the Elastic Curve 553
*9.4 Direct Determination of the Elastic Curve from the Load 556 | 9.5 Statically Indeterminate Beams 561 | *9.6 Singularity Functions 571
9.7 Method of Superposition 580 | 9.8 Superposition to Statically Indeterminate Beams 585 | *9.9 Moment-Area Theorems 592
*9.10 Cantilever Beams and Symmetric Loadings 595 | *9.11 Bending-Moment Diagrams by Parts 597 | *9.12 Unsymmetric Loadings 600 | *9.13 Maximum Deflection 607 | *9.14 Moment-Area with Statically Indeterminate Beams 609 | Appendix D Beam Deflections and Slopes A28

bee80288_ch09_548-629.indd Page 552 10/30/10 11:17:00 PM user-f499                       /Users/user-f499/Desktop/Temp Work/Don't Delete Job/MHDQ251:Beer:201/ch09




       552      Deﬂection of Beams                                     Beams with unsymmetric loadings and overhanging beams will
                                                                 be considered in Sec. 9.12. Since for an unsymmetric loading the
                                                                 maximum deflection does not occur at the center of a beam, you will
                                                                 learn in Sec. 9.13 how to locate the point where the tangent is hori-
                                                                 zontal in order to determine the maximum deflection. Section 9.14
                                                                 will be devoted to the solution of problems involving statically inde-
                                                                 terminate beams.

                                                                 9.2    DEFORMATION OF A BEAM UNDER
                                                                        TRANSVERSE LOADING
                                                                 At the beginning of this chapter, we recalled Eq. (4.21) of Sec. 4.4,
                                                                 which relates the curvature of the neutral surface and the bending
                                                                 moment in a beam in pure bending. We pointed out that this equa-
                                                                 tion remains valid for any given transverse section of a beam sub-
                                                                 jected to a transverse loading, provided that Saint-Venant’s principle
                        P
                                                                 applies. However, both the bending moment and the curvature of
                                                                 the neutral surface will vary from section to section. Denoting by x
                                                         B       the distance of the section from the left end of the beam, we write
                   A                                         x

                                     L                                                                   1   M1x2
                                                                                                           5                                     (9.1)
                                     (a)                                                                 r    EI

                                                                       Consider, for example, a cantilever beam AB of length L sub-
                        P
                                                                 jected to a concentrated load P at its free end A (Fig. 9.3a). We have
                                                         B       M(x) 5 2Px and, substituting into (9.1),
                    A                                                                                    1    Px
                        A                                                                               52
                                                                                                         r    EI
                                                    B           which shows that the curvature of the neutral surface varies linearly
                                                                 with x, from zero at A, where rA itself is infinite, to 2PLyEI at B,
                                     (b)                         where |rB| 5 EIyPL (Fig. 9.3b).
                                                                       Consider now the overhanging beam AD of Fig. 9.4a that sup-
                                                    
                                                                 ports two concentrated loads as shown. From the free-body diagram
                   Fig. 9.3 Cantilever beam with                 of the beam (Fig. 9.4b), we find that the reactions at the supports are
                   concentrated load.
                                                                 RA 5 1 kN and RC 5 5 kN, respectively, and draw the corresponding
                                                                 bending-moment diagram (Fig. 9.5a). We note from the diagram that
                                                                 M, and thus the curvature of the beam, are both zero at each end of
                                                                 the beam, and also at a point E located at x 5 4 m. Between A and
                                                                 E the bending moment is positive and the beam is concave upward;

                                                                            4 kN                  2 kN                          4 kN                  2 kN

                                                                       3m          3m        3m                            3m          3m        3m

                                                                 A                                   D                A                                  D
                                                                             B               C                                    B          C


                                                                                                                   RA  1 kN             RC  5 kN
                                                                                   (a)                                                 (b)
                                                                 Fig. 9.4    Overhanging beam with two concentrated loads.
bee80288_ch09_548-629.indd Page 553 11/19/10 3:17:02 PM user-f499                            /Users/user-f499/Desktop/Temp Work/Don't Delete Job/MHDQ251:Beer:201/ch09




            M
                     3 kN · m
                                                                                                                                 9.3 Equation of the Elastic Curve
                                                                                                                                                                     553
                                                                             4 kN                  2 kN
                                E    C         D
             A                                              x
                           B                                                             C
                                                                    A
                    4m                                                                               D
                                                                                 B   E
                     (a)         ⫺6 kN · m
                                                                           (b)
            Fig. 9.5       Moment-curvature relationship for beam of Fig. 9.4.


            between E and D the bending moment is negative and the beam is                                              Q                  C
            concave downward (Fig. 9.5b). We also note that the largest value of                                A                                      D
            the curvature (i.e., the smallest value of the radius of curvature)
            occurs at the support C, where |M| is maximum.                                                                           (a)
                  From the information obtained on its curvature, we get a fairly
            good idea of the shape of the deformed beam. However, the analysis
                                                                                                                y
            and design of a beam usually require more precise information on                                                    P1                    P2
            the deflection and the slope of the beam at various points. Of par-
                                                                                                                        y
            ticular importance is the knowledge of the maximum deflection of                                                               C
                                                                                                               A                                              x
            the beam. In the next section Eq. (9.1) will be used to obtain a                                                                            D
            relation between the deflection y measured at a given point Q on
                                                                                                                            Q
            the axis of the beam and the distance x of that point from some fixed                                   x
                                                                                                                                Elastic
            origin (Fig. 9.6). The relation obtained is the equation of the elastic                                              curve
            curve, i.e., the equation of the curve into which the axis of the beam                                                   (b)
            is transformed under the given loading (Fig. 9.6b).†
                                                                                                               Fig. 9.6         Elastic curve for beam of
                                                                                                               Fig. 9.4.
            9.3      EQUATION OF THE ELASTIC CURVE
            We first recall from elementary calculus that the curvature of a plane
            curve at a point Q(x,y) of the curve can be expressed as
                                                                    d2y
                                             1          dx 2
                                               5                                                      (9.2)
                                             r           dy 2 3y2
                                                   c1 1 a b d
                                                         dx
            where dyydx and d2yydx2 are the first and second derivatives of the
            function y(x) represented by that curve. But, in the case of the elastic
            curve of a beam, the slope dyydx is very small, and its square is
            negligible compared to unity. We write, therefore,
                                                     1  d 2y
                                                       5 2                                            (9.3)
