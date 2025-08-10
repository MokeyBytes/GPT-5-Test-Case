/*
  ThemeToggle
  - Switch between Light, Dark, and Aurora modes.
  - Aurora adds an animated gradient background to elevate the mood.
*/
export default function ThemeToggle({ mode, onChange }) {
  return (
    <div className="inline-flex items-center gap-1 rounded-full border border-gray-200 dark:border-white/10 bg-white/70 dark:bg-gray-900/40 backdrop-blur px-1 py-1 text-sm">
      {['light', 'dark', 'aurora'].map((m) => (
        <button
          key={m}
          type="button"
          onClick={() => onChange(m)}
          className={`px-3 py-1.5 rounded-full transition-colors ${
            mode === m
              ? 'bg-primary-600 text-white shadow'
              : 'text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800'
          }`}
          aria-pressed={mode === m}
        >
          {m.charAt(0).toUpperCase() + m.slice(1)}
        </button>
      ))}
    </div>
  )
}
