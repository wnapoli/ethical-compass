// Data-integrity checks (PRD §6.1). Run: npm run validate
import { AXES } from './axes.js'
import { QUESTIONS } from './questions.js'
import { TRADITIONS } from './traditions.js'

const errors = []
const axisIds = new Set(AXES.map(a => a.id))

// Every question references a valid axis; no duplicate ids.
const seen = new Set()
for (const q of QUESTIONS) {
  if (seen.has(q.id)) errors.push(`Duplicate question id: ${q.id}`)
  seen.add(q.id)
  if (!axisIds.has(q.axisId)) errors.push(`${q.id} references unknown axis "${q.axisId}"`)
  if (q.direction !== 1 && q.direction !== -1) errors.push(`${q.id} has invalid direction ${q.direction}`)
}

// Balanced +1/-1 split within each axis (acquiescence control).
for (const axis of AXES) {
  const qs = QUESTIONS.filter(q => q.axisId === axis.id)
  const pos = qs.filter(q => q.direction === 1).length
  const neg = qs.filter(q => q.direction === -1).length
  if (qs.length < 6 || qs.length > 8) errors.push(`${axis.id} has ${qs.length} questions (want 6-8)`)
  if (Math.abs(pos - neg) > 1) errors.push(`${axis.id} unbalanced: ${pos} (+1) vs ${neg} (-1)`)
}

// Tradition profiles cover every axis with in-range values.
for (const t of TRADITIONS) {
  for (const axis of AXES) {
    const v = t.profile[axis.id]
    if (typeof v !== 'number') errors.push(`${t.id} missing profile value for ${axis.id}`)
    else if (v < 0 || v > 100) errors.push(`${t.id}.${axis.id} out of range: ${v}`)
  }
}

if (errors.length) {
  console.error(`✗ ${errors.length} validation error(s):`)
  for (const e of errors) console.error('  - ' + e)
  process.exit(1)
}
console.log(`✓ Data valid: ${AXES.length} axes, ${QUESTIONS.length} questions, ${TRADITIONS.length} traditions.`)
