import { AXES } from '../data/axes.js'

export default function LandingScreen({ questionCount, onStart }) {
  return (
    <div className="screen landing">
      <div className="compass-mark" aria-hidden="true">✦</div>
      <h1>Ethical Compass</h1>
      <p className="tagline">
        A political-compass–style test for your moral philosophy. Answer {questionCount} statements
        and see where you land across four ethical axes — then which tradition you sit closest to.
      </p>

      <ul className="axis-legend">
        {AXES.map(a => (
          <li key={a.id}>
            <span className="pole">{a.poleA}</span>
            <span className="dash">↔</span>
            <span className="pole">{a.poleB}</span>
            <span className="axis-desc">{a.description}</span>
          </li>
        ))}
      </ul>

      <button className="btn primary" onClick={onStart}>
        Begin the test
      </button>
      <p className="fineprint">
        No account, no tracking, nothing saved — everything stays in this browser session.
      </p>
    </div>
  )
}
