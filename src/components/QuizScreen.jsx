const LIKERT = [
  { value: 3, label: 'Strongly agree' },
  { value: 2, label: 'Agree' },
  { value: 1, label: 'Slightly agree' },
  { value: 0, label: 'Neutral' },
  { value: -1, label: 'Slightly disagree' },
  { value: -2, label: 'Disagree' },
  { value: -3, label: 'Strongly disagree' }
]

export default function QuizScreen({ questions, state, dispatch }) {
  const { currentQuestionIndex: idx, responses } = state
  const q = questions[idx]
  const total = questions.length
  const answered = responses[q.id] !== undefined
  const isLast = idx === total - 1
  const pad = n => String(n).padStart(2, '0')

  return (
    <div className="screen quiz">
      <div className="progress">
        <span className="progress-label">Statement {pad(idx + 1)}</span>
        <span className="progress-label">
          {pad(idx + 1)} <span className="of">/</span> {pad(total)}
        </span>
      </div>
      <div className="progress-track" role="progressbar" aria-valuemin={0} aria-valuemax={total} aria-valuenow={idx + 1}>
        <div className="progress-fill" style={{ width: `${(idx / total) * 100}%` }} />
      </div>

      <div className="question-card">
        <p className="statement-eyebrow">To what extent do you agree?</p>
        <p className="question-text">{q.text}</p>

        <div className="likert" role="radiogroup" aria-label="Level of agreement">
          {LIKERT.map(opt => (
            <button
              key={opt.value}
              role="radio"
              aria-checked={responses[q.id] === opt.value}
              className={'likert-opt' + (responses[q.id] === opt.value ? ' selected' : '')}
              onClick={() => dispatch({ type: 'ANSWER', id: q.id, value: opt.value })}
            >
              <span className="tick" aria-hidden="true" />
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      <div className="nav-controls">
        <button className="btn ghost" onClick={() => dispatch({ type: 'BACK' })} disabled={idx === 0}>
          ← Back
        </button>

        {isLast ? (
          <button className="btn primary" onClick={() => dispatch({ type: 'FINISH' })} disabled={!answered}>
            See results
          </button>
        ) : (
          <button
            className="btn primary"
            onClick={() => dispatch({ type: 'NEXT', max: total - 1 })}
            disabled={!answered}
          >
            Next →
          </button>
        )}
      </div>
    </div>
  )
}
