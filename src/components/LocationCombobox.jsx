import { useId, useMemo, useState } from 'react'
import { normalizeText } from '../utils/filterHelpers'

export default function LocationCombobox({
  value,
  options,
  onChange,
  placeholder = 'e.g. Delhi',
}) {
  const listboxId = useId()
  const [isOpen, setIsOpen] = useState(false)

  const filteredOptions = useMemo(() => {
    const search = normalizeText(value)

    if (!search) {
      return options
    }

    return options.filter((option) => normalizeText(option).includes(search))
  }, [value, options])

  const handleInputChange = (nextValue) => {
    setIsOpen(true)
    onChange(nextValue)
  }

  const selectLocation = (location) => {
    setIsOpen(false)
    onChange(location)
  }

  return (
    <div className="relative">
      <label htmlFor={listboxId} className="block">
        <span className="text-sm font-medium text-slate-700 dark:text-slate-200">
          Location
        </span>
        <input
          id={listboxId}
          type="search"
          value={value}
          onFocus={() => setIsOpen(true)}
          onClick={() => setIsOpen(true)}
          onBlur={() => setIsOpen(false)}
          onChange={(event) => handleInputChange(event.target.value)}
          placeholder={placeholder}
          role="combobox"
          aria-expanded={isOpen}
          aria-controls={`${listboxId}-options`}
          aria-autocomplete="list"
          className="mt-2 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm outline-none transition focus:border-[#006BFF] focus:ring-4 focus:ring-blue-100 dark:border-slate-700 dark:bg-slate-950 dark:focus:ring-blue-950"
        />
      </label>

      {isOpen && (
        <div
          id={`${listboxId}-options`}
          role="listbox"
          className="absolute left-0 right-0 z-20 mt-1 max-h-64 overflow-y-auto rounded-lg border border-slate-200 bg-white py-2 shadow-xl dark:border-slate-700 dark:bg-slate-950"
        >
          {filteredOptions.length > 0 ? (
            filteredOptions.map((location) => (
              <button
                key={location}
                type="button"
                role="option"
                aria-selected={normalizeText(location) === normalizeText(value)}
                onMouseDown={(event) => {
                  event.preventDefault()
                  selectLocation(location)
                }}
                className="block w-full px-4 py-2.5 text-left text-sm font-medium text-slate-700 transition hover:bg-blue-50 hover:text-[#006BFF] dark:text-slate-200 dark:hover:bg-blue-950/40"
              >
                {location}
              </button>
            ))
          ) : (
            <p className="px-4 py-3 text-sm text-slate-500 dark:text-slate-400">
              No matching locations
            </p>
          )}
        </div>
      )}
    </div>
  )
}
