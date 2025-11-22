export function snapAngle(angle) {
  const snaps = [0, 45, 90, 135, 180, -45, -90, -135]
  let best = snaps[0]
  let bestD = Infinity
  snaps.forEach(s => {
    const d = Math.abs(angle - s)
    if (d < bestD) { bestD = d; best = s }
  })
  // snap if within threshold
  return bestD <= 5 ? best : angle
}
