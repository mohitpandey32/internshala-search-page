import { useCallback, useMemo } from 'react'
import { useSearchParams } from 'react-router-dom'
import {
  DEFAULT_FILTERS,
  DEFAULT_PAGE,
  DEFAULT_SORT,
  DURATION_OPTIONS,
  SORT_OPTIONS,
  TYPE_OPTIONS,
} from '../constants/filterDefaults'

const QUERY_KEYS = {
  query: 'q',
  location: 'location',
  type: 'type',
  duration: 'duration',
  stipend: 'stipend',
  skills: 'skills',
  startDate: 'start_date',
  hasJobOffer: 'job_offer',
  isEarlyApplicant: 'early_applicant',
  isForWomen: 'for_women',
  isRemote: 'remote',
  isPartTime: 'part_time',
  sortBy: 'sort',
  page: 'page',
}

const optionValues = (options) => new Set(options.map((option) => option.value))
const sortValues = optionValues(SORT_OPTIONS)
const typeValues = optionValues(TYPE_OPTIONS)
const durationValues = optionValues(DURATION_OPTIONS)

const normalizeTextParam = (value) => String(value ?? '').trim()
const normalizeBooleanParam = (value) => value === '1' || value === 'true'

const normalizeNumberParam = (value, fallback = 0) => {
  const number = Number(value)
  return Number.isFinite(number) && number >= 0 ? number : fallback
}

const normalizePageParam = (value) => {
  const page = Number.parseInt(value, 10)
  return Number.isFinite(page) && page > 0 ? page : DEFAULT_PAGE
}

const readSearchState = (params) => {
  const duration = params.get(QUERY_KEYS.duration) ?? DEFAULT_FILTERS.duration
  const type = params.get(QUERY_KEYS.type) ?? DEFAULT_FILTERS.type
  const sortBy = params.get(QUERY_KEYS.sortBy) ?? DEFAULT_SORT

  return {
    filters: {
      query: normalizeTextParam(params.get(QUERY_KEYS.query)),
      location: normalizeTextParam(params.get(QUERY_KEYS.location)),
      type: typeValues.has(type) ? type : DEFAULT_FILTERS.type,
      duration: durationValues.has(duration) ? duration : DEFAULT_FILTERS.duration,
      stipend: normalizeNumberParam(
        params.get(QUERY_KEYS.stipend),
        DEFAULT_FILTERS.stipend,
      ),
      skills: normalizeTextParam(params.get(QUERY_KEYS.skills)),
      startDate: normalizeTextParam(params.get(QUERY_KEYS.startDate)),
      hasJobOffer: normalizeBooleanParam(params.get(QUERY_KEYS.hasJobOffer)),
      isEarlyApplicant: normalizeBooleanParam(
        params.get(QUERY_KEYS.isEarlyApplicant),
      ),
      isForWomen: normalizeBooleanParam(params.get(QUERY_KEYS.isForWomen)),
      isRemote: normalizeBooleanParam(params.get(QUERY_KEYS.isRemote)),
      isPartTime: normalizeBooleanParam(params.get(QUERY_KEYS.isPartTime)),
    },
    sortBy: sortValues.has(sortBy) ? sortBy : DEFAULT_SORT,
    page: normalizePageParam(params.get(QUERY_KEYS.page)),
  }
}

const writeSearchState = ({ filters, sortBy, page }) => {
  const nextParams = new URLSearchParams()

  // Keep the URL readable by writing only the filters that differ from defaults.
  if (filters.query) nextParams.set(QUERY_KEYS.query, filters.query)
  if (filters.location) nextParams.set(QUERY_KEYS.location, filters.location)
  if (filters.type !== DEFAULT_FILTERS.type) {
    nextParams.set(QUERY_KEYS.type, filters.type)
  }
  if (filters.duration) nextParams.set(QUERY_KEYS.duration, filters.duration)
  if (Number(filters.stipend) > 0) {
    nextParams.set(QUERY_KEYS.stipend, String(filters.stipend))
  }
  if (filters.skills) nextParams.set(QUERY_KEYS.skills, filters.skills)
  if (filters.startDate) nextParams.set(QUERY_KEYS.startDate, filters.startDate)
  if (filters.hasJobOffer) nextParams.set(QUERY_KEYS.hasJobOffer, '1')
  if (filters.isEarlyApplicant) {
    nextParams.set(QUERY_KEYS.isEarlyApplicant, '1')
  }
  if (filters.isForWomen) nextParams.set(QUERY_KEYS.isForWomen, '1')
  if (filters.isRemote) nextParams.set(QUERY_KEYS.isRemote, '1')
  if (filters.isPartTime) nextParams.set(QUERY_KEYS.isPartTime, '1')
  if (sortBy !== DEFAULT_SORT) nextParams.set(QUERY_KEYS.sortBy, sortBy)
  if (page > DEFAULT_PAGE) nextParams.set(QUERY_KEYS.page, String(page))

  return nextParams
}

export default function useInternshipSearchParams() {
  const [searchParams, setSearchParams] = useSearchParams()

  const searchState = useMemo(
    () => readSearchState(searchParams),
    [searchParams],
  )

  const updateSearchState = useCallback(
    (producer, { resetPage = true } = {}) => {
      setSearchParams((currentParams) => {
        const currentState = readSearchState(currentParams)
        const nextState = producer(currentState)

        // A changed filter should start from page 1; direct pagination keeps its page.
        return writeSearchState({
          ...nextState,
          page: resetPage ? DEFAULT_PAGE : nextState.page,
        })
      })
    },
    [setSearchParams],
  )

  const updateFilter = useCallback(
    (key, value) => {
      updateSearchState((state) => ({
        ...state,
        filters: { ...state.filters, [key]: value },
      }))
    },
    [updateSearchState],
  )

  const removeFilter = useCallback(
    (key) => updateFilter(key, DEFAULT_FILTERS[key]),
    [updateFilter],
  )

  const updateSort = useCallback(
    (sortBy) => {
      updateSearchState((state) => ({ ...state, sortBy }))
    },
    [updateSearchState],
  )

  const updatePage = useCallback(
    (page) => {
      updateSearchState((state) => ({ ...state, page }), { resetPage: false })
    },
    [updateSearchState],
  )

  const clearAll = useCallback(() => {
    setSearchParams(writeSearchState({
      filters: DEFAULT_FILTERS,
      sortBy: DEFAULT_SORT,
      page: DEFAULT_PAGE,
    }))
  }, [setSearchParams])

  return {
    ...searchState,
    updateFilter,
    removeFilter,
    updateSort,
    updatePage,
    clearAll,
  }
}
