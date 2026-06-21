import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { GAME_KEYS, getGameScore, resetScore } from '../components/ScoreBoard'

// ─── Game definitions ────────────────────────────────────────────────────────

const GAMES = [
  {
    to: '/quiz',
    title: 'Color Guess',
    desc: 'See a color swatch and identify its name from four options. Train your color vocabulary.',
    gradient: 'linear-gradient(135deg, #E85D3A 0%, #FF9A56 100%)',
    gameKey: GAME_KEYS.colorGuess,
    accentClass: 'text-orange-500',
    borderClass: 'border-orange-200 dark:border-orange-800',
    bgClass: 'bg-orange-50 dark:bg-orange-900/20',
    icon: (
      <svg width="56" height="56" viewBox="0 0 56 56" fill="none">
        <circle cx="18" cy="22" r="14" fill="rgba(255,255,255,0.3)" />
        <circle cx="38" cy="22" r="14" fill="rgba(255,255,255,0.3)" />
        <circle cx="28" cy="34" r="14" fill="rgba(255,255,255,0.3)" />
      </svg>
    ),
  },
  {
    to: '/resistor-guess',
    title: 'Guess the Ohm',
    desc: 'Read the color bands on a resistor and calculate its resistance value.',
    gradient: 'linear-gradient(135deg, #0D9488 0%, #2DD4BF 100%)',
    gameKey: GAME_KEYS.guessOhm,
    accentClass: 'text-teal-500',
    borderClass: 'border-teal-200 dark:border-teal-800',
    bgClass: 'bg-teal-50 dark:bg-teal-900/20',
    icon: (
      <svg width="64" height="40" viewBox="0 0 64 40">
        <rect x="14" y="4" width="36" height="32" rx="8" fill="rgba(255,255,255,0.25)" stroke="rgba(255,255,255,0.4)" strokeWidth="1.5" />
        <rect x="20" y="4" width="4" height="32" rx="1" fill="#D42A2A" />
        <rect x="27" y="4" width="4" height="32" rx="1" fill="#8B2FBE" />
        <rect x="34" y="4" width="4" height="32" rx="1" fill="#EF8C00" />
        <rect x="44" y="4" width="3" height="32" rx="1" fill="#CFB53B" />
        <line x1="0" y1="20" x2="14" y2="20" stroke="rgba(255,255,255,0.5)" strokeWidth="2.5" />
        <line x1="50" y1="20" x2="64" y2="20" stroke="rgba(255,255,255,0.5)" strokeWidth="2.5" />
        <text x="32" y="25" textAnchor="middle" fill="white" fontSize="14" fontWeight="700">?</text>
      </svg>
    ),
  },
  {
    to: '/resistor-compose',
    title: 'Compose the Ohm',
    desc: 'Given a target resistance, select the correct color bands to match it.',
    gradient: 'linear-gradient(135deg, #D97706 0%, #FBBF24 100%)',
    gameKey: GAME_KEYS.composeOhm,
    accentClass: 'text-amber-500',
    borderClass: 'border-amber-200 dark:border-amber-800',
    bgClass: 'bg-amber-50 dark:bg-amber-900/20',
    icon: (
      <svg width="64" height="40" viewBox="0 0 64 40">
        <rect x="14" y="4" width="36" height="32" rx="8" fill="rgba(255,255,255,0.25)" stroke="rgba(255,255,255,0.4)" strokeWidth="1.5" />
        <rect x="20" y="4" width="4" height="32" rx="1" fill="rgba(255,255,255,0.5)" />
        <rect x="27" y="4" width="4" height="32" rx="1" fill="rgba(255,255,255,0.5)" />
        <rect x="34" y="4" width="4" height="32" rx="1" fill="rgba(255,255,255,0.5)" />
        <rect x="44" y="4" width="3" height="32" rx="1" fill="rgba(255,255,255,0.5)" />
        <line x1="0" y1="20" x2="14" y2="20" stroke="rgba(255,255,255,0.5)" strokeWidth="2.5" />
        <line x1="50" y1="20" x2="64" y2="20" stroke="rgba(255,255,255,0.5)" strokeWidth="2.5" />
        <text x="32" y="26" textAnchor="middle" fill="white" fontSize="18" fontWeight="700">+</text>
      </svg>
    ),
  },
  {
    to: '/resistor-ref',
    title: 'Resistor Formula',
    desc: 'Complete resistor color code chart with values, multipliers, and tolerance bands.',
    gradient: 'linear-gradient(135deg, #374151 0%, #6B7280 100%)',
    gameKey: null, // not a scored game
    icon: (
      <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
        <rect x="4" y="4" width="16" height="16" rx="3" fill="rgba(255,255,255,0.35)" />
        <rect x="24" y="4" width="16" height="16" rx="3" fill="rgba(255,255,255,0.25)" />
        <rect x="4" y="24" width="16" height="16" rx="3" fill="rgba(255,255,255,0.25)" />
        <rect x="24" y="24" width="16" height="16" rx="3" fill="rgba(255,255,255,0.35)" />
      </svg>
    ),
  },
]

// Only games that have a score
const SCORED_GAMES = GAMES.filter(g => g.gameKey !== null)

// ─── Progress panel component ─────────────────────────────────────────────────

function GameProgressCard({ game, onReset }) {
  const score = game._score
  const accuracy = score.total > 0 ? Math.round((score.correct / score.total) * 100) : 0
  const hasProgress = score.total > 0

  return (
    <div className={`card p-4 flex flex-col gap-3 border ${game.borderClass}`}>
      {/* Header */}
      <div className="flex items-center justify-between">
        <span className={`text-sm font-bold ${game.accentClass}`}>{game.title}</span>
        {hasProgress && (
          <button
            onClick={onReset}
            title={`Reset ${game.title} progress`}
            className="text-[10px] font-semibold text-ink-300 hover:text-red-500 uppercase tracking-wider underline underline-offset-2 transition-colors"
          >
            Reset
          </button>
        )}
      </div>

      {/* Stats */}
      {hasProgress ? (
        <div className="grid grid-cols-4 gap-1 text-center">
          <MiniStat value={score.xp} label="XP" accent={game.accentClass} />
          <MiniStat value={`${accuracy}%`} label="Acc" />
          <MiniStat value={score.streak} label="Streak" />
          <MiniStat value={score.bestStreak} label="Best" />
        </div>
      ) : (
        <p className="text-xs text-ink-300 text-center py-1">No games played yet</p>
      )}
    </div>
  )
}

function MiniStat({ value, label, accent }) {
  return (
    <div className="flex flex-col items-center">
      <span className={`text-base font-bold tabular-nums ${accent ?? 'text-ink-900'}`}>{value}</span>
      <span className="text-[9px] font-semibold text-ink-400 uppercase tracking-widest">{label}</span>
    </div>
  )
}

// ─── HomePage ─────────────────────────────────────────────────────────────────

export default function HomePage() {
  // Poll all scores so they stay in sync with gameplay
  const [scores, setScores] = useState(() =>
    Object.fromEntries(SCORED_GAMES.map(g => [g.gameKey, getGameScore(g.gameKey)]))
  )

  useEffect(() => {
    const tick = () =>
      setScores(Object.fromEntries(SCORED_GAMES.map(g => [g.gameKey, getGameScore(g.gameKey)])))
    tick()
    const id = setInterval(tick, 600)
    return () => clearInterval(id)
  }, [])

  const hasAnyProgress = SCORED_GAMES.some(g => scores[g.gameKey]?.total > 0)

  const handleResetOne = (gameKey) => {
    resetScore(gameKey)
    setScores(prev => ({ ...prev, [gameKey]: getGameScore(gameKey) }))
  }

  const handleResetAll = () => {
    resetScore() // no arg = reset all
    setScores(Object.fromEntries(SCORED_GAMES.map(g => [g.gameKey, getGameScore(g.gameKey)])))
  }

  return (
    <div className="relative overflow-hidden min-h-[calc(100vh-4rem)]">
      {/* Background blobs */}
      <div className="absolute w-[400px] h-[400px] rounded-full bg-brand-600 opacity-[0.07] blur-[90px] -top-24 -left-24 pointer-events-none" style={{ animation: 'blobFloat 22s ease-in-out infinite' }} />
      <div className="absolute w-[350px] h-[350px] rounded-full bg-teal-500 opacity-[0.07] blur-[90px] top-48 -right-20 pointer-events-none" style={{ animation: 'blobFloat 22s ease-in-out infinite', animationDelay: '-5s' }} />
      <div className="absolute w-[300px] h-[300px] rounded-full bg-amber-500 opacity-[0.07] blur-[90px] -bottom-12 left-1/3 pointer-events-none" style={{ animation: 'blobFloat 22s ease-in-out infinite', animationDelay: '-10s' }} />

      <div className="relative z-10 max-w-5xl mx-auto px-6 py-10">
        {/* Hero */}
        <div className="text-center mb-8 animate-fade-in-up">
          <h1 className="text-3xl sm:text-4xl font-bold text-ink-900 dark:text-ink-900 mb-3">
            Welcome to <span className="text-brand-600 dark:text-brand-400">Color</span>Learn
          </h1>
          <p className="text-ink-500 dark:text-ink-500 max-w-md mx-auto">
            Master color recognition and electronic components through interactive games.
          </p>
        </div>

        {/* ── Your Progress Panel ── */}
        <div className="mb-10 animate-fade-in-up" style={{ animationDelay: '.07s' }}>
          <div className="card p-5">
            {/* Section header */}
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-sm font-bold text-ink-700 dark:text-ink-700 uppercase tracking-widest">
                Your Progress
              </h2>
              {hasAnyProgress && (
                <button
                  onClick={handleResetAll}
                  className="text-[10px] font-semibold text-ink-300 hover:text-red-500 uppercase tracking-wider underline underline-offset-2 transition-colors"
                >
                  Reset All Progress
                </button>
              )}
            </div>

            {/* 3-column grid of game progress cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {SCORED_GAMES.map(game => (
                <GameProgressCard
                  key={game.gameKey}
                  game={{ ...game, _score: scores[game.gameKey] }}
                  onReset={() => handleResetOne(game.gameKey)}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Game Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {GAMES.map((game, i) => (
            <Link
              key={game.to}
              to={game.to}
              className="group rounded-2xl overflow-hidden border border-surface-200 dark:border-surface-200 bg-surface-50 dark:bg-surface-50 transition-all duration-250 hover:-translate-y-1.5 hover:shadow-xl animate-fade-in-up"
              style={{ animationDelay: `${0.12 + i * 0.07}s` }}
            >
              <div
                className="h-40 flex items-center justify-center"
                style={{ background: game.gradient }}
              >
                {game.icon}
              </div>
              <div className="p-5">
                <h3 className="font-bold text-base text-ink-900 dark:text-ink-900 mb-1">{game.title}</h3>
                <p className="text-sm leading-relaxed text-ink-500 dark:text-ink-500">{game.desc}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* Blob animation keyframe */}
      <style>{`
        @keyframes blobFloat {
          0%, 100% { transform: translate(0, 0) scale(1); }
          25% { transform: translate(30px, -40px) scale(1.08); }
          50% { transform: translate(-20px, 20px) scale(0.95); }
          75% { transform: translate(40px, 10px) scale(1.05); }
        }
      `}</style>
    </div>
  )
}