# BEER 7e ch.7 'Transformation of Stress and Strain' — LIVE EXTRACT (sm-ch07-wip)
# Source: Beer_Mechanics-of-Materials.pdf (CVUT mirror, 44.6 MB, full 7e book), pdftotext -layout pp. 436-511 (PDF pp. 460-530)
# Font-encoding artifacts of the text layer: '5' often encodes '=', '2' encodes '-', '1' encodes '('.
# Read live 2026-12-21, ENG RUN 29 ground bank. STUDY-NEVER-REPRODUCE: concepts only.

## TOC (print pp.)
7.1 Introduction 438 | 7.2 Transformation of Plane Stress 440 | 7.3 Principal Stresses; Maximum Shearing Stress 443
7.4 Mohr's Circle for Plane Stress 452 | 7.5 General State of Stress 462 | 7.6* 3-D Mohr 464 | 7.7* Yield (ductile) 467
7.8* Fracture (brittle) 469 | 7.9 Stresses in Thin-Walled Pressure Vessels 478 | 7.10* Transformation of Plane Strain 486
7.11* Mohr's Circle for Plane Strain 489 | 7.12* 3-D Analysis of Strain 491 | 7.13* Measurements of Strain; Strain Rosette 494

## 7.2 TRANSFORMATION OF PLANE STRESS (body, pp. 440-443)
                                                                                                    y                                                 7.2 Transformation of Plane Stress
                                                                                                                                                                                           441
                               y
                                                                                     y'
                                                                                                        x'y'                        x'
                                                   xy

                                                                                                                     x'     
                                Q                                                           Q
                                                                       x                                                             x
                                                         x


                 z                                                         z'  z


                                             (a)                                                    (b)
                 Fig. 7.5       (repeated)




              the z axis (Fig. 7.5b), and to express these components in terms of
              sx, sy, txy, and u.
                    In order to determine the normal stress sx9 and the shearing
              stress tx9y9 exerted on the face perpendicular to the x9 axis, we con-
              sider a prismatic element with faces respectively perpendicular to
              the x, y, and x9 axes (Fig. 7.6a). We observe that, if the area of the




                               y'              y                                               y'               y

                                                                                                                    x'y'  A
                                                                                                                                    x'
                                                              x'                                                    x' A
                                                                          x (A cos  )                                       
                  A cos                                         x                                                                x
                                                         A                   xy (A cos  )
                           z
                                                                                xy (A sin  )
                                            A sin 
                                                                                                y (A sin  )
                     (a)                                                            (b)
                  Fig. 7.6


              oblique face is denoted by DA, the areas of the vertical and horizon-
              tal faces are respectively equal to DA cos u and DA sin u. It follows
              that the forces exerted on the three faces are as shown in Fig. 7.6b.
              (No forces are exerted on the triangular faces of the element, since
              the corresponding normal and shearing stresses have all been assumed
              equal to zero.) Using components along the x9 and y9 axes, we write
              the following equilibrium equations:
                g Fx¿ 5 0: sx¿ ¢A 2 sx 1 ¢A cos u2 cos u 2 txy 1 ¢A cos u2 sin u
                                  2sy 1 ¢A sin u2 sin u 2 txy 1 ¢A sin u2 cos u 5 0

               g Fy¿ 5 0: tx¿y¿ ¢A 1 sx 1 ¢A cos u2 sin u 2 txy 1 ¢A cos u2 cos u
                                   2sy 1 ¢A sin u2 cos u 1 txy 1 ¢A sin u2 sin u 5 0
bee80288_ch07_436-511.indd Page 442 11/17/10 11:10:19 PM user-f499                /Users/user-f499/Desktop/Temp Work/Don't Delete Job/MHDQ251:Beer:201/ch07




      442     Transformations of Stress and Strain       Solving the first equation for sx9 and the second for tx9y9, we have

                                                                        s x¿ 5 s x cos2 u 1 s y sin2 u 1 2txy sin u cos u                (7.1)
                                                                                                                        2          2
                                                                     tx¿y¿ 5 21s x 2 s y 2 sin u cos u 1 txy 1cos u 2 sin u2             (7.2)

                                                         Recalling the trigonometric relations

                                                                     sin 2u 5 2 sin u cos u               cos 2u 5 cos2 u 2 sin2 u       (7.3)

                                                         and

                                                                                      1 1 cos 2u                      1 2 cos 2u
                                                                        cos2 u 5                           sin2 u 5                      (7.4)
                                                                                          2                               2

                                                         we write Eq. (7.1) as follows:

                                                                                  1 1 cos 2u      1 2 cos 2u
                                                                     s x¿ 5 s x              1 sy            1 txy sin 2u
                                                                                      2               2

                                                         or

                                                                                  sx 1 sy         sx 2 sy
                                                                       s x¿ 5                 1              cos 2u 1 txy sin 2u         (7.5)
                                                                                      2               2

                                                         Using the relations (7.3), we write Eq. (7.2) as

                                                                                            sx 2 sy
                                                                             tx¿y¿ 5 2                sin 2u 1 txy cos 2u                (7.6)
                                                                                                  2

                                                         The expression for the normal stress sy9 is obtained by replacing u in
                                                         Eq. (7.5) by the angle u 1 908 that the y9 axis forms with the x axis.
                                                         Since cos (2u 1 1808) 5 2cos 2u and sin (2u 1 1808) 5 2sin 2u, we
                                                         have

                                                                                  sx 1 sy         sx 2 sy
                                                                       s y¿ 5                 2              cos 2u 2 txy sin 2u         (7.7)
                                                                                      2               2

                                                                Adding Eqs. (7.5) and (7.7) member to member, we obtain

                                                                                           s x¿ 1 s y¿ 5 s x 1 s y                       (7.8)

                                                         Since sz 5 sz9 5 0, we thus verify in the case of plane stress that
                                                         the sum of the normal stresses exerted on a cubic element of mate-
                                                         rial is independent of the orientation of that element.†


                                                         †Cf. first footnote on page 97.
bee80288_ch07_436-511.indd Page 443 11/17/10 11:10:21 PM user-f499                        /Users/user-f499/Desktop/Temp Work/Don't Delete Job/MHDQ251:Beer:201/ch07





## 7.3 PRINCIPAL STRESSES; MAXIMUM SHEARING STRESS (pp. 443-451)
            7.3     PRINCIPAL STRESSES; MAXIMUM                                                                          7.3 Principal Stresses; Maximum
                                                                                                                                           Shearing Stress
                                                                                                                                                              443
                    SHEARING STRESS
            The equations (7.5) and (7.6) obtained in the preceding section are
            the parametric equations of a circle. This means that, if we choose
            a set of rectangular axes and plot a point M of abscissa sx9 and ordi-
            nate tx9y9 for any given value of the parameter u, all the points thus
            obtained will lie on a circle. To establish this property we eliminate
            u from Eqs. (7.5) and (7.6); this is done by first transposing (sx 1 sy)/2
            in Eq. (7.5) and squaring both members of the equation, then squar-
            ing both members of Eq. (7.6), and finally adding member to mem-
            ber the two equations obtained in this fashion. We have
                                   sx 1 sy 2   2
                                                       sx 2 sy 2
                         as x¿ 2          b 1 tx¿y¿ 5a        b 1 t2xy                             (7.9)
                                      2                   2
            Setting


                         sx 1 sy                                     sx 2 sy 2
               s ave 5                      and            R5    a          b 1 t2xy              (7.10)
                            2                                   B       2


            we write the identity (7.9) in the form
                                           1s x¿ 2 s ave 2 2 1 tx¿y¿
                                                                2
                                                                     5 R2                         (7.11)
            which is the equation of a circle of radius R centered at the point C
            of abscissa save and ordinate 0 (Fig. 7.7). It can be observed that,
            due to the symmetry of the circle about the horizontal axis, the same
            result would have been obtained if, instead of plotting M, we had
            plotted a point N of abscissa sx9 and ordinate 2tx9y9 (Fig. 7.8). This
            property will be used in Sec. 7.4.

                                   x'y'

                                                     x'                                                      x'y'
                                                            D

                                       min                            M
                                                                R                                                       ave
                                                                            x'y'                                                                       x'
                                                           C                                                                       C
                                O            B                          A           x'                      O                                     x'y'
                                                  ave                                                                                 R
                                                                                                                                              N

                                                            E
                                                     max                                                                   x'


                                Fig. 7.7 Circular relationship of                                           Fig. 7.8 Equivalent formation of stress
                                transformed stresses.                                                       transformation circle.


                 The two points A and B where the circle of Fig. 7.7 intersects
            the horizontal axis are of special interest: Point A corresponds to the
            maximum value of the normal stress sx9, while point B corresponds
bee80288_ch07_436-511.indd Page 444 10/30/10 1:37:19 AM user-f499                   /Users/user-f499/Desktop/Temp Work/Don't Delete Job/MHDQ251:Beer:201/ch07




       444      Transformations of Stress and Strain           to its minimum value. Besides, both points correspond to a zero
                                                               value of the shearing stress tx9y9. Thus, the values up of the parameter
                                                               u which correspond to points A and B can be obtained by setting
                                                               tx9y9 5 0 in Eq. (7.6). We write†

                                                                                                                   2txy
                                                                                              tan 2up 5                                        (7.12)
                                                                                                               sx 2 sy


                                                               This equation defines two values 2up that are 1808 apart, and thus
                                                               two values up that are 908 apart. Either of these values can be used
                                                               to determine the orientation of the corresponding element (Fig. 7.9).

                                                                                              y'           y


                                                                                              min
                                                                                                                  p
                                                                                                                       max         x'

                                                                                                                            p
                                                                                                       Q                           x
                                                                                      max




                                                                                                           min
                                                                                      Fig. 7.9     Principal stresses.


                                                               The planes containing the faces of the element obtained in this way
                                                               are called the principal planes of stress at point Q, and the corre-
                                                               sponding values smax and smin of the normal stress exerted on these
                                                               planes are called the principal stresses at Q. Since the two values up
                                                               defined by Eq. (7.12) were obtained by setting tx9y9 5 0 in Eq. (7.6),
                                                               it is clear that no shearing stress is exerted on the principal planes.
                                                                      We observe from Fig. 7.7 that
                                                                             s max 5 s ave 1 R             and             s min 5 s ave 2 R   (7.13)
                                                               Substituting for save and R from Eq. (7.10), we write


                                                                                             sx 1 sy                sx 2 sy 2
                                                                             s max, min 5                  6           a   b 1 t2xy            (7.14)
                                                                                                   2              B    2

                                                               Unless it is possible to tell by inspection which of the two principal
                                                               planes is subjected to smax and which is subjected to smin, it is neces-
                                                               sary to substitute one of the values up into Eq. (7.5) in order to
                                                               determine which of the two corresponds to the maximum value of
                                                               the normal stress.
                                                                     Referring again to the circle of Fig. 7.7, we note that the points
                                                               D and E located on the vertical diameter of the circle correspond to

                                                               †This relation can also be obtained by differentiating sx9 in Eq. (7.5) and setting the
                                                               derivative equal to zero: dsx9ydu 5 0.
bee80288_ch07_436-511.indd Page 445 11/17/10 11:10:26 PM user-f499                  /Users/user-f499/Desktop/Temp Work/Don't Delete Job/MHDQ251:Beer:201/ch07




            the largest numerical value of the shearing stress tx9y9. Since the abscissa                                7.3 Principal Stresses; Maximum
                                                                                                                                          Shearing Stress
                                                                                                                                                            445
            of points D and E is save 5 (sx 1 sy)y2, the values us of the param-
            eter u corresponding to these points are obtained by setting sx9 5
            (sx 1 sy)y2 in Eq. (7.5). It follows that the sum of the last two terms
            in that equation must be zero. Thus, for u 5 us, we write†
                                  sx 2 sy
                                              cos 2us 1 txy sin 2us 5 0
                                      2
                                                                                                                    y            y'
            or
                                                           sx 2 sy                                                          '
                                          tan 2us 5 2                                        (7.15)     '                 s
                                                              2txy
                                                                                                                              max
                                                                                                                    Q                            x
            This equation defines two values 2us that are 1808 apart, and thus                          max                     s
            two values us that are 908 apart. Either of these values can be used
                                                                                                                               '
            to determine the orientation of the element corresponding to the
                                                                                                                                            x'
            maximum shearing stress (Fig. 7.10). Observing from Fig. 7.7 that                                  '
            the maximum value of the shearing stress is equal to the radius R of                        Fig. 7.10       Maximum shearing
            the circle, and recalling the second of Eqs. (7.10), we write                               stress.


                                                 sx 2 sy 2
                                     tmax 5        a    b 1 t2xy                             (7.16)
                                               B    2

            As observed earlier, the normal stress corresponding to the condition
            of maximum shearing stress is
                                                           sx 1 sy
                                          s¿ 5 s ave 5                                       (7.17)
                                                                2

                   Comparing Eqs. (7.12) and (7.15), we note that tan 2us is
            the negative reciprocal of tan 2up. This means that the angles 2us
            and 2up are 908 apart and, therefore, that the angles us and up
            are 458 apart. We thus conclude that the planes of maximum shear-
            ing stress are at 458 to the principal planes. This confirms the
            results obtained earlier in Sec. 1.12 in the case of a centric axial
            loading (Fig. 1.38) and in Sec. 3.4 in the case of a torsional loading
            (Fig. 3.19.)
                   We should be aware that our analysis of the transformation of
            plane stress has been limited to rotations in the plane of stress. If
            the cubic element of Fig. 7.5 is rotated about an axis other than the
            z axis, its faces may be subjected to shearing stresses larger than the
            stress defined by Eq. (7.16). As you will see in Sec. 7.5, this occurs
            when the principal stresses defined by Eq. (7.14) have the same sign,
            i.e., when they are either both tensile or both compressive. In such
            cases, the value given by Eq. (7.16) is referred to as the maximum
            in-plane shearing stress.


            †This relation may also be obtained by differentiating tx9y9 in Eq. (7.6) and setting the
            derivative equal to zero: dtx9y9ydu 5 0.
bee80288_ch07_436-511.indd Page 446 10/30/10 1:37:25 AM user-f499                              /Users/user-f499/Desktop/Temp Work/Don't Delete Job/MHDQ251:Beer:201/ch07




## 7.4 MOHR'S CIRCLE FOR PLANE STRESS (pp. 452-461) + EXAMPLE 7.02/7.03 + SP 7.1/7.2/7.3
                                         EXAMPLE 7.01                    For the state of plane stress shown in Fig. 7.11, determine (a) the prin-
                                                                         cipal planes, (b) the principal stresses, (c) the maximum shearing stress
                                                                         and the corresponding normal stress.
                                                10 MPa                         (a) Principal Planes. Following the usual sign convention, we
                                                                         write the stress components as
                                                          40 MPa                s x 5 150 MPa            s y 5 210 MPa              txy 5 140 MPa

                                                             50 MPa      Substituting into Eq. (7.12), we have

                                                                                                          2txy             211402      80
                                                                                          tan 2up 5                  5                5
                                                                                                        sx 2 sy          50 2 12102    60
                                                                                    2up 5 53.1°           and           180° 1 53.1° 5 233.1°
                                    Fig. 7.11
                                                                                     up 5 26.6°           and           116.6°

                                                                               (b) Principal Stresses.            Formula (7.14) yields
                       min  30 MPa
                                                                                                       sx 1 sy             sx 2 sy 2
                                              B     max  70 MPa                       s max, min 5                6      a      b 1 t2xy
                                                                                                          2              B    2
                                A                       p  26.6                               5 20 6 2 1302 2 1 1402 2
                                                                     x
                                                                                           s max 5 20 1 50 5 70 MPa
                                                    C
                                                                                           s min 5 20 2 50 5 230 MPa

                                                                         The principal planes and principal stresses are sketched in Fig. 7.12. Mak-
                       Fig. 7.12                                         ing u 5 26.68 in Eq. (7.5), we check that the normal stress exerted on
                                                                         face BC of the element is the maximum stress:

                                                                                     50 2 10    50 1 10
                                                                               s x¿ 5        1           cos 53.1° 1 40 sin 53.1°
                    min                                                                2           2
                                                   p  26.6                      5 20 1 30 cos 53.1° 1 40 sin 53.1° 5 70 MPa 5 s max
                                    B
                                           max                                (c) Maximum Shearing Stress.                Formula (7.16) yields
                   A        45
                   max
                                          C                                               sx 2 sy 2
                                                                               tmax 5      a     b 1 t2xy 5 2 1302 2 1 1402 2 5 50 MPa
                                                                                        B    2
                           '             s  p  45  18.4
                                                                                Since smax and smin have opposite signs, the value obtained for tmax
                   Fig. 7.13                                             actually represents the maximum value of the shearing stress at the point
                                                                         considered. The orientation of the planes of maximum shearing stress and
                                                                         the sense of the shearing stresses are best determined by passing a section
                                                                         along the diagonal plane AC of the element of Fig. 7.12. Since the faces
                                     '  20 MPa                         AB and BC of the element are contained in the principal planes, the
                                                                         diagonal plane AC must be one of the planes of maximum shearing stress
                                                                         (Fig. 7.13). Furthermore, the equilibrium conditions for the prismatic
                                           max  50 MPa                 element ABC require that the shearing stress exerted on AC be directed
                                                            x            as shown. The cubic element corresponding to the maximum shearing
                                                        p  18.4      stress is shown in Fig. 7.14. The normal stress on each of the four faces
                                                                         of the element is given by Eq. (7.17):
                                           '  20 MPa
                                                                                                        sx 1 sy           50 2 10
                                                                                        s¿ 5 s ave 5                  5           5 20 MPa
                  Fig. 7.14                                                                                   2              2


       446
bee80288_ch07_436-511.indd Page 447 11/18/10 7:33:25 PM user-f499                              /Users/user-f499/Desktop/Temp Work/Don't Delete Job/MHDQ251:Beer:201/ch07




                                y                                           SAMPLE PROBLEM 7.1
                                B                                           A single horizontal force P of magnitude 150 lb is applied to end D of lever
                                                     18 in.
                                                                            ABD. Knowing that portion AB of the lever has a diameter of 1.2 in., deter-
                       10 in.                                               mine (a) the normal and shearing stresses on an element located at point H
                                                                        D   and having sides parallel to the x and y axes, (b) the principal planes and the
                                                1.2 in.                     principal stresses at point H.
                     4 in.          H                          P
                                            A


                 z                                                          SOLUTION
                                                                        x
                                                                                Force-Couple System. We replace the force P by an equivalent force-
                                                                            couple system at the center C of the transverse section containing point H:
                                        y
                                                       P  150 lb
                                                                                         P 5 150 lb            T 5 1150 lb2 118 in.2 5 2.7 kip ? in.
                 T  2.7 kip · in.                                                                            Mx 5 1150 lb2 110 in.2 5 1.5 kip ? in.

                                            C
                                    H
                                                                                a. Stresses Sx, Sy, Txy at Point H. Using the sign convention shown
                                                       Mx  1.5 kip · in.   in Fig. 7.2, we determine the sense and the sign of each stress component
                                                                            by carefully examining the sketch of the force-couple system at point C:
                                                                                                     Mc    11.5 kip ? in.2 10.6 in.2
                                                                              sx 5 0     sy 5 1         51      1             4
                                                                                                                                           s y 5 18.84 ksi   b
                 z                                                  x                                 I         4 p 10.6 in.2

                                                                                                     Tc    12.7 kip ? in.2 10.6 in.2
                                                                                        txy 5 1         51      1             4
                                                                                                                                           txy 5 17.96 ksi   b
                                                                                                      J         2 p 10.6 in.2
                                                y
                                                                            We note that the shearing force P does not cause any shearing stress at
                                                     xy                    point H.
                                                               x
                                                                                 b. Principal Planes and Principal Stresses. Substituting the values of
                                                                            the stress components into Eq. (7.12), we determine the orientation of the
                                                                            principal planes:
                                                                                                       2txy          217.962
                                                                                       tan 2up 5                5             5 21.80
                                            y  8.84 ksi                                            sx 2 sy        0 2 8.84
                                                                                             2up 5 261.0°           and      180° 2 61.0° 5 1119°
                                                  xy  7.96 ksi
                                                                                                                       up 5 230.5°      and    159.5°        b
                                                              x  0        Substituting into Eq. (7.14), we determine the magnitudes of the principal
                                                                            stresses:
                                                                                             sx 1 sy            sx 2 sy 2
                                                                              s max, min 5               6      a      b 1 t2xy
                                                                                                 2            B    2
                                                                                             0 1 8.84       0 2 8.84 2
                                                  max  13.52 ksi                      5             6   a         b 1 17.962 2 5 14.42 6 9.10
                                                                                                2       B      2
                                                                                                                             s max 5 113.52 ksi b
                                                 a
                                H                                                                                               s min 5 24.68 ksi b
                                                      p  30.5
                                                                            Considering face ab of the element shown, we make up 5 230.58 in Eq. (7.5)
                                        b
                                                     min  4.68 ksi        and find sx9 5 24.68 ksi. We conclude that the principal stresses are as
                                                                            shown.

                                                                                                                                                             447
bee80288_ch07_436-511.indd Page 448 10/30/10 1:37:49 AM user-f499                         /Users/user-f499/Desktop/Temp Work/Don't Delete Job/MHDQ251:Beer:201/ch07




                                                                   PROBLEMS

                                                                           7.1 through 7.4 For the given state of stress, determine the normal
                                                                               and shearing stresses exerted on the oblique face of the shaded tri-
                                                                               angular element shown. Use a method of analysis based on the equi-
                                                                               librium of that element, as was done in the derivations of Sec. 7.2.

                  10 ksi                                      80 MPa                                                                               45 MPa

                                                                                                         5 ksi

                                                                       40 MPa                                    6 ksi                       75             27 MPa
            60
                                                             55                                 60

                            15 ksi                                                                                                                      18 MPa



       Fig. P7.1                              Fig. P7.2                              Fig. P7.3                                   Fig. P7.4


                                                                          7.5 through 7.8 For the given state of stress, determine (a) the
                                                                              principal planes, (b) the principal stresses.

                                                                           7.9 through 7.12 For the given state of stress, determine (a) the
                                                                               orientation of the planes of maximum in-plane shearing stress,
                                                                               (b) the maximum in-plane shearing stress, (c) the corresponding
                                                                               normal stress.

                      40 MPa                                       50 MPa                               12 ksi                                      12 ksi

                                  35 MPa                                                                                                                     5 ksi
                                     60 MPa                                 10 MPa                                   4 ksi                                      8 ksi


                                                                         15 MPa                                  15 ksi



       Fig. P7.5 and P7.9                            Fig. P7.6 and P7.10                   Fig. P7.7 and P7.11                      Fig. P7.8 and P7.12


                                                                         7.13 through 7.16 For the given state of stress, determine the nor-
                                                                              mal and shearing stresses after the element shown has been rotated
                                                                              through (a) 258 clockwise, (b) 108 counterclockwise.

                  8 ksi                                        90 MPa                                    12 ksi                                       80 MPa

                          5 ksi                                    30 MPa

                                                                        60 MPa                                           8 ksi


                                                                                                                 6 ksi                                       50 MPa



       Fig. P7.13                               Fig. P7.14                                 Fig. P7.15                                    Fig. P7.16

       448
bee80288_ch07_436-511.indd Page 449 11/19/10 2:56:13 PM user-f499           /Users/user-f499/Desktop/Temp Work/Don't Delete Job/MHDQ251:Beer:201/ch07




               7.17 and 7.18 The grain of a wooden member forms an angle of 158                                                  Problems
                                                                                                                                            449
                    with the vertical. For the state of stress shown, determine (a) the
                    in-plane shearing stress parallel to the grain, (b) the normal stress
                    perpendicular to the grain.


                                     1.6 MPa

                                                                          400 psi

                                             4 MPa
                                                                                                           P

                                          15⬚                             15⬚                 T                          1
                                                                                                                           in.
                                                                                                                         4


                       Fig. P7.17                            Fig. P7.18

                                                                                                                  Weld
               7.19 A steel pipe of 12-in. outer diameter is fabricated from 14-in.-thick                        22.5°
                    plate by welding along a helix that forms an angle of 22.58 with a
                    plane perpendicular to the axis of the pipe. Knowing that a 40-kip
                    axial force P and an 80-kip ? in. torque T, each directed as shown,
                    are applied to the pipe, determine s and t in directions, respec-
                    tively, normal and tangential to the weld.                                Fig. P7.19

               7.20 Two members of uniform cross section 50 3 80 mm are glued
                    together along plane a-a that forms an angle of 258 with the hori-
                    zontal. Knowing that the allowable stresses for the glued joint are
                    s 5 800 kPa and t 5 600 kPa, determine the largest centric load
                    P that can be applied.




                                                     a
                                                             a      25⬚

                                          50 mm




                                                         P
                                          Fig. P7.20


               7.21 Two steel plates of uniform cross section 10 3 80 mm are welded
                    together as shown. Knowing that centric 100-kN forces are applied         100 kN                             ␤
                    to the welded plates and that b 5 258, determine (a) the in-plane
                    shearing stress parallel to the weld, (b) the normal stress perpen-
                    dicular to the weld.
                                                                                                                    80 mm
               7.22 Two steel plates of uniform cross section 10 3 80 mm are welded
                    together as shown. Knowing that centric 100-kN forces are applied
                    to the welded plates and that the in-plane shearing stress parallel
                    to the weld is 30 MPa, determine (a) the angle b, (b) the corre-                                             100 kN
                    sponding normal stress perpendicular to the weld.                         Fig. P7.21 and P7.22
bee80288_ch07_436-511.indd Page 450 11/17/10 11:10:41 PM user-f499            /Users/user-f499/Desktop/Temp Work/Don't Delete Job/MHDQ251:Beer:201/ch07




      450     Transformations of Stress and Strain            7.23 A 400-lb vertical force is applied at D to a gear attached to the
                                                                   solid 1-in. diameter shaft AB. Determine the principal stresses and
                                                                   the maximum shearing stress at point H located as shown on top
                            6 in.                     C            of the shaft.
                                          B                   7.24 A mechanic uses a crowfoot wrench to loosen a bolt at E. Knowing
                                      H
                                                                   that the mechanic applies a vertical 24-lb force at A, determine the
                        A                                          principal stresses and the maximum shearing stress at point H
                              D                                    located as shown on top of the 34-in. diameter shaft.
               2 in.

                              400 lb                                                                           H
                Fig. P7.23




                                                                                    E                                  6 in.


                                                                                                                                   B

                                                                                24 lb

                                                                                    A                      10 in.



                                                                               Fig. P7.24

                                                              7.25 The steel pipe AB has a 102-mm outer diameter and a 6-mm wall
                                                                   thickness. Knowing that arm CD is rigidly attached to the pipe,
                                                                   determine the principal stresses and the maximum shearing stress
                                                                   at point K.

                                                                                                           y


                                                                                                6 mm               A               51 mm
                                                                                                       A
                                                                                                                       T
                                                                                    200 mm                                     D

                                                                            10 kN

                                                                                        C
                                                                                                                           150 mm
                                                                                                       H               K
                                              0.2 m
                             0.15 m                                                                B
                                          3 kN            H
                                                                                            z                                          x

                                                                            Fig. P7.25

                                                              7.26 The axle of an automobile is acted upon by the forces and couple
          350 N · m                                                shown. Knowing that the diameter of the solid axle is 32 mm,
                        3 kN
                                                                   determine (a) the principal planes and principal stresses at point
                                                                   H located on top of the axle, (b) the maximum shearing stress at
          Fig. P7.26                                               the same point.
bee80288_ch07_436-511.indd Page 451 10/30/10 1:38:45 AM user-f499                  /Users/user-f499/Desktop/Temp Work/Don't Delete Job/MHDQ251:Beer:201/ch07




                7.27 For the state of plane stress shown, determine (a) the largest value                                                 Problems
                                                                                                                                                     451
                     of txy for which the maximum in-plane shearing stress is equal to
                     or less than 12 ksi, (b) the corresponding principal stresses.
                                                          8 ksi
                                                                    xy

                                                                          10 ksi




                                           Fig. P7.27

                7.28 For the state of plane stress shown, determine the largest value of
                     sy for which the maximum in-plane shearing stress is equal to or
                     less than 75 MPa.
                                                        y

                                                                   20 MPa

                                                                          60 MPa




                                          Fig. P7.28

                7.29 Determine the range of values of sx for which the maximum in-
                     plane shearing stress is equal to or less than 10 ksi.
                                                             15 ksi

                                                                     8 ksi


                                                                             x




                                             Fig. P7.29

                7.30 For the state of plane stress shown, determine (a) the value of txy
                     for which the in-plane shearing stress parallel to the weld is zero,
                     (b) the corresponding principal stresses.
                                                         2 MPa

                                                                    xy



                                                             75          12 MPa




                                         Fig. P7.30
bee80288_ch07_436-511.indd Page 452 11/17/10 11:10:50 PM user-f499                                  /Users/user-f499/Desktop/Temp Work/Don't Delete Job/MHDQ251:Beer:201/ch07




      452         Transformations of Stress and Strain
                                                                              7.4     MOHR’S CIRCLE FOR PLANE STRESS
                                                                              The circle used in the preceding section to derive some of the basic
                                                                              formulas relating to the transformation of plane stress was first
                                                                              introduced by the German engineer Otto Mohr (1835–1918) and is
                                                 b                            known as Mohr’s circle for plane stress. As you will see presently,
                                                                              this circle can be used to obtain an alternative method for the solu-
                 y                                     min                   tion of the various problems considered in Secs. 7.2 and 7.3. This
                                                                          a   method is based on simple geometric considerations and does not
             y                          max                  max
                                                                              require the use of specialized formulas. While originally designed
                         xy                                                  for graphical solutions, it lends itself well to the use of a
                                        p                                    calculator.
                 O
                          x                 x          min                         Consider a square element of a material subjected to plane
                                                                              stress (Fig. 7.15a), and let sx, sy, and txy be the components of the
                                                                              stress exerted on the element. We plot a point X of coordinates sx
                                      (a)                                     and 2txy, and a point Y of coordinates sy and 1txy (Fig. 7.15b). If
                                                                              txy is positive, as assumed in Fig. 7.15a, point X is located below the
                                                                             s axis and point Y above, as shown in Fig. 7.15b. If txy is negative,
                                                                              X is located above the s axis and Y below. Joining X and Y by a
                                 max                                         straight line, we define the point C of intersection of line XY with
                                                                              the s axis and draw the circle of center C and diameter XY. Noting
                                                                              that the abscissa of C and the radius of the circle are respectively
                               Y(y ,xy)                                    equal to the quantities save and R defined by Eqs. (7.10), we con-
                     B                                   A                    clude that the circle obtained is Mohr’s circle for plane stress. Thus
                                                                      
         O                           C           2p           xy            the abscissas of points A and B where the circle intersects the s axis
                                                                              represent respectively the principal stresses smax and smin at the
                                                       X(x ,xy)            point considered.
                 min                                                                We also note that, since tan (XCA) 5 2txyy(sx 2 sy), the angle
                                         1
                                                                              XCA is equal in magnitude to one of the angles 2up that satisfy Eq.
                                         2 (x y)                           (7.12). Thus, the angle up that defines in Fig. 7.15a the orientation
                                      (b)                                     of the principal plane corresponding to point A in Fig. 7.15b can be
       Fig. 7.15         Mohr’s circle.                                       obtained by dividing in half the angle XCA measured on Mohr’s cir-
                                                                              cle. We further observe that if sx . sy and txy . 0, as in the case
                                                                              considered here, the rotation that brings CX into CA is counterclock-
                                                                              wise. But, in that case, the angle up obtained from Eq. (7.12) and
                                                                              defining the direction of the normal Oa to the principal plane is
                                                                              positive; thus, the rotation bringing Ox into Oa is also counterclock-
                                                                              wise. We conclude that the senses of rotation in both parts of Fig. 7.15
                                                                              are the same; if a counterclockwise rotation through 2up is required
                                                                              to bring CX into CA on Mohr’s circle, a counterclockwise rotation
                                                                              through up will bring Ox into Oa in Fig. 7.15a.†
                                                                                     Since Mohr’s circle is uniquely defined, the same circle can be
                                                                              obtained by considering the stress components sx9, sy9, and tx9y9, cor-
                                                                              responding to the x9 and y9 axes shown in Fig. 7.16a. The point X9 of
                                                                              coordinates sx9 and 2tx9y9, and the point Y9 of coordinates sy9 and
                                                                              1tx9y9, are therefore located on Mohr’s circle, and the angle X9CA in
                                                                              Fig. 7.16b must be equal to twice the angle x9Oa in Fig. 7.16a. Since,
                                                                              as noted before, the angle XCA is twice the angle xOa, it follows that

                                                                              †This is due to the fact that we are using the circle of Fig 7.8 rather than the circle of
                                                                              Fig. 7.7 as Mohr’s circle.
bee80288_ch07_436-511.indd Page 453 10/30/10 1:38:56 AM user-f499                                                  /Users/user-f499/Desktop/Temp Work/Don't Delete Job/MHDQ251:Beer:201/ch07




              the angle XCX9 in Fig. 7.16b is twice the angle xOx9 in Fig. 7.16a. Thus                                                                       7.4 Mohr’s Circle for Plane Stress
                                                                                                                                                                                                  453
              the diameter X9Y9 defining the normal and shearing stresses sx9, sy9,
              and tx9y9 can be obtained by rotating the diameter XY through an angle
              equal to twice the angle u formed by the x9and x axes in Fig. 7.16a.
              We note that the rotation that brings the diameter XY into the diameter
              X9Y9 in Fig. 7.16b has the same sense as the rotation that brings the
              xy axes into the x9y9 axes in Fig. 7.16a.


                                                           b                                             


                     y
                                                                 min                                                                      Y'(y', x'y')
                                                                                          a

                   y                                                        max                                      Y
                             xy

                    O                                                                                                                                           
                              x                   x                                                 O             B                C                    A
                                                                            y'
                                                               y'                                                                         2        X


                                                                     x'y'                                                        X'(x' , x'y')


                                                                 x'
                                           (a)                                      x'                                               (b)
              Fig. 7.16


                    The property we have just indicated can be used to verify the
              fact that the planes of maximum shearing stress are at 458 to the
              principal planes. Indeed, we recall that points D and E on Mohr’s
              circle correspond to the planes of maximum shearing stress, while A
              and B correspond to the principal planes (Fig. 7.17b). Since the
              diameters AB and DE of Mohr’s circle are at 908 to each other, it
              follows that the faces of the corresponding elements are at 458 to
              each other (Fig. 7.17a).

                                                       d                 
                    e
                                              '
                               '
                                                   max                            '  ave
                                                                                                     D
                    b
                                                                                                                           max
                                                                                                             90
                   min                    45
                                                           a         O            B            C                       A             
                         O          max


                                                                                                   E
                                    (a)                                                        (b)
                 Fig. 7.17
bee80288_ch07_436-511.indd Page 454 10/30/10 1:39:01 AM user-f499                                         /Users/user-f499/Desktop/Temp Work/Don't Delete Job/MHDQ251:Beer:201/ch07




       454      Transformations of Stress and Strain                                    The construction of Mohr’s circle for plane stress is greatly simpli-
                                                                                 fied if we consider separately each face of the element used to define
                                                                                 the stress components. From Figs. 7.15 and 7.16 we observe that, when
                                                                                 the shearing stress exerted on a given face tends to rotate the element
                                                                                 clockwise, the point on Mohr’s circle corresponding to that face is
                                                                                 located above the s axis. When the shearing stress on a given face tends
                                                                                 to rotate the element counterclockwise, the point corresponding to that
                                                                                 face is located below the s axis (Fig. 7.18).† As far as the normal
                                                                                 stresses are concerned, the usual convention holds, i.e., a tensile stress
                                                                                 is considered as positive and is plotted to the right, while a compressive
                                                                                 stress is considered as negative and is plotted to the left.

                                                                                                                                                   
                                                                                                                                         

                                                                                              
                                                                                                                                                                     



                                                                                          (a) Clockwise           Above            (b) Counterclockwise         Below

                                                                                    Fig. 7.18     Convention for plotting shearing stress on Mohr’s circle.




                                             EXAMPLE 7.02                        For the state of plane stress already considered in Example 7.01,
                                                                                 (a) construct Mohr’s circle, (b) determine the principal stresses,
                                                 y
                                                                                 (c) determine the maximum shearing stress and the corresponding normal
                                                                                 stress.

                                     10 MPa
                                                           40 MPa                       (a) Construction of Mohr’s Circle. We note from Fig. 7.19a that
                                                                                 the normal stress exerted on the face oriented toward the x axis is
                                             O                               x   tensile (positive) and that the shearing stress exerted on that face tends
                                                               50 MPa
                            (MPa)                                               to rotate the element counterclockwise. Point X of Mohr’s circle, there-
                                                                                 fore, will be plotted to the right of the vertical axis and below the hori-
                                                 (a)                             zontal axis (Fig. 7.19b). A similar inspection of the normal stress and
                      10                                                         shearing stress exerted on the upper face of the element shows that
                           Y                                                     point Y should be plotted to the left of the vertical axis and above the
                                                                                 horizontal axis. Drawing the line XY, we obtain the center C of Mohr’s
             40                                                                  circle; its abscissa is
                           G            C              F         A      (MPa)
                  B            O
                                                                                                              sx 1 sy         50 1 12102
                                                                                                  s ave 5                 5                5 20 MPa
                                   20                             40
                                                                                                                  2               2
                                             R
                                                                                 Since the sides of the shaded triangle are
                                                           X

                                        50                                                 CF 5 50 2 20 5 30 MPa                   and         FX 5 40 MPa

                                                                                the radius of the circle is
                                        (b)
             Fig. 7.19                                                                              R 5 CX 5 2 1302 2 1 1402 2 5 50 MPa


                                                                                 †The following jingle is helpful in remembering this convention. “In the kitchen, the clock
                                                                                 is above, and the counter is below.”
bee80288_ch07_436-511.indd Page 455 10/30/10 1:39:06 AM user-f499                         /Users/user-f499/Desktop/Temp Work/Don't Delete Job/MHDQ251:Beer:201/ch07




                      (b) Principal Planes and Principal Stresses.                        The principal
                stresses are

                                 smax 5 OA 5 OC 1 CA 5 20 1 50 5 70 MPa

                                 smin 5 OB 5 OC 2 BC 5 20 2 50 5 230 MPa

                Recalling that the angle ACX represents 2up (Fig. 7.19b), we write


                                                                      FX   40
                                                     tan 2 up 5          5
                                                                      CF   30
                                                 2 up 5 53.1°          up 5 26.6°


                Since the rotation which brings CX into CA in Fig. 7.20b is counterclock-
                wise, the rotation that brings Ox into the axis Oa corresponding to smax
                in Fig. 7.20a is also counterclockwise.


                      (c) Maximum Shearing Stress. Since a further rotation of 908
                counterclockwise brings CA into CD in Fig. 7.20b, a further rotation of
                458 counterclockwise will bring the axis Oa into the axis Od corresponding
                to the maximum shearing stress in Fig. 7.20a. We note from Fig. 7.20b
                that tmax 5 R 5 50 MPa and that the corresponding normal stress is s9 5
                save 5 20 MPa. Since point D is located above the s axis in Fig. 7.20b,
                the shearing stresses exerted on the faces perpendicular to Od in Fig. 7.20a
                must be directed so that they will tend to rotate the element clockwise.




                                                     d


                            '  20 MPa           '  20 MPa                               (MPa)
                       e                                                                              '  ave  20
                                                     max  50 MPa
                                                                                                         D
                                                                                            Y

                                                 b                                                                       max 50
                                                                                                               90
                             y                                            a           B                                  A
                                                                                                O    C                        (MPa)
                                                                max  70 MPa                                            2p  53.1°
                                     45
                                                          min  30 MPa                                              X
                                            p
                             O                                                                       E R  50
                                                                  x
                                                                                                     max 70
                                                                                    min   30

                                                                                                
                                          (a)                                                            (b)
                    Fig. 7.20


                                                                                                                                                            455
bee80288_ch07_436-511.indd Page 456 10/30/10 1:39:08 AM user-f499                        /Users/user-f499/Desktop/Temp Work/Don't Delete Job/MHDQ251:Beer:201/ch07




       456      Transformations of Stress and Strain                       Mohr’s circle provides a convenient way of checking the results
                                                                      obtained earlier for stresses under a centric axial loading (Sec. 1.12)
                                                                      and under a torsional loading (Sec. 3.4). In the first case (Fig. 7.21a),
                                                                      we have sx 5 PyA, sy 5 0, and txy 5 0. The corresponding points
                                                                      X and Y define a circle of radius R 5 Py2A that passes through the


                                                                                          
                                                            y                                                                           e                            d
                                                                                                    D


                                          P'                                      P                        R                   P'                          '             P
                                                                                         Y                             X
                                                                      x     x                     C                                                      max



                                                                                                    E
                                                                                                 x  P/A

                                                            (a)                                     (b)                                              (c)
                                          Fig. 7.21     Mohr’s circle for centric axial loading.



                                                                      origin of coordinates (Fig. 7.21b). Points D and E yield the orienta-
                                                                      tion of the planes of maximum shearing stress (Fig. 7.21c), as well
                                                                      as the values of tmax and of the corresponding normal stresses s9:
                                                                                                                                        P
                                                                                                  tmax 5 s¿ 5 R 5                                                    (7.18)
                                                                                                                                       2A
                                                                           In the case of torsion (Fig. 7.22a), we have sx 5 sy 5 0 and
                                                                      txy 5 tmax 5 TcyJ. Points X and Y, therefore, are located on the t axis,


                                                                                                           
                                                                                                                                                                          a
                                                                                                                                                 b
                                                                  y                                            Y

                                                                                                                           max  Tc
                                                                           max                                    R              J
                                                                                                                                                                  max
                                                                              x              B         C                   A        
                                                                                  T                                                                                       T
                                                   T'                                                                                       T'
                                                                                                                                                                   min
                                                                                                               X

                                                                      (a)                                      (b)                                         (c)
                                                   Fig. 7.22      Mohr’s circle for torsional loading.



                                                                      and Mohr’s circle is a circle of radius R 5 TcyJ centered at the origin
                                                                      (Fig. 7.22b). Points A and B define the principal planes (Fig. 7.22c)
                                                                      and the principal stresses:
                                                                                                                                            Tc
                                                                                                 smax, min 5 6 R 5 6                                                 (7.19)
                                                                                                                                             J
bee80288_ch07_436-511.indd Page 457 10/30/10 1:39:11 AM user-f499                                          /Users/user-f499/Desktop/Temp Work/Don't Delete Job/MHDQ251:Beer:201/ch07




                                        y
                                                                                           SAMPLE PROBLEM 7.2
                                                60 MPa
                                                                                           For the state of plane stress shown, determine (a) the principal planes and
                                                      100 MPa                              the principal stresses, (b) the stress components exerted on the element
                                                                             x
                                                                                           obtained by rotating the given element counterclockwise through 308.
                                                     48 MPa



                          (MPa)
                                                                                           SOLUTION
                               ave  80 MPa
                                                                                           Construction of Mohr’s Circle. We note that on a face perpendicular
                                                             X(100, 48)
                                                                                      to the x axis, the normal stress is tensile and the shearing stress tends to rotate
                                                         R
                                                                                      the element clockwise; thus, we plot X at a point 100 units to the right of
                                                                 2 p                 the vertical axis and 48 units above the horizontal axis. In a similar fashion, we
                          O         B                C                      A  (MPa) examine the stress components on the upper face and plot point Y(60, 248).
                                                             F                        Joining points X and Y by a straight line, we define the center C of Mohr’s
                                                                             m 
                  min 
                                                                             52 MPa   circle. The abscissa of C, which represents save, and the radius R of the circle
                 28 MPa                                                               can be measured directly or calculated as follows:
                                   Y(60, 48)
                                                                                                      s ave 5 OC 5 12 1s x 1 s y 2 5 12 1100 1 602 5 80 MPa
                                     max  132 MPa
                                                                                                     R 5 2 1CF2 2 1 1FX2 2 5 2 1202 2 1 1482 2 5 52 MPa


                                                                                               a. Principal Planes and Principal Stresses. We rotate the diameter
                         O                                                             x XY clockwise through 2up until it coincides with the diameter AB. We have
                                             p  33.7
                                                               min  28 MPa                                      XF   48
                                                                                                      tan 2up 5      5    5 2.4         2up 5 67.4° i       up 5 33.7° i     b
                                                                                                                  CF   20
                                                                  max  132 MPa           The principal stresses are represented by the abscissas of points A and B:
                                                                                                     s max 5 OA 5 OC 1 CA 5 80 1 52                 s max 5 1132 MPa         b
                                                                             a
                                                                                                     s min 5 OB 5 OC 2 BC 5 80 2 52                 s min 5 1 28 MPa         b
                                                       180  60  67.4
                     (MPa)                            52.6                              Since the rotation that brings XY into AB is clockwise, the rotation that
                                                                                           brings Ox into the axis Oa corresponding to smax is also clockwise; we obtain
                              x'           X'       X
                                                                                           the orientation shown for the principal planes.
                                            2  60
                                                                        2 p  67.4
                 x'y'
                             O B                                                  (MPa)       b. Stress Components on Element Rotated 308 l. Points X9 and Y9
                                        K        C               L      A                  on Mohr’s circle that correspond to the stress components on the rotated
                                                                                           element are obtained by rotating X Y counterclockwise through 2u 5 608.
                                                                                           We find
                                                                 Y'
                                            Y
                                            y'                                              f 5 180° 2 60° 2 67.4°                          f 5 52.6°                       b
                                                                                            s x¿ 5 OK 5 OC 2 KC 5 80 2 52 cos 52.6° s x¿ 5 1 48.4 MPa                        b
                                        y'  111.6 MPa                          x'
                                                                                            s y¿ 5 OL 5 OC 1 CL 5 80 1 52 cos 52.6° s y¿ 5 1111.6 MPa                        b
                                                                  x'  48.4 MPa           tx¿y¿ 5 K X¿ 5 52 sin 52.6°              tx¿y¿ 5  41.3 MPa                        b

                                                             x'y'  41.3 MPa              Since X9 is located above the horizontal axis, the shearing stress on the face
                                                                                           perpendicular to O x9 tends to rotate the element clockwise.
                                              30
                         O                                                             x




                                                                                                                                                                             457
bee80288_ch07_436-511.indd Page 458 10/30/10 1:39:23 AM user-f499                                                  /Users/user-f499/Desktop/Temp Work/Don't Delete Job/MHDQ251:Beer:201/ch07




                                    y                                                       SAMPLE PROBLEM 7.3
                                                                                            A state of plane stress consists of a tensile stress s0 5 8 ksi exerted on verti-
                           0                                                               cal surfaces and of unknown shearing stresses. Determine (a) the magnitude
                    0                            0  8 ksi                                of the shearing stress t0 for which the largest normal stress is 10 ksi, (b) the
                                   O                                        x               corresponding maximum shearing stress.
                                               0




                          (ksi)                                                            SOLUTION
                                         max  10 ksi                                           Construction of Mohr’s Circle. We assume that the shearing stresses
                                                                                            act in the senses shown. Thus, the shearing stress t0 on a face perpendicular
           min                           8 ksi
                                 ave                                                      to the x axis tends to rotate the element clockwise and we plot the point X
              2 ksi                                                                         of coordinates 8 ksi and t0 above the horizontal axis. Considering a horizontal
                                   4 ksi            4 ksi
                                                                                            face of the element, we observe that sy 5 0 and that t0 tends to rotate the
                                           D
                                                                                            element counterclockwise; thus, we plot point Y at a distance t0 below O.
                                                                  X
                                                                                                  We note that the abscissa of the center C of Mohr’s circle is
                                                       R
                                                2 s                          max
                                                                       0                                      s ave 5 12 1s x 1 s y 2 5 12 18 1 02 5 4 ksi
                   B                                   2 p
                          O                C
                                                                                            The radius R of the circle is determined by observing that the maximum
                                                              F       A      (ksi)         normal stress, smax 5 10 ksi, is represented by the abscissa of point A
              0
                                                                                            and writing
                          Y                                                                                        s max 5 s ave 1 R
                                            E                                                                     10 ksi 5 4 ksi 1 R         R 5 6 ksi

                                                                                                a. Shearing Stress t0. Considering the right triangle CFX, we find
                                                        ave  4 ksi
                                                                                    d
                                                                                                           CF   CF      4 ksi
                               s 20.9                                                        cos 2 up 5    5     5            2 up 5 48.2° i                up 5 24.1° i
                                                                                                           CX    R      6 ksi
               0                                                 max  6 ksi                        t0 5 FX 5 R sin 2 up 5 16 ksi2 sin 48.2°                t0 5 4.47 ksi   b
        0
                    O                                                                   x
                                                              min  2 ksi                       b. Maximum Shearing Stress. The coordinates of point D of Mohr’s
                                                                                            circle represent the maximum shearing stress and the corresponding normal
                            p 24.1                              max  10 ksi            stress.
        (a)
                                                                                a
                                                                                                                       tmax 5 R 5 6 ksi                    tmax 5 6 ksi       b
                                                                                               2 us 5 90° 2 2 up 5 90° 2 48.2° 5 41.8° l              ux 5 20.9° l

                                           min  2 ksi                                     The maximum shearing stress is exerted on an element that is oriented as
                                                                                            shown in Fig. a. (The element upon which the principal stresses are exerted
                                                                                            is also shown.)
                                                                  max  10 ksi
                              0
        0                                     24.1                                             Note. If our original assumption regarding the sense of t 0 was
                    O                                                                   x
                                               20.9                                        reversed, we would obtain the same circle and the same answers, but the
                                                                                            orientation of the elements would be as shown in Fig. b.
                                                                  max  6 ksi

        (b)
                                                         ave  4 ksi



       458
bee80288_ch07_436-511.indd Page 459 10/30/10 1:39:34 AM user-f499      /Users/user-f499/Desktop/Temp Work/Don't Delete Job/MHDQ251:Beer:201/ch07




                                                                    PROBLEMS

                 7.31 Solve Probs. 7.5 and 7.9, using Mohr’s circle.

                7.32 Solve Probs. 7.7 and 7.11, using Mohr’s circle.

                7.33 Solve Prob. 7.10, using Mohr’s circle.

                7.34 Solve Prob. 7.12, using Mohr’s circle.

                7.35 Solve Prob. 7.13, using Mohr’s circle.

                7.36 Solve Prob. 7.14, using Mohr’s circle.

                7.37 Solve Prob. 7.15, using Mohr’s circle.

## 7.9 THIN-WALLED PRESSURE VESSELS (pp. 478-485) + SP 7.4/7.5
                                                                                principal planes and principal stresses, (b) the maximum shearing stress.
                                                                                      (a) Principal Planes and Principal Stresses. We construct
                                               y
                                                                                Mohr’s circle for the transformation of stress in the xy plane (Fig. 7.33).
                                                                                Point X is plotted 6 units to the right of the t axis and 3 units above the
                                 3.5 ksi                                        s axis (since the corresponding shearing stress tends to rotate the element
                                                                                clockwise). Point Y is plotted 3.5 units to the right of the t axis and 3
                                                        3 ksi                   units below the s axis. Drawing the line XY, we obtain the center C of
                                                        6 ksi
                                                                                Mohr’s circle for the xy plane; its abscissa is
                                       Q
                                                                            x                             sx 1 sy     6 1 3.5
                                                                                                   save 5          5            5 4.75 ksi
                                                                                                              2           2
                     z                                                          Since the sides of the right triangle CFX are CF 5 6 2 4.75 5 1.25 ksi
                                                                                and FX 5 3 ksi, the radius of the circle is
                     Fig. 7.32                                                                    R 5 CX 5 211.252 2 1 132 2 5 3.25 ksi
                                                                               The principal stresses in the plane of stress are
                                                                                             sa 5 OA 5 OC 1 CA 5 4.75 1 3.25 5 8.00 ksi
                                       6 ksi
                                                        X                                    sb 5 OB 5 OC 2 BC 5 4.75 2 3.25 5 1.50 ksi
                                                                                      Since the faces of the element that are perpendicular to the z axis are
                                                                    3 ksi
                                                C                               free of stress, these faces define one of the principal planes, and the corre-
                         O       B                  F           A              sponding principal stress is sz 5 0. The other two principal planes are
                                                                                defined by points A and B on Mohr’s circle. The angle up through which the
                                                                                element should be rotated about the z axis to bring its faces to coincide with
                                           Y                                    these planes (Fig. 7.34) is half the angle ACX. We have
                                 3.5 ksi                                                                               FX      3
                             
                                                                                                               tan 2up 5   5
                                                                                                                       CF    1.25
                      Fig. 7.33                                                                          2up 5 67.4° i    up 5 33.7° i

                                                                                                                                b


                                                                                                  8.00 ksi                  1.50 ksi


                                                                                                                                        x

                                                                                                                                       p

                                                                                                                       8.00 ksi
                                                                                                   z         1.50 ksi                   a
                                               D'                                                Fig. 7.34

                                                                     max              (b) Maximum Shearing Stress. We now draw the circles of diame-
                                                                                ter OB and OA, which correspond respectively to rotations of the element
                                                                                about the a and b axes (Fig. 7.35). We note that the maximum shearing
                         O           B                          A           
                                                                                stress is equal to the radius of the circle of diameter OA. We thus have
                                                                                                       tmax 5 12 sa 5 12 18.00 ksi2 5 4.00 ksi
                                                                                Since points D9 and E9, which define the planes of maximum shearing
                                          E'
                                     a  8.00 ksi
                                                                                stress, are located at the ends of the vertical diameter of the circle cor-
                                                                                responding to a rotation about the b axis, the faces of the element of Fig.
                                                                                7.34 can be brought to coincide with the planes of maximum shearing
                      Fig. 7.35                                                 stress through a rotation of 458 about the b axis.

       466
bee80288_ch07_436-511.indd Page 467 10/30/10 1:40:25 AM user-f499            /Users/user-f499/Desktop/Temp Work/Don't Delete Job/MHDQ251:Beer:201/ch07




              *7.7      YIELD CRITERIA FOR DUCTILE MATERIALS UNDER                                       7.7 Yield Criteria for Ductile Materials
                                                                                                                              under Plane Stress
                                                                                                                                                    467
                        PLANE STRESS
              Structural elements and machine components made of a ductile
              material are usually designed so that the material will not yield under
              the expected loading conditions. When the element or component is
              under uniaxial stress (Fig. 7.36), the value of the normal stress sx
              that will cause the material to yield can be obtained readily from a
              tensile test conducted on a specimen of the same material, since the
              test specimen and the structural element or machine component are
              in the same state of stress. Thus, regardless of the actual mechanism
              that causes the material to yield, we can state that the element or
              component will be safe as long as sx , sY, where sY is the yield
              strength of the test specimen.

                                 P'                                      P



                                                x                  x

                                 Fig. 7.36 Structural element under
                                 uniaxial stress.

                     On the other hand, when a structural element or machine com-                                                        P
              ponent is in a state of plane stress (Fig. 7.37a), it is found convenient
              to use one of the methods developed earlier to determine the principal
              stresses sa and sb at any given point (Fig. 7.37b). The material can
              then be regarded as being in a state of biaxial stress at that point. Since
              this state is different from the state of uniaxial stress found in a speci-
              men subjected to a tensile test, it is clearly not possible to predict
              directly from such a test whether or not the structural element or
              machine component under investigation will fail. Some criterion regard-                               (a)
              ing the actual mechanism of failure of the material must first be estab-
              lished, which will make it possible to compare the effects of both states                                                  P
              of stress on the material. The purpose of this section is to present the
              two yield criteria most frequently used for ductile materials.

              Maximum-Shearing-Stress Criterion. This criterion is based on
                                                                                                                           a
              the observation that yield in ductile materials is caused by slippage
                                                                                                                 b
              of the material along oblique surfaces and is due primarily to shear-
              ing stresses (cf. Sec. 2.3). According to this criterion, a given struc-
              tural component is safe as long as the maximum value tmax of the
                                                                                                                    (b)
              shearing stress in that component remains smaller than the corre-
              sponding value of the shearing stress in a tensile-test specimen of                Fig. 7.37 Structural element in
                                                                                                 state of plane stress.
              the same material as the specimen starts to yield.
                     Recalling from Sec. 1.11 that the maximum value of the shear-
              ing stress under a centric axial load is equal to half the value of the
              corresponding normal, axial stress, we conclude that the maximum
              shearing stress in a tensile-test specimen is 12 sY as the specimen
              starts to yield. On the other hand, we saw in Sec. 7.6 that, for plane
              stress, the maximum value tmax of the shearing stress is equal to
              1
              2 0 smax 0 if the principal stresses are either both positive or both nega-
              tive, and to 12 0 smax 2 smin 0 if the maximum stress is positive and the
bee80288_ch07_436-511.indd Page 468 11/17/10 11:10:53 PM user-f499              /Users/user-f499/Desktop/Temp Work/Don't Delete Job/MHDQ251:Beer:201/ch07




      468     Transformations of Stress and Strain            minimum stress negative. Thus, if the principal stresses sa and sb
                                                              have the same sign, the maximum-shearing-stress criterion gives
                                    b
                                                                                      0 sa 0 , sY      0 sb 0 , sY                   (7.23)
                                 Y                          If the principal stresses sa and sb have opposite signs, the maximum-
                                                              shearing-stress criterion yields
                                                                                           0 sa 2 sb 0 , s Y                         (7.24)
                                                         a
                    Y           O                Y        The relations obtained have been represented graphically in Fig. 7.38.
                                                              Any given state of stress will be represented in that figure by a point
                                                              of coordinates sa and sb, where sa and sb are the two principal
                                        Y                   stresses. If this point falls within the area shown in the figure, the
                                                              structural component is safe. If it falls outside this area, the component
                  Fig. 7.38     Tresca’s hexagon.             will fail as a result of yield in the material. The hexagon associated
                                                              with the initiation of yield in the material is known as Tresca’s hexagon
                                                              after the French engineer Henri Edouard Tresca (1814–1885).

                                                              Maximum-Distortion-Energy Criterion. This criterion is based
                                                              on the determination of the distortion energy in a given material,
                                                              i.e., of the energy associated with changes in shape in that material
                                                              (as opposed to the energy associated with changes in volume in the
                                                              same material). According to this criterion, also known as the von
                                                              Mises criterion, after the German-American applied mathematician
                                                              Richard von Mises (1883–1953), a given structural component is safe
                                                              as long as the maximum value of the distortion energy per unit vol-
                                                              ume in that material remains smaller than the distortion energy per
                                                              unit volume required to cause yield in a tensile-test specimen of the
                                                              same material. As you will see in Sec. 11.6, the distortion energy per
                                                              unit volume in an isotropic material under plane stress is
                                                                                            1
                                                                                    ud 5      1s2a 2 sasb 1 s2b 2                    (7.25)
                                                                                           6G
                                                              where sa and sb are the principal stresses and G the modulus of
                                                              rigidity. In the particular case of a tensile-test specimen that is start-
                                                              ing to yield, we have sa 5 sY, sb 5 0, and 1ud 2 Y 5 s2Yy6G. Thus,
                                                              the maximum-distortion-energy criterion indicates that the structural
                                                              component is safe as long as ud , (ud)Y, or
                                                                                      s2a 2 sasb 1 s2b , s2Y                         (7.26)
                                                              i.e., as long as the point of coordinates sa and sb falls within the area
                                   b
                                                              shown in Fig. 7.39. This area is bounded by the ellipse of equation
                                Y                  A                                s2a 2 sasb 1 s2b 5 s2Y                         (7.27)
                           C
                                                              which intersects the coordinate axes at sa 5 6sY and sb 5 6sY.
                    Y
                                                              We can verify that the major axis of the ellipse bisects the first and
                                         O               a   third quadrants and extends from A (sa 5 sb 5 sY) to B (sa 5 sb 5
                                                   Y
                                                              2sY), while its minor axis extends from C (sa 5 2sb 5 20.577sY)
                                              D
                                                              to D (sa 5 2sb 5 0.577sY).
                                                                    The maximum-shearing-stress criterion and the maximum-
                      B                 Y
                                                              distortion-energy criterion are compared in Fig. 7.40. We note that
                                                              the ellipse passes through the vertices of the hexagon. Thus, for the
               Fig. 7.39 Von Mises criterion.                 states of stress represented by these six points, the two criteria give
bee80288_ch07_436-511.indd Page 469 10/30/10 1:40:34 AM user-f499          /Users/user-f499/Desktop/Temp Work/Don't Delete Job/MHDQ251:Beer:201/ch07




              the same results. For any other state of stress, the maximum-shearing-                  7.8 Fracture Criteria for Brittle Materials
                                                                                                                             under Plane Stress
                                                                                                                                                    469
              stress criterion is more conservative than the maximum-distortion-
              energy criterion, since the hexagon is located within the ellipse.                                    b
                    A state of stress of particular interest is that associated with yield
              in a torsion test. We recall from Fig. 7.22 of Sec. 7.4 that, for torsion,                          Y               A
              smin 5 2smax; thus, the corresponding points in Fig. 7.40 are located
              on the bisector of the second and fourth quadrants. It follows that yield                                0.5  Y         0.577  Y
              occurs in a torsion test when sa 5 2sb 5 60.5sY according to the                     Y
                                                                                                                                             a
              maximum-shearing-stress criterion, and when sa 5 2sb 5 60.577sY                                     O                 Y
              according to the maximum-distortion-energy criterion. But, recalling
              again Fig. 7.22, we note that sa and sb must be equal in magnitude
              to tmax, that is, to the value obtained from a torsion test for the yield                                 Y        Torsion
              strength tY of the material. Since the values of the yield strength sY in
              tension and of the yield strength tY in shear are given for various ductile      Fig. 7.40
              materials in Appendix B, we can compute the ratio tYysY for these
              materials and verify that the values obtained range from 0.55 to 0.60.
              Thus, the maximum-distortion-energy criterion appears somewhat
              more accurate than the maximum-shearing-stress criterion as far as
              predicting yield in torsion is concerned.

              *7.8      FRACTURE CRITERIA FOR BRITTLE MATERIALS
                        UNDER PLANE STRESS
              As we saw in Chap. 2, brittle materials are characterized by the fact
              that, when subjected to a tensile test, they fail suddenly through
              rupture—or fracture—without any prior yielding. When a structural
              element or machine component made of a brittle material is under
              uniaxial tensile stress, the value of the normal stress that causes it to
              fail is equal to the ultimate strength sU of the material as determined
              from a tensile test, since both the tensile-test specimen and the
              element or component under investigation are in the same state of
              stress. However, when a structural element or machine component
              is in a state of plane stress, it is found convenient to first determine
              the principal stresses sa and sb at any given point, and to use one of
              the criteria indicated in this section to predict whether or not the
              structural element or machine component will fail.

              Maximum-Normal-Stress Criterion. According to this criterion,
              a given structural component fails when the maximum normal stress
              in that component reaches the ultimate strength sU obtained from
              the tensile test of a specimen of the same material. Thus, the struc-
              tural component will be safe as long as the absolute values of the                             b
              principal stresses sa and sb are both less than sU:
                                          0 sa 0 , sU        0 sb 0 , sU            (7.28)                     U

              The maximum-normal-stress criterion can be expressed graphically
              as shown in Fig. 7.41. If the point obtained by plotting the values                U                     U       a
              sa and sb of the principal stresses falls within the square area shown
              in the figure, the structural component is safe. If it falls outside that                        U
              area, the component will fail.
                    The maximum-normal-stress criterion, also known as Coulomb’s
              criterion, after the French physicist Charles Augustin de Coulomb                Fig. 7.41     Coulomb’s criterion.
bee80288_ch07_436-511.indd Page 470 10/30/10 1:40:39 AM user-f499                          /Users/user-f499/Desktop/Temp Work/Don't Delete Job/MHDQ251:Beer:201/ch07




       470      Transformations of Stress and Strain                (1736–1806), suffers from an important shortcoming, since it is based
                                                                    on the assumption that the ultimate strength of the material is the
                                                                   same in tension and in compression. As we noted in Sec. 2.3, this is
                                                                    seldom the case, because of the presence of flaws in the material,
                                                                    such as microscopic cracks or cavities, which tend to weaken the
                                                          a        material in tension, while not appreciably affecting its resistance to
                                   a
                  UC b                         b      UT       compressive failure. Besides, this criterion makes no allowance for
                                         O
                                                                    effects other than those of the normal stresses on the failure mecha-
                                                                    nism of the material.†
                       (a)
                                         b                         Mohr’s Criterion. This criterion, suggested by the German engi-
                                                                    neer Otto Mohr, can be used to predict the effect of a given state
                                      UT
                                                                    of plane stress on a brittle material, when results of various types of
                                                                    tests are available for that material.
                      UC                                                  Let us first assume that a tensile test and a compressive test have
                                                        UT    a
                                                                    been conducted on a given material, and that the values sUT and sUC
                                                                    of the ultimate strength in tension and in compression have been
                                                                    determined for that material. The state of stress corresponding to the
                                                                    rupture of the tensile-test specimen can be represented on a Mohr-
                                                                    circle diagram by the circle intersecting the horizontal axis at O and
                                                 UC
                                                                    sUT (Fig. 7.43a). Similarly, the state of stress corresponding to the
                       (b)                                          failure of the compressive-test specimen can be represented by the
                 Fig. 7.43                                          circle intersecting the horizontal axis at O and sUC. Clearly, a state of
                                                                    stress represented by a circle entirely contained in either of these cir-
                                                                    cles will be safe. Thus, if both principal stresses are positive, the state
                                                                    of stress is safe as long as sa , sUT and sb , sUT; if both principal
                                                                    stresses are negative, the state of stress is safe as long as |sa| , |sUC|
                                                                    and |s b| , |s UC|. Plotting the point of coordinates s a and s b
                                                                    (Fig. 7.43b), we verify that the state of stress is safe as long as that
                                                                    point falls within one of the square areas shown in that figure.
                                                                           In order to analyze the cases when sa and sb have opposite signs,
                                                                    we now assume that a torsion test has been conducted on the material
                                                                    and that its ultimate strength in shear, tU, has been determined. Draw-
                                                                    ing the circle centered at O representing the state of stress correspond-
                                                                    ing to the failure of the torsion-test specimen (Fig. 7.44a), we observe
                                                                    that any state of stress represented by a circle entirely contained in
                                                                    that circle is also safe. Mohr’s criterion is a logical extension of this
                                                                    observation: According to Mohr’s criterion, a state of stress is safe if
                                                                    it is represented by a circle located entirely within the area bounded

                                                                    †Another failure criterion known as the maximum-normal-strain criterion, or Saint-
                                                                    Venant’s criterion, was widely used during the nineteenth century. According to this cri-
                                                                    terion, a given structural component is safe as long as the maximum value of the normal
                                    b
                                                                    strain in that component remains smaller than the value PU of the strain at which a tensile-
                                                                    test specimen of the same material will fail. But, as will be shown in Sec. 7.12, the strain
                                                                    is maximum along one of the principal axes of stress, if the deformation is elastic and the
                                 U
                                                          U        material homogeneous and isotropic. Thus, denoting by Pa and Pb the values of the normal
                      U                                 1         strain along the principal axes in the plane of stress, we write
                  1
                           U                     U          a                                     0 Pa 0 , PU   0 Pb 0 , PU                          (7.29)

                                                                    Making use of the generalized Hooke’s law (Sec. 2.12), we could express these relations
                                      U                           in terms of the principal stresses sa and sb and the ultimate strength sU of the material.
                                                                    We would find that, according to the maximum-normal-strain criterion, the structural
                                                                    component is safe as long as the point obtained by plotting sa and sb falls within the area
                  Fig. 7.42      Saint-Venant’s criterion.          shown in Fig. 7.42 where n is Poisson’s ratio for the given material.
bee80288_ch07_436-511.indd Page 471 10/30/10 1:40:44 AM user-f499         /Users/user-f499/Desktop/Temp Work/Don't Delete Job/MHDQ251:Beer:201/ch07




                                                                      b                             7.8 Fracture Criteria for Brittle Materials
                                                                                                                            under Plane Stress
                                                                                                                                                      471
                                                                        UT

                                   

                                                             UC                 UT   a
                                                                     O
                                       U


                                                      
               UC                O             UT

                                                                          UC
                 (a)                                           (b)
              Fig. 7.44    Mohr’s criterion.



              by the envelope of the circles corresponding to the available data.                                       
              The remaining portions of the principal-stress diagram can now be
                                                                                                               A
              obtained by drawing various circles tangent to this envelope, deter-
              mining the corresponding values of sa and sb, and plotting the points                                                B     a
                                                                                                                    R
              of coordinates sa and sb (Fig. 7.44b).                                                                        O
                    More accurate diagrams can be drawn when additional test                   UC                  C                            
                                                                                                       b
              results, corresponding to various states of stress, are available. If, on                                            B'      UT
              the other hand, the only available data consists of the ultimate                                 A'
              strengths sUT and sUC, the envelope in Fig. 7.44a is replaced by the                   (a)
                                                                                                                        b
              tangents AB and A9B9 to the circles corresponding respectively to
              failure in tension and failure in compression (Fig. 7.45a). From the                                           UT
              similar triangles drawn in that figure, we note that the abscissa of
              the center C of a circle tangent to AB and A9B9 is linearly related
              to its radius R. Since sa 5 OC 1 R and sb 5 OC 2 R, it follows                   UC                                       UT     a
              that sa and sb are also linearly related. Thus, the shaded area cor-
              responding to this simplified Mohr’s criterion is bounded by straight
              lines in the second and fourth quadrants (Fig. 7.45b).
                    Note that in order to determine whether a structural compo-
              nent will be safe under a given loading, the state of stress should be                                         UC
              calculated at all critical points of the component, i.e., at all points
                                                                                                     (b)
              where stress concentrations are likely to occur. This can be done in
              a number of cases by using the stress-concentration factors given in            Fig. 7.45     Simplified Mohr’s criterion.
              Figs. 2.60, 3.29, 4.27, and 4.28. There are many instances, however,
              when the theory of elasticity must be used to determine the state of
              stress at a critical point.
                    Special care should be taken when macroscopic cracks have
              been detected in a structural component. While it can be assumed
              that the test specimen used to determine the ultimate tensile strength
              of the material contained the same type of flaws (i.e., microscopic
              cracks or cavities) as the structural component under investigation,
              the specimen was certainly free of any detectable macroscopic cracks.
              When a crack is detected in a structural component, it is necessary
              to determine whether that crack will tend to propagate under the
              expected loading condition and cause the component to fail, or
              whether it will remain stable. This requires an analysis involving the
              energy associated with the growth of the crack. Such an analysis is
              beyond the scope of this text and should be carried out by the meth-
              ods of fracture mechanics.
bee80288_ch07_436-511.indd Page 472 11/17/10 11:10:57 PM user-f499                                 /Users/user-f499/Desktop/Temp Work/Don't Delete Job/MHDQ251:Beer:201/ch07




                              y                                              SAMPLE PROBLEM 7.4
                                   40 MPa                                    The state of plane stress shown occurs at a critical point of a steel machine
                                                                             component. As a result of several tensile tests, it has been found that the
                                                                             tensile yield strength is sY 5 250 MPa for the grade of steel used. Determine
                                                80 MPa                       the factor of safety with respect to yield, using (a) the maximum-shearing-
                                                                    x        stress criterion, and (b) the maximum-distortion-energy criterion.

                                           25 MPa



                                                                             SOLUTION
                                                                                 Mohr’s Circle.   We construct Mohr’s circle for the given state of
                    40 MPa                                                   stress and find
                                        80 MPa
                                       D                                             save 5 OC 5 12 1sx 1 sy 2 5 12 180 2 402 5 20 MPa
                                                                                      tm 5 R 5 21CF2 2 1 1FX2 2 5 21602 2 1 1252 2 5 65 MPa
                Y                                              m
       25 MPa                           C          F       A                     Principal Stresses
                                                                         
                B             O
                                            R                   25 MPa                        sa 5 OC 1 CA 5 20 1 65 5 185 MPa
                                                       X                                      sb 5 OC 2 BC 5 20 2 65 5 245 MPa
                                      20 MPa

                                                                                  a. Maximum-Shearing-Stress Criterion. Since for the grade of steel
                         b                 a                               used the tensile strength is sY 5 250 MPa, the corresponding shearing
                                                                             stress at yield is
                                                                                                tY 5 12 sY 5 12 1250 MPa2 5 125 MPa
                                                                                                                  tY   125 MPa
                                                                             For tm 5 65 MPa:            F.S. 5      5                     F.S. 5 1.92    ◀
                                                                                                                  tm   65 MPa

                                                                                  b. Maximum-Distortion-Energy Criterion.          Introducing a factor of
                                                                             safety into Eq. (7.26), we write
                                                                                                                              sY 2
                                                                                                       s2a 2 sasb 1 s2b 5 a        b
                                                                                                                              F.S.
                                                                             For sa 5 185 MPa, sb 5 245 MPa, and sY 5 250 MPa, we have
                                                                                                                                250 2
                                                                                                1852 2 2 1852 12452 1 1452 2 5 a     b
                                                                                                                                F.S.
                                                                                                                               250
                              b                                                                                       114.3 5             F.S. 5 2.19    ◀
                                                                                                                               F.S.
                                   Y  250 MPa
                                                                                  Comment. For a ductile material with sY 5 250 MPa, we have drawn
                                                                             the hexagon associated with the maximum-shearing-stress criterion and the
                                                                             ellipse associated with the maximum-distortion-energy criterion. The given
                                  85               Y  250 MPa              state of plane stress is represented by point H of coordinates sa 5 85 MPa
                          O                                                  and sb 5 245 MPa. We note that the straight line drawn through points
                                                                    a       O and H intersects the hexagon at point T and the ellipse at point M. For
                    45                 H
                                   T                                         each criterion, the value obtained for F.S. can be verified by measuring the
                                            M
                                                                             line segments indicated and computing their ratios:
                                                                                                       OT                          OM
                                                                                          1a2 F.S. 5      5 1.92      1b2 F.S. 5      5 2.19
                                                                                                       OH                          OH

      472
bee80288_ch07_436-511.indd Page 473 10/30/10 1:40:57 AM user-f499                          /Users/user-f499/Desktop/Temp Work/Don't Delete Job/MHDQ251:Beer:201/ch07




                                                                     PROBLEMS

                  7.66 For the state of plane stress shown, determine the maximum shear-
                       ing stress when (a) sx 5 6 ksi and sy 5 18 ksi, (b) sx 5 14 ksi
                       and sy 5 2 ksi. (Hint: Consider both in-plane and out-of-plane
                       shearing stresses.)

                                                      y

                                                          σy



                                                                   8 ksi


                                                                         σx
                                     z
                                                                                  x



                                     Fig. P7.66 and P7.67                                                                      y

                  7.67 For the state of plane stress shown, determine the maximum shear-                                           σy
                       ing stress when (a) sx 5 0 and sy 5 12 ksi, (b) sx 5 21 ksi and
                       sy 5 9 ksi. (Hint: Consider both in-plane and out-of-plane shearing
                       stresses.)                                                                                                        80 MPa

                  7.68 For the state of stress shown, determine the maximum shearing
                       stress when (a) sy 5 40 MPa, (b) sy 5 120 MPa. (Hint: Consider                                                        140 MPa
                       both in-plane and out-of-plane shearing stresses.)                                      z
                                                                                                                                                        x
                  7.69 For the state of stress shown, determine the maximum shearing
                       stress when (a) sy 5 20 MPa, (b) sy 5 140 MPa. (Hint: Consider
                       both in-plane and out-of-plane shearing stresses.)                                      Fig. P7.68 and P7.69

                  7.70 and 7.71 For the state of stress shown, determine the maximum
                       shearing stress when (a) sz 5 14 ksi, (b) sz 5 24 ksi, (c) sz 5 0.

                              y                                               y


                                  2 ksi                                           10 ksi



                                          6 ksi                                             6 ksi

                    σz                                              σz
                                              7 ksi                                             5 ksi
              z                                                z
                                                          x                                               x



              Fig. P7.70                                       Fig. P7.71

                                                                                                                                                             473
bee80288_ch07_436-511.indd Page 474 10/30/10 1:41:08 AM user-f499                    /Users/user-f499/Desktop/Temp Work/Don't Delete Job/MHDQ251:Beer:201/ch07




       474      Transformations of Stress and Strain                7.72 and 7.73 For the state of stress shown, determine the maxi-
                                                                         mum shearing stress when (a) sz 5 0, (b) sz 5 145 MPa, (c) sz 5
                                                                         245 MPa.

                                    y                                                                y


                                        20 MPa                                                           70 MPa



                                                 75 MPa                                                           75 MPa

                        σz                                                                 σz
                                                   100 MPa                                                              150 MPa
                 z                                                                   z
                                                             x                                                                    x



                 Fig. P7.72                                                          Fig. P7.73

                                                                    7.74 For the state of stress shown, determine two values of sy for which
                                                                         the maximum shearing stress is 10 ksi.

                                    y                                                                y

                                        σy                                                               σy



                                               8 ksi                                                              48 MPa


                                                   14 ksi                                                           50 MPa
                 z                                                                   z
                                                             x                                                                    x



                 Fig. P7.74                                                          Fig. P7.75

                                                                 7.75 For the state of stress shown, determine two values of sy for which
                                                                      the maximum shearing stress is 73 MPa.

                                                                    7.76 For the state of stress shown, determine the value of txy for which
                                                                         the maximum shearing stress is (a) 10 ksi, (b) 8.25 ksi.

                                                                                                     y


                                                                                                         3 ksi



                                                                                                                 τ xy


                                                                                                                    15 ksi
                                                                                     z
                                                                                                                                  x



                                                                                     Fig. P7.76
bee80288_ch07_436-511.indd Page 475 10/30/10 7:30:45 PM user-f499                   /Users/user-f499/Desktop/Temp Work/Don't Delete Job/MHDQ251:Beer:201/ch07




                7.77 For the state of stress shown, determine the value of txy for which                                                      Problems
                                                                                                                                                         475
                     the maximum shearing stress is (a) 60 MPa, (b) 78 MPa.

                                                     y


                                                         40 MPa


                                                                τ xy
                                                                                                                          y
                                                                    100 MPa
                                     z                                                                                        σy
                                                                                x


                                     Fig. P7.77                                                                                           90 MPa
                                                                                                                                                   x
                                                                                                        z                 60 MPa
                7.78 For the state of stress shown, determine two values of sy for which
                     the maximum shearing stress is 80 MPa.                                             Fig. P7.78

                                                                                                                          y
                 7.79 For the state of stress shown, determine the range of values of
                      txz for which the maximum shearing stress is equal to or less than
                      60 MPa.                                                                                                 σ y  100 MPa

               *7.80 For the state of stress of Prob. 7.69, determine (a) the value of sy
                     for which the maximum shearing stress is as small as possible,
                                                                                                                                          60 MPa
                     (b) the corresponding value of the shearing stress.
                                                                                                                                                   x
                                                                                                        z                     τ xz
                 7.81 The state of plane stress shown occurs in a machine component
                      made of a steel with sY 5 325 MPa. Using the maximum-distortion-                  Fig. P7.79
                      energy criterion, determine whether yield will occur when (a) s0 5
                      200 MPa, (b) s0 5 240 MPa, (c) s0 5 280 MPa. If yield does not                                 σ0
                      occur, determine the corresponding factor of safety.
                                                                                                                              100 MPa
                7.82 Solve Prob. 7.81, using the maximum-shearing-stress criterion.
                                                                                                                                     σ0
                7.83 The state of plane stress shown occurs in a machine component
                     made of a steel with sY 5 45 ksi. Using the maximum-distortion-
                     energy criterion, determine whether yield will occur when (a) txy 5
                     9 ksi, (b) txy 5 18 ksi, (c) txy 5 20 ksi. If yield does not occur,
                     determine the corresponding factor of safety.                                      Fig. P7.81


                                                           21 ksi

                                                               τ xy


                                                                       36 ksi




                                            Fig. P7.83


                7.84 Solve Prob. 7.83, using the maximum-shearing-stress criterion.
bee80288_ch07_436-511.indd Page 476 11/19/10 2:55:13 PM user-f499                    /Users/user-f499/Desktop/Temp Work/Don't Delete Job/MHDQ251:Beer:201/ch07




      476     Transformations of Stress and Strain                   7.85 The 36-mm-diameter shaft is made of a grade of steel with a 250-MPa
                                                                          tensile yield stress. Using the maximum-shearing-stress criterion,
                                                     P                    determine the magnitude of the torque T for which yield occurs
                                                                          when P 5 200 kN.
                                         T                   A
                                                                     7.86 Solve Prob. 7.85, using the maximum-distortion-energy criterion.

                                 36 mm                               7.87 The 1.75-in.-diameter shaft AB is made of a grade of steel for which
                                                                          the yield strength is sY 5 36 ksi. Using the maximum-shearing-
                                                          B
                                                                          stress criterion, determine the magnitude of the force P for which
                                                                          yield occurs when T 5 15 kip ? in.


                                 Fig. P7.85
                                                                                                          1.75 in.



                                                                                                                            T


                                                                                                                                  P
                                                                                        Fig. P7.87

                                                                     7.88 Solve Prob. 7.87, using the maximum-distortion-energy criterion.

                                                                     7.89 and 7.90 The state of plane stress shown is expected to occur
                                         100 MPa
                                                                          in an aluminum casting. Knowing that for the aluminum alloy used
                                                                          sUT 5 80 MPa and sUC 5 200 MPa and using Mohr’s criterion,
                                                60 MPa                    determine whether rupture of the casting will occur.

                                                                                                                  75 MPa
                                                         10 MPa

                                                                                                                     32 MPa




                      Fig. P7.89                                                         Fig. P7.90

                                                                     7.91 and 7.92 The state of plane stress shown is expected to occur
                                                                          in an aluminum casting. Knowing that for the aluminum alloy used
                                                                          sUT 5 10 ksi and sUC 5 30 ksi and using Mohr’s criterion, deter-
                                                                          mine whether rupture of the casting will occur.

                                                                                                         15 ksi


                                                                                                                  9 ksi


                                                     7 ksi
                                                                                                                          2 ksi


                                                             8 ksi



                         Fig. P7.91                                                      Fig. P7.92
bee80288_ch07_436-511.indd Page 477 11/19/10 2:55:30 PM user-f499                       /Users/user-f499/Desktop/Temp Work/Don't Delete Job/MHDQ251:Beer:201/ch07




               7.93 The state of plane stress shown will occur at a critical point in an                                                      Problems
                                                                                                                                                          477
                    aluminum casting that is made of an alloy for which sUT 5 10 ksi
                    and sUC 5 25 ksi. Using Mohr’s criterion, determine the shearing
                    stress t0 for which failure should be expected.




                                                                      8 ksi



                                                             ␶0
                                      Fig. P7.93
                                                                                                                                     80 MPa
               7.94 The state of plane stress shown will occur at a critical point in
                    a pipe made of an aluminum alloy for which sUT 5 75 MPa and
                    sUC 5 150 MPa. Using Mohr’s criterion, determine the shearing                                               ␶0
                    stress t0 for which failure should be expected.                                       Fig. P7.94

               7.95 The cast-aluminum rod shown is made of an alloy for which sUT 5
                    60 MPa and sUC 5 120 MPa. Using Mohr’s criterion, determine the
                    magnitude of the torque T for which failure should be expected.




                                                    32 mm


                                      B
                                                                  T

                                                                                                                                                     T'
                                                         A               26 kN
                                   Fig. P7.95                                                                                  ␶0


               7.96 The cast-aluminum rod shown is made of an alloy for which sUT 5                       T
                    70 MPa and sUC 5 175 MPa. Knowing that the magnitude T of the
                    applied torques is slowly increased and using Mohr’s criterion, deter-
                    mine the shearing stress t0 that should be expected at rupture.                       Fig. P7.96

               7.97 A machine component is made of a grade of cast iron for which
                    sUT 5 8 ksi and sUC 5 20 ksi. For each of the states of stress
                    shown, and using Mohr’s criterion, determine the normal stress s0
                    at which rupture of the component should be expected.

                               1␴                    1␴                                1␴
                               2 0                   2 0                               2 0


                                      ␴0                     ␴0                              ␴0




                             (a)                   (b)                           (c)
                      Fig. P7.97
bee80288_ch07_436-511.indd Page 478 11/19/10 2:55:52 PM user-f499                           /Users/user-f499/Desktop/Temp Work/Don't Delete Job/MHDQ251:Beer:201/ch07




      478      Transformations of Stress and Strain
                                                                          7.9    STRESSES IN THIN-WALLED PRESSURE VESSELS
                                                                          Thin-walled pressure vessels provide an important application of the
                                                                          analysis of plane stress. Since their walls offer little resistance to
                                                                          bending, it can be assumed that the internal forces exerted on a given
                                                                          portion of wall are tangent to the surface of the vessel (Fig. 7.46).
                                                                          The resulting stresses on an element of wall will thus be contained
                                                                          in a plane tangent to the surface of the vessel.
                                                                                Our analysis of stresses in thin-walled pressure vessels will be lim-
                  Fig. 7.46 Assumed stress distribution                   ited to the two types of vessels most frequently encountered: cylindrical
                  in thin-walled pressure vessels.                        pressure vessels and spherical pressure vessels (Photos 7.3 and 7.4).




                              Photo 7.3 Cylindrical pressure vessels.                              Photo 7.4 Spherical pressure vessels.




                      y                                                         Consider a cylindrical vessel of inner radius r and wall thickness
                                                                          t containing a fluid under pressure (Fig. 7.47). We propose to deter-
                                                                          mine the stresses exerted on a small element of wall with sides
                                        ␴1
                                                                  t
                                                                          respectively parallel and perpendicular to the axis of the cylinder.
                            ␴2                                            Because of the axisymmetry of the vessel and its contents, it is clear
                                             ␴2
                                     ␴1               r                   that no shearing stress is exerted on the element. The normal stresses
           z                                                              s1 and s2 shown in Fig. 7.47 are therefore principal stresses. The
                                                                      x   stress s1 is known as the hoop stress, because it is the type of stress
                                                                          found in hoops used to hold together the various slats of a wooden
           Fig. 7.47      Pressurized cylindrical vessel.                 barrel, and the stress s2 is called the longitudinal stress.
                                                                                In order to determine the hoop stress s1, we detach a portion of
                             y                                            the vessel and its contents bounded by the xy plane and by two planes
                                                                          parallel to the yz plane at a distance Dx from each other (Fig. 7.48).
                                             ⌬x                           The forces parallel to the z axis acting on the free body defined in this
                                 ␴1 dA                    t               fashion consist of the elementary internal forces s1 dA on the wall
                                                                          sections, and of the elementary pressure forces p dA exerted on the
                                                              r           portion of fluid included in the free body. Note that p denotes the gage
                                 p dA                                 x   pressure of the fluid, i.e., the excess of the inside pressure over the
                 z                                            r           outside atmospheric pressure. The resultant of the internal forces s1 dA
                                  ␴1 dA
                                                                          is equal to the product of s1 and of the cross-sectional area 2t Dx of
                                                          t               the wall, while the resultant of the pressure forces p dA is equal to the
                 Fig. 7.48 Free body to determine                         product of p and of the area 2r Dx. Writing the equilibrium equation
                 hoop stress.                                             oFz 5 0, we have
bee80288_ch07_436-511.indd Page 479 10/30/10 1:42:01 AM user-f499                         /Users/user-f499/Desktop/Temp Work/Don't Delete Job/MHDQ251:Beer:201/ch07




              ©Fz 5 0:                     s1 12t ¢x2 2 p12r ¢x2 5 0                                             7.9 Stresses in Thin-Walled Pressure Vessels
                                                                                                                                                                479
              and, solving for the hoop stress s1,

                                                                pr
                                                       s1 5                                         (7.30)
                                                                 t

                    To determine the longitudinal stress s2, we now pass a section
              perpendicular to the x axis and consider the free body consisting of the
              portion of the vessel and its contents located to the left of the section

                                               y



                                                                          2 dA
                                                           t

                                                                                  r

                                    z                                                 x


                                                                          p dA
                                    Fig. 7.49 Free body to determine
                                    longitudinal stress.


              (Fig. 7.49). The forces acting on this free body are the elementary inter-
              nal forces s2 dA on the wall section and the elementary pressure forces
              p dA exerted on the portion of fluid included in the free body. Noting
              that the area of the fluid section is pr2 and that the area of the wall
              section can be obtained by multiplying the circumference 2pr of the
              cylinder by its wall thickness t, we write the equilibrium equation:†
              oFx 5 0:                       s2 12prt2 2 p1pr 2 2 5 0
              and, solving for the longitudinal stress s2,

                                                                pr
                                                       s2 5                                         (7.31)
                                                                2t

              We note from Eqs. (7.30) and (7.31) that the hoop stress s1 is twice
              as large as the longitudinal stress s2:
                                                      s1 5 2s2                                      (7.32)

              †Using the mean radius of the wall section, rm 5 r 1 12 t, in computing the resultant of
              the forces on that section, we would obtain a more accurate value of the longitudinal
              stress, namely,
                                                           pr    1
                                                    s2 5                                             (7.319)
                                                           2t         t
                                                                11
                                                                     2r

              However, for a thin-walled pressure vessel, the term ty2r is sufficiently small to allow the
              use of Eq. (7.31) for engineering design and analysis. If a pressure vessel is not thin-walled
              (i.e., if ty2r is not small), the stresses s1 and s2 vary across the wall and must be deter-
              mined by the methods of the theory of elasticity.
bee80288_ch07_436-511.indd Page 480 10/30/10 1:42:04 AM user-f499                                  /Users/user-f499/Desktop/Temp Work/Don't Delete Job/MHDQ251:Beer:201/ch07




       480        Transformations of Stress and Strain                            Drawing Mohr’s circle through the points A and B that corre-
                                                                            spond respectively to the principal stresses s1 and s2 (Fig. 7.50), and
               
                                   D'                                       recalling that the maximum in-plane shearing stress is equal to the
                                                                            radius of this circle, we have
                                             D                 max  2                                                               pr
                                                        1
                                                                                                          tmax 1in plane2 5 12 s2 5                              (7.33)
                                                        2 2                                                                           4t
              O                B                        A                  This stress corresponds to points D and E and is exerted on an ele-
                                                                            ment obtained by rotating the original element of Fig. 7.47 through
                                             E                              458 within the plane tangent to the surface of the vessel. The maxi-
                                       E'                                   mum shearing stress in the wall of the vessel, however, is larger. It
                                                                            is equal to the radius of the circle of diameter OA and corresponds
                        2                   2                             to a rotation of 458 about a longitudinal axis and out of the plane of
                              1  2 2                                     stress.† We have

              Fig. 7.50 Mohr’s circle for element of
                                                                                                                                 pr
              cylindrical pressure vessel.
                                                                                                               tmax 5 s2 5                                       (7.34)
                                                                                                                                  2t

               1
                                                                                 We now consider a spherical vessel of inner radius r and wall
                                                                            thickness t, containing a fluid under a gage pressure p. For reasons
        2
                                                                            of symmetry, the stresses exerted on the four faces of a small element
               2  1
         1                                                                 of wall must be equal (Fig. 7.51). We have
                                                                                                                     s1 5 s2                                     (7.35)
                                                                            To determine the value of the stress, we pass a section through the
       Fig. 7.51 Pressurized
       spherical vessel.
                                                                            center C of the vessel and consider the free body consisting of the
                                                                            portion of the vessel and its contents located to the left of the section
                                                                            (Fig. 7.52). The equation of equilibrium for this free body is the
                                                    2 dA
                                                                            same as for the free body of Fig. 7.49. We thus conclude that, for a
                                   t                                        spherical vessel,
                                                                r
                                             C                                                                                  pr
                                                                        x                                         s1 5 s2 5                                      (7.36)
                                                                                                                                 2t

                                                        p dA                      Since the principal stresses s1 and s2 are equal, Mohr’s circle for
                             Fig. 7.52 Free body to
                                                                            transformations of stress within the plane tangent to the surface of the
                             determine wall stress.                         vessel reduces to a point (Fig. 7.53); we conclude that the in-plane
                                                                            normal stress is constant and that the in-plane maximum shearing stress
                                                                           is zero. The maximum shearing stress in the wall of the vessel, however,
                                                                            is not zero; it is equal to the radius of the circle of diameter OA and
                                                                            corresponds to a rotation of 458 out of the plane of stress. We have
                                        D'

                                                                1                                                                 pr
                                                     max  2 1                                              tmax 5 12 s1 5                                     (7.37)
                                                                                                                                  4t
                       O                          B A                   
                                                                            †It should be observed that, while the third principal stress is zero on the outer surface of
                                                                            the vessel, it is equal to 2p on the inner surface, and is represented by a point C(2p, 0)
                                                                            on a Mohr-circle diagram. Thus, close to the inside surface of the vessel, the maximum
                                 1  2                                    shearing stress is equal to the radius of a circle of diameter CA, and we have
                                                                                                                  1            pr     t
                                                                                                         tmax 5     1s1 1 p2 5    a1 1 b
                                                                                                                  2            2t     r
                     Fig. 7.53 Mohr’s circle for element                    For a thin-walled vessel, however, the term t/r is small, and we can neglect the variation
                     of spherical pressure vessel.                          of tmax across the wall section. This remark also applies to spherical pressure vessels.
bee80288_ch07_436-511.indd Page 481 11/17/10 11:11:11 PM user-f499                           /Users/user-f499/Desktop/Temp Work/Don't Delete Job/MHDQ251:Beer:201/ch07




                                      8 ft
                                                                             SAMPLE PROBLEM 7.5
                                                                             A compressed-air tank is supported by two cradles as shown; one of the cra-
                                                                             dles is designed so that it does not exert any longitudinal force on the tank.
                                                                30 in.       The cylindrical body of the tank has a 30-in. outer diameter and is fabricated
                                                                             from a 38 -in. steel plate by butt welding along a helix that forms an angle of
                                                                             258 with a transverse plane. The end caps are spherical and have a uniform
                            25°                                              wall thickness of 165 in. For an internal gage pressure of 180 psi, determine
                                                                             (a) the normal stress and the maximum shearing stress in the spherical caps.
                                                                             (b) the stresses in directions perpendicular and parallel to the helical weld.



                                              a                              SOLUTION
                                          1                                     a. Spherical Cap. Using Eq. (7.36), we write
                                                                                p 5 180 psi, t 5 165 in. 5 0.3125 in., r 5 15 2 0.3125 5 14.688 in.
                                                                                                         pr    1180 psi2 114.688 in.2
                               2                                                         s1 5 s2 5         5                         s 5 4230 psi b
                                                    0                                                  2t       210.3125 in.2
                       b                                                     We note that for stresses in a plane tangent to the cap, Mohr’s circle reduces
                                                                             to a point (A, B) on the horizontal axis and that all in-plane shearing stresses
                                 4230 psi
                                                                             are zero. On the surface of the cap the third principal stress is zero and cor-
                               1   2                                         responds to point O. On a Mohr’s circle of diameter AO, point D9 represents
                                             D'                              the maximum shearing stress; it occurs on planes at 458 to the plane tangent
                                                       max                  to the cap.
                           O                                                                               tmax 5 12 14230 psi2          tmax 5 2115 psi b
                                                                
                                          C            A, B                      b. Cylindrical Body of the Tank. We first determine the hoop stress
                                                                             s1 and the longitudinal stress s2. Using Eqs. (7.30) and (7.32), we write
                                                                                 p 5 180 psi, t 5 38 in. 5 0.375 in., r 5 15 2 0.375 5 14.625 in.
                                  a                                                   pr     1180 psi2 114.625 in.2
                                                                                s1 5     5                          5 7020 psi     s2 5 12s1 5 3510 psi
                                                                                       t           0.375 in.
                                       1  7020 psi
                                                                                 s ave 5 12 1s 1 1 s 2 2 5 5265 psi     R 5 12 1s 1 2 s 2 2 5 1755 psi
                     2                                                           Stresses at the Weld. Noting that both the hoop stress and the longi-
                                  O                                 b
                                                2  3510 psi                tudinal stress are principal stresses, we draw Mohr’s circle as shown.
                                                                                  An element having a face parallel to the weld is obtained by rotating the
                                                                             face perpendicular to the axis Ob counterclockwise through 258. Therefore, on
                               1
                                                                             Mohr’s circle we locate the point X9 corresponding to the stress components
                                                                             on the weld by rotating radius CB counterclockwise through 2u 5 508.
                                                                            s w 5 s ave 2 R cos 50° 5 5265 2 1755 cos 50°             s w 5 14140 psi    b
                                   1  7020 psi
                                                                             tw 5 R sin 50° 5 1755 sin 50°                              tw 5 1344 psi     b
                          ave  5265 psi
                                                                             Since X9 is below the horizontal axis, t w tends to rotate the element
                      2  3510 psi
                                                                             counterclockwise.
                                                        C           A                                                          x'
                 O                    B
                                                                         
                          2  50°                                  w                                                w  4140 psi
                                                   R
                                          X'                                                                           w  1344 psi
                             w                   R  1755 psi
                                                                                                                      Weld


                                                                                                                                                          481
bee80288_ch07_436-511.indd Page 482 10/30/10 1:42:29 AM user-f499                   /Users/user-f499/Desktop/Temp Work/Don't Delete Job/MHDQ251:Beer:201/ch07




                                                           PROBLEMS

                                                                    7.98 A spherical gas container made of steel has a 5-m outer diameter
                                                                         and a wall thickness of 6 mm. Knowing that the internal pressure
                                                                         is 350 kPa, determine the maximum normal stress and the maxi-
                                                                         mum shearing stress in the container.

                                                                    7.99 The maximum gage pressure is known to be 8 MPa in a spherical
                                                                         steel pressure vessel having a 250-mm outer diameter and a 6-mm
                                                                         wall thickness. Knowing that the ultimate stress in the steel used
                                                                         is sU 5 400 MPa, determine the factor of safety with respect to
                                                                         tensile failure.

                                                                7.100 A basketball has a 9.5-in. outer diameter and a 0.125-in. wall thick-
                                                                      ness. Determine the normal stress in the wall when the basketball
                                                                      is inflated to a 9-psi gage pressure.

                                                                7.101 A spherical pressure vessel of 900-mm outer diameter is to be
                                                                      fabricated from a steel having an ultimate stress sU 5 400 MPa.
                                                                      Knowing that a factor of safety of 4.0 is desired and that the gage
                                                                      pressure can reach 3.5 MPa, determine the smallest wall thickness
                                                                      that should be used.

                                                                7.102 A spherical pressure vessel has an outer diameter of 10 ft and a
                                                                      wall thickness of 0.5 in. Knowing that for the steel used sall 5
                                                                      12 ksi, E 5 29 3 106 psi, and n 5 0.29, determine (a) the allowable
                                                                      gage pressure, (b) the corresponding increase in the diameter of
                                                                      the vessel.

                                                                7.103 A spherical gas container having an outer diameter of 5 m and a
                                                                      wall thickness of 22 mm is made of steel for which E 5 200 GPa
                                                                      and n 5 0.29. Knowing that the gage pressure in the container is
                                                                      increased from zero to 1.7 MPa, determine (a) the maximum nor-
                  A                                                   mal stress in the container, (b) the corresponding increase in the
                                                                      diameter of the container.

                                                                7.104 A steel penstock has a 750-mm outer diameter, a 12-mm wall thick-
                                                                      ness, and connects a reservoir at A with a generating station at B.
       300 m                                                          Knowing that the density of water is 1000 kg/m3, determine the
                                                                      maximum normal stress and the maximum shearing stress in the
                                                                      penstock under static conditions.

                                                                7.105 A steel penstock has a 750-mm outer diameter and connects a
                                              B                       reservoir at A with a generating station at B. Knowing that the
                                                                      density of water is 1000 kg/m3 and that the allowable normal stress
                                 750 mm
                                                                      in the steel is 85 MPa, determine the smallest thickness that can
       Fig. P7.104 and P7.105                                         be used for the penstock.

                                                                7.106 The bulk storage tank shown in Photo 7.3 has an outer diameter
                                                                      of 3.3 m and a wall thickness of 18 mm. At a time when the internal
                                                                      pressure of the tank is 1.5 MPa, determine the maximum normal
                                                                      stress and the maximum shearing stress in the tank.
       482
bee80288_ch07_436-511.indd Page 483 10/30/10 1:42:33 AM user-f499           /Users/user-f499/Desktop/Temp Work/Don't Delete Job/MHDQ251:Beer:201/ch07




               7.107 Determine the largest internal pressure that can be applied to a                                               Problems
                                                                                                                                               483
                     cylindrical tank of 5.5-ft outer diameter and 58-in. wall thickness if
                     the ultimate normal stress of the steel used is 65 ksi and a factor                       25 ft
                     of safety of 5.0 is desired.

               7.108 A cylindrical storage tank contains liquefied propane under a pres-
                     sure of 1.5 MPa at a temperature of 388C. Knowing that the tank
                     has an outer diameter of 320 mm and a wall thickness of 3 mm,              48 ft
                     determine the maximum normal stress and the maximum shearing                                               h
                     stress in the tank.

               7.109 The unpressurized cylindrical storage tank shown has a 163 -in. wall
                     thickness and is made of steel having a 60-ksi ultimate strength in
                     tension. Determine the maximum height h to which it can be filled
                     with water if a factor of safety of 4.0 is desired. (Specific weight       Fig. P7.109
                     of water 5 62.4 lb/ft3.)

               7.110 For the storage tank of Prob. 7.109, determine the maximum nor-
                     mal stress and the maximum shearing stress in the cylindrical wall
                     when the tank is filled to capacity (h 5 48 ft).

               7.111 A standard-weight steel pipe of 12-in. nominal diameter carries
                     water under a pressure of 400 psi. (a) Knowing that the outside
                     diameter is 12.75 in. and the wall thickness is 0.375 in., determine
                                                                                                               3m
                     the maximum tensile stress in the pipe. (b) Solve part a, assuming
                     an extra-strong pipe is used, of 12.75-in. outside diameter and                                             1.6 m
                     0.5-in. wall thickness.

               7.112 The pressure tank shown has a 8-mm wall thickness and butt-welded
                     seams forming an angle b 5 208 with a transverse plane. For a gage
                     pressure of 600 kPa, determine, (a) the normal stress perpendicular
                     to the weld, (b) the shearing stress parallel to the weld.                 Fig. P7.112

## 7.10-7.13 PLANE STRAIN, MOHR FOR STRAIN, ROSETTES (pp. 486-501) + SP 7.6/7.7
                                                                                                          A' x (1  x)
                                                                                                                          
                                                                                p                                        2    xy
                   1A¿B¿ 2 2 5 1A¿C¿ 2 2 1 1C¿B¿ 2 2 2 21A¿C¿ 2 1C¿B¿ 2 cos a     1 gxy b
                                                                                2                                                   x
                                                                                            O
           1 ¢s2 2 3 1 1 P1u2 4 2 5 1 ¢x2 2 11 1 Px 2 2 1 1 ¢y2 2 11 1 Py 2 2                                   (b)
                                                                           p                Fig. 7.58
                                 221 ¢x2 11 1 Px 2 1 ¢y2 11 1 Py 2 cos a 1 gxy b   (7.38)
                                                                           2
          But from Fig. 7.58a we have
                             ¢x 5 1 ¢s2 cos u        ¢y 5 1 ¢s2 sin u              (7.39)
          and we note that, since gxy is very small,
                                      p
                              cos a     1 gxy b 5 2sin gxy < 2gxy                  (7.40)
                                      2
          Substituting from Eqs. (7.39) and (7.40) into Eq. (7.38), recalling
          that cos2 u 1 sin2 u 5 1, and neglecting second-order terms in P(u),
          Px, Py, and gxy, we write
                        P1u2 5 Px cos2 u 1 Py sin2 u 1 gxy sin u cos u             (7.41)   y

                Equation (7.41) enables us to determine the normal strain P(u)                                  B
          in any direction AB in terms of the strain components Px, Py, gxy, and
          the angle u that AB forms with the x axis. We check that, for u 5 0,                  45
          Eq. (7.41) yields P(0) 5 Px and that, for u 5 908, it yields P(908) 5 Py.
                                                                                                     45
          On the other hand, making u 5 458 in Eq. (7.41), we obtain the normal
                                                                                            O                            x
          strain in the direction of the bisector OB of the angle formed by the x
          and y axes (Fig. 7.59). Denoting this strain by POB, we write                     Fig. 7.59

                               POB 5 P145°2 5 12 1Px 1 Py 1 gxy 2                  (7.42)
          Solving Eq. (7.42) for gxy, we have

                                      gxy 5 2POB 2 1Px 1 Py 2                      (7.43)

          This relation makes it possible to express the shearing strain associ-
          ated with a given pair of rectangular axes in terms of the normal
          strains measured along these axes and their bisector. It will play a
          fundamental role in our present derivation and will also be used in
          Sec. 7.13 in connection with the experimental determination of
          shearing strains.
bee80288_ch07_436-511.indd Page 488 11/17/10 11:16:08 PM user-f499             /Users/user-f499/Desktop/Temp Work/Don't Delete Job/MHDQ251:Beer:201/ch07




      488     Transformations of Stress and Strain             Recalling that the main purpose of this section is to express the
                                                         strain components associated with the frame of reference x9y9 of Fig.
                                                         7.57 in terms of the angle u and the strain components Px, Py, and gxy
                                                         associated with the x and y axes, we note that the normal strain Px9
                                                         along the x9 axis is given by Eq. (7.41). Using the trigonometric rela-
                                                         tions (7.3) and (7.4), we write this equation in the alternative form
                                                                                 Px 1 Py        Px 2 Py              gxy
                                                                         Px¿ 5              1             cos 2u 1         sin 2u   (7.44)
                                                                                     2            2                  2

                                                         Replacing u by u 1 908, we obtain the normal strain along the y9 axis.
                                                         Since cos (2u 1 1808) 5 2cos 2u and sin (2u 1 1808) 5 2sin 2u, we
                                                         have
                                                                                 Px 1 Py        Px 2 Py              gxy
                                                                         Py¿ 5              2             cos 2u 2         sin 2u   (7.45)
                                                                                     2            2                  2

                                                         Adding Eqs. (7.44) and (7.45) member to member, we obtain
                                                                                           Px¿ 1 Py¿ 5 Px 1 Py                      (7.46)
                                                         Since Pz 5 Pz9 5 0, we thus verify in the case of plane strain that
                                                         the sum of the normal strains associated with a cubic element of
                                                         material is independent of the orientation of that element.†
                                                               Replacing now u by u 1 458 in Eq. (7.44), we obtain an expres-
                                                         sion for the normal strain along the bisector OB9 of the angle formed
                                                         by the x9 and y9 axes. Since cos (2u 1 908) 5 2sin 2u and sin (2u 1
                                                         908) 5 cos 2u, we have
                                                                             Px 1 Py    Px 2 Py          gxy
                                                                      POB¿ 5         2          sin 2u 1     cos 2u       (7.47)
                                                                                2          2              2
                                                         Writing Eq. (7.43) with respect to the x9 and y9 axes, we express the
                                                         shearing strain gx9y9 in terms of the normal strains measured along
                                                         the x9 and y9 axes and the bisector OB9:
                                                                                     gx¿y¿ 5 2POB¿ 2 1Px¿ 1 Py¿ 2                   (7.48)
                                                         Substituting from Eqs. (7.46) and (7.47) into (7.48), we obtain

                                                                             gx¿y¿ 5 21Px 2 Py 2 sin 2u 1 gxy cos 2u                (7.49)

                                                               Equations (7.44), (7.45), and (7.49) are the desired equations
                                                         defining the transformation of plane strain under a rotation of axes
                                                         in the plane of strain. Dividing all terms in Eq. (7.49) by 2, we write
                                                         this equation in the alternative form
                                                                          gx¿y¿     Px 2 Py           gxy
                                                                                52           sin 2u 1     cos 2u         (7.499)
                                                                           2           2               2
                                                         and observe that Eqs. (7.44), (7.45), and (7.499) for the transforma-
                                                         tion of plane strain closely resemble the equations derived in Sec.
                                                         7.2 for the transformation of plane stress. While the former may be
                                                         obtained from the latter by replacing the normal stresses by the cor-
                                                         responding normal strains, it should be noted, however, that the
                                                         shearing stresses txy and tx9y9 should be replaced by half of the cor-
                                                         responding shearing strains, i.e., by 12 gxy and 12 gx¿y¿, respectively.
                                                         †Cf. first footnote on page 97.
bee80288_ch07_436-511.indd Page 489    10/30/10    3:32:51 PM user-f499
                                                                     /Users/user-f499/Desktop/Temp Work/Don't Delete Job/MHDQ251:Beer:201/ch




          *7.11     MOHR’S CIRCLE FOR PLANE STRAIN                                                     7.11 Mohr’s Circle for Plane Strain
                                                                                                                                                         489
          Since the equations for the transformation of plane strain are of the        1
                                                                                         
                                                                                       2
          same form as the equations for the transformation of plane stress,
          the use of Mohr’s circle can be extended to the analysis of plane
          strain. Given the strain components Px, Py, and gxy defining the defor-                       1
                                                                                          Y ( y , 2 xy)
          mation represented in Fig. 7.56, we plot a point X1Px,212 gxy 2 of
          abscissa equal to the normal strain Px and of ordinate equal to minus
          half the shearing strain gxy, and a point Y1Py, 1 12 gxy 2 (Fig. 7.60).     O                                     C                        
          Drawing the diameter XY, we define the center C of Mohr’s circle                                                                           1
          for plane strain. The abscissa of C and the radius R of the circle are                                                      X ( x , 2 xy)
          respectively equal to
                                                                                       1
                                                                                       2
                                                                                         
                        Px 1 Py                  Px 2 Py 2   gxy 2
               Pave 5              and      R5 a        b 1 a b (7.50)               Fig. 7.60          Mohr’s circle for plane strain.
                          2                   B     2         2

                We note that if gxy is positive, as assumed in Fig. 7.56, points
          X and Y are plotted, respectively, below and above the horizontal axis
          in Fig. 7.60. But, in the absence of any overall rigid-body rotation,
          the side of the element in Fig. 7.56 that is associated with Px is
          observed to rotate counterclockwise, while the side associated with
          Py is observed to rotate clockwise. Thus, if the shear deformation
          causes a given side to rotate clockwise, the corresponding point on          1
                                                                                         
                                                                                       2
          Mohr’s circle for plane strain is plotted above the horizontal axis, and
          if the deformation causes the side to rotate counterclockwise, the                                            D
          corresponding point is plotted below the horizontal axis. We note
                                                                                                                                        1
          that this convention matches the convention used to draw Mohr’s                               Y                               2 max (in plane)
          circle for plane stress.
                Points A and B where Mohr’s circle intersects the horizontal          O                B                C        2 p A                  
          axis correspond to the principal strains Pmax and Pmin (Fig. 7.61a).
          We find                                                                              min                                 X

                        Pmax 5 Pave 1 R     and           Pmin 5 Pave 2 R   (7.51)                       ave
                                                                                                                            E

          where Pave and R are defined by Eqs. (7.50). The corresponding value                                   max
          up of the angle u is obtained by observing that the shearing strain is
          zero for A and B. Setting gx9y9 5 0 in Eq. (7.49), we have                                                    (a)
                                                                                          b        y
                                                    gxy                                                         s
                                      tan 2up 5                             (7.52)
                                                  Px 2 Py                                     p                            s (1   min)

          The corresponding axes a and b in Fig. 7.61b are the principal axes                                               )                    a
                                                                                                                       max
          of strain. The angle up, which defines the direction of the principal                              s (1
          axis Oa in Fig. 7.61b corresponding to point A in Fig. 7.61a, is equal                                      p
          to half of the angle XCA measured on Mohr’s circle, and the rotation                                                               x
          that brings Ox into Oa has the same sense as the rotation that brings                                         (b)
          the diameter XY of Mohr’s circle into the diameter AB.                     Fig. 7.61          Principal strain determination.
                We recall from Sec. 2.14 that, in the case of the elastic defor-
          mation of a homogeneous, isotropic material, Hooke’s law for shear-
          ing stress and strain applies and yields txy 5 Ggxy for any pair of
          rectangular x and y axes. Thus, gxy 5 0 when txy 5 0, which indi-
          cates that the principal axes of strain coincide with the principal axes
          of stress.
bee80288_ch07_436-511.indd Page 490 10/30/10 7:35:31 PM user-f499                                                     /Users/user-f499/Desktop/Temp Work/Don't Delete Job/MHDQ251:Beer:201/ch07




       490               Transformations of Stress and Strain                                           The maximum in-plane shearing strain is defined by points D
                                                                                                   and E in Fig. 7.61a. It is equal to the diameter of Mohr’s circle.
                                                                                                   Recalling the second of Eqs. (7.50), we write
                                                                                                                   gmax 1in plane2 5 2R 5 21Px 2 Py 2 2 1 gxy
                                                                                                                                                           2
                                                                                                                                                                                     (7.53)
                                                                                                         Finally, we note that the points X9 and Y9 that define the compo-
                                                                                                   nents of strain corresponding to a rotation of the coordinate axes through
                                                                                                   an angle u (Fig. 7.57) are obtained by rotating the diameter XY of
                                                                                                   Mohr’s circle in the same sense through an angle 2u (Fig. 7.62).


                                                                                                                      1
                                                                                                                   2
                                                                                                                        
                                                                        2          x'y'

       y'       y                       y'
                                              s (1   y' ) Q                                                                     Y
                         Q                                                                                                  Y'
                    s                             2        x'y'        s (1   x' )
                                                                                          x'                          O                    C              X'             
                              s       x'
                                                                                                                                                              2
                                                                                                                                                     X
                O                      x       O                                          x

       Fig. 7.57              (repeated)                                                                          Fig. 7.62




                                                           EXAMPLE 7.04                            In a material in a state of plane strain, it is known that the horizontal
                                                                                                   side of a 10 3 10-mm square elongates by 4 mm, while its vertical side
                          y                                        y                               remains unchanged, and that the angle at the lower left corner increases
                                                                                                   by 0.4 3 1023 rad (Fig. 7.63). Determine (a) the principal axes and prin-
                                                                                                   cipal strains, (b) the maximum shearing strain and the corresponding
                                                                                                   normal strain.
                                                   10 mm
                                                                                                         (a) Principal Axes and Principal Strains. We first determine
                                                                                                   the coordinates of points X and Y on Mohr’s circle for strain. We have
                               10 mm                   x                                       x
                                                                       10 mm  4 m                             14 3 1026 m                                         gxy
                                                 0.4
                                                                                                        Px 5               5 1400 m            Py 5 0          `         ` 5 200 m
                                               2                   10–3 rad                                     10 3 103 m                                         2
                          Fig. 7.63                                                                Since the side of the square associated with Px rotates clockwise, point X
                                                                                                   of coordinates Px and |gxyy2| is plotted above the horizontal axis. Since
                                                                                                   Py 5 0 and the corresponding side rotates counterclockwise, point Y is
                                                                                                   plotted directly below the origin (Fig. 7.64). Drawing the diameter XY,
                                        1
                                        2
                                          (    )                                                  we determine the center C of Mohr’s circle and its radius R. We have
                                                                                                                            Px 1 Py
                                                            D                                                      OC 5        5 200 m     OY 5 200 m
                                                                                                                         2
                                                                               X(400, 200)
                                                                                                          R 5 21OC2 2 1 1OY2 2 5 21200 m2 2 1 1200 m2 2 5 283 m

                                                                        2 p                       The principal strains are defined by the abscissas of points A and B. We
                                             O                C                      A    ( )     write
                                   B
                                                                                                               Pa 5 OA 5 OC 1 R 5 200 m 1 283 m 5 483 m
                          Y(0,  200)                                                                          Pb 5 OB 5 OC 2 R 5 200 m 2 283 m 5 283 m
                                                            E                                      The principal axes Oa and Ob are shown in Fig. 7.65. Since OC 5 OY,
                                                                                                   the angle at C in triangle OCY is 458. Thus, the angle 2up that brings XY
                          Fig. 7.64                                                                into AB is 458i and the angle up bringing Ox into Oa is 22.58i.
bee80288_ch07_436-511.indd Page 491 10/30/10 7:35:32 PM user-f499                   /Users/user-f499/Desktop/Temp Work/Don't Delete Job/MHDQ251:Beer:201/ch07




                        (b) Maximum Shearing Strain. Points D and E define the maxi-                            7.12 Three-Dimensional Analysis of Strain
                                                                                                                                                            491
                 mum in-plane shearing strain which, since the principal strains have opposite
                 signs, is also the actual maximum shearing strain (see Sec. 7.12). We have
                                      gmax
                                           5 R 5 283 m              gmax 5 566 m
                                       2
                 The corresponding normal strains are both equal to
                                                   P¿ 5 OC 5 200 m
                 The axes of maximum shearing strain are shown in Fig. 7.66.

                 y           b


                                                                        e    y



                                                                                                    d
                                                   x
                 O                                                                           22.5
                                     p    22.5
                                                                             O                      x
                                           a
                                                                        Fig. 7.66
                 Fig. 7.65




              *7.12       THREE-DIMENSIONAL ANALYSIS OF STRAIN                                                         b

              We saw in Sec. 7.5 that, in the most general case of stress, we can
                                                                                                                             b
              determine three coordinate axes a, b, and c, called the principal axes of                                                 c
              stress. A small cubic element with faces respectively perpendicular to                                                              a
              these axes is free of shearing stresses (Fig. 7.25); i.e., we have tab 5
                                                                                                                                            a
              tbc 5 tca 5 0. As recalled in the preceding section, Hooke’s law for                                         Q
              shearing stress and strain applies when the deformation is elastic and                        a
              the material homogeneous and isotropic. It follows that, in such a case,
              gab 5 gbc 5 gca 5 0, i.e., the axes a, b, and c are also principal axes of                           c
                                                                                                                                   b
              strain. A small cube of side equal to unity, centered at Q and with faces
                                                                                                        c
              respectively perpendicular to the principal axes, is deformed into a rect-
              angular parallelepiped of sides 1 1 Pa, 1 1 Pb, and 1 1 Pc (Fig. 7.67).                   Fig. 7.25          (repeated)



                                               b



                                                                   1  b    a


                                                       Q


                                                                   1  c

                                                        1  a
                                       c
                                       Fig. 7.67       Principal strains.
bee80288_ch07_436-511.indd Page 492            10/30/10   3:33:11 PM user-f499
                                                                            /Users/user-f499/Desktop/Temp Work/Don't Delete Job/MHDQ251:Beer:201/ch




     492    Transformations of Stress and Strain                  b                                                            b
                                                                                                                           y                            1  y   x


                                                                                        1  b      a                                                                a


                                                                       Q                                                             Q

                                                                                                                
                                                                                                                    xy                                1  c
                                                                                                                2
                                                                                        1  c
                                                                                                                                               1  x
                                                                         1  a                                   z   c
                                                           c
                                                           Fig. 7.67    (repeated)                              Fig. 7.68

                                                                 If the element of Fig. 7.67 is rotated about one of the principal
                                                           axes at Q, say the c axis (Fig. 7.68), the method of analysis developed
                                                           earlier for the transformation of plane strain can be used to deter-
                                                           mine the strain components Px, Py, and gxy associated with the faces
                                                           perpendicular to the c axis, since the derivation of this method did
                                                           not involve any of the other strain components.† We can, therefore,
                                                           draw Mohr’s circle through the points A and B corresponding to the
                                                           principal axes a and b (Fig. 7.69). Similarly, circles of diameters BC
                                                           and CA can be used to analyze the transformation of strain as the
                                                           element is rotated about the a and b axes, respectively.
                                                                                  1
                                                                                  2
                                                                                    



                                                                                                                                   1
                                                                                                                                     
                                                                                                                                   2 max



                                                                               O                C         B                    A           

                                                                                         min


                                                                                                         max


                                                                              Fig. 7.69 Mohr’s circle for three-
                                                                              dimensional analysis of strain.

                                                                 The three-dimensional analysis of strain by means of Mohr’s
                                                           circle is limited here to rotations about principal axes (as was the
                                                           case for the analysis of stress) and is used to determine the maximum
                                                           shearing strain gmax at point Q. Since gmax is equal to the diameter
                                                           of the largest of the three circles shown in Fig. 7.69, we have

                                                                                                gmax 5 0 Pmax 2 Pmin 0                                      (7.54)

                                                           where Pmax and Pmin represent the algebraic values of the maximum
                                                           and minimum strains at point Q.
                                                           †We note that the other four faces of the element remain rectangular and that the edges
                                                           parallel to the c axis remain unchanged.
bee80288_ch07_436-511.indd Page 493 11/17/10 11:16:09 PM user-f499     /Users/user-f499/Desktop/Temp Work/Don't Delete Job/MHDQ251:Beer:201/ch07




                  Returning to the particular case of plane strain, and selecting                  7.12 Three-Dimensional Analysis of Strain
                                                                                                                                                493
            the x and y axes in the plane of strain, we have Pz 5 gzx 5 gzy 5 0.
            Thus, the z axis is one of the three principal axes at Q, and the cor-                        1
                                                                                                          2
                                                                                                            ␥
            responding point in the Mohr-circle diagram is the origin O, where
            P 5 g 5 0. If the points A and B that define the principal axes within                                  D
            the plane of strain fall on opposite sides of O (Fig. 7.70a), the cor-
                                                                                                                                 1
            responding principal strains represent the maximum and minimum                                                         ␥
                                                                                                                                 2 max
            normal strains at point Q, and the maximum shearing strain is equal
            to the maximum in-plane shearing strain corresponding to points D                  B             Z⫽O                A           ⑀
            and E. If, on the other hand, A and B are on the same side of O
            (Fig. 7.70b), that is, if Pa and Pb have the same sign, then the maxi-
            mum shearing strain is defined by points D9 and E9 on the circle of
                                                                                                                                      (a)
            diameter OA, and we have gmax 5 Pmax.                                                                   E
                  We now consider the particular case of plane stress encoun-                        ⑀ min              ⑀ max
            tered in a thin plate or on the free surface of a structural element               1
                                                                                                 ␥
                                                                                               2
            or machine component (Sec. 7.1). Selecting the x and y axes in the                                      D'
            plane of stress, we have sz 5 tzx 5 tzy 5 0 and verify that the z axis
            is a principal axis of stress. As we saw earlier, if the deformation is                                        D
                                                                                                                                    1
                                                                                                                                      ␥
                                                                                                                                    2 max
            elastic and if the material is homogeneous and isotropic, it follows
            from Hooke’s law that gzx 5 gzy 5 0; thus, the z axis is also a principal
            axis of strain, and Mohr’s circle can be used to analyze the transfor-       Z⫽O                    B               A           ⑀
            mation of strain in the xy plane. However, as we shall see presently,
            it does not follow from Hooke’s law that Pz 5 0; indeed, a state of                                           E
            plane stress does not, in general, result in a state of plane strain.†
                                                                                                   ⑀ min ⫽ 0        E'
                  Denoting by a and b the principal axes within the plane of                                                          (b)
            stress, and by c the principal axis perpendicular to that plane, we let                          ⑀ max ⫽ ⑀ a
            sx 5 sa, sy 5 sb, and sz 5 0 in Eqs. (2.28) for the generalized              Fig. 7.70 Mohr’s circle for plane strain.
            Hooke’s law (Sec. 2.12) and write
                                                 sa   nsb
                                            Pa 5    2                          (7.55)
                                                 E     E
                                                  nsa   sb
                                           Pb 5 2     1                        (7.56)
                                                   E     E
                                                   n
                                          Pc 5 2     1sa 1 sb 2                (7.57)
                                                   E
            Adding Eqs. (7.55) and (7.56) member to member, we have
                                                                                                       1
                                                                                                         ␥
                                               12n                                                     2
                                                                                                                D'
                                     Pa 1 Pb 5     1sa 1 sb 2                  (7.58)
                                                E
                                                                                                                           D
                                                                                                                                    1
            Solving Eq. (7.58) for sa 1 sb and substituting into Eq. (7.57), we                                                       ␥
                                                                                                                                    2 max
            write
                                                   n                                       C          O         B               A           ⑀
                                         Pc 5 2       1Pa 1 Pb 2               (7.59)
                                                  12n
            The relation obtained defines the third principal strain in terms of                                          E
            the “in-plane’’ principal strains. We note that, if B is located between
                                                                                                                E'
            A and C on the Mohr-circle diagram (Fig. 7.71), the maximum shear-
            ing strain is equal to the diameter CA of the circle corresponding to        Fig. 7.71 Mohr’s circle strain analysis
            a rotation about the b axis, out of the plane of stress.                     for plane stress.

            †See footnote on page 486.
bee80288_ch07_436-511.indd Page 494 11/17/10 11:16:15 PM user-f499                       /Users/user-f499/Desktop/Temp Work/Don't Delete Job/MHDQ251:Beer:201/ch07




                               EXAMPLE 7.05                       As a result of measurements made on the surface of a machine compo-
                                                                  nent with strain gages oriented in various ways, it has been established
                                                                  that the principal strains on the free surface are Pa 5 1400 3 1026 in./in.
                                                                  and Pb 5 250 3 1026 in./in. Knowing that Poisson’s ratio for the given
                                                                  material is n 5 0.30, determine (a) the maximum in-plane shearing strain,
                                                                  (b) the true value of the maximum shearing strain near the surface of the
                                                                  component.
                                                                        (a) Maximum In-Plane Shearing Strain. We draw Mohr’s circle
                                                                  through the points A and B corresponding to the given principal strains
                                                                  (Fig. 7.72). The maximum in-plane shearing strain is defined by points D
                                                                  and E and is equal to the diameter of Mohr’s circle:
                                                                           gmax 1in plane2 5 400 3 1026 1 50 3 1026 5 450 3 1026 rad
                                                                        (b) Maximum Shearing Strain. We first determine the third
                                                                  principal strain Pc. Since we have a state of plane stress on the surface of
                                                                  the machine component, we use Eq. (7.59) and write
                                                                                  n
                                                                        Pc 5 2       1Pa 1 Pb 2
                                                                                 12n
                                                                                 0.30
                                                                          52          1400 3 1026 2 50 3 1026 2 5 2150 3 1026 in./in.
                                                                                 0.70
                                                                  Drawing Mohr’s circles through A and C and through B and C (Fig. 7.73),
                                                                  we find that the maximum shearing strain is equal to the diameter of the
                                                                  circle of diameter CA:
                                                                             gmax 5 400 3 1026 1 150 3 1026 5 550 3 1026 rad
                                                                  We note that, even though Pa and Pb have opposite signs, the maximum
                                                                  in-plane shearing strain does not represent the true maximum shearing
                                                                  strain.

                                                                                         1
         1                                                                                 ␥ (10⫺6 rad)
         2
           ␥ (10⫺6 rad)                                                                  2

                                                                                                     D'
                          D
                                                                                                                    1
                                  1                                                                                   ␥
                                    ␥
                                  2 max (in plane)
                                                                                                                    2 max


            B                                                                        C           O              A
                                 A
                                                     ⑀ (10⫺6 in./in.)                                                       ⑀ (10⫺6 in./in.)
                                                                                 ⫺150        B                   ⫹400
      ⫺50       O                ⫹400



                          E
                                                                                                     E'
                      450                                                                            550
      Fig. 7.72                                                               Fig. 7.73




                                                                  *7.13      MEASUREMENTS OF STRAIN; STRAIN ROSETTE
                                                                  The normal strain can be determined in any given direction on the
                                                                  surface of a structural element or machine component by scribing
                                                                  two gage marks A and B across a line drawn in the desired direction
                                                                  and measuring the length of the segment AB before and after the
      494
bee80288_ch07_436-511.indd Page 495          10/30/10         3:33:26 PM user-f499
                                                                                /Users/user-f499/Desktop/Temp Work/Don't Delete Job/MHDQ251:Beer:201/ch




          load has been applied. If L is the undeformed length of AB and d                                       7.13 Measurements of Strain; Strain Rosette
                                                                                                                                                               495
          its deformation, the normal strain along AB is PAB 5 dyL.
                A more convenient and more accurate method for the mea-                                                                            B
          surement of normal strains is provided by electrical strain gages. A
          typical electrical strain gage consists of a length of thin wire arranged
          as shown in Fig. 7.74 and cemented to two pieces of paper. In order
          to measure the strain PAB of a given material in the direction AB, the
          gage is cemented to the surface of the material, with the wire folds
          running parallel to AB. As the material elongates, the wire increases
          in length and decreases in diameter, causing the electrical resistance                         A
          of the gage to increase. By measuring the current passing through a                           Fig. 7.74        Electrical strain gage.
          properly calibrated gage, the strain PAB can be determined accurately
          and continuously as the load is increased.
                The strain components Px and Py can be determined at a given
          point of the free surface of a material by simply measuring the normal
          strain along x and y axes drawn through that point. Recalling Eq. (7.43)                           y
          of Sec. 7.10, we note that a third measurement of normal strain, made                                                      B
          along the bisector OB of the angle formed by the x and y axes, enables
          us to determine the shearing strain gxy as well (Fig. 7.75):                                  y

                                        gxy 5 2POB 2 1Px 1 Py 2                           (7.43)                  45          OB

                It should be noted that the strain components Px, Py, and gxy at                                       45
          a given point could be obtained from normal strain measurements                                    O                               x
                                                                                                                              x
          made along any three lines drawn through that point (Fig. 7.76). Denot-
          ing respectively by u1, u2, and u3 the angle each of the three lines forms                    Fig. 7.75
          with the x axis, by P1, P2, and P3 the corresponding strain measurements,
          and substituting into Eq. (7.41), we write the three equations
                         P1 5 Px cos2 u1 1 Py sin2 u1 1 gxy sin u1 cos u1
                         P2 5 Px cos2 u2 1 Py sin2 u2 1 gxy sin u2 cos u2                    (7.60)
                         P3 5 Px cos2 u3 1 Py sin2 u3 1 gxy sin u3 cos u3
          which can be solved simultaneously for Px, Py, and gxy.†
                The arrangement of strain gages used to measure the three
          normal strains P1, P2, and P3 is known as a strain rosette. The rosette
          used to measure normal strains along the x and y axes and their
          bisector is referred to as a 458 rosette (Fig. 7.75). Another rosette
          frequently used is the 608 rosette (see Sample Prob. 7.7).

                                                    L2


                                                         2

                                 L3                                     1   L1
                                                              2
                                                  3
                                        3
                                                       O           1         x

                                 Fig. 7.76     Strain rosette.

          †It should be noted that the free surface on which the strain measurements are made is
          in a state of plane stress, while Eqs. (7.41) and (7.43) were derived for a state of plane
          strain. However, as observed earlier, the normal to the free surface is a principal axis of
          strain and the derivations given in Sec. 7.10 remain valid.
bee80288_ch07_436-511.indd Page 496                                  10/30/10     3:33:33 PM user-f499
                                                                                                    /Users/user-f499/Desktop/Temp Work/Don't Delete Job/MHDQ251:Beer:201/ch




                                                                                 SAMPLE PROBLEM 7.6
                                                                                 A cylindrical storage tank used to transport gas under pressure has an inner
               24 in.
                                                                                 diameter of 24 in. and a wall thickness of 34 in. Strain gages attached to
                                        2                                        the surface of the tank in transverse and longitudinal directions indicate
                                                1                                strains of 255 3 1026 and 60 3 1026 in./in. respectively. Knowing that a
                                                                                 torsion test has shown that the modulus of rigidity of the material used in
                                                                                 the tank is G 5 11.2 3 106 psi, determine (a) the gage pressure inside
                                                                                 the tank, (b) the principal stresses and the maximum shearing stress in the
                                                                                 wall of the tank.




                                                                                 SOLUTION
                                                                                      a. Gage Pressure Inside Tank. We note that the given strains are the
                                                                                 principal strains at the surface of the tank. Plotting the corresponding points
                                                                                 A and B, we draw Mohr’s circle for strain. The maximum in-plane shearing
                                                                                 strain is equal to the diameter of the circle.

                                                                                   gmax 1in plane2 5 P1 2 P2 5 255 3 1026 2 60 3 1026 5 195 3 1026 rad
             (10–6 rad)
           2
                                   D
                                                                                 From Hooke’s law for shearing stress and strain, we have
                                                        1
                                                        2 max (in plane)
           O         B            C                                                             tmax 1in plane2 5 Ggmax 1in plane2
                                                    A      (10–6 in./in.)                                      5 111.2 3 106 psi2 1195 3 1026 rad2
                   2
                    60
                                                                                                                5 2184 psi 5 2.184 ksi
                                   E
                                                                                 Substituting this value and the given data in Eq. (7.33), we write
                         1       255

                                                                                                                      pr                p112 in.2
                                                                                                  tmax 1in plane2 5        2184 psi 5
                                                                                                                      4t                410.75 in.2

                                                                                 Solving for the gage pressure p, we have
                                                                                                                                                      p 5 546 psi ◀
                
                                  D'  max (in plane)           2.184 ksi             b. Principal Stresses and Maximum Shearing Stress. Recalling that,
                                                                                 for a thin-walled cylindrical pressure vessel, s1 5 2s2, we draw Mohr’s circle
                                            D                                    for stress and obtain
        max


               O              B                          A                                   s2 5 2tmax 1in plane2 5 212.184 ksi2 5 4.368 ksi s2 5 4.37 ksi ◀
                                                              1      2      2               s1 5 2s2 5 214.368 ksi2                          s1 5 8.74 ksi ◀
                                            E                    2           2
                                                                                 The maximum shearing stress is equal to the radius of the circle of diameter
                                                                                 OA and corresponds to a rotation of 458 about a longitudinal axis.
                         2

                                      2 2
                              1                                                                            tmax 5 12 s1 5 s2 5 4.368 ksi        tmax 5 4.37 ksi ◀


     496
bee80288_ch07_436-511.indd Page 497                              10/30/10          3:33:42 PM user-f499
                                                                                                     /Users/user-f499/Desktop/Temp Work/Don't Delete Job/MHDQ251:Beer:201/ch




                                  y                                                    SAMPLE PROBLEM 7.7
                                                                                       Using a 608 rosette, the following strains have been determined at point Q
                                                    60                                 on the surface of a steel machine base:
                                  O                3                                                     P1 5 40 m      P2 5 980 m         P3 5 330 m
                                                        2 60
                                                Q                                      Using the coordinate axes shown, determine at point Q, (a) the strain com-
              z                                          1                             ponents Px, Py, and gxy, (b) the principal strains, (c) the maximum shearing
                                                                          x
                                                                                       strain. (Use n 5 0.29.)


                                                    y
                                                                                       SOLUTION
                                         y
                                                                           90°  xy       a. Strain Components ex, ey, Gxy.       For the coordinate axes shown
                                               1

                                                                                   x                         u1 5 0     u2 5 60°       u3 5 120°
                                                             1            x
                   1                                                                  Substituting these values into Eqs. (7.60), we have
                   2                     860
                                                                                                   P1 5 Px 112        1 Py 102       1 gxy 102 112
                                                                 Y
                                                                                                   P2 5 Px 10.5002 2 1 Py 10.8662 2 1 gxy 10.8662 10.5002
                             O         2 p                                                        P3 5 Px 120.5002 2 1 Py 10.8662 2 1 gxy 10.8662 120.5002
                                                                         375
                   A             F        C
                                                                                      Solving these equations for Px, Py, and gxy, we obtain
                                                                     B
             375                     R                                                                                                                P2 2 P3
                                                                                                   Px 5 P1     Py 5 13 12P2 1 2P3 2 P1 2      gxy 5
                              X                                                                                                                        0.866
                                                                                       Substituting the given values for P1, P2, and P3, we have
              40                 410
                                                                                       Px 5 40 m               Py 5 13 3 219802 1 213302 2 404        Py 5 1860 m ◀
                             450
                                                                                                              gxy 5 1980 2 3302y0.866                  gxy 5 750 m ◀
                                         b                                             These strains are indicated on the element shown.
                         b                                                                  b. Principal Strains. We note that the side of the element associated
                                                                                       with Px rotates counterclockwise; thus, we plot point X below the horizontal
                             1
                                                                                       axis, i.e., X(40, 2375). We then plot Y(860, 1375) and draw Mohr’s circle.
                                                                                                             Pave 5 12 1860 m 1 40 m2 5 450 m
                                                                 21.2                                      R 5 21375 m2 2 1 1410 m2 2 5 556 m
                                  1                a
                                                                  a                                            375 m
                                                                                                    tan 2up 5              2up 5 42.4°i    up 5 21.2°i
                         1                                                                                    410 m
                         2
                                          D'                                           Points A and B correspond to the principal strains. We have

                                                                     1
                                                                                                              Pa 5 Pave 2 R 5 450 m 2 556 m            Pa 5 2106 m ◀
                                                                       
                                                                     2 max                                    Pb 5 Pave 1 R 5 450 m 1 556 m           Pb 5 11006 m ◀
                   C A
                                                                                       Since sz 5 0 on the surface, we use Eq. (7.59) to find the principal strain Pc:
                                                                     B         
                                                                                                 n                   0.29
                                                                                       Pc 5 2       1Pa 1 Pb 2 5 2          12106 m 1 1006 m2 Pc 5 2368 m ◀
                                                                                                12n                1 2 0.29

                                         a                                                 c. Maximum Shearing Strain. Plotting point C and drawing Mohr’s
                                                                                       circle through points B and C, we obtain point D9 and write
                                              1006
                       368                                                                                      1        1
                                                                                                                2 gmax 5 2 11006 m 1 368 m2           gmax 5 1374 m ◀


                                                                                                                                                                   497
bee80288_ch07_436-511.indd Page 498       10/30/10      3:33:54 PM user-f499
                                                                          /Users/user-f499/Desktop/Temp Work/Don't Delete Job/MHDQ251:Beer:201/ch




                                                     PROBLEMS
           y
                            y'
                                                          7.128 through 7.131 For the given state of plane strain, use the
                                                                method of Sec. 7.10 to determine the state of plane strain associ-
                                                   x'           ated with axes x9 and y9 rotated through the given angle u.
                                               
                        x
           Fig. P7.128 through P7.135                                                   Px           Py            gxy          u
                                                          7.128 and 7.132            2500m         1250m            0         158 l
                                                          7.129 and 7.133            1240m         1160m          1150m       608 i
                                                          7.130 and 7.134            2800m         1450m          1200m       258 i
                                                          7.131 and 7.135              0           1320m          2100m       308 l



                                                          7.132 through 7.135 For the given state of plane strain, use Mohr’s
                                                                circle to determine the state of plane strain associated with axes x9
                                                                and y9 rotated through the given angle u.

                                                          7.136 through 7.139 The following state of strain has been mea-
                                                                sured on the surface of a thin plate. Knowing that the surface of
                                                                the plate is unstressed, determine (a) the direction and magnitude
                                                                of the principal strains, (b) the maximum in-plane shearing strain,
                                                                (c) the maximum shearing strain. (Use n 5 13)


                                                                                        Px                 Py                 gxy
                                                                   7.136              2260m               260m              1480m
                                                                   7.137              2600m               2400m             1350m
                                                                   7.138              1160m               2480m             2600m
                                                                   7.139              130m                1570m             1720m



                                                         7.140 through 7.143 For the given state of plane strain, use Mohr’s
                                                               circle to determine(a) the orientation and magnitude of the prin-
                                                               cipal strains, (b) the maximum in-plane strain, (c) the maximum
                                                               shearing strain.


                                                                                        Px                 Py                 gxy
                                                                   7.140              160m                1240m             250m
                                                                   7.141              1400m               1200m             1375m
                                     45                            7.142              1300m               160m              1100m
                                 3                                 7.143              2180m               2260m             1315m

                                          30
                                     2
                                                   x     7.144 Determine the strain Px knowing that the following strains have
                                          15
                                                               been determined by use of the rosette shown:
                                     1
                         Fig. P7.144                                        P1 5 1480m        P2 5 2120m        P3 5 180m
     498
bee80288_ch07_436-511.indd Page 499               10/30/10               3:34:07 PM user-f499
                                                                                           /Users/user-f499/Desktop/Temp Work/Don't Delete Job/MHDQ251:Beer:201/ch




           7.145 The strains determined by the use of the rosette shown during the                                                         Problems
                                                                                                                                                      499
                 test of a machine element are
                                                                                                                        y
                                P1 5 1600m                      P2 5 1450m                  P3 5 275m
                   Determine (a) the in-plane principal strains, (b) the in-plane maxi-                                           30
                   mum shearing strain.                                                                                     2
                                                                                                                    3
                                                                                                                             1
           7.146 The rosette shown has been used to determine the following strains
                                                                                                                                  30
                 at a point on the surface of a crane hook:                                                                            x
                                                                                                                    Fig. P7.145
                        P1 5 1420 3 1026 in./in.     P2 5 245 3 1026 in./in.
                                                    26
                                      P4 5 1165 3 10 in./in.
                   (a) What should be the reading of gage 3? (b) Determine the
                   principal strains and the maximum in-plane shearing strain.

                                                                3
                                                       45                45
                                              4                                2

                                                                                   45
                                                                                        1
                                                                                             x

                                              Fig. P7.146
                                                                                                                    3

           7.147 The strains determined by the use of the rosette attached as shown                                          75
                 during the test of a machine element are                                                                         2
                                                                                                                                       x
                                                  26                                                 26
                        P1 5 293.1 3 10              in./in.     P2 5 1385 3 10                           in./in.
                                                                                                                             75
                                                  P3 5 1210 3 1026 in./in.
                                                                                                                    1
                   Determine (a) the orientation and magnitude of the principal
                   strains in the plane of the rosette, (b) the maximum in-plane shear-
                   ing strain.                                                                                      Fig. P7.147

           7.148 Using a 458 rosette, the strains P1, P2, and P3 have been determined
                 at a given point. Using Mohr’s circle, show that the principal strains
                 are:
                                                                                    1/2
                                    1             1
                         Pmax, min 5 1P1 1 P3 2 6    c1P1 2 P2 2 2 1 1P2 2 P3 2 2 d
                                    2             22
                   (Hint: The shaded triangles are congruent.)

                                                            
                                                            2


                    3                                                         2
                           45                                       3
                                 2

                                                                         B                       A
                                     45                 O                                            
                                                                                        C

                                          1                      min

                                                                               1
                                                                                max

                   Fig. P7.148
bee80288_ch07_436-511.indd Page 500 11/19/10 2:58:08 PM user-f499             /Users/user-f499/Desktop/Temp Work/Don't Delete Job/MHDQ251:Beer:201/ch07




      500     Transformations of Stress and Strain        7.149 Show that the sum of the three strain measurements made with a 608
                                                                rosette is independent of the orientation of the rosette and equal to
                                                                                           P1 1 P2 1 P3 5 3Pavg
                                                                    where Pavg is the abscissa of the center of the corresponding Mohr’s
                                                                    circle.

                                                                                                    2

                                                                                3        60⬚
                                                                                                        60⬚

                                                                                                                      1
                                                                                                                  ␪
                                                                                                                      x
                                                                                Fig. P7.149

                                                          7.150 A single strain gage is cemented to a solid 4-in.-diameter steel shaft
                                                                at an angle b 5 258 with a line parallel to the axis of the shaft.
                                                                Knowing that G 5 11.5 3 106 psi, determine the torque T indi-
                                                                cated by a gage reading of 300 3 1026 in./in.




                                                                               T'
                                                                                                                ␤

                                                                                                                          T




                                                                                                        2 in.
                                                                               Fig. P7.150

                                                          7.151 Solve Prob. 7.150, assuming that the gage forms an angle b 5 358
                                                                with a line parallel to the axis of the shaft.

                                                          7.152 A single strain gage forming an angle b 5 188 with a horizontal
                                                                plane is used to determine the gage pressure in the cylindrical steel
                                                                tank shown. The cylindrical wall of the tank is 6-mm thick, has a
                                                                600-mm inside diameter, and is made of a steel with E 5 200 GPa
                                                                and n 5 0.30. Determine the pressure in the tank indicated by a
                                                                strain gage reading of 280m.




                                                                                                              ␤




                                                                                      Fig. P7.152

                                                          7.153 Solve Prob. 7.152, assuming that the gage forms an angle b 5 358
                                                                with a horizontal plane.
bee80288_ch07_436-511.indd Page 501 11/29/10 6:44:40 PM user-f499                /Users/user-f499/Desktop/Temp Work/Don't Delete Job/MHDQ251:Beer:201




             7.154 The given state of plane stress is known to exist on the surface of a                                       Problems
                                                                                                                                          501
                   machine component. Knowing that E 5 200 GPa and G 5 77.2 GPa,
                   determine the direction and magnitude of the three principal strains                150 MPa
                   (a) by determining the corresponding state of strain [use Eq. (2.43)
                   and Eq. (2.38)] and then using Mohr’s circle for strain, (b) by using
                   Mohr’s circle for stress to determine the principal planes and princi-
                   pal stresses and then determining the corresponding strains.

              7.155 The following state of strain has been determined on the surface                        75 MPa
                    of a cast-iron machine part:
                                Px 5 2720m           Py 5 2400m     gxy 5 1660m               Fig. P7.154
                      Knowing that E 5 69 GPa and G 5 28 GPa, determine the prin-
                      cipal planes and principal stresses (a) by determining the corre-
                      sponding state of plane stress [use Eq. (2.36), Eq. (2.43), and the
                      first two equations of Prob. 2.72] and then using Mohr’s circle for
                      stress, (b) by using Mohr’s circle for strain to determine the orien-
                      tation and magnitude of the principal strains and then determine
                      the corresponding stresses.

             7.156 A centric axial force P and a horizontal force Qx are both applied
                   at point C of the rectangular bar shown. A 458 strain rosette on
                   the surface of the bar at point A indicates the following strains:
                             P1 5 260 3 1026 in./in. P2 5 1240 3 1026 in./in.
                                         P3 5 1200 3 1026 in./in.
                      Knowing that E 5 29 3 106 psi and n 5 0.30, determine the
                      magnitudes of P and Qx.

                                                     y

                                     1 in.
                                                         P
                                                               Qx
                                                     C


                                                                    x

                                    12 in.




                                                3    2
                                                         45⬚
                                                 A
                                             3 in.   1
                                                     3 in.




                                    Fig. P7.156

              7.157 Solve Prob. 7.156, assuming that the rosette at point A indicates
                    the following strains:
                          P1 5 230 3 1026 in./in.     P2 5 1250 3 1026 in./in.
                                        P3 5 1100 3 1026 in./in.
bee80288_ch07_436-511.indd Page 502             10/30/10    3:34:31 PM user-f499
                                                                              /Users/user-f499/Desktop/Temp Work/Don't Delete Job/MHDQ251:Beer:201/ch




                            REVIEW AND SUMMARY


                                                             The first part of this chapter was devoted to a study of the transfor-
                                                             mation of stress under a rotation of axes and to its application to the
                                                             solution of engineering problems, and the second part to a similar
                                                             study of the transformation of strain.



                                                                           y                                y'            y
                                                                                                                      

                                                                           y
                                                                                                                 y'
                                                                                                                              x'y'            x'
                                                                                     xy

                                                                                                                                      x'
                                                                                                                                           
                                                                           Q                                          Q
                                                                                               x                                               x
                                                                                           x



                                                               z                                   z'   z


                                                                               (a)                                        (b)
                                                               Fig. 7.77




            Transformation of plane stress                   Considering first a state of plane stress at a given point Q [Sec. 7.2]
                                                             and denoting by sx, sy, and txy the stress components associated
                                                             with the element shown in Fig. 7.77a, we derived the following for-
                                                             mulas defining the components sx9, sy9, and tx9y9 associated with that
                                                             element after it had been rotated through an angle u about the z axis
                     y'         y                            (Fig. 7.77b):
                                                                                sx 1 sy     sx 2 s y
                                                                         sx¿ 5           1            cos 2u 1 txy sin 2u   (7.5)
                      min
                                          p
                                                                                    2           2
                                               max
                                                       x'                       sx 1 sy     sx 2 s y
                                                                         sy¿ 5           2            cos 2u 2 txy sin 2u    (7.7)
                                               p                                   2           2
                            Q                         x
               max                                                                 sx 2 sy
                                                                        tx¿y¿ 5 2           sin 2u 1 txy cos 2u              (7.6)
                                                                                      2
                                                                  In Sec. 7.3, we determined the values up of the angle of rotation
                                    min
                                                             which correspond to the maximum and minimum values of the nor-
              Fig. 7.78                                      mal stress at point Q. We wrote
                                                                                                  2txy
                                                                                      tan 2up 5                            (7.12)
                                                                                                sx 2 sy
        Principal planes. Principal stresses                 The two values obtained for up are 908 apart (Fig. 7.78) and define
                                                             the principal planes of stress at point Q. The corresponding values
     502
bee80288_ch07_436-511.indd Page 503 11/17/10 11:16:26 PM user-f499                  /Users/user-f499/Desktop/Temp Work/Don't Delete Job/MHDQ251:Beer:201/ch07




            of the normal stress are called the principal stresses at Q; we                                                                Review and Summary
                                                                                                                                                                         503
            obtained
                                   sx 1 sy      sx 2 sy 2                                                               y             y'
                       smax, min 5         6 a          b 1 t2xy     (7.14)
                                      2      B      2
                                                                                                                                  ␴'
            We also noted that the corresponding value of the shearing stress is                         ␴'                      ␪s
            zero. Next, we determined the values us of the angle u for which the                                                    ␶max
            largest value of the shearing stress occurs. We wrote
                                                                                                                       Q                                  x
                                                  sx 2 sy                                                ␶max                         ␪s
                                    tan 2us 5 2                         (7.15)
                                                    2txy                                                                            ␴'
            The two values obtained for us are 908 apart (Fig. 7.79). We also                                                                        x'
                                                                                                                  ␴'
            noted that the planes of maximum shearing stress are at 458 to the
                                                                                                        Fig. 7.79
            principal planes. The maximum value of the shearing stress for a
            rotation in the plane of stress is
                                              sx 2 sy 2
                                 tmax 5 a            b 1 t2xy         (7.16)                            Maximum in-plane shearing stress
                                         B       2
            and the corresponding value of the normal stresses is
                                               sx 1 sy
                                  s¿ 5 save 5                                             (7.17)
                                                  2

            We saw in Sec. 7.4 that Mohr’s circle provides an alternative method,                        Mohr’s circle for stress
            based on simple geometric considerations, for the analysis of the

                                                                         ␶

                                                                                         ␴max
                                           b


                   y                           ␴min                                    Y(␴y ,⫹␶xy)
                                                              a
                                                                                B                                 A
                                                                                                                             ␴
                 ␴y                ␴max                ␴max          O                       C        2␪p              ␶xy
                        ␶xy
                                 ␪p                                                                           X(␴x ,⫺␶xy)
                  O
                         ␴x            x        ␴min                         ␴min

                                                                                                 1
                                                                                                 2 (␴x ⫺␴y)
                                 (a)
                                                                                              (b)
            Fig. 7.80                                                                                             ␶


            transformation of plane stress. Given the state of stress shown in                                         ␴ ' ⫽ ␴ave
            black in Fig. 7.80a, we plot point X of coordinates sx, 2txy and point                                                         D
            Y of coordinates sy, 1txy (Fig. 7.80b). Drawing the circle of diame-
            ter XY, we obtain Mohr’s circle. The abscissas of the points of inter-                                                                                ␶max
                                                                                                                                               90⬚
            section A and B of the circle with the horizontal axis represent the
            principal stresses, and the angle of rotation bringing the diameter XY                            O         B            C                        A          ␴
            into AB is twice the angle u p defining the principal planes in
            Fig. 7.80a, with both angles having the same sense. We also noted
            that diameter DE defines the maximum shearing stress and the
            orientation of the corresponding plane (Fig. 7.81) [Example 7.02,                                                            E
            Sample Probs. 7.2 and 7.3].                                                                 Fig. 7.81
bee80288_ch07_436-511.indd Page 504            10/30/10            3:34:48 PM user-f499
                                                                                     /Users/user-f499/Desktop/Temp Work/Don't Delete Job/MHDQ251:Beer:201/ch




     504    Transformations of Stress and Strain                    Considering a general state of stress characterized by six stress com-
                                                                    ponents [Sec. 7.5], we showed that the normal stress on a plane of
                        General state of stress                     arbitrary orientation can be expressed as a quadratic form of the direc-
                                                                    tion cosines of the normal to that plane. This proves the existence of
             
                                                                    three principal axes of stress and three principal stresses at any given
                                                                    point. Rotating a small cubic element about each of the three principal
                                                                    axes [Sec. 7.6], we drew the corresponding Mohr’s circles that yield
                                                                    the values of smax, smin, and tmax (Fig. 7.82). In the particular case of
                                                        max        plane stress, and if the x and y axes are selected in the plane of stress,
                    C           B                  A
                                                                    point C coincides with the origin O. If A and B are located on opposite
            O                                                       sides of O, the maximum shearing stress is equal to the maximum
                                                                    “in-plane’’ shearing stress as determined in Secs. 7.3 or 7.4. If A and
                                                                    B are located on the same side of O, this will not be the case. If sa .
                  min                                               sb . 0, for instance the maximum shearing stress is equal to 12 sa and
                                                                    corresponds to a rotation out of the plane of stress (Fig. 7.83).
                               max
                                                                                            
            Fig. 7.82
                                                                                                                 D'
                                                                                                                          D
                                                                                                                                    max   1
                                                                                                                                           2 a

                                                                                      Z   O                 B                      A




                                                                                                                  E'
                                                                                                  min       0
                                                                                                                max       a


                                                                                      Fig. 7.83

        Yield criteria for ductile materials                        Yield criteria for ductile materials under plane stress were developed
                                                                    in Sec. 7.7. To predict whether a structural or machine component will
                                                                    fail at some critical point due to yield in the material, we first determine
                                                                    the principal stresses sa and sb at that point for the given loading
                                                                    condition. We then plot the point of coordinates sa and sb. If this point
                                                                    falls within a certain area, the component is safe; if it falls outside, the
                                                                    component will fail. The area used with the maximum-shearing-strength
                                                                    criterion is shown in Fig. 7.84 and the area used with the maximum-
                                                                    distortion-energy criterion in Fig. 7.85. We note that both areas depend
                                                                    upon the value of the yield strength sY of the material.
                                     b                                                                                b


                               Y                                                                            Y                   A
                                                                                                        C

                                                                                           Y
                                                                                                                          O
                  Y            O               Y
                                                               a
                                                                                                                                   Y
                                                                                                                                            a



                                                                                                                              D
                                      Y                                                      B                         Y


                 Fig. 7.84                                                             Fig. 7.85
bee80288_ch07_436-511.indd Page 505     10/30/10       3:34:57 PM user-f499
                                                                         /Users/user-f499/Desktop/Temp Work/Don't Delete Job/MHDQ251:Beer:201/ch




          Fracture criteria for brittle materials under plane stress were devel-                                   Review and Summary
                                                                                                                                        505
          oped in Sec. 7.8 in a similar fashion. The most commonly used is
          Mohr’s criterion, which utilizes the results of various types of test           Fracture criteria for brittle materials
          available for a given material. The shaded area shown in Fig. 7.86 is
          used when the ultimate strengths sUT and sUC have been deter-
          mined, respectively, from a tension and a compression test. Again,
          the principal stresses sa and sb are determined at a given point of
          the structural or machine component being investigated. If the cor-
          responding point falls within the shaded area, the component is safe;
          if it falls outside, the component will rupture.



                                                   b

                                                       UT




                             UC                                   UT   a




                                                       UC



                            Fig. 7.86




          In Sec. 7.9, we discussed the stresses in thin-walled pressure vessels          Cylindrical pressure vessels
          and derived formulas relating the stresses in the walls of the vessels
          and the gage pressure p in the fluid they contain. In the case of a
          cylindrical vessel of inside radius r and thickness t (Fig. 7.87), we                        y
          obtained the following expressions for the hoop stress s1 and the
          longitudinal stress s2:
                                                                                                                       1
                                          pr                      pr                                                               t
                                                                                                               2
                                  s1 5                 s2 5                (7.30, 7.31)                                    2
                                           t                      2t                                               1           r
          We also found that the maximum shearing stress occurs out of the                z
                                                                                                                                        x
          plane of stress and is
                                                            pr                            Fig. 7.87
                                        tmax 5 s2 5                             (7.34)
                                                            2t
          In the case of a spherical vessel of inside radius r and thickness t            Spherical pressure vessels
          (Fig. 7.88), we found that the two principal stresses are equal:
                                                            pr
                                        s1 5 s2 5                               (7.36)             1
                                                            2t
                                                                                              2
          Again, the maximum shearing stress occurs out of the plane of stress;                    2       1
                                                                                               1
          it is
                                                             pr
                                      tmax 5 12 s1 5                            (7.37)
                                                             4t                           Fig. 7.88
bee80288_ch07_436-511.indd Page 506                                      10/30/10        3:35:03 PM user-f499
                                                                                                           /Users/user-f499/Desktop/Temp Work/Don't Delete Job/MHDQ251:Beer:201/ch




     506        Transformations of Stress and Strain                                      The last part of the chapter was devoted to the transformation of
                                                                                          strain. In Secs. 7.10 and 7.11, we discussed the transformation of
                Transformation of plane strain                                            plane strain and introduced Mohr’s circle for plane strain. The dis-
                                                                                          cussion was similar to the corresponding discussion of the transfor-
                                                                                          mation of stress, except that, where the shearing stress t was used,
                                                                                          we now used 12 g, that is, half the shearing strain. The formulas
                                                                                          obtained for the transformation of strain under a rotation of axes
                                                                                          through an angle u were
                                                                                                              Px 1 Py    Px 2 Py           gxy
                                                                                                       Px¿ 5          1          cos 2u 1      sin 2u (7.44)
                                                                                                                 2           2              2
                                                                                                              Px 1 Py    Px 2 Py           gxy
                                                                                                       Py¿ 5          2          cos 2u 2      sin 2u (7.45)
                                                                                                                 2           2              2
                                                                                                      gx¿y¿ 5 21Px 2 Py 2 sin 2u 1 gxy cos 2u         (7.49)
                                   Mohr’s circle for strain                               Using Mohr’s circle for strain (Fig. 7.89), we also obtained the fol-
         1
         2
                                                                                         lowing relations defining the angle of rotation up corresponding to
                                                                                          the principal axes of strain and the values of the principal strains
                                              D
                                                                                          Pmax and Pmin:
                                                                     1                                                           gxy
                         Y                                           2 max (in plane)                             tan 2up 5                          (7.52)
                                                                                                                              Px 2 Py
        O                B                  C              2 p A                                    Pmax 5 Pave 1 R     and        Pmin 5 Pave 2 R   (7.51)
                                                                                          where
                 min                                           X
                                                                                                   Px 1 Py                          Px 2 Py 2  gxy 2
                          ave
                                                 E                                        Pave 5                 and       R5       a      b 1a b           (7.50)
                                                                                                     2                            B    2        2
                                     max                                                 The maximum shearing strain for a rotation in the plane of strain
                                                                                          was found to be
                                             (a)
                                                                                                             gmax 1in plane2 5 2R 5 21Px 2 Py 2 2 1 g2xy    (7.53)
            b        y
                                   s                                                           Section 7.12 was devoted to the three-dimensional analysis of
                                                                                          strain, with application to the determination of the maximum shear-
                p                                s (1   min)                          ing strain in the particular cases of plane strain and plane stress. In
                                                                                          the case of plane stress, we also found that the principal strain Pc in
                                                  )                          a
                                             max                                        a direction perpendicular to the plane of stress could be expressed
                                   s (1
                                            p
                                                                                          as follows in terms of the “in-plane’’ principal strains Pa and Pb:
                                                                         x                                                       n
                                                                                                                       Pc 5 2       1Pa 1 Pb 2              (7.59)
                                             (b)                                                                                12n
       Fig. 7.89                                                                          Finally, we discussed in Sec. 7.13 the use of strain gages to measure
                                                                                          the normal strain on the surface of a structural element or machine
                      Strain gages. Strain rosette                                        component. Considering a strain rosette consisting of three gages
                                                                                          aligned along lines forming respectively, angles u1, u2, and u3 with
                                                 L2                                       the x axis (Fig. 7.90), we wrote the following relations among the
                                                                                          measurements P1, P2, P3 of the gages and the components Px, Py, gxy
                                                      2                                  characterizing the state of strain at that point:
                                                                                                         P1 5 Px cos2 u1 1 Py sin2 u1 1 gxy sin u1 cos u1
                 L3                                                      1       L1
                                                           2                                            P2 5 Px cos2 u2 1 Py sin2 u2 1 gxy sin u2 cos u2   (7.60)
                                             3
                             3
                                                                                                         P3 5 Px cos2 u3 1 Py sin2 u3 1 gxy sin u3 cos u3
                                                     O              1              x          These equations can be solved for Px, Py, and gxy, once P1, P2,
                 Fig. 7.90                                                                and P3 have been determined.