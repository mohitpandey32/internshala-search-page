import { useEffect, useRef, useState } from 'react'
import {
  DURATION_OPTIONS,
  TYPE_OPTIONS,
} from '../constants/filterDefaults'
import LocationCombobox from './LocationCombobox'
import useDebouncedCallback from '../hooks/useDebouncedCallback'
import { formatCurrency } from '../utils/formatters'

const hasAdvancedFilters = (filters) =>
  Boolean(
    filters.startDate ||
      filters.hasJobOffer ||
      filters.isEarlyApplicant ||
      filters.isForWomen,
  )

export default function FilterPanel({
  filters,
  onFilterChange,
  onClear,
  totalCount,
  resultCount,
  locationOptions = [],
}) {
  const [showMoreFilters, setShowMoreFilters] = useState(() =>
    hasAdvancedFilters(filters),
  )
  const queryRef = useRef(null)
  const skillsRef = useRef(null)
  const updateTextFilter = useDebouncedCallback(onFilterChange, 350)

  useEffect(() => {
    const refs = [
      [queryRef, filters.query],
      [skillsRef, filters.skills],
    ]

    refs.forEach(([ref, value]) => {
      if (ref.current && ref.current.value !== value) {
        ref.current.value = value
      }
    })
  }, [filters.query, filters.skills])

  const showAdvancedFilters = showMoreFilters || hasAdvancedFilters(filters)

  const clearFilters = () => {
    const textRefs = [queryRef, skillsRef]

    textRefs.forEach((ref) => {
      if (ref.current) ref.current.value = ''
    })
    onClear()
  }

  return (
    <div className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
      <div className="mb-5 flex items-start justify-between gap-3">
        <div>
          <h2 className="inline-flex items-center gap-2 text-base font-semibold text-slate-900 dark:text-white">
            <FilterHeadingIcon />
            Filters
          </h2>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            {resultCount} of {totalCount} matches
          </p>
        </div>
        <button
          type="button"
          onClick={clearFilters}
          className="text-sm font-semibold text-[#006BFF] hover:text-blue-700"
        >
          Clear all
        </button>
      </div>

      <div className="space-y-5">
        <SearchInput
          label="Title or profile"
          placeholder="e.g. data science"
          defaultValue={filters.query}
          inputRef={queryRef}
          onChange={(value) => updateTextFilter('query', value)}
        />
        <LocationCombobox
          value={filters.location}
          options={locationOptions}
          onChange={(value) => onFilterChange('location', value)}
        />
        <SelectField
          label="Opportunity type"
          value={filters.type}
          onChange={(value) => onFilterChange('type', value)}
          options={TYPE_OPTIONS}
        />
        <SelectField
          label="Duration"
          value={filters.duration}
          onChange={(value) => onFilterChange('duration', value)}
          options={[{ label: 'Any duration', value: '' }, ...DURATION_OPTIONS]}
        />

        <div>
          <div className="flex items-center justify-between text-sm">
            <span className="font-medium text-slate-700 dark:text-slate-200">
              Minimum stipend
            </span>
            <span className="font-semibold text-slate-900 dark:text-white">
              {formatCurrency(filters.stipend)}+
            </span>
          </div>
          <input
            type="range"
            min="0"
            max="10000"
            step="500"
            value={filters.stipend}
            aria-label="Desired minimum monthly stipend"
            onChange={(event) => onFilterChange('stipend', Number(event.target.value))}
            className="stipend-range mt-3 w-full"
          />
          <div className="mt-1 flex justify-between text-xs text-slate-400">
            <span>₹0</span>
            <span>₹10,000+</span>
          </div>
        </div>

        <SearchInput
          label="Skills"
          placeholder="e.g. React"
          defaultValue={filters.skills}
          inputRef={skillsRef}
          onChange={(value) => updateTextFilter('skills', value)}
        />

        <CheckboxField
          checked={filters.isRemote}
          label="Work from home"
          onChange={(checked) => onFilterChange('isRemote', checked)}
        />
        <CheckboxField
          checked={filters.isPartTime}
          label="Part-time"
          onChange={(checked) => onFilterChange('isPartTime', checked)}
        />

        <button
          type="button"
          onClick={() => setShowMoreFilters((current) => !current)}
          aria-expanded={showAdvancedFilters}
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#006BFF] hover:text-blue-700"
        >
          {showAdvancedFilters ? 'View less filters' : 'View more filters'}
          <svg
            viewBox="0 0 24 24"
            className={`size-4 fill-none transition ${
              showAdvancedFilters ? 'rotate-180' : ''
            }`}
            aria-hidden="true"
          >
            <path
              d="m6 9 6 6 6-6"
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
            />
          </svg>
        </button>

        {showAdvancedFilters && (
          <div className="space-y-5 border-t border-slate-100 pt-5 dark:border-slate-800">
            <label className="block">
              <span className="text-sm font-medium text-slate-700 dark:text-slate-200">
                Starting from (or after)
              </span>
              <input
                type="date"
                value={filters.startDate}
                onChange={(event) =>
                  onFilterChange('startDate', event.target.value)
                }
                className="mt-2 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm outline-none transition focus:border-[#006BFF] focus:ring-4 focus:ring-blue-100 dark:border-slate-700 dark:bg-slate-950 dark:focus:ring-blue-950"
              />
            </label>

            <CheckboxField
              checked={filters.hasJobOffer}
              label="Internships with job offer"
              onChange={(checked) => onFilterChange('hasJobOffer', checked)}
            />
            <CheckboxField
              checked={filters.isEarlyApplicant}
              label="Early applicant"
              onChange={(checked) => onFilterChange('isEarlyApplicant', checked)}
            />
            <CheckboxField
              checked={filters.isForWomen}
              label="Internships for women"
              onChange={(checked) => onFilterChange('isForWomen', checked)}
            />
          </div>
        )}
      </div>
    </div>
  )
}

function FilterHeadingIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="size-5 fill-none text-[#006BFF]"
      aria-hidden="true"
    >
      <path
        d="M4.75 5.75h14.5L13.5 12v5.25l-3 1.75v-7L4.75 5.75Z"
        stroke="currentColor"
        strokeLinejoin="round"
        strokeWidth="1.8"
      />
    </svg>
  )
}

function SearchInput({ label, placeholder, defaultValue, inputRef, onChange }) {
  return (
    <label className="block">
      <span className="text-sm font-medium text-slate-700 dark:text-slate-200">
        {label}
      </span>
      <input
        type="search"
        ref={inputRef}
        defaultValue={defaultValue}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        className="mt-2 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm outline-none transition focus:border-[#006BFF] focus:ring-4 focus:ring-blue-100 dark:border-slate-700 dark:bg-slate-950 dark:focus:ring-blue-950"
      />
    </label>
  )
}

function SelectField({ label, value, onChange, options }) {
  return (
    <label className="block">
      <span className="text-sm font-medium text-slate-700 dark:text-slate-200">
        {label}
      </span>
      <select
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="mt-2 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm outline-none transition focus:border-[#006BFF] focus:ring-4 focus:ring-blue-100 dark:border-slate-700 dark:bg-slate-950 dark:focus:ring-blue-950"
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </label>
  )
}

function CheckboxField({ checked, label, onChange }) {
  return (
    <label className="flex items-center gap-3 text-sm text-slate-700 dark:text-slate-200">
      <input
        type="checkbox"
        checked={checked}
        onChange={(event) => onChange(event.target.checked)}
        className="size-4 rounded border-slate-300 accent-[#006BFF]"
      />
      {label}
    </label>
  )
}
