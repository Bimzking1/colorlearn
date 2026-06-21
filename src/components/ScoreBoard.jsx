/* eslint-disable react-refresh/only-export-components */
/* eslint-disable react-hooks/set-state-in-effect */

import { useState, useEffect } from 'react'

// Named keys for each game — import these wherever you call updateScore / resetScore
export const GAME_KEYS = {
  colorGuess: 'colorlearn_score_color_guess',
  guessOhm:   'colorlearn_score_guess_ohm',
  composeOhm: 'colorlearn_score_compose_ohm',
}

const EMPTY_SCORE = () => ({ total: 0, correct: 0, streak: 0, bestStreak: 0, xp: 0 })

function getScore(gameKey) {
  try {
    const raw = localStorage.getItem(gameKey)
    if (raw) return JSON.parse(raw)
  } catch { /* ignore */ }
  return EMPTY_SCORE()
}

function saveScore(gameKey, score) {
  localStorage.setItem(gameKey, JSON.stringify(score))
}

/** Call this after an answer to update the score for a specific game. Returns new score. */
export function updateScore(wasCorrect, gameKey) {
  const score = getScore(gameKey)
  score.total += 1
  if (wasCorrect) {
    score.correct += 1
    score.streak += 1
    // Streak bonus: up to +10 extra XP for long streaks
    score.xp += 10 + Math.min(score.streak - 1, 5) * 2
    if (score.streak > score.bestStreak) {
      score.bestStreak = score.streak
    }
  } else {
    score.streak = 0
    score.xp += 2 // Participation XP
  }
  saveScore(gameKey, score)
  return score
}

/**
 * Reset score for a specific game (pass gameKey), or reset ALL games (pass no argument).
 */
export function resetScore(gameKey) {
  if (gameKey) {
    localStorage.removeItem(gameKey)
  } else {
    Object.values(GAME_KEYS).forEach(k => localStorage.removeItem(k))
  }
}

/** Returns the current score object for a given gameKey (read-only snapshot). */
export function getGameScore(gameKey) {
  return getScore(gameKey)
}

export default function ScoreBoard({ gameKey }) {
  const [score, setScore] = useState(() => getScore(gameKey))

  // Re-read from localStorage periodically (cross-component sync)
  useEffect(() => {
    setScore(getScore(gameKey))
    const interval = setInterval(() => {
      setScore(getScore(gameKey))
    }, 500)
    return () => clearInterval(interval)
  }, [gameKey])

  const accuracy = score.total > 0 ? Math.round((score.correct / score.total) * 100) : 0

  return (
    <div className="flex items-center gap-5">
      <StatBlock value={score.xp} label="XP" highlight />
      <Divider />
      <StatBlock value={`${accuracy}%`} label="Accuracy" />
      <Divider />
      <StatBlock value={score.streak} label="Streak" />
      <Divider />
      <StatBlock value={score.bestStreak} label="Best" />
    </div>
  )
}

function StatBlock({ value, label, highlight }) {
  return (
    <div className="text-center">
      <div className={`text-2xl font-bold tabular-nums ${highlight ? 'text-brand-600' : 'text-ink-900'}`}>
        {value}
      </div>
      <div className="text-[10px] font-semibold text-ink-500 uppercase tracking-widest mt-0.5">
        {label}
      </div>
    </div>
  )
}

function Divider() {
  return <div className="w-px h-8 bg-surface-200" />
}