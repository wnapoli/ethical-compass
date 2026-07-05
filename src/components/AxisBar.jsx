// One axis rendered as a hairline track with a center datum, the user's marker at
// `value` (0-100), and optionally the closest tradition's position as a faint gilt tick.
export default function AxisBar({ axis, value, traditionValue }) {
  const pct = Math.round(value)
  const leanA = pct < 48
  const leanB = pct > 52
  return (
    <div className="axis-bar">
      <div className="axis-labels">
        <span className={'pole ' + (leanA ? 'lean' : leanB ? 'dim' : '')}>{axis.poleA}</span>
        <span className={'pole ' + (leanB ? 'lean' : leanA ? 'dim' : '')}>{axis.poleB}</span>
      </div>
      <div className="axis-track">
        <div className="center-tick" aria-hidden="true" />
        {traditionValue !== undefined && (
          <div className="axis-tradition-tick" style={{ left: `${traditionValue}%` }} title="Closest tradition" />
        )}
        <div className="axis-value" style={{ left: `${pct}%` }}>{pct}</div>
        <div className="axis-marker" style={{ left: `${pct}%` }} />
      </div>
      <p className="axis-desc small">{axis.description}</p>
    </div>
  )
}
