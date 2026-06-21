/**
 * ResistorSVG
 *
 * Props:
 *   bands  — 4-band: { b1, b2, m, t }
 *            5-band: { b1, b2, b3, m, t }
 *   mode   — '4' (default) or '5'
 *   id     — unique SVG id prefix (for gradient ids)
 */
export default function ResistorSVG({ bands, mode = '4', id }) {
  const svgId = id || 'resistor'
  const is5 = mode === '5'

  // ── Body colors ──────────────────────────────────────────────────────────
  // 4-band: classic cream/beige   5-band: dark blue (common IRL)
  const bodyGrad = is5
    // ? { top: '#4A7BD4', mid: '#3B67C8', bot: '#2A50A8' }
    ? { top: '#5AC3FD', mid: '#3ABDFC', bot: '#2F89DF' }
    : { top: '#EAD9BC', mid: '#DCC9A3', bot: '#C9B38A' }
  const bodyStroke = is5 ? '#2244AA' : '#B89B6A'

  // ── Band definitions ─────────────────────────────────────────────────────
  // SVG viewBox: 0 0 440 140
  // Body spans x=88 to x=352 (width=264). Leads extend to edges.
  // Band positions are inside the body with even spacing.

  let bandDefs
  if (is5) {
    // 5 bands evenly spread inside body (x=88 to x=352)
    // Tolerance band (band 5) pushed right with a gap
    bandDefs = [
      { x: 108, w: 18, color: bands.b1.hex },   // digit 1
      { x: 140, w: 18, color: bands.b2.hex },   // digit 2
      { x: 172, w: 18, color: bands.b3?.hex ?? '#808080' }, // digit 3
      { x: 204, w: 18, color: bands.m.hex },   // multiplier
      { x: 300, w: 14, color: bands.t.hex },   // tolerance (gap right)
    ]
  } else {
    // 4 bands — original spacing
    bandDefs = [
      { x: 120, w: 22, color: bands.b1.hex },
      { x: 158, w: 22, color: bands.b2.hex },
      { x: 196, w: 22, color: bands.m.hex },
      { x: 290, w: 16, color: bands.t.hex },
    ]
  }

  return (
    <svg viewBox="0 0 440 140" className="w-full" role="img" aria-label={`${is5 ? '5' : '4'}-band resistor`}>
      <defs>
        {/* Body gradient */}
        <linearGradient id={`${svgId}-body`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={bodyGrad.top} />
          <stop offset="40%" stopColor={bodyGrad.mid} />
          <stop offset="100%" stopColor={bodyGrad.bot} />
        </linearGradient>

        {/* Highlight (top sheen) */}
        <linearGradient id={`${svgId}-hi`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="rgba(255,255,255,0.22)" />
          <stop offset="55%" stopColor="rgba(255,255,255,0)" />
        </linearGradient>

        {/* Lead wire gradient */}
        <linearGradient id={`${svgId}-wire`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#D0D0D0" />
          <stop offset="50%" stopColor="#909090" />
          <stop offset="100%" stopColor="#D0D0D0" />
        </linearGradient>

        {/* Band edge shadow overlay */}
        <linearGradient id={`${svgId}-bs`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="rgba(0,0,0,0.18)" />
          <stop offset="22%" stopColor="rgba(0,0,0,0)" />
          <stop offset="78%" stopColor="rgba(0,0,0,0)" />
          <stop offset="100%" stopColor="rgba(0,0,0,0.18)" />
        </linearGradient>
      </defs>

      {/* ── Lead wires (short metal pins) ───────────────────────────────── */}
      {/* Left lead: from left edge to body start */}
      <line x1="2" y1="70" x2="87" y2="70" stroke="#A0A0A0" strokeWidth="4" strokeLinecap="round" />
      {/* Right lead: from body end to right edge */}
      <line x1="353" y1="70" x2="438" y2="70" stroke="#A0A0A0" strokeWidth="4" strokeLinecap="round" />

      {/* ── Body shadow ─────────────────────────────────────────────────── */}
      <rect x="90" y="28" width="260" height="96" rx="22" fill="rgba(0,0,0,0.06)" />

      {/* ── Body ────────────────────────────────────────────────────────── */}
      <rect x="88" y="22" width="264" height="96" rx="24"
        fill={`url(#${svgId}-body)`} stroke={bodyStroke} strokeWidth="1" />

      {/* ── Highlight sheen (top half) ───────────────────────────────────── */}
      <rect x="88" y="22" width="264" height="48" rx="24" fill={`url(#${svgId}-hi)`} />

      {/* ── Color bands ─────────────────────────────────────────────────── */}
      {bandDefs.map((b, i) => (
        <g key={i}>
          <rect x={b.x} y="22" width={b.w} height="96" rx="1" fill={b.color} />
          <rect x={b.x} y="22" width={b.w} height="96" rx="1" fill={`url(#${svgId}-bs)`} />
        </g>
      ))}
    </svg>
  )
}