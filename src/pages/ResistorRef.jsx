import { useState } from 'react'
import { RBAND, TOLBAND, generateResistor, generate5Resistor, fmtResistance, fmtMult } from '../data/resistorData'
import ResistorSVG from '../components/ResistorSVG'
import BandLabels from '../components/BandLabels'
import Modal from '../components/Modal'
import FormulaContent from '../components/FormulaContent'

export default function ResistorRef() {
  const [examples4] = useState(() => [generateResistor(), generateResistor()])
  const [examples5] = useState(() => [generate5Resistor(), generate5Resistor()])
  const [formulaOpen, setFormulaOpen] = useState(false)
  const [formulaTab, setFormulaTab]   = useState('4')
  const [activeTab, setActiveTab]     = useState('4')

  const openFormula = (tab) => {
    setFormulaTab(tab)
    setFormulaOpen(true)
  }

  return (
    <div className="max-w-3xl mx-auto px-6 py-10 animate-fade-in-up">
      <div className="text-center mb-8">
        <h1 className="text-2xl sm:text-3xl font-bold text-ink-900 dark:text-ink-900 mb-2">
          Resistor Color Code Reference
        </h1>
        <p className="text-ink-500 dark:text-ink-500">Complete color code chart — 4-band &amp; 5-band</p>
      </div>

      {/* ── Tab switcher ─────────────────────────────────────────────────────── */}
      <div className="flex gap-2 mb-6 p-1 bg-surface-100 dark:bg-surface-200 rounded-xl">
        {[
          { key: '4', label: '4-Band Resistor', accent: 'bg-amber-100 dark:bg-amber-900/30 text-amber-800 dark:text-amber-300' },
          { key: '5', label: '5-Band Resistor', accent: 'bg-teal-100 dark:bg-teal-900/30 text-teal-800 dark:text-teal-300'  },
        ].map(t => (
          <button
            key={t.key}
            onClick={() => setActiveTab(t.key)}
            className={`flex-1 py-2.5 px-4 rounded-lg text-sm font-bold transition-all duration-200 ${
              activeTab === t.key
                ? `${t.accent} shadow-sm`
                : 'text-ink-500 hover:text-ink-700 dark:hover:text-ink-300'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {activeTab === '4' && (
        <>
          {/* 4-band formula box */}
          <div className="bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800 text-amber-800 dark:text-amber-300 font-mono font-bold text-base text-center py-3 px-6 rounded-xl mb-6">
            R = (Band₁ × 10 + Band₂) × Multiplier
          </div>

          {/* Reference table */}
          <div className="card overflow-hidden mb-8">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-surface-100 dark:bg-surface-200">
                    <th className="text-left px-4 py-3 font-semibold text-ink-700 dark:text-ink-700 border-b-2 border-surface-200 dark:border-surface-300 w-16">Color</th>
                    <th className="text-left px-4 py-3 font-semibold text-ink-700 dark:text-ink-700 border-b-2 border-surface-200 dark:border-surface-300">Band 1</th>
                    <th className="text-left px-4 py-3 font-semibold text-ink-700 dark:text-ink-700 border-b-2 border-surface-200 dark:border-surface-300">Band 2</th>
                    <th className="text-left px-4 py-3 font-semibold text-ink-700 dark:text-ink-700 border-b-2 border-surface-200 dark:border-surface-300">Band 3 (×)</th>
                    <th className="text-left px-4 py-3 font-semibold text-ink-700 dark:text-ink-700 border-b-2 border-surface-200 dark:border-surface-300">Band 4 (Tol)</th>
                  </tr>
                </thead>
                <tbody>
                  {RBAND.map(c => (
                    <tr key={c.name} className="hover:bg-surface-50 dark:hover:bg-surface-100 transition-colors">
                      <td className="px-4 py-2.5 text-ink-700 dark:text-ink-700 border-b border-surface-200 dark:border-surface-300">
                        <span className="inline-block w-9 h-6 rounded-md align-middle mr-2 border border-surface-200 dark:border-surface-300" style={{ backgroundColor: c.hex }} />
                        {c.name}
                      </td>
                      <td className="px-4 py-2.5 border-b border-surface-200 dark:border-surface-300">
                        {c.val > 0 ? <span className="font-mono font-bold text-ink-900 dark:text-ink-900">{c.val}</span> : <span className="text-ink-300">—</span>}
                      </td>
                      <td className="px-4 py-2.5 font-mono font-bold text-ink-900 dark:text-ink-900 border-b border-surface-200 dark:border-surface-300">{c.val}</td>
                      <td className="px-4 py-2.5 border-b border-surface-200 dark:border-surface-300">
                        <span className="font-mono text-ink-700 dark:text-ink-700">×{fmtMult(c.mult)}</span>
                        <span className="text-ink-300 text-xs ml-1.5">({c.mult.toLocaleString()})</span>
                      </td>
                      <td className="px-4 py-2.5 text-ink-500 dark:text-ink-500 border-b border-surface-200 dark:border-surface-300">
                        {c.val === 1 ? '±1%' : c.val === 2 ? '±2%' : '—'}
                      </td>
                    </tr>
                  ))}
                  {TOLBAND.map(t => (
                    <tr key={t.name} className="hover:bg-surface-50 dark:hover:bg-surface-100 transition-colors">
                      <td className="px-4 py-2.5 text-ink-700 dark:text-ink-700 border-b border-surface-200 dark:border-surface-300">
                        <span className="inline-block w-9 h-6 rounded-md align-middle mr-2 border border-surface-200 dark:border-surface-300" style={{ backgroundColor: t.hex }} />
                        {t.name}
                      </td>
                      <td className="px-4 py-2.5 text-ink-300 border-b border-surface-200 dark:border-surface-300">—</td>
                      <td className="px-4 py-2.5 text-ink-300 border-b border-surface-200 dark:border-surface-300">—</td>
                      <td className="px-4 py-2.5 font-mono text-ink-500 border-b border-surface-200 dark:border-surface-300">×{t.pct === 5 ? '0.1' : '0.01'}</td>
                      <td className="px-4 py-2.5 font-mono font-bold text-ink-900 dark:text-ink-900 border-b border-surface-200 dark:border-surface-300">±{t.pct}%</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* 4-band visual examples */}
          <h2 className="text-lg font-bold text-ink-900 dark:text-ink-900 mb-4">4-Band Visual Examples</h2>
          <div className="space-y-5 mb-8">
            {examples4.map((ex, i) => (
              <div key={i} className="card p-5">
                <div className="max-w-[440px] mx-auto mb-2">
                  <ResistorSVG bands={ex} mode="4" id={`ref4-${i}`} />
                  <BandLabels bands={ex} mode="4" show={true} />
                </div>
                <div className="text-center font-mono font-bold text-lg text-brand-600 dark:text-brand-400">
                  {fmtResistance(ex.value)} ±{ex.t.pct}%
                </div>
                <div className="text-center text-sm text-ink-500 dark:text-ink-500 mt-1">
                  {ex.b1.name}({ex.b1.val}) — {ex.b2.name}({ex.b2.val}) — {ex.m.name}(×{fmtMult(ex.m.mult)}) — {ex.t.name}(±{ex.t.pct}%)
                </div>
              </div>
            ))}
          </div>

          <div className="text-center">
            <button onClick={() => openFormula('4')} className="btn-secondary">View Full 4-Band Formula Guide</button>
          </div>
        </>
      )}

      {activeTab === '5' && (
        <>
          {/* 5-band formula box */}
          <div className="bg-teal-50 dark:bg-teal-900/20 border border-teal-200 dark:border-teal-800 text-teal-800 dark:text-teal-300 font-mono font-bold text-base text-center py-3 px-6 rounded-xl mb-6">
            R = (Band₁ × 100 + Band₂ × 10 + Band₃) × Multiplier
          </div>

          {/* 5-band key note */}
          <div className="bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800 rounded-xl p-4 mb-6 text-sm text-amber-800 dark:text-amber-300">
            <strong>5-band vs 4-band:</strong> Band 3 is now an additional digit, Band 4 is the multiplier, Band 5 is tolerance.
            The body is typically <strong>blue</strong>.
          </div>

          {/* Reference table */}
          <div className="card overflow-hidden mb-8">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-surface-100 dark:bg-surface-200">
                    <th className="text-left px-4 py-3 font-semibold text-ink-700 dark:text-ink-700 border-b-2 border-surface-200 dark:border-surface-300">Color</th>
                    <th className="text-left px-4 py-3 font-semibold text-ink-700 dark:text-ink-700 border-b-2 border-surface-200 dark:border-surface-300">B1 Digit</th>
                    <th className="text-left px-4 py-3 font-semibold text-ink-700 dark:text-ink-700 border-b-2 border-surface-200 dark:border-surface-300">B2 Digit</th>
                    <th className="text-left px-4 py-3 font-semibold text-ink-700 dark:text-ink-700 border-b-2 border-surface-200 dark:border-surface-300">B3 Digit</th>
                    <th className="text-left px-4 py-3 font-semibold text-ink-700 dark:text-ink-700 border-b-2 border-surface-200 dark:border-surface-300">B4 (×)</th>
                    <th className="text-left px-4 py-3 font-semibold text-ink-700 dark:text-ink-700 border-b-2 border-surface-200 dark:border-surface-300">B5 (Tol)</th>
                  </tr>
                </thead>
                <tbody>
                  {RBAND.map(c => (
                    <tr key={c.name} className="hover:bg-surface-50 dark:hover:bg-surface-100 transition-colors">
                      <td className="px-4 py-2.5 text-ink-700 dark:text-ink-700 border-b border-surface-200 dark:border-surface-300">
                        <span className="inline-block w-9 h-6 rounded-md align-middle mr-2 border border-surface-200 dark:border-surface-300" style={{ backgroundColor: c.hex }} />
                        {c.name}
                      </td>
                      <td className="px-4 py-2.5 border-b border-surface-200 dark:border-surface-300">
                        {c.val > 0 ? <span className="font-mono font-bold text-ink-900 dark:text-ink-900">{c.val}</span> : <span className="text-ink-300">—</span>}
                      </td>
                      <td className="px-4 py-2.5 font-mono font-bold text-ink-900 dark:text-ink-900 border-b border-surface-200 dark:border-surface-300">{c.val}</td>
                      <td className="px-4 py-2.5 font-mono font-bold text-ink-900 dark:text-ink-900 border-b border-surface-200 dark:border-surface-300">{c.val}</td>
                      <td className="px-4 py-2.5 border-b border-surface-200 dark:border-surface-300">
                        <span className="font-mono text-ink-700 dark:text-ink-700">×{fmtMult(c.mult)}</span>
                      </td>
                      <td className="px-4 py-2.5 text-ink-500 dark:text-ink-500 border-b border-surface-200 dark:border-surface-300">
                        {c.val === 1 ? '±1%' : c.val === 2 ? '±2%' : '—'}
                      </td>
                    </tr>
                  ))}
                  {TOLBAND.map(t => (
                    <tr key={t.name} className="hover:bg-surface-50 dark:hover:bg-surface-100 transition-colors">
                      <td className="px-4 py-2.5 text-ink-700 dark:text-ink-700 border-b border-surface-200 dark:border-surface-300">
                        <span className="inline-block w-9 h-6 rounded-md align-middle mr-2 border border-surface-200 dark:border-surface-300" style={{ backgroundColor: t.hex }} />
                        {t.name}
                      </td>
                      <td className="px-4 py-2.5 text-ink-300 border-b border-surface-200 dark:border-surface-300">—</td>
                      <td className="px-4 py-2.5 text-ink-300 border-b border-surface-200 dark:border-surface-300">—</td>
                      <td className="px-4 py-2.5 text-ink-300 border-b border-surface-200 dark:border-surface-300">—</td>
                      <td className="px-4 py-2.5 font-mono text-ink-500 border-b border-surface-200 dark:border-surface-300">×{t.pct === 5 ? '0.1' : '0.01'}</td>
                      <td className="px-4 py-2.5 font-mono font-bold text-ink-900 dark:text-ink-900 border-b border-surface-200 dark:border-surface-300">±{t.pct}%</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* 5-band visual examples */}
          <h2 className="text-lg font-bold text-ink-900 dark:text-ink-900 mb-4">5-Band Visual Examples</h2>
          <div className="space-y-5 mb-8">
            {examples5.map((ex, i) => (
              <div key={i} className="card p-5">
                <div className="max-w-[440px] mx-auto mb-2">
                  <ResistorSVG bands={ex} mode="5" id={`ref5-${i}`} />
                  <BandLabels bands={ex} mode="5" show={true} />
                </div>
                <div className="text-center font-mono font-bold text-lg text-teal-600 dark:text-teal-400">
                  {fmtResistance(ex.value)} ±{ex.t.pct}%
                </div>
                <div className="text-center text-sm text-ink-500 dark:text-ink-500 mt-1">
                  {ex.b1.name}({ex.b1.val}) — {ex.b2.name}({ex.b2.val}) — {ex.b3.name}({ex.b3.val}) — {ex.m.name}(×{fmtMult(ex.m.mult)}) — {ex.t.name}(±{ex.t.pct}%)
                </div>
              </div>
            ))}
          </div>

          <div className="text-center">
            <button onClick={() => openFormula('5')} className="btn-secondary">View Full 5-Band Formula Guide</button>
          </div>
        </>
      )}

      <Modal open={formulaOpen} onClose={() => setFormulaOpen(false)} title="Resistor Color Code Formula">
        <FormulaContent defaultTab={formulaTab} />
      </Modal>
    </div>
  )
}