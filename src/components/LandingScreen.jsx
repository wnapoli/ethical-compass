import { AXES } from '../data/axes.js'

const ROMAN = ['I', 'II', 'III', 'IV', 'V', 'VI']

export default function LandingScreen({ questionCount, onStart }) {
  return (
    <div className="screen landing">
      <div className="masthead">
        <div className="ornament" aria-hidden="true">✦</div>
        <p className="kicker">A survey of moral intuition</p>
        <h1>The Ethical Compass</h1>
        <p className="subtitle">Where do you stand among the traditions?</p>
      </div>

      <p className="lede">
        Like a political compass for your moral philosophy, this short instrument reads{' '}
        {questionCount} statements against four enduring questions in ethics. Answer honestly and
        it will plot where you fall on each — then name the tradition your intuitions sit closest to.
      </p>

      <p className="contents-head">The four axes</p>
      <ol className="axis-legend">
        {AXES.map((a, i) => (
          <li key={a.id}>
            <span className="num" aria-hidden="true">{ROMAN[i]}</span>
            <span className="poles">
              {a.poleA}<span className="dash">—</span>{a.poleB}
            </span>
            <span className="axis-desc">{a.description}</span>
          </li>
        ))}
      </ol>

      <div className="actions">
        <button className="btn primary" onClick={onStart}>
          Begin the survey
        </button>
        <p className="fineprint">
          No account · no tracking · nothing leaves this browser
        </p>
      </div>
    </div>
  )
}
