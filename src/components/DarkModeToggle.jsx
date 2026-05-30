export default function DarkModeToggle({ isDarkMode, onToggle }) {
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label="Toggle dark mode"
      className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3 py-2 text-sm font-semibold text-slate-700 shadow-sm transition hover:border-[#006BFF] hover:text-[#006BFF] dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
    >
      <svg viewBox="0 0 24 24" className="size-4 fill-none" aria-hidden="true">
        {isDarkMode ? (
          <path
            d="M12 4v2m0 12v2m8-8h-2M6 12H4m13.66-5.66-1.42 1.42M7.76 16.24l-1.42 1.42m11.32 0-1.42-1.42M7.76 7.76 6.34 6.34M12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8Z"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        ) : (
          <path
            d="M20.25 14.6A8 8 0 0 1 9.4 3.75 8.5 8.5 0 1 0 20.25 14.6Z"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        )}
      </svg>
      {isDarkMode ? 'Light' : 'Dark'}
    </button>
  )
}
