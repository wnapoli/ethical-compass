import { useMemo, useReducer } from 'react'
import { QUESTIONS } from './data/questions.js'
import { seededShuffle } from './util.js'
import LandingScreen from './components/LandingScreen.jsx'
import QuizScreen from './components/QuizScreen.jsx'
import ResultsScreen from './components/ResultsScreen.jsx'

const initialState = {
  view: 'landing', // 'landing' | 'quiz' | 'results'
  currentQuestionIndex: 0,
  responses: {} // questionId -> -3..3
}

function reducer(state, action) {
  switch (action.type) {
    case 'START':
      return { ...initialState, view: 'quiz', seed: action.seed }
    case 'ANSWER':
      return { ...state, responses: { ...state.responses, [action.id]: action.value } }
    case 'NEXT':
      return { ...state, currentQuestionIndex: Math.min(state.currentQuestionIndex + 1, action.max) }
    case 'BACK':
      return { ...state, currentQuestionIndex: Math.max(state.currentQuestionIndex - 1, 0) }
    case 'FINISH':
      return { ...state, view: 'results' }
    case 'RESTART':
      return initialState
    default:
      return state
  }
}

export default function App() {
  const [state, dispatch] = useReducer(reducer, initialState)

  // Seed fixed per sitting; question order stable across Back/Next within the session.
  const seed = state.seed ?? 1
  const questions = useMemo(() => seededShuffle(QUESTIONS, seed), [seed])

  return (
    <div className="app">
      {state.view === 'landing' && (
        <LandingScreen
          questionCount={QUESTIONS.length}
          onStart={() => dispatch({ type: 'START', seed: (Date.now() & 0x7fffffff) || 1 })}
        />
      )}

      {state.view === 'quiz' && (
        <QuizScreen
          questions={questions}
          state={state}
          dispatch={dispatch}
        />
      )}

      {state.view === 'results' && (
        <ResultsScreen
          responses={state.responses}
          onRestart={() => dispatch({ type: 'RESTART' })}
        />
      )}
    </div>
  )
}
