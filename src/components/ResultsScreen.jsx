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
      <div className="masthead">
        <p className="kicker">Your reading</p>
        <h1>The Ethical Compass</h1>
      </div>

      {closest && (
        <section className="tradition-callout">
          <p className="callout-eyebrow">Closest tradition</p>
          <h2>{closest.tradition.name}</h2>
          <p className="callout-desc">{closest.tradition.description}</p>
          {secondary && (
            <p className="secondary-match">
              with a second leaning toward <strong>{secondary.tradition.name}</strong>
            </p>
          )}
        </section>
      )}

      <section className="axes">
        {AXES.map(axis => (
          <AxisBar
            key={axis.id}
            axis={axis}
            value={scores[axis.id] ?? 50}
            traditionValue={closest ? closest.tradition.profile[axis.id] : undefined}
          />
        ))}
        {closest && (
          <p className="tradition-legend">
            <span className="swatch" aria-hidden="true" /> gilt tick marks {closest.tradition.name}
          </p>
        )}
      </section>

      <section className="share-card">
        <p className="share-title">✦ Ethical Compass — summary</p>
        <ul>
          {AXES.map(axis => {
            const v = Math.round(scores[axis.id] ?? 50)
            const leaning = v === 50 ? 'balanced' : v > 50 ? axis.poleB : axis.poleA
            return (
              <li key={axis.id}>
                <span className="pair">{axis.poleA} / {axis.poleB}</span>
                <span className="share-value">{v} · <span className="lean">{leaning}</span></span>
              </li>
            )
          })}
        </ul>
        {closest && <p className="share-tradition">≈ {closest.tradition.name}</p>}
      </section>

      <div className="actions">
        <button className="btn" onClick={onRestart}>
          Retake the survey
        </button>
      </div>
    </div>
  )
}
