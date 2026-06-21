import { useState } from 'react'
import { RBAND, TOLBAND, fmtMult } from '../data/resistorData'

// ── Color reference table shared between tabs ────────────────────────────────
function ColorTable({ show5BandTol }) {
  return (
    <div className="overflow-x-auto rounded-xl border border-surface-200 dark:border-surface-300">
      <table className="w-full text-sm">
        <thead>
          <tr className="bg-surface-100 dark:bg-surface-200">
            <th className="text-left px-3 py-2.5 font-semibold text-ink-700 dark:text-ink-700 border-b-2 border-surface-200 dark:border-surface-300">Color</th>
            <th className="text-left px-3 py-2.5 font-semibold text-ink-700 dark:text-ink-700 border-b-2 border-surface-200 dark:border-surface-300">Digit</th>
            <th className="text-left px-3 py-2.5 font-semibold text-ink-700 dark:text-ink-700 border-b-2 border-surface-200 dark:border-surface-300">Multiplier</th>
            <th className="text-left px-3 py-2.5 font-semibold text-ink-700 dark:text-ink-700 border-b-2 border-surface-200 dark:border-surface-300">Tolerance</th>
          </tr>
        </thead>
        <tbody>
          {RBAND.map(c => (
            <tr key={c.name} className="hover:bg-surface-50 dark:hover:bg-surface-100">
              <td className="px-3 py-2 text-ink-700 dark:text-ink-700 border-b border-surface-200 dark:border-surface-300">
                <span className="inline-block w-7 h-5 rounded align-middle mr-2 border border-surface-200 dark:border-surface-300" style={{ backgroundColor: c.hex }} />
                {c.name}
              </td>
              <td className="px-3 py-2 font-mono text-ink-700 dark:text-ink-700 border-b border-surface-200 dark:border-surface-300">{c.val}</td>
              <td className="px-3 py-2 font-mono text-ink-500 dark:text-ink-500 border-b border-surface-200 dark:border-surface-300">×{fmtMult(c.mult)}</td>
              <td className="px-3 py-2 text-ink-500 dark:text-ink-500 border-b border-surface-200 dark:border-surface-300">
                {c.val === 1 ? '±1%' : c.val === 2 ? '±2%' : show5BandTol && c.val === 0 ? '±0.5%' : '—'}
              </td>
            </tr>
          ))}
          {TOLBAND.map(t => (
            <tr key={t.name} className="hover:bg-surface-50 dark:hover:bg-surface-100">
              <td className="px-3 py-2 text-ink-700 dark:text-ink-700 border-b border-surface-200 dark:border-surface-300">
                <span className="inline-block w-7 h-5 rounded align-middle mr-2 border border-surface-200 dark:border-surface-300" style={{ backgroundColor: t.hex }} />
                {t.name}
              </td>
              <td className="px-3 py-2 text-ink-300 dark:text-ink-300 border-b border-surface-200 dark:border-surface-300">—</td>
              <td className="px-3 py-2 font-mono text-ink-500 dark:text-ink-500 border-b border-surface-200 dark:border-surface-300">×{t.pct === 5 ? '0.1' : '0.01'}</td>
              <td className="px-3 py-2 font-mono font-semibold text-ink-900 dark:text-ink-900 border-b border-surface-200 dark:border-surface-300">±{t.pct}%</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

// ── 4-band tab ───────────────────────────────────────────────────────────────
function FourBandGuide() {
  return (
    <div>
      {/* Visual band diagram */}
      <div className="flex items-center gap-1.5 justify-center mb-5">
        {[
          { label: 'Band 1', sub: '1st Digit', color: '#D42A2A' },
          { label: 'Band 2', sub: '2nd Digit', color: '#8B2FBE' },
          { label: 'Band 3', sub: 'Multiplier', color: '#EF8C00' },
          { label: 'Band 4', sub: 'Tolerance', color: '#CFB53B', gap: true },
        ].map((b, i) => (
          <div key={i} className={`flex flex-col items-center ${b.gap ? 'ml-12' : 'ml-2'}`}>
            <div className="w-6 h-14 rounded-sm shadow-inner border border-black/10" style={{ backgroundColor: b.color }} />
            <span className="text-[12px] font-bold text-ink-600 mt-1 whitespace-nowrap">{b.label}</span>
            <span className="text-[11px] text-ink-400 whitespace-nowrap">{b.sub}</span>
          </div>
        ))}
      </div>

      <p className="mb-3 text-ink-700 dark:text-ink-700 text-sm">
        A 4-band resistor encodes its value with <strong>3 significant bands</strong> and one tolerance band:
      </p>

      {/* Formula */}
      <div className="bg-brand-50 dark:bg-brand-900/20 border border-brand-200 dark:border-brand-900/40 text-brand-700 dark:text-brand-400 font-mono font-bold text-base text-center py-3 px-4 rounded-xl mb-4">
        R = (Band₁ × 10 + Band₂) × Multiplier
      </div>

      {/* Example */}
      <div className="bg-surface-100 dark:bg-surface-200 border border-surface-200 dark:border-surface-300 rounded-xl p-4 mb-5">
        <div className="flex items-center gap-2 mb-2">
          {[
            { color: '#D42A2A', label: 'Red' },
            { color: '#8B2FBE', label: 'Violet' },
            { color: '#EF8C00', label: 'Orange' },
            { color: '#CFB53B', label: 'Gold' },
          ].map((b, i) => (
            <div key={i} className="flex flex-col items-center">
              <div className="w-5 h-8 rounded-sm border border-black/10" style={{ backgroundColor: b.color }} />
              <span className="text-[11px] text-ink-500 mt-0.5">{b.label}</span>
            </div>
          ))}
          <span className="ml-2 font-mono font-bold text-brand-600 dark:text-brand-400 text-base">= 27 kΩ ±5%</span>
        </div>
        <div className="font-mono text-sm text-ink-600 dark:text-ink-600">
          (2 × 10 + 7) × 1,000 = 27,000 Ω
        </div>
      </div>

      <ColorTable show5BandTol={false} />
    </div>
  )
}

// ── 5-band tab ───────────────────────────────────────────────────────────────
function FiveBandGuide() {
  return (
    <div>
      {/* Visual band diagram */}
      <div className="flex items-center gap-1.5 justify-center mb-5">
        {[
          { label: 'Band 1', sub: '1st Digit', color: '#D42A2A' },
          { label: 'Band 2', sub: '2nd Digit', color: '#8B2FBE' },
          { label: 'Band 3', sub: '3rd Digit', color: '#EF8C00' },
          { label: 'Band 4', sub: 'Multiplier', color: '#1B8C1B' },
          { label: 'Band 5', sub: 'Tolerance', color: '#CFB53B', gap: true },
        ].map((b, i) => (
          <div key={i} className={`flex flex-col items-center ${b.gap ? 'ml-12' : 'ml-2'}`}>
            <div className="w-6 h-14 rounded-sm shadow-inner border border-black/10" style={{ backgroundColor: b.color }} />
            <span className="text-[12px] font-bold text-ink-600 mt-1 whitespace-nowrap">{b.label}</span>
            <span className="text-[11px] text-ink-400 whitespace-nowrap">{b.sub}</span>
          </div>
        ))}
      </div>

      <p className="mb-3 text-ink-700 dark:text-ink-700 text-sm">
        A 5-band resistor adds a <strong>3rd significant digit</strong> for higher precision. The body is typically <strong>blue</strong>.
      </p>

      {/* Formula */}
      <div className="bg-teal-50 dark:bg-teal-900/20 border border-teal-200 dark:border-teal-900/40 text-teal-700 dark:text-teal-400 font-mono font-bold text-base text-center py-3 px-4 rounded-xl mb-4">
        R = (Band₁ × 100 + Band₂ × 10 + Band₃) × Multiplier
      </div>

      {/* Example */}
      <div className="bg-surface-100 dark:bg-surface-200 border border-surface-200 dark:border-surface-300 rounded-xl p-4 mb-5">
        <div className="flex items-center gap-2 mb-2">
          {[
            { color: '#D42A2A', label: 'Red' },
            { color: '#8B2FBE', label: 'Violet' },
            { color: '#1B8C1B', label: 'Green' },
            { color: '#1B8C1B', label: 'Green' },
            { color: '#CFB53B', label: 'Gold' },
          ].map((b, i) => (
            <div key={i} className="flex flex-col items-center">
              <div className="w-5 h-8 rounded-sm border border-black/10" style={{ backgroundColor: b.color }} />
              <span className="text-[11px] text-ink-500 mt-0.5">{b.label}</span>
            </div>
          ))}
          <span className="ml-2 font-mono font-bold text-teal-600 dark:text-teal-400 text-base">= 2.75 MΩ ±5%</span>
        </div>
        <div className="font-mono text-sm text-ink-600 dark:text-ink-600">
          (2×100 + 7×10 + 5) × 100,000 = 2,750,000 Ω
        </div>
      </div>

      {/* Key differences */}
      <div className="bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800 rounded-xl p-4 mb-5">
        <div className="font-semibold text-amber-800 dark:text-amber-300 text-sm mb-2">Key differences from 4-band</div>
        <ul className="text-xs text-amber-700 dark:text-amber-400 space-y-1">
          <li>• 3 digit bands instead of 2 — higher precision values</li>
          <li>• Band 4 is the multiplier (not Band 3)</li>
          <li>• Band 5 is tolerance (not Band 4)</li>
          <li>• Body color is typically blue</li>
          <li>• Tolerance gap is between Band 4 and Band 5</li>
        </ul>
      </div>

      <ColorTable show5BandTol={true} />
    </div>
  )
}

// ── Main export ──────────────────────────────────────────────────────────────
export default function FormulaContent({ defaultTab = '4' }) {
  const [tab, setTab] = useState(defaultTab)

  return (
    <div>
      {/* Tab switcher */}
      <div className="flex gap-2 mb-5 p-1 bg-surface-100 dark:bg-surface-200 rounded-xl">
        {[
          { key: '4', label: '4-Band', color: 'bg-amber-100 dark:bg-amber-900/30 text-amber-800 dark:text-amber-300' },
          { key: '5', label: '5-Band', color: 'bg-teal-100 dark:bg-teal-900/30 text-teal-800 dark:text-teal-300' },
        ].map(t => (
          <button
            key={t.key}
            onClick={() => setTab(t.key)}
            className={`flex-1 py-2 px-4 rounded-lg text-sm font-bold transition-all duration-200 ${tab === t.key
              ? `${t.color} shadow-sm`
              : 'text-ink-500 hover:text-ink-700 dark:hover:text-ink-300'
              }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* Tab content */}
      {tab === '4' ? <FourBandGuide /> : <FiveBandGuide />}
    </div>
  )
}