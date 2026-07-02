// One axis rendered as a labelled track with the user's marker at `value` (0-100),
// optionally overlaying a tradition's position as a faint tick.
export default function AxisBar({ axis, value, traditionValue }) {
  const pct = Math.round(value)
  return (
    <div className="axis-bar">
      <div className="axis-labels">
        <span>{axis.poleA}</span>
        <span>{axis.poleB}</span>
      </div>
      <div className="axis-track">
        {traditionValue !== undefined && (
          <div className="axis-tradition-tick" style={{ left: `${traditionValue}%` }} title="Closest tradition" />
        )}
        <div className="axis-marker" style={{ left: `${pct}%` }}>
          <span className="axis-value">{pct}</span>
        </div>
      </div>
      <p className="axis-desc small">{axis.description}</p>
    </div>
  )
}
