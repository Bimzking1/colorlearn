/* eslint-disable react-hooks/set-state-in-effect */

import { useState, useEffect } from 'react'

export default function QuizForm({ colors, initialData, onSubmit, onCancel }) {
  const [colorId, setColorId] = useState('')
  const [question, setQuestion] = useState('What color is this?')
  const [options, setOptions] = useState(['', '', '', ''])
  const [correctAnswer, setCorrectAnswer] = useState('')

  useEffect(() => {
    if (initialData) {
      setColorId(initialData.color_id || '')
      setQuestion(initialData.question || 'What color is this?')
      setOptions(
        Array.isArray(initialData.options) ? [...initialData.options] : ['', '', '', '']
      )
      setCorrectAnswer(initialData.correct_answer || '')
    }
  }, [initialData])

  const updateOption = (index, value) => {
    const updated = [...options]
    updated[index] = value
    setOptions(updated)
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    const filledOptions = options.map((o) => o.trim()).filter(Boolean)

    if (filledOptions.length < 2) {
      alert('Please provide at least 2 answer options.')
      return
    }

    if (!correctAnswer.trim()) {
      alert('Please select or type the correct answer.')
      return
    }

    if (!filledOptions.includes(correctAnswer.trim())) {
      alert('The correct answer must be one of the options.')
      return
    }

    onSubmit({
      color_id: colorId,
      question: question.trim(),
      options: filledOptions,
      correct_answer: correctAnswer.trim(),
    })
  }

  // Auto-set correct answer when a color is selected
  const handleColorChange = (id) => {
    setColorId(id)
    const selected = colors.find((c) => c.id === id)
    if (selected && !initialData) {
      setCorrectAnswer(selected.name)
      // Don't overwrite options if user already typed them
      const hasUserInput = options.some((o) => o.trim())
      if (!hasUserInput) {
        const others = colors
          .filter((c) => c.id !== id)
          .sort(() => Math.random() - 0.5)
          .slice(0, 3)
          .map((c) => c.name)
        const shuffled = [selected.name, ...others].sort(
          () => Math.random() - 0.5
        )
        setOptions(shuffled)
      }
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {/* Color Selection */}
      <div>
        <label className="block text-sm font-medium text-ink-700 mb-1.5">
          Color
        </label>
        <select
          value={colorId}
          onChange={(e) => handleColorChange(e.target.value)}
          className="input-field"
          required
        >
          <option value="">— Select a color —</option>
          {colors.map((c) => (
            <option key={c.id} value={c.id}>
              {c.name} ({c.hex})
            </option>
          ))}
        </select>
      </div>

      {/* Question */}
      <div>
        <label className="block text-sm font-medium text-ink-700 mb-1.5">
          Question
        </label>
        <input
          type="text"
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          className="input-field"
          placeholder="What color is this?"
          required
        />
      </div>

      {/* 4 Options */}
      <div>
        <label className="block text-sm font-medium text-ink-700 mb-1.5">
          Answer Options (minimum 2, maximum 4)
        </label>
        <div className="grid grid-cols-2 gap-3">
          {options.map((opt, i) => (
            <input
              key={i}
              type="text"
              value={opt}
              onChange={(e) => updateOption(i, e.target.value)}
              className="input-field"
              placeholder={`Option ${i + 1}`}
            />
          ))}
        </div>
      </div>

      {/* Correct Answer */}
      <div>
        <label className="block text-sm font-medium text-ink-700 mb-1.5">
          Correct Answer
        </label>
        <input
          type="text"
          value={correctAnswer}
          onChange={(e) => setCorrectAnswer(e.target.value)}
          className="input-field"
          placeholder="Must match one of the options above"
          required
        />
        <p className="text-xs text-ink-300 mt-1">
          This must exactly match one of the options (case-sensitive).
        </p>
      </div>

      <div className="flex justify-end gap-3 pt-2">
        {onCancel && (
          <button type="button" onClick={onCancel} className="btn-secondary">
            Cancel
          </button>
        )}
        <button type="submit" className="btn-primary">
          {initialData ? 'Update Quiz' : 'Add Quiz'}
        </button>
      </div>
    </form>
  )
}