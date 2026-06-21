import { Link } from 'react-router-dom'

export default function AnswerResult({ quiz, color, selectedAnswer, images }) {
  const isCorrect = selectedAnswer === quiz.correct_answer

  return (
    <div className="max-w-2xl mx-auto animate-fade-in-up">
      {/* Correct / Incorrect Badge */}
      <div className="text-center mb-8">
        {isCorrect ? (
          <div className="inline-flex items-center gap-2 bg-green-50 text-green-700 font-bold text-lg px-6 py-3 rounded-xl border border-green-200 dark:bg-green-900/20 dark:text-green-400 dark:border-green-800">
            <svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor">
              <path
                fillRule="evenodd"
                d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                clipRule="evenodd"
              />
            </svg>
            Correct! Well done.
          </div>
        ) : (
          <div className="inline-flex items-center gap-2 bg-red-50 text-red-700 font-bold text-lg px-6 py-3 rounded-xl border border-red-200 dark:bg-red-900/20 dark:text-red-400 dark:border-red-800">
            <svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor">
              <path
                fillRule="evenodd"
                d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"
                clipRule="evenodd"
              />
            </svg>
            Not quite — here's the answer
          </div>
        )}
      </div>

      {/* Color Info Card */}
      <div className="card p-6 sm:p-8 mb-8">
        <div className="flex flex-col sm:flex-row items-start gap-6">
          {/* Swatch */}
          <div className="shrink-0 self-center sm:self-start">
            <div
              className="w-28 h-28 sm:w-32 sm:h-32 rounded-2xl border-2 border-surface-200 shadow-sm"
              style={{ backgroundColor: color.hex }}
              role="img"
              aria-label={`Color: ${color.name}, ${color.hex}`}
            />
          </div>

          {/* Details */}
          <div className="flex-1">
            <h2 className="text-2xl font-bold text-ink-900 mb-2">{color.name}</h2>

            <div className="flex items-center gap-3 mb-4">
              <code className="bg-surface-100 text-ink-700 px-3 py-1.5 rounded-lg text-sm font-mono border border-surface-200">
                {color.hex}
              </code>
              <span className="text-sm text-ink-500 font-medium">Hex Value</span>
            </div>

            {/* Show what user answered if wrong */}
            {!isCorrect && (
              <p className="text-sm text-ink-500 mb-3 bg-surface-50 dark:bg-surface-100 px-3 py-2 rounded-lg border border-surface-200 dark:border-surface-300">
                Your answer: <span className="font-semibold text-ink-700">{selectedAnswer}</span>
              </p>
            )}

            <p className="text-ink-700 leading-relaxed">{color.description}</p>
          </div>
        </div>
      </div>

      {/* Real-World Image Examples */}
      {images && images.length > 0 && (
        <div className="mb-10">
          <h3 className="text-lg font-bold text-ink-900 mb-4">
            Real-World Examples
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
            {images.map((img) => (
              <div key={img.id} className="card overflow-hidden group">
                <div className="aspect-square overflow-hidden bg-surface-100">
                  <img
                    src={img.image_url}
                    alt={img.label}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    loading="lazy"
                  />
                </div>
                <div className="px-3 py-2.5">
                  <p className="text-sm font-semibold text-ink-700">{img.label}</p>
                  <p className="text-xs text-ink-500">{color.name}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Next Question */}
      <div className="text-center">
        <Link to="/quiz" className="btn-primary inline-block text-base px-8 py-3.5">
          Next Question
        </Link>
      </div>
    </div>
  )
}