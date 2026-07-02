// Pure scoring functions (PRD §4). UI-independent and unit-testable.

// Per-axis normalized score, 0 (poleA) .. 100 (poleB). 50 = exact center.
export function scoreAxes(responses, questions) {
  const totals = {} // axisId -> { raw, count }
  for (const q of questions) {
    const r = responses[q.id]
    if (r === undefined || r === null) continue
    if (!totals[q.axisId]) totals[q.axisId] = { raw: 0, count: 0 }
    totals[q.axisId].raw += r * q.direction
    totals[q.axisId].count += 1
  }
  const scores = {}
  for (const axisId in totals) {
    const { raw, count } = totals[axisId]
    const max = 3 * count
    scores[axisId] = max === 0 ? 50 : (raw / max + 1) / 2 * 100
  }
  return scores
}

// Euclidean distance in 4D axis-space, ascending. Secondary match only if it is
// within 1.3x the closest distance (else null).
export function matchTradition(scores, traditions) {
  const axisIds = Object.keys(scores)
  const ranked = traditions
    .map(t => {
      let sum = 0
      for (const id of axisIds) {
        const d = scores[id] - t.profile[id]
        sum += d * d
      }
      return { tradition: t, distance: Math.sqrt(sum) }
    })
    .sort((a, b) => a.distance - b.distance)

  const closest = ranked[0] || null
  const runnerUp = ranked[1] || null
  const secondary =
    closest && runnerUp && runnerUp.distance <= closest.distance * 1.3 ? runnerUp : null

  return { closest, secondary, ranked }
}
