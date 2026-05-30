import { SORT_OPTIONS } from '../constants/filterDefaults'

export default function SortBar({
  sortBy,
  onSortChange,
  startIndex,
  endIndex,
  totalResults,
  totalCount,
  onOpenFilters,
}) {
  const countLabel =
    totalResults > 0
      ? `Showing ${startIndex}-${endIndex} of ${totalResults} internships`
      : `Showing 0 of ${totalCount} internships`

  return (
    <div className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm font-medium text-slate-700 dark:text-slate-200">
            {countLabel}
          </p>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            {totalCount} total roles loaded
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={onOpenFilters}
            className="inline-flex items-center gap-2 rounded-lg border border-slate-200 px-3 py-2 text-sm font-semibold text-slate-700 transition hover:border-[#006BFF] hover:text-[#006BFF] dark:border-slate-700 dark:text-slate-200 lg:hidden"
          >
            <svg viewBox="0 0 24 24" className="size-4 fill-none" aria-hidden="true">
              <path
                d="M4 7h16M7 12h10M10 17h4"
                stroke="currentColor"
                strokeLinecap="round"
                strokeWidth="1.8"
              />
            </svg>
            Filters
          </button>

          <label className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-300">
            Sort by
            <select
              value={sortBy}
              onChange={(event) => onSortChange(event.target.value)}
              className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-medium outline-none transition focus:border-[#006BFF] focus:ring-4 focus:ring-blue-100 dark:border-slate-700 dark:bg-slate-950 dark:focus:ring-blue-950"
            >
              {SORT_OPTIONS.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </label>
        </div>
      </div>
    </div>
  )
}
