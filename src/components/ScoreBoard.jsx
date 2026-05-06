/* eslint-disable react-refresh/only-export-components */
/* eslint-disable react-hooks/set-state-in-effect */

import { useState, useEffect } from 'react'

const STORAGE_KEY = 'colorlearn_score'

function getScore() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw) return JSON.parse(raw)
  } catch { /* ignore */ }
  return { total: 0, correct: 0, streak: 0, bestStreak: 0, xp: 0 }
}

function saveScore(score) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(score))
}

/** Call this after an answer to update the score. Returns new score. */
export function updateScore(wasCorrect) {
  const score = getScore()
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
  saveScore(score)
  return score
}

export function resetScore() {
  localStorage.removeItem(STORAGE_KEY)
}

export default function ScoreBoard() {
  const [score, setScore] = useState(getScore)

  // Re-read from localStorage periodically (cross-component sync)
  useEffect(() => {
    const interval = setInterval(() => {
      setScore(getScore())
    }, 500)
    return () => clearInterval(interval)
  }, [])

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