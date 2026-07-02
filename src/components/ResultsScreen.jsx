import { useMemo } from 'react'
import { AXES } from '../data/axes.js'
import { QUESTIONS } from '../data/questions.js'
import { TRADITIONS } from '../data/traditions.js'
import { scoreAxes, matchTradition } from '../scoring.js'
import AxisBar from './AxisBar.jsx'

export default function ResultsScreen({ responses, onRestart }) {
  const scores = useMemo(() => scoreAxes(responses, QUESTIONS), [responses])
  const { closest, secondary } = useMemo(() => matchTradition(scores, TRADITIONS), [scores])

  return (
    <div className="screen results">
      <h1>Your Ethical Compass</h1>

      <section className="axes">
        {AXES.map(axis => (
          <AxisBar
            key={axis.id}
            axis={axis}
            value={scores[axis.id] ?? 50}
            traditionValue={closest ? closest.tradition.profile[axis.id] : undefined}
          />
        ))}
      </section>

      {closest && (
        <section className="tradition-callout">
          <p className="callout-eyebrow">Closest tradition</p>
          <h2>{closest.tradition.name}</h2>
          <p className="callout-desc">{closest.tradition.description}</p>
          {secondary && (
            <p className="secondary-match">
              Also leaning toward <strong>{secondary.tradition.name}</strong>.
            </p>
          )}
        </section>
      )}

      <section className="share-card">
        <p className="share-title">✦ Ethical Compass</p>
        <ul>
          {AXES.map(axis => {
            const v = Math.round(scores[axis.id] ?? 50)
            const leaning = v === 50 ? 'balanced' : v > 50 ? axis.poleB : axis.poleA
            return (
              <li key={axis.id}>
                <span>{axis.poleA} / {axis.poleB}</span>
                <span className="share-value">{v} · {leaning}</span>
              </li>
            )
          })}
        </ul>
        {closest && <p className="share-tradition">≈ {closest.tradition.name}</p>}
      </section>

      <button className="btn primary" onClick={onRestart}>
        Retake the test
      </button>
    </div>
  )
}
