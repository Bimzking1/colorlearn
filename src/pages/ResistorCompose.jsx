import { useState, useEffect } from 'react'
import {
  RBAND, TOLBAND,
  generateResistor, generate5Resistor,
  fmtResistance, calcResistance, calc5Resistance, fmtMult,
} from '../data/resistorData'
import { updateScore, GAME_KEYS } from '../components/ScoreBoard'
import ResistorSVG from '../components/ResistorSVG'
import BandLabels from '../components/BandLabels'
import BandPicker from '../components/BandPicker'
import Modal from '../components/Modal'
import FormulaContent from '../components/FormulaContent'

const FIRST_DIGITS = RBAND.slice(1)       // no black for band 1
const ALL_DIGITS = RBAND
const MULTIPLIERS = RBAND.slice(0, 7)    // ×1 to ×1M

// ── Mode-selector card ────────────────────────────────────────────────────────
function ModePicker({ onPick }) {
  return (
    <div className="max-w-xl mx-auto px-6 py-10 animate-fade-in-up">
      <div className="text-center mb-8">
        <h1 className="text-2xl sm:text-3xl font-bold text-ink-900 dark:text-ink-900 mb-2">Compose the Ohm</h1>
        <p className="text-ink-500 dark:text-ink-500">Choose your resistor type to begin</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        {/* 4-Band */}
        <button
          onClick={() => onPick('4')}
          className="group card p-6 text-left hover:-translate-y-1.5 hover:shadow-xl transition-all duration-200 border-2 border-transparent hover:border-amber-400 focus:outline-none focus:border-amber-500"
        >
          <div className="rounded-xl mb-5 overflow-hidden">
            <svg viewBox="0 0 200 60" className="w-full">
              <line x1="2" y1="30" x2="38" y2="30" stroke="#AAA" strokeWidth="2.5" strokeLinecap="round" />
              <line x1="162" y1="30" x2="198" y2="30" stroke="#AAA" strokeWidth="2.5" strokeLinecap="round" />
              <rect x="38" y="8" width="124" height="44" rx="10" fill="#DCC9A3" stroke="#B89B6A" strokeWidth="0.8" />
              <rect x="38" y="8" width="124" height="22" rx="10" fill="rgba(255,255,255,0.18)" />
              <rect x="55" y="8" width="10" height="44" rx="1" fill="rgba(255,255,255,0.5)" />
              <rect x="75" y="8" width="10" height="44" rx="1" fill="rgba(255,255,255,0.5)" />
              <rect x="95" y="8" width="10" height="44" rx="1" fill="rgba(255,255,255,0.5)" />
              <rect x="135" y="8" width="8" height="44" rx="1" fill="rgba(255,255,255,0.5)" />
            </svg>
          </div>
          <div className="font-bold text-lg text-ink-900 dark:text-ink-900 mb-1 group-hover:text-amber-600 transition-colors">4-Band</div>
          <div className="text-sm text-ink-500 dark:text-ink-500">Classic beige body. Match 2 digits + multiplier + tolerance.</div>
          <div className="mt-3 text-xs font-mono bg-amber-50 dark:bg-amber-900/20 text-amber-700 dark:text-amber-400 px-3 py-1.5 rounded-lg inline-block">
            R = (B₁×10 + B₂) × Mult
          </div>
        </button>

        {/* 5-Band */}
        <button
          onClick={() => onPick('5')}
          className="group card p-6 text-left hover:-translate-y-1.5 hover:shadow-xl transition-all duration-200 border-2 border-transparent hover:border-teal-400 focus:outline-none focus:border-teal-500"
        >
          <div className="rounded-xl mb-5 overflow-hidden">
            <svg viewBox="0 0 200 60" className="w-full">
              <line x1="2" y1="30" x2="38" y2="30" stroke="#AAA" strokeWidth="2.5" strokeLinecap="round" />
              <line x1="162" y1="30" x2="198" y2="30" stroke="#AAA" strokeWidth="2.5" strokeLinecap="round" />
              <rect x="38" y="8" width="124" height="44" rx="10" fill="#3ABDFC" stroke="#2F89DF" strokeWidth="0.8" />
              <rect x="38" y="8" width="124" height="22" rx="10" fill="rgba(255,255,255,0.15)" />
              <rect x="50" y="8" width="8" height="44" rx="1" fill="rgba(255,255,255,0.5)" />
              <rect x="67" y="8" width="8" height="44" rx="1" fill="rgba(255,255,255,0.5)" />
              <rect x="84" y="8" width="8" height="44" rx="1" fill="rgba(255,255,255,0.5)" />
              <rect x="101" y="8" width="8" height="44" rx="1" fill="rgba(255,255,255,0.5)" />
              <rect x="140" y="8" width="7" height="44" rx="1" fill="rgba(255,255,255,0.5)" />
            </svg>
          </div>
          <div className="font-bold text-lg text-ink-900 dark:text-ink-900 mb-1 group-hover:text-teal-600 transition-colors">5-Band</div>
          <div className="text-sm text-ink-500 dark:text-ink-500">Blue body. Match 3 digits + multiplier + tolerance.</div>
          <div className="mt-3 text-xs font-mono bg-teal-50 dark:bg-teal-900/20 text-teal-700 dark:text-teal-400 px-3 py-1.5 rounded-lg inline-block">
            R = (B₁×100 + B₂×10 + B₃) × Mult
          </div>
        </button>
      </div>
    </div>
  )
}

// ── Main game ─────────────────────────────────────────────────────────────────
export default function ResistorCompose() {
  const [mode, setMode] = useState(null)  // null = picker shown
  const [target, setTarget] = useState(null)
  const [sel, setSel] = useState({ b1: null, b2: null, b3: null, mult: null, tol: null })
  const [submitted, setSubmitted] = useState(false)
  const [correct, setCorrect] = useState(false)
  const [showTags, setShowTags] = useState(false)
  const [formulaOpen, setFormulaOpen] = useState(false)
  const [showClue, setShowClue] = useState(false)  // hidden by default

  useEffect(() => {
    if (mode === '4') setTarget(generateResistor())
    if (mode === '5') setTarget(generate5Resistor())
  }, [mode])

  const pick = (key, name) => {
    setSel(prev => ({ ...prev, [key]: name }))
    setSubmitted(false)
    setCorrect(false)
  }

  // Live calculated value from selected bands
  const currentVal = mode === '5'
    ? calc5Resistance(sel.b1, sel.b2, sel.b3, sel.mult)
    : calcResistance(sel.b1, sel.b2, sel.mult)

  const allPicked = mode === '5'
    ? sel.b1 && sel.b2 && sel.b3 && sel.mult && sel.tol
    : sel.b1 && sel.b2 && sel.mult && sel.tol

  // Build display bands for live SVG preview
  const displayBands = mode === '5' ? {
    b1: sel.b1 ? RBAND.find(c => c.name === sel.b1) : RBAND[2],
    b2: sel.b2 ? RBAND.find(c => c.name === sel.b2) : RBAND[0],
    b3: sel.b3 ? RBAND.find(c => c.name === sel.b3) : RBAND[0],
    m: sel.mult ? RBAND.find(c => c.name === sel.mult) : RBAND[0],
    t: sel.tol ? TOLBAND.find(c => c.name === sel.tol) : TOLBAND[0],
  } : {
    b1: sel.b1 ? RBAND.find(c => c.name === sel.b1) : RBAND[2],
    b2: sel.b2 ? RBAND.find(c => c.name === sel.b2) : RBAND[0],
    m: sel.mult ? RBAND.find(c => c.name === sel.mult) : RBAND[0],
    t: sel.tol ? TOLBAND.find(c => c.name === sel.tol) : TOLBAND[0],
  }

  const handleSubmit = () => {
    const valMatch = currentVal === target.value
    const tolMatch = sel.tol === target.t.name
    const isCorrect = valMatch && tolMatch
    setCorrect(isCorrect)
    setSubmitted(true)
    updateScore(isCorrect, GAME_KEYS.composeOhm)
  }

  const next = () => {
    setTarget(mode === '5' ? generate5Resistor() : generateResistor())
    setSel({ b1: null, b2: null, b3: null, mult: null, tol: null })
    setSubmitted(false)
    setCorrect(false)
    setShowClue(false)
  }

  // ── Mode picker ────────────────────────────────────────────────────────────
  if (!mode) return <ModePicker onPick={m => { setMode(m); setTarget(null) }} />

  if (!target) return null

  return (
    <div className="max-w-xl mx-auto px-6 py-10 animate-fade-in-up">
      <div className="text-center mb-6">
        <h1 className="text-2xl sm:text-3xl font-bold text-ink-900 dark:text-ink-900 mb-2">Compose the Ohm</h1>
        <p className="text-ink-500 dark:text-ink-500">Select color bands to match the target resistance</p>
      </div>

      {/* Target */}
      <div className="text-center mb-6">
        <div className="card inline-block px-8 py-4">
          <div className="text-[10px] font-semibold uppercase tracking-widest text-ink-500 dark:text-ink-500 mb-1">Target Value</div>
          <div className="text-3xl sm:text-4xl font-bold font-mono text-brand-600 dark:text-brand-400">
            {fmtResistance(target.value)}
          </div>
          <div className="text-sm text-ink-500 dark:text-ink-500 mt-1">Tolerance: ±{target.t.pct}%</div>
        </div>
      </div>

      {/* Toolbar */}
      <div className="flex items-center justify-center gap-2 mb-5 flex-wrap">
        <span className={`text-xs font-bold px-2.5 py-1 rounded-full ${mode === '5'
          ? 'bg-teal-100 dark:bg-teal-900/30 text-teal-700 dark:text-teal-300'
          : 'bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-300'}`}>
          {mode}-Band
        </span>
        <button onClick={() => { setMode(null); setTarget(null); setSubmitted(false) }}
          className="text-xs text-ink-400 hover:text-ink-700 underline underline-offset-2 transition-colors">
          Change mode
        </button>
        <button onClick={() => setShowTags(s => !s)} className="btn-secondary text-xs py-1.5 px-3">
          {showTags ? 'Hide' : 'Show'} Tags
        </button>
        <button onClick={() => setShowClue(s => !s)} className="btn-secondary text-xs py-1.5 px-3">
          {showClue ? 'Hide' : 'Show'} Clue
        </button>
        <button onClick={() => setFormulaOpen(true)} className="btn-secondary text-xs py-1.5 px-3">
          Formula
        </button>
      </div>

      {/* Live Resistor Preview */}
      <div className="card p-5 sm:p-7 mb-6">
        <div className="max-w-[440px] mx-auto">
          <ResistorSVG bands={displayBands} mode={mode} id="rc" />
          <BandLabels bands={displayBands} mode={mode} show={showTags} />
        </div>
        {/* Live clue */}
        <div className="text-center mt-4 min-h-[28px]">
          {showClue ? (
            currentVal !== null ? (
              <span className={`font-mono text-lg font-bold ${currentVal === target.value ? 'text-green-600 dark:text-green-400' : 'text-ink-700 dark:text-ink-700'}`}>
                Your value: {fmtResistance(currentVal)}{currentVal === target.value ? ' ✓' : ''}
              </span>
            ) : (
              <span className="font-mono text-lg text-ink-300 dark:text-ink-300">Select bands to see value</span>
            )
          ) : (
            <button
              onClick={() => setShowClue(true)}
              className="text-xs text-ink-400 dark:text-ink-400 underline underline-offset-2 hover:text-brand-600 dark:hover:text-brand-400 transition-colors"
            >
              Show clue
            </button>
          )}
        </div>
      </div>

      {!submitted ? (
        <>
          {/* Band Pickers */}
          <BandPicker
            label="Band 1 — 1st Digit"
            options={FIRST_DIGITS}
            selected={sel.b1}
            onSelect={name => pick('b1', name)}
            showTags={showTags}
          />
          <BandPicker
            label="Band 2 — 2nd Digit"
            options={ALL_DIGITS}
            selected={sel.b2}
            onSelect={name => pick('b2', name)}
            showTags={showTags}
          />
          {mode === '5' && (
            <BandPicker
              label="Band 3 — 3rd Digit"
              options={ALL_DIGITS}
              selected={sel.b3}
              onSelect={name => pick('b3', name)}
              showTags={showTags}
            />
          )}
          <BandPicker
            label={mode === '5' ? 'Band 4 — Multiplier' : 'Band 3 — Multiplier'}
            options={MULTIPLIERS}
            selected={sel.mult}
            onSelect={name => pick('mult', name)}
            showTags={showTags}
          />
          <BandPicker
            label={mode === '5' ? 'Band 5 — Tolerance' : 'Band 4 — Tolerance'}
            options={TOLBAND}
            selected={sel.tol}
            onSelect={name => pick('tol', name)}
            showTags={showTags}
          />

          <div className="text-center mt-6">
            <button
              onClick={handleSubmit}
              className="btn-primary text-base px-8 py-3.5"
              disabled={!allPicked}
            >
              Check Answer
            </button>
          </div>
        </>
      ) : (
        <div>
          {correct ? (
            <div className="text-center mb-6 animate-fade-in-up">
              <div className="inline-flex items-center gap-2 bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-400 font-bold text-lg px-6 py-3 rounded-xl border border-green-200 dark:border-green-800">
                <svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
                Correct composition!
              </div>
            </div>
          ) : (
            <>
              <div className="text-center mb-4 animate-[shake_0.4s_ease-out]">
                <div className="inline-flex items-center gap-2 bg-red-50 dark:bg-red-900/20 text-red-700 dark:text-red-400 font-bold text-lg px-6 py-3 rounded-xl border border-red-200 dark:border-red-800">
                  <svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
                  </svg>
                  Not quite
                </div>
              </div>
              <div className="card p-4 mb-6 text-center animate-fade-in-up">
                <p className="text-sm text-ink-500 dark:text-ink-500">
                  Correct bands:{' '}
                  <strong className="text-ink-900 dark:text-ink-900">
                    {mode === '5'
                      ? `${target.b1.name} — ${target.b2.name} — ${target.b3.name} — ${target.m.name} — ${target.t.name}`
                      : `${target.b1.name} — ${target.b2.name} — ${target.m.name} — ${target.t.name}`
                    }
                  </strong>
                </p>
              </div>
            </>
          )}
          <div className="text-center">
            <button onClick={next} className="btn-primary text-base px-8 py-3.5">Next Challenge</button>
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