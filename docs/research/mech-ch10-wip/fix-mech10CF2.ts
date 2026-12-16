/* fix-mech10CF2.ts — RUN 19 P17 rewrite of mech10CF2 (the Atwood four-panel
 * read): the banked layout put panel A's text column at x=262 with lines up to
 * 193 units wide, overflowing the 346-wide panel into panel B (8 TEXT/RECT
 * findings on the first live audit). The rewrite keeps every fact and the
 * aria-label, restructures to title + three fact lines per panel, all
 * start-anchored inside their panels. The assembler splices this over the
 * banked function span (from the F2 banner to the F3 banner). */
function mech10CF2(): string {
  const b: string[] = []
  const panel = (x: number, y: number, w: number, title: string, facts: [string, number, string][], titleInk: string): void => {
    b.push(mech10CRect(x, y, w, 150, c10C.panel, '', 0, 10))
    b.push(mech10CRect(x, y, 6, 150, c10C.teal, '', 0, 10))
    b.push(mech10CTxt(x + 16, y + 26, title, 12.5, titleInk, 'start', '700'))
    facts.forEach((f, i) => b.push(mech10CTxt(x + 16, y + 52 + i * 22, f[0], f[1], f[2], 'start')))
  }
  panel(26, 28, 346, 'A · Newton — three rows', [
    ['T₂ = 28.1380 N · T₁ = 20.4814 N', 11, c10C.ink],
    ['torque row closes: α = 2.8712 rad s⁻²', 11, c10C.ink],
    ['→ a = 0.430683 m s⁻²', 11.5, c10C.teal],
  ], c10C.ink)
  panel(396, 28, 318, 'B · Work-energy', [
    ['after 1 m: 9.81 J = ½ M_eq v²', 11, c10C.ink],
    ['v = 0.9281 m s⁻¹', 11.5, c10C.teal],
    ['no time appears anywhere — speed from POSITION', 10.5, c10C.mid],
  ], c10C.ink)
  panel(26, 190, 346, 'C · Impulse-momentum', [
    ['19.62 N·s over 2 s = M_eq · v', 11, c10C.ink],
    ['v(2 s) = 0.8614 m s⁻¹ · s = 0.8614 m', 11, c10C.ink],
    ['the pulley sweeps θ = 5.7424 rad', 11.5, c10C.teal],
  ], c10C.ink)
  panel(396, 190, 318, 'D · Lagrange', [
    ['M_eq ÿ = (m₂ − m₁)g — one row', 11, c10C.ink],
    ['the tensions never enter the algebra', 11, c10C.ink],
    ['→ a = 9.81/22.7778 = 0.430683 m s⁻²', 11.5, c10C.teal],
  ], c10C.ink)
  return mech10CSvg(740, 360, 'Four panels showing the same Atwood witness solved by Newton work-energy impulse-momentum and Lagrange to identical digits', b.join(''))
}
