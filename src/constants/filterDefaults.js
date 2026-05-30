export const DEFAULT_FILTERS = {
  query: '',
  location: '',
  type: 'all',
  duration: '',
  stipend: 0,
  skills: '',
  startDate: '',
  hasJobOffer: false,
  isEarlyApplicant: false,
  isForWomen: false,
  isRemote: false,
  isPartTime: false,
}

export const DURATION_OPTIONS = [
  { label: '1 Month', value: '1' },
  { label: '2 Months', value: '2' },
  { label: '3 Months', value: '3' },
  { label: '6 Months', value: '6' },
]

export const TYPE_OPTIONS = [
  { label: 'All opportunities', value: 'all' },
  { label: 'Internships', value: 'internship' },
  { label: 'Jobs', value: 'job' },
]

export const SORT_OPTIONS = [
  { label: 'Latest', value: 'latest' },
  { label: 'Stipend', value: 'stipend' },
  { label: 'Relevance', value: 'relevance' },
]

export const DEFAULT_SORT = 'latest'
export const DEFAULT_PAGE = 1
export const PAGE_SIZE = 10
