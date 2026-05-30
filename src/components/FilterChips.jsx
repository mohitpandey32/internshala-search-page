import {
  DEFAULT_FILTERS,
  DURATION_OPTIONS,
  TYPE_OPTIONS,
} from '../constants/filterDefaults'
import { formatCurrency } from '../utils/formatters'

const findLabel = (options, value) =>
  options.find((option) => option.value === value)?.label ?? value

const getActiveChips = (filters) =>
  [
    filters.query && { key: 'query', label: `Title: ${filters.query}` },
    filters.location && { key: 'location', label: `Location: ${filters.location}` },
    filters.type !== DEFAULT_FILTERS.type && {
      key: 'type',
      label: findLabel(TYPE_OPTIONS, filters.type),
    },
    filters.duration && {
      key: 'duration',
      label: `Duration: ${findLabel(DURATION_OPTIONS, filters.duration)}`,
    },
    Number(filters.stipend) > 0 && {
      key: 'stipend',
      label: `Stipend: ${formatCurrency(filters.stipend)}+`,
    },
    filters.skills && { key: 'skills', label: `Skills: ${filters.skills}` },
    filters.startDate && {
      key: 'startDate',
      label: `Starts after: ${filters.startDate}`,
    },
    filters.hasJobOffer && { key: 'hasJobOffer', label: 'With job offer' },
    filters.isEarlyApplicant && {
      key: 'isEarlyApplicant',
      label: 'Early applicant',
    },
    filters.isForWomen && { key: 'isForWomen', label: 'Internships for women' },
    filters.isRemote && { key: 'isRemote', label: 'Work from home' },
    filters.isPartTime && { key: 'isPartTime', label: 'Part-time' },
  ].filter(Boolean)

export default function FilterChips({ filters, onRemove, onClear }) {
  const activeChips = getActiveChips(filters)

  if (activeChips.length === 0) {
    return null
  }

  return (
    <div className="flex flex-wrap items-center gap-2" aria-label="Active filters">
      {activeChips.map((chip) => (
        <button
          type="button"
          key={chip.key}
          onClick={() => onRemove(chip.key)}
          className="inline-flex items-center gap-2 rounded-full border border-blue-100 bg-blue-50 px-3 py-1.5 text-sm font-medium text-[#006BFF] transition hover:border-[#006BFF] dark:border-blue-900/60 dark:bg-blue-950/40"
        >
          {chip.label}
          <span aria-hidden="true">x</span>
        </button>
      ))}
      <button
        type="button"
        onClick={onClear}
        className="px-2 py-1.5 text-sm font-semibold text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-100"
      >
        Clear all
      </button>
    </div>
  )
}
