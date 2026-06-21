/* eslint-disable react-hooks/set-state-in-effect */

import { useState, useEffect } from 'react'
import { useSearchParams, Link } from 'react-router-dom'
import { supabase } from '../lib/supabase'
import AnswerResult from '../components/AnswerResult'
import { updateScore, GAME_KEYS } from '../components/ScoreBoard'

export default function ResultPage() {
  const [searchParams] = useSearchParams()
  const [quiz, setQuiz] = useState(null)
  const [color, setColor] = useState(null)
  const [images, setImages] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const quizId = searchParams.get('id')
  const selectedAnswer = searchParams.get('answer')

  useEffect(() => {
    async function fetchResult() {
      if (!quizId || !selectedAnswer) {
        setError('Missing quiz or answer information. Please go back and try again.')
        setLoading(false)
        return
      }

      try {
        // Fetch the quiz
        const { data: quizData, error: qError } = await supabase
          .from('quizzes')
          .select('*')
          .eq('id', quizId)
          .single()

        if (qError) throw qError
        setQuiz(quizData)

        // Fetch the associated color
        const { data: colorData, error: cError } = await supabase
          .from('colors')
          .select('*')
          .eq('id', quizData.color_id)
          .single()

        if (cError) throw cError
        setColor(colorData)

        // Fetch real-world images for this color
        const { data: imagesData, error: iError } = await supabase
          .from('color_images')
          .select('*')
          .eq('color_id', quizData.color_id)

        if (iError) throw iError
        setImages(imagesData || [])

        // Update the score
        updateScore(selectedAnswer === quizData.correct_answer, GAME_KEYS.colorGuess)
      } catch (err) {
        console.error(err)
        setError('Failed to load result. Please try again.')
      } finally {
        setLoading(false)
      }
    }

    fetchResult()
  }, [quizId, selectedAnswer])

  // Loading
  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center py-24">
        <div className="w-10 h-10 border-2 border-brand-200 border-t-brand-600 rounded-full animate-spin mb-4" />
        <p className="text-ink-500 text-sm">Loading result...</p>
      </div>
    )
  }

  // Error
  if (error) {
    return (
      <div className="text-center py-24 px-6 animate-fade-in-up">
        <div className="inline-flex items-center gap-2 bg-red-50 text-red-700 font-medium px-6 py-3 rounded-xl border border-red-200 dark:bg-red-900/20 dark:text-red-400 dark:border-red-800 mb-6">
          {error}
        </div>
        <br />
        <Link to="/" className="btn-primary inline-block mt-4">
          Back to Quiz
        </Link>
      </div>
    )
  }

  if (!quiz || !color) return null

  return (
    <div className="max-w-4xl mx-auto px-6 py-10">
      <AnswerResult
        quiz={quiz}
        color={color}
        selectedAnswer={selectedAnswer}
        images={images}
      />
    </div>
  )
}