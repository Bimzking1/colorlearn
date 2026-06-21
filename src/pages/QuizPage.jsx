/* eslint-disable react-hooks/set-state-in-effect */

import { useState, useEffect } from 'react'
import { supabase } from '../lib/supabase'
import QuizQuestion from '../components/QuizQuestion'
import ScoreBoard, { resetScore, updateScore, GAME_KEYS } from '../components/ScoreBoard'

export default function QuizPage() {
  const [quiz, setQuiz] = useState(null)
  const [color, setColor] = useState(null)
  const [totalCount, setTotalCount] = useState(0)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const loadRandomQuiz = async () => {
    setLoading(true)
    setError(null)
    setQuiz(null)
    setColor(null)

    try {
      // Fetch all quizzes
      const { data: quizzes, error: qError } = await supabase
        .from('quizzes')
        .select('*')

      if (qError) throw qError

      if (!quizzes || quizzes.length === 0) {
        setError(
          'No quizzes available yet. Ask an admin to add some colors and quizzes first.'
        )
        return
      }

      setTotalCount(quizzes.length)

      // Pick a random quiz
      const randomQuiz = quizzes[Math.floor(Math.random() * quizzes.length)]
      setQuiz(randomQuiz)

      // Fetch the associated color
      const { data: colorData, error: cError } = await supabase
        .from('colors')
        .select('*')
        .eq('id', randomQuiz.color_id)
        .single()

      if (cError) throw cError
      setColor(colorData)
    } catch (err) {
      console.error(err)
      setError(
        'Failed to load quiz. Please check your Supabase configuration and try again.'
      )
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadRandomQuiz()
  }, [])

  return (
    <div className="max-w-3xl mx-auto px-6 py-10">
      {/* Score Board — Color Guess only */}
      <div className="flex justify-center mb-10">
        <div className="card px-8 py-4">
          <ScoreBoard gameKey={GAME_KEYS.colorGuess} />
        </div>
      </div>

      {/* Quiz count & reset */}
      {totalCount > 0 && (
        <div className="text-center mb-6">
          <span className="text-xs text-ink-300 font-medium">
            {totalCount} question{totalCount !== 1 ? 's' : ''} available
          </span>
          <button
            onClick={() => { resetScore(GAME_KEYS.colorGuess) }}
            className="ml-3 text-xs text-ink-300 hover:text-red-500 underline underline-offset-2 transition-colors"
          >
            Reset score
          </button>
        </div>
      )}

      {/* Loading State */}
      {loading && (
        <div className="flex flex-col items-center justify-center py-24">
          <div className="w-10 h-10 border-2 border-brand-200 border-t-brand-600 rounded-full animate-spin mb-4" />
          <p className="text-ink-500 text-sm">Loading quiz...</p>
        </div>
      )}

      {/* Error State */}
      {error && !loading && (
        <div className="text-center py-24 animate-fade-in-up">
          <div className="inline-flex items-start gap-2 bg-amber-50 text-amber-700 font-medium px-6 py-4 rounded-xl border border-amber-200 dark:bg-amber-900/20 dark:text-amber-400 dark:border-amber-800 mb-6 text-left max-w-md">
            <svg width="18" height="18" viewBox="0 0 20 20" fill="currentColor" className="shrink-0 mt-0.5">
              <path
                fillRule="evenodd"
                d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z"
                clipRule="evenodd"
              />
            </svg>
            <span>{error}</span>
          </div>
          <button onClick={loadRandomQuiz} className="btn-secondary">
            Try Again
          </button>
        </div>
      )}

      {/* Quiz Content */}
      {quiz && color && !loading && !error && (
        <QuizQuestion quiz={quiz} color={color} />
      )}
    </div>
  )
}