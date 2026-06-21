import { useState, useEffect } from 'react'
import {
  generateResistor, generate5Resistor,
  fmtResistance, parseResistance, fmtMult,
} from '../data/resistorData'
import { updateScore, GAME_KEYS } from '../components/ScoreBoard'
import ResistorSVG from '../components/ResistorSVG'
import BandLabels from '../components/BandLabels'
import Modal from '../components/Modal'
import FormulaContent from '../components/FormulaContent'

// ── Mode-selector card ────────────────────────────────────────────────────────
function ModePicker({ onPick }) {
  return (
    <div className="max-w-xl mx-auto px-6 py-10 animate-fade-in-up">
      <div className="text-center mb-8">
        <h1 className="text-2xl sm:text-3xl font-bold text-ink-900 dark:text-ink-900 mb-2">Guess the Ohm</h1>
        <p className="text-ink-500 dark:text-ink-500">Choose your resistor type to begin</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        {/* 4-Band card */}
        <button
          onClick={() => onPick('4')}
          className="group card p-6 text-left hover:-translate-y-1.5 hover:shadow-xl transition-all duration-200 border-2 border-transparent hover:border-amber-400 focus:outline-none focus:border-amber-500"
        >
          {/* Mini resistor preview */}
          <div className="rounded-xl mb-5 overflow-hidden">
            <svg viewBox="0 0 200 60" className="w-full">
              <line x1="2" y1="30" x2="38" y2="30" stroke="#AAA" strokeWidth="2.5" strokeLinecap="round" />
              <line x1="162" y1="30" x2="198" y2="30" stroke="#AAA" strokeWidth="2.5" strokeLinecap="round" />
              <rect x="38" y="8" width="124" height="44" rx="10" fill="#DCC9A3" stroke="#B89B6A" strokeWidth="0.8" />
              <rect x="38" y="8" width="124" height="22" rx="10" fill="rgba(255,255,255,0.18)" />
              <rect x="55" y="8" width="10" height="44" rx="1" fill="#D42A2A" />
              <rect x="75" y="8" width="10" height="44" rx="1" fill="#8B2FBE" />
              <rect x="95" y="8" width="10" height="44" rx="1" fill="#EF8C00" />
              <rect x="135" y="8" width="8" height="44" rx="1" fill="#CFB53B" />
            </svg>
          </div>
          <div className="font-bold text-lg text-ink-900 dark:text-ink-900 mb-1 group-hover:text-amber-600 transition-colors">4-Band</div>
          <div className="text-sm text-ink-500 dark:text-ink-500">Classic beige body. Two digit bands + multiplier + tolerance.</div>
          <div className="mt-3 text-xs font-mono bg-amber-50 dark:bg-amber-900/20 text-amber-700 dark:text-amber-400 px-3 py-1.5 rounded-lg inline-block">
            R = (B₁×10 + B₂) × Mult
          </div>
        </button>

        {/* 5-Band card */}
        <button
          onClick={() => onPick('5')}
          className="group card p-6 text-left hover:-translate-y-1.5 hover:shadow-xl transition-all duration-200 border-2 border-transparent hover:border-teal-400 focus:outline-none focus:border-teal-500"
        >
          {/* Mini resistor preview */}
          <div className="rounded-xl mb-5 overflow-hidden">
            <svg viewBox="0 0 200 60" className="w-full">
              <line x1="2" y1="30" x2="38" y2="30" stroke="#AAA" strokeWidth="2.5" strokeLinecap="round" />
              <line x1="162" y1="30" x2="198" y2="30" stroke="#AAA" strokeWidth="2.5" strokeLinecap="round" />
              <rect x="38" y="8" width="124" height="44" rx="10" fill="#3ABDFC" stroke="#2F89DF" strokeWidth="0.8" />
              <rect x="38" y="8" width="124" height="22" rx="10" fill="rgba(255,255,255,0.15)" />
              <rect x="50" y="8" width="8" height="44" rx="1" fill="#D42A2A" />
              <rect x="67" y="8" width="8" height="44" rx="1" fill="#8B2FBE" />
              <rect x="84" y="8" width="8" height="44" rx="1" fill="#EF8C00" />
              <rect x="101" y="8" width="8" height="44" rx="1" fill="#1B8C1B" />
              <rect x="140" y="8" width="7" height="44" rx="1" fill="#CFB53B" />
            </svg>
          </div>
          <div className="font-bold text-lg text-ink-900 dark:text-ink-900 mb-1 group-hover:text-teal-600 transition-colors">5-Band</div>
          <div className="text-sm text-ink-500 dark:text-ink-500">Blue body. Three digit bands for higher precision values.</div>
          <div className="mt-3 text-xs font-mono bg-teal-50 dark:bg-teal-900/20 text-teal-700 dark:text-teal-400 px-3 py-1.5 rounded-lg inline-block">
            R = (B₁×100 + B₂×10 + B₃) × Mult
          </div>
        </button>
      </div>
    </div>
  )
}

// ── Main game ─────────────────────────────────────────────────────────────────
export default function ResistorGuess() {
  const [mode, setMode] = useState(null)      // null = picker shown
  const [bands, setBands] = useState(null)
  const [userInput, setUserInput] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const [correct, setCorrect] = useState(false)
  const [showTags, setShowTags] = useState(false)
  const [formulaOpen, setFormulaOpen] = useState(false)
  const [shake, setShake] = useState(false)

  // Generate a resistor whenever mode is chosen or next() is called
  useEffect(() => {
    if (mode === '4') setBands(generateResistor())
    if (mode === '5') setBands(generate5Resistor())
  }, [mode])

  const handleSubmit = (e) => {
    e.preventDefault()
    const val = parseResistance(userInput)
    if (val === null) {
      setShake(true)
      setTimeout(() => setShake(false), 500)
      return
    }
    const isCorrect = val === bands.value
    setCorrect(isCorrect)
    setSubmitted(true)
    updateScore(isCorrect, GAME_KEYS.guessOhm)
  }

  const next = () => {
    setBands(mode === '5' ? generate5Resistor() : generateResistor())
    setUserInput('')
    setSubmitted(false)
    setCorrect(false)
  }

  // ── Mode picker ────────────────────────────────────────────────────────────
  if (!mode) return <ModePicker onPick={m => { setMode(m); setBands(null) }} />

  if (!bands) return null

  return (
    <div className="max-w-xl mx-auto px-6 py-10 animate-fade-in-up">
      <div className="text-center mb-6">
        <h1 className="text-2xl sm:text-3xl font-bold text-ink-900 dark:text-ink-900 mb-2">Guess the Ohm</h1>
        <p className="text-ink-500 dark:text-ink-500">Read the color bands and type the resistance value</p>
      </div>

      {/* Toolbar */}
      <div className="flex items-center justify-center gap-2 mb-6 flex-wrap">
        {/* Mode badge + change */}
        <span className={`text-xs font-bold px-2.5 py-1 rounded-full ${mode === '5'
          ? 'bg-teal-100 dark:bg-teal-900/30 text-teal-700 dark:text-teal-300'
          : 'bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-300'}`}>
          {mode}-Band
        </span>
        <button onClick={() => { setMode(null); setBands(null); setSubmitted(false) }}
          className="text-xs text-ink-400 hover:text-ink-700 underline underline-offset-2 transition-colors">
          Change mode
        </button>
        <button onClick={() => setShowTags(s => !s)} className="btn-secondary text-xs py-1.5 px-3">
          {showTags ? 'Hide' : 'Show'} Tags
        </button>
        <button onClick={() => setFormulaOpen(true)} className="btn-secondary text-xs py-1.5 px-3">
          Formula
        </button>
      </div>

      {/* Resistor */}
      <div className="card p-5 sm:p-7 mb-6">
        <div className="max-w-[440px] mx-auto">
          <ResistorSVG bands={bands} mode={mode} id="rg" />
          <BandLabels bands={bands} mode={mode} show={showTags} />
        </div>
      </div>

      {!submitted ? (
        <form onSubmit={handleSubmit} className={shake ? 'animate-[shake_0.4s_ease-out]' : ''}>
          <div className="flex gap-3">
            <input
              type="text"
              value={userInput}
              onChange={e => setUserInput(e.target.value)}
              className="input-field font-mono text-lg flex-1"
              placeholder='e.g. "27k", "4700", "1M"'
              autoComplete="off"
              autoFocus
            />
            <button type="submit" className="btn-primary px-6">Check</button>
          </div>
          <p className="text-xs text-ink-300 dark:text-ink-300 mt-2">
            Accepts: 27000, 27k, 27kΩ, 27 kohm, 1M, etc.
          </p>
        </form>
      ) : (
        <div>
          {correct ? (
            <div className="text-center mb-6 animate-fade-in-up">
              <div className="inline-flex items-center gap-2 bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-400 font-bold text-lg px-6 py-3 rounded-xl border border-green-200 dark:border-green-800">
                <svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
                Correct!
              </div>
            </div>
          ) : (
            <div className="text-center mb-4 animate-[shake_0.4s_ease-out]">
              <div className="inline-flex items-center gap-2 bg-red-50 dark:bg-red-900/20 text-red-700 dark:text-red-400 font-bold text-lg px-6 py-3 rounded-xl border border-red-200 dark:border-red-800">
                <svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
                </svg>
                Not quite
              </div>
            </div>
          )}

          {!correct && (
            <div className="card p-4 mb-6 text-center animate-fade-in-up">
              <p className="text-ink-500 dark:text-ink-500">
                Your answer: <strong className="text-ink-900 dark:text-ink-900">{userInput}</strong>
              </p>
              <p className="mt-1 text-ink-700 dark:text-ink-700">
                Correct: <strong className="font-mono text-brand-600 dark:text-brand-400">{fmtResistance(bands.value)}</strong>
              </p>
              <p className="text-sm mt-2 text-ink-500 dark:text-ink-500">
                {mode === '5'
                  ? `${bands.b1.name}(${bands.b1.val}) — ${bands.b2.name}(${bands.b2.val}) — ${bands.b3.name}(${bands.b3.val}) — ${bands.m.name}(×${fmtMult(bands.m.mult)}) — ${bands.t.name}(±${bands.t.pct}%)`
                  : `${bands.b1.name}(${bands.b1.val}) — ${bands.b2.name}(${bands.b2.val}) — ${bands.m.name}(×${fmtMult(bands.m.mult)}) — ${bands.t.name}(±${bands.t.pct}%)`
                }
              </p>
            </div>
          )}

          <div className="text-center">
            <button onClick={next} className="btn-primary text-base px-8 py-3.5">Next Resistor</button>
          </div>
        </div>
      )}

      <style>{`
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          20% { transform: translateX(-6px); }
          40% { transform: translateX(6px); }
          60% { transform: translateX(-4px); }
          80% { transform: translateX(4px); }
        }
      `}</style>

      <Modal open={formulaOpen} onClose={() => setFormulaOpen(false)} title="Resistor Color Code Formula">
        <FormulaContent defaultTab={mode} />
      </Modal>
    </div>
  )
}