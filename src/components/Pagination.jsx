const getPageNumbers = (currentPage, totalPages) => {
  const start = Math.max(1, currentPage - 2)
  const end = Math.min(totalPages, start + 4)

  return Array.from({ length: end - start + 1 }, (_, index) => start + index)
}

export default function Pagination({ currentPage, totalPages, onPageChange }) {
  if (totalPages <= 1) {
    return null
  }

  const pages = getPageNumbers(currentPage, totalPages)

  return (
    <nav
      className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900"
      aria-label="Pagination"
    >
      <button
        type="button"
        disabled={currentPage === 1}
        onClick={() => onPageChange(currentPage - 1)}
        className="rounded-lg border border-slate-200 px-3 py-2 text-sm font-semibold text-slate-700 transition hover:border-[#006BFF] hover:text-[#006BFF] disabled:cursor-not-allowed disabled:opacity-45 dark:border-slate-700 dark:text-slate-200"
      >
        Previous
      </button>

      <div className="flex items-center gap-2">
        {pages.map((page) => (
          <button
            type="button"
            key={page}
            onClick={() => onPageChange(page)}
            aria-current={page === currentPage ? 'page' : undefined}
            className={`size-9 rounded-lg text-sm font-semibold transition ${
              page === currentPage
                ? 'bg-[#006BFF] text-white'
                : 'border border-slate-200 text-slate-700 hover:border-[#006BFF] hover:text-[#006BFF] dark:border-slate-700 dark:text-slate-200'
            }`}
          >
            {page}
          </button>
        ))}
      </div>

      <button
        type="button"
        disabled={currentPage === totalPages}
        onClick={() => onPageChange(currentPage + 1)}
        className="rounded-lg border border-slate-200 px-3 py-2 text-sm font-semibold text-slate-700 transition hover:border-[#006BFF] hover:text-[#006BFF] disabled:cursor-not-allowed disabled:opacity-45 dark:border-slate-700 dark:text-slate-200"
      >
        Next
      </button>
    </nav>
  )
}
