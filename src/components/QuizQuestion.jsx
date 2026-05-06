import { useNavigate } from 'react-router-dom'

export default function QuizQuestion({ quiz, color }) {
  const navigate = useNavigate()

  const handleAnswer = (answer) => {
    navigate(
      `/result?id=${quiz.id}&answer=${encodeURIComponent(answer)}`
    )
  }

  return (
    <div className="text-center animate-fade-in-up">
      {/* Color Block */}
      <div
        className="w-56 h-56 sm:w-64 sm:h-64 mx-auto rounded-3xl shadow-lg mb-8 border-2 border-surface-200 transition-transform duration-200 hover:scale-[1.02]"
        style={{ backgroundColor: color.hex }}
        role="img"
        aria-label={`Color swatch, hex value ${color.hex}`}
      />

      {/* Question */}
      <h1 className="text-3xl font-bold text-ink-900 mb-2">
        {quiz.question}
      </h1>
      <p className="text-ink-500 mb-10">
        Choose the correct color name from the options below
      </p>

      {/* 4 Answer Buttons */}
      <div className="grid grid-cols-2 gap-4 max-w-md mx-auto">
        {quiz.options.map((option, i) => (
          <button
            key={i}
            onClick={() => handleAnswer(option)}
            className="btn-secondary text-lg py-4"
          >
            {option}
          </button>
        ))}
      </div>

      {/* Accessibility hint */}
      <p className="mt-8 text-xs text-ink-300 max-w-sm mx-auto">
        Each option is a text label — no need to identify the color by sight alone.
        All feedback uses text, never color alone.
      </p>
    </div>
  )
}