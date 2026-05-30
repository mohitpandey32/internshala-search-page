export default function EmptyState({ onClear }) {
  return (
    <div className="rounded-lg border border-dashed border-slate-300 bg-white p-8 text-center shadow-sm dark:border-slate-700 dark:bg-slate-900">
      <div className="mx-auto flex size-12 items-center justify-center rounded-full bg-blue-50 text-[#006BFF] dark:bg-blue-950/50">
        <svg viewBox="0 0 24 24" className="size-6 fill-none" aria-hidden="true">
          <path
            d="m21 21-4.35-4.35M10.5 18a7.5 7.5 0 1 1 0-15 7.5 7.5 0 0 1 0 15Z"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        </svg>
      </div>
      <h2 className="mt-4 text-lg font-semibold text-slate-950 dark:text-white">
        No internships found
      </h2>
      <p className="mx-auto mt-2 max-w-md text-sm text-slate-500 dark:text-slate-400">
        No results match the current filter combination.
      </p>
      <button
        type="button"
        onClick={onClear}
        className="mt-5 rounded-lg bg-[#006BFF] px-4 py-2 text-sm font-semibold text-white transition hover:bg-blue-700"
      >
        Clear filters
      </button>
    </div>
  )
}
