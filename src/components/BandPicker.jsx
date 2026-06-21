export default function BandPicker({ label, options, selected, onSelect, showTags }) {
  return (
    <div className="mb-5">
      <div className="text-sm font-semibold text-ink-700 dark:text-ink-700 mb-2">{label}</div>
      <div className="flex flex-wrap gap-2.5">
        {options.map(opt => {
          const isActive = selected === opt.name
          return (
            <button
              key={opt.name}
              onClick={() => onSelect(opt.name)}
              className="relative flex flex-col items-center group"
              type="button"
            >
              <div
                className={`w-9 h-9 rounded-full border-2 transition-all duration-150 ${isActive
                  ? 'border-ink-900 dark:border-ink-900 scale-110 shadow-md'
                  : 'border-transparent hover:scale-110'
                  }`}
                style={{ backgroundColor: opt.hex }}
                title={opt.name}
                aria-label={opt.name}
                aria-pressed={isActive}
              />
              {showTags && (
                <span className="text-[10px] font-semibold text-ink-500 dark:text-ink-500 mt-1 whitespace-nowrap">
                  {opt.name}{opt.val !== undefined ? ` (${opt.val})` : ''}
                </span>
              )}
            </button>
          )
        })}
      </div>
    </div>
  )
}