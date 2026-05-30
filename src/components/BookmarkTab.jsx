import { useState } from 'react'
import { formatDuration, formatLocation, formatStipend } from '../utils/formatters'

export default function BookmarkTab({ savedInternships, onBookmark }) {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <section className="rounded-lg border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900">
      <button
        type="button"
        onClick={() => setIsOpen((current) => !current)}
        className="flex w-full items-center justify-between gap-4 px-4 py-3 text-left"
      >
        <span>
          <span className="block text-sm font-semibold text-slate-950 dark:text-white">
            Saved internships
          </span>
          <span className="text-xs text-slate-500 dark:text-slate-400">
            {savedInternships.length} saved
          </span>
        </span>
        <span className="text-sm font-semibold text-[#006BFF]">
          {isOpen ? 'Hide' : 'View'}
        </span>
      </button>

      {isOpen && (
        <div className="border-t border-slate-100 px-4 py-3 dark:border-slate-800">
          {savedInternships.length === 0 && (
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Saved internships will appear here.
            </p>
          )}

          <div className="space-y-3">
            {savedInternships.map((internship) => (
              <div
                key={internship.id}
                className="flex flex-col gap-3 rounded-lg bg-slate-50 p-3 dark:bg-slate-950 sm:flex-row sm:items-center sm:justify-between"
              >
                <div>
                  <p className="font-semibold text-slate-900 dark:text-white">
                    {internship.title}
                  </p>
                  <p className="text-sm text-slate-500 dark:text-slate-400">
                    {internship.company_name} · {formatLocation(internship)}
                  </p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    {formatStipend(internship)} · {formatDuration(internship)}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onBookmark(internship.id)}
                  className="self-start text-sm font-semibold text-[#006BFF] hover:text-blue-700 sm:self-center"
                >
                  Remove
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
  )
}
