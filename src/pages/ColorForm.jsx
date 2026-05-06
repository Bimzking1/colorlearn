/* eslint-disable react-hooks/set-state-in-effect */

import { useState, useEffect } from 'react'

export default function ColorForm({ initialData, onSubmit, onCancel }) {
  const [name, setName] = useState('')
  const [hex, setHex] = useState('')
  const [description, setDescription] = useState('')

  useEffect(() => {
    if (initialData) {
      setName(initialData.name || '')
      setHex(initialData.hex || '')
      setDescription(initialData.description || '')
    }
  }, [initialData])

  const handleSubmit = (e) => {
    e.preventDefault()
    onSubmit({
      name: name.trim(),
      hex: hex.trim(),
      description: description.trim(),
    })
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-ink-700 mb-1.5">
          Color Name
        </label>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="input-field"
          placeholder="e.g. Crimson"
          required
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-ink-700 mb-1.5">
          Hex Value
        </label>
        <div className="flex items-center gap-3">
          <input
            type="text"
            value={hex}
            onChange={(e) => setHex(e.target.value)}
            className="input-field flex-1 font-mono"
            placeholder="#FF0000"
            required
            pattern="^#[0-9A-Fa-f]{6}$"
            title="Must be a valid hex code like #FF0000"
          />
          <div
            className="w-12 h-12 rounded-xl border-2 border-surface-200 shrink-0 transition-colors duration-200"
            style={{ backgroundColor: hex || '#CCCCCC' }}
            aria-label="Color preview"
          />
        </div>
        <p className="text-xs text-ink-300 mt-1">
          6-digit hex code with # prefix, e.g. #FF0000
        </p>
      </div>

      <div>
        <label className="block text-sm font-medium text-ink-700 mb-1.5">
          Description
        </label>
        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="input-field min-h-[100px] resize-y"
          placeholder="Describe this color — what it represents, where it appears in nature, common uses..."
          required
        />
      </div>

      <div className="flex justify-end gap-3 pt-2">
        {onCancel && (
          <button type="button" onClick={onCancel} className="btn-secondary">
            Cancel
          </button>
        )}
        <button type="submit" className="btn-primary">
          {initialData ? 'Update Color' : 'Add Color'}
        </button>
      </div>
    </form>
  )
}