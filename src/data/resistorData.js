// 4-band resistor digit & multiplier colors
export const RBAND = [
  { name: 'Black',  hex: '#1A1A1A', val: 0, mult: 1,   textCol: '#FFF' },
  { name: 'Brown',  hex: '#8B4513', val: 1, mult: 10,  textCol: '#FFF' },
  { name: 'Red',    hex: '#D42A2A', val: 2, mult: 100, textCol: '#FFF' },
  { name: 'Orange', hex: '#EF8C00', val: 3, mult: 1e3, textCol: '#FFF' },
  { name: 'Yellow', hex: '#E8D000', val: 4, mult: 1e4, textCol: '#000' },
  { name: 'Green',  hex: '#1B8C1B', val: 5, mult: 1e5, textCol: '#FFF' },
  { name: 'Blue',   hex: '#1A33FF', val: 6, mult: 1e6, textCol: '#FFF' },
  { name: 'Violet', hex: '#8B2FBE', val: 7, mult: 1e7, textCol: '#FFF' },
  { name: 'Grey',   hex: '#808080', val: 8, mult: 1e8, textCol: '#FFF' },
  { name: 'White',  hex: '#F0F0F0', val: 9, mult: 1e9, textCol: '#000' },
]

// Tolerance band colors (shared between 4- and 5-band)
export const TOLBAND = [
  { name: 'Gold',   hex: '#CFB53B', pct: 5,  textCol: '#000' },
  { name: 'Silver', hex: '#B0B0B0', pct: 10, textCol: '#000' },
]

// ─── Helpers ────────────────────────────────────────────────────────────────

export function fmtResistance(ohms) {
  if (ohms >= 1e6) { const v = ohms / 1e6; return (v % 1 === 0 ? v.toFixed(0) : v.toFixed(1)) + ' MΩ' }
  if (ohms >= 1e3) { const v = ohms / 1e3; return (v % 1 === 0 ? v.toFixed(0) : v.toFixed(1)) + ' kΩ' }
  return ohms + ' Ω'
}

export function fmtMult(m) {
  if (m >= 1e6) return (m / 1e6) + 'M'
  if (m >= 1e3) return (m / 1e3) + 'k'
  return String(m)
}

export function parseResistance(input) {
  let s = input.trim().toLowerCase()
    .replace(/[\s]/g, '')
    .replace(/[ωΩ]/g, '')
    .replace(/ohms?/g, '')
  if (s.endsWith('k')) { const n = parseFloat(s.slice(0, -1)); return isNaN(n) ? null : Math.round(n * 1e3) }
  if (s.endsWith('m')) { const n = parseFloat(s.slice(0, -1)); return isNaN(n) ? null : Math.round(n * 1e6) }
  const n = parseFloat(s)
  return isNaN(n) ? null : Math.round(n)
}

// ─── 4-band ──────────────────────────────────────────────────────────────────

export function generateResistor() {
  const firstDigits = RBAND.slice(1) // exclude black for band 1
  const multipliers = RBAND.slice(0, 7) // ×1 to ×1M
  const b1 = firstDigits[Math.floor(Math.random() * firstDigits.length)]
  const b2 = RBAND[Math.floor(Math.random() * RBAND.length)]
  const m  = multipliers[Math.floor(Math.random() * multipliers.length)]
  const t  = TOLBAND[Math.floor(Math.random() * TOLBAND.length)]
  return { b1, b2, m, t, value: (b1.val * 10 + b2.val) * m.mult }
}

export function calcResistance(b1Name, b2Name, multName) {
  const a = RBAND.find(c => c.name === b1Name)
  const b = RBAND.find(c => c.name === b2Name)
  const m = RBAND.find(c => c.name === multName)
  if (!a || !b || !m) return null
  return (a.val * 10 + b.val) * m.mult
}

// ─── 5-band ──────────────────────────────────────────────────────────────────

/**
 * Generate a random 5-band resistor.
 * Shape: { b1, b2, b3, m, t, value }
 *   b1 — 1st digit  (no black, 1–9)
 *   b2 — 2nd digit  (0–9)
 *   b3 — 3rd digit  (0–9)
 *   m  — multiplier (×1 to ×1M)
 *   t  — tolerance
 *   value = (b1*100 + b2*10 + b3) * mult
 */
export function generate5Resistor() {
  const firstDigits = RBAND.slice(1) // no black for b1
  const multipliers = RBAND.slice(0, 7) // ×1 to ×1M
  const b1 = firstDigits[Math.floor(Math.random() * firstDigits.length)]
  const b2 = RBAND[Math.floor(Math.random() * RBAND.length)]
  const b3 = RBAND[Math.floor(Math.random() * RBAND.length)]
  const m  = multipliers[Math.floor(Math.random() * multipliers.length)]
  const t  = TOLBAND[Math.floor(Math.random() * TOLBAND.length)]
  return { b1, b2, b3, m, t, value: (b1.val * 100 + b2.val * 10 + b3.val) * m.mult }
}

/**
 * Calculate resistance for a 5-band resistor given color names.
 * Returns null if any band is not found.
 */
export function calc5Resistance(b1Name, b2Name, b3Name, multName) {
  const a = RBAND.find(c => c.name === b1Name)
  const b = RBAND.find(c => c.name === b2Name)
  const c = RBAND.find(col => col.name === b3Name)
  const m = RBAND.find(col => col.name === multName)
  if (!a || !b || !c || !m) return null
  return (a.val * 100 + b.val * 10 + c.val) * m.mult
}