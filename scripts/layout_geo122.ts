// scratch: recompute the geo122 B1 layout to identify colliding chips
const G122_M: number[][] = [
  [6, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
  [4, 6, 0, 0, 0, 0, 0, 0, 0, 0, 0],
  [0, 1, 10, 0, 0, 0, 0, 0, 0, 0, 0],
  [0, 0, 4, 6, 0, 0, 0, 0, 0, 0, 0],
  [0, 0, 2, 4, 5, 0, 0, 0, 0, 0, 0],
  [0, 0, 2, 1, 3, 1, 0, 0, 0, 0, 0],
  [0, 0, 1, 4, 1, 3, 7, 0, 0, 0, 0],
  [3, 0, 3, 3, 0, 1, 3, 3, 0, 0, 0],
  [2, 0, 0, 2, 0, 2, 1, 0, 3, 0, 0],
  [0, 0, 0, 3, 0, 0, 0, 1, 4, 9, 0],
  [3, 4, 0, 0, 0, 0, 0, 0, 0, 2, 0],
]
const G122_LESSONS = [4, 4, 6, 4, 4, 3, 8, 4, 3, 5, 3]
const n = 11
const X: number[] = [], R: number[] = []
for (let i = 0; i < n; i++) { X.push(68 + i * 61); R.push(14 + G122_LESSONS[i] * 1.25) }
const outd = G122_M.map((row) => row.reduce((a, b) => a + b, 0))
const ind: number[] = Array(n).fill(0)
for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) ind[j] += G122_M[i][j]
const Y: number[] = []
for (let i = 0; i < n; i++) Y.push(280 + (outd[i] - ind[i]) * 9)
const linkW = (i: number, j: number): number => (i === j ? 0 : G122_M[i][j] + G122_M[j][i])
for (let it = 0; it < 90; it++) {
  for (let i = 0; i < n; i++) {
    let sw = 0, sy = 0
    for (let j = 0; j < n; j++) { const w = linkW(i, j); if (w > 0) { sw += w; sy += w * Y[j] } }
    if (sw > 0) Y[i] = 0.4 * Y[i] + 0.6 * (sy / sw)
    Y[i] = Math.max(140, Math.min(440, Y[i]))
  }
}
for (let pass = 0; pass < 60; pass++) {
  for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) {
    if (Math.abs(X[i] - X[j]) < 80 && Math.abs(Y[i] - Y[j]) < R[i] + R[j] + 24) {
      const push = (R[i] + R[j] + 24 - Math.abs(Y[i] - Y[j])) / 2 + 1
      const dir = Y[i] <= Y[j] ? -1 : 1
      Y[i] += dir * push * 0.5; Y[j] -= dir * push * 0.5
    }
  }
  for (let i = 0; i < n; i++) Y[i] = Math.max(140, Math.min(440, Y[i]))
}
const upper = (i: number): boolean => Y[i] < 300
console.log('nodes:', X.map((x, i) => `ch${i + 1}(${x.toFixed(0)},${Y[i].toFixed(0)}) R${R[i].toFixed(0)}${upper(i) ? 'U' : 'L'}`).join(' '))
const rim = (i: number, toward: number, back = 2): [number, number] => {
  const dx = X[toward] - X[i], dy = Y[toward] - Y[i]
  const len = Math.hypot(dx, dy)
  return [X[i] + (dx / len) * (R[i] + back), Y[i] + (dy / len) * (R[i] + back)]
}
const bowOverride: Record<string, number> = { '2,7': 80, '2,5': -40, '3,6': -16, '3,8': -18, '5,8': -20 }
const chips: Array<{ key: string; x: number; y: number; w: number }> = []
for (let r = 1; r < n; r++) {
  for (let c = 0; c < r; c++) {
    const w = G122_M[r][c]
    if (w <= 0) continue
    if ((c === 0 && r === 10) || (c === 0 && r === 8) || (c === 0 && r === 7) || (c === 1 && r === 10)) continue
    if (w < 2) continue // only chipped edges
    const key = c + ',' + r
    let bow = 0
    if (key in bowOverride) bow = bowOverride[key]
    else if (upper(c) === upper(r)) {
      const chord = Math.hypot(X[r] - X[c], Y[r] - Y[c])
      bow = upper(c) ? -Math.min(160, 40 + chord * 0.3) : Math.min(160, 40 + chord * 0.3)
    } else bow = (c + r) % 2 === 0 ? 14 : -14
    const [sx, sy] = rim(c, r)
    const dx = X[r] - X[c], dy = Y[r] - Y[c]
    const len = Math.hypot(dx, dy)
    const ux = dx / len, uy = dy / len
    const [ex0, ey0] = rim(r, c, 11)
    const ex = ex0, ey = ey0
    const mx = (sx + ex) / 2, my = (sy + ey) / 2
    const cxp = mx - uy * bow, cyp = my + ux * bow
    const tx = 0.36 * sx + 0.48 * cxp + 0.16 * ex
    const ty = 0.36 * sy + 0.48 * cyp + 0.16 * ey
    chips.push({ key, x: tx, y: ty, w })
  }
}
console.log('quad chips:')
for (const ch of chips) console.log(`  ${ch.key} (ch${+ch.key.split(',')[0] + 1}->ch${+ch.key.split(',')[1] + 1}) w=${ch.w} at (${ch.x.toFixed(1)}, ${ch.y.toFixed(1)})`)
