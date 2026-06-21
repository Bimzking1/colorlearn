import { fmtMult } from '../data/resistorData'

/**
 * BandLabels — renders little tick labels under the resistor SVG.
 *
 * Props:
 *   bands   — 4-band: { b1, b2, m, t }
 *             5-band: { b1, b2, b3, m, t }
 *   mode    — '4' (default) or '5'
 *   show    — boolean, hides component if false
 */
export default function BandLabels({ bands, mode = '4', show }) {
  if (!show) return <div className="h-10" />

  const is5 = mode === '5'

  // Percentage positions are derived from band x positions in the SVG
  // viewBox (width=440). Each pct = (bandCenter / 440) * 100
  // 4-band centers: 120+11=131, 158+11=169, 196+11=207, 290+8=298
  // 5-band centers: 108+9=117, 140+9=149, 172+9=181, 204+9=213, 300+7=307
  const labels = is5
    ? [
      { pct: (117 / 440) * 100, name: bands.b1.name, extra: `1st Digit: ${bands.b1.val}` },
      { pct: (149 / 440) * 100, name: bands.b2.name, extra: `2nd Digit: ${bands.b2.val}` },
      { pct: (181 / 440) * 100, name: bands.b3?.name ?? '?', extra: `3rd Digit: ${bands.b3?.val ?? '?'}` },
      { pct: (213 / 440) * 100, name: bands.m.name, extra: `×${fmtMult(bands.m.mult)}` },
      { pct: (307 / 440) * 100, name: bands.t.name, extra: `±${bands.t.pct}%` },
    ]
    : [
      { pct: (131 / 440) * 100, name: bands.b1.name, extra: `Digit: ${bands.b1.val}` },
      { pct: (169 / 440) * 100, name: bands.b2.name, extra: `Digit: ${bands.b2.val}` },
      { pct: (207 / 440) * 100, name: bands.m.name, extra: `×${fmtMult(bands.m.mult)}` },
      { pct: (298 / 440) * 100, name: bands.t.name, extra: `±${bands.t.pct}%` },
    ]

  return (
    <div className="relative mt-1" style={{ height: '72px' }}>
      {labels.map((l, i) => {
        const isOdd = i % 2 === 0 || i === labels.length - 1  // 0,2,4 go top row; 1,3 go bottom row
        return (
          <div
            key={i}
            className="absolute text-center"
            style={{ left: `${l.pct}%`, transform: 'translateX(-50%)', top: isOdd ? '0px' : '36px' }}
          >
            {/* Tick line — longer for top row so it reaches the resistor */}
            <div
              className="mx-auto mb-1"
              style={{
                width: '1px',
                height: isOdd ? '8px' : '4px',
                background: 'var(--surface-300)',
              }}
            />
            <div className="text-xs font-semibold text-ink-700 dark:text-ink-700 leading-tight whitespace-nowrap">
              {l.name}
            </div>
            <div className="text-[11px] text-ink-500 dark:text-ink-500 whitespace-nowrap">
              {l.extra}
            </div>
          </div>
        )
      })}
    </div>
  )
}