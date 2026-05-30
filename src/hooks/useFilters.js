import { useMemo } from 'react'
import { PAGE_SIZE } from '../constants/filterDefaults'
import {
  filterByDuration,
  filterByEarlyApplicant,
  filterByInternshipsForWomen,
  filterByJobOffer,
  filterByLocation,
  filterByPartTime,
  filterByRemote,
  filterBySkills,
  filterByStartDate,
  filterByStipend,
  filterByTitle,
  filterByType,
  getPostedTimestamp,
  getRelevanceScore,
  getStipendAmount,
} from '../utils/filterHelpers'

const sortInternships = (internships, sortBy, filters) => {
  const sortedInternships = [...internships]

  if (sortBy === 'stipend') {
    return sortedInternships.sort(
      (a, b) => getStipendAmount(b) - getStipendAmount(a),
    )
  }

  if (sortBy === 'relevance') {
    return sortedInternships.sort(
      (a, b) =>
        getRelevanceScore(b, filters) - getRelevanceScore(a, filters) ||
        Number(a._rank ?? 0) - Number(b._rank ?? 0),
    )
  }

  return sortedInternships.sort(
    (a, b) =>
      getPostedTimestamp(b) - getPostedTimestamp(a) ||
      Number(a._rank ?? 0) - Number(b._rank ?? 0),
  )
}

export default function useFilters({
  internships,
  filters,
  sortBy,
  page,
  pageSize = PAGE_SIZE,
}) {
  return useMemo(() => {
    // Filters are intentionally chained so every active condition must match.
    const filtered = [
      (items) => filterByTitle(items, filters.query),
      (items) => filterByLocation(items, filters.location),
      (items) => filterByType(items, filters.type),
      (items) => filterByDuration(items, filters.duration),
      (items) => filterByStipend(items, filters.stipend),
      (items) => filterBySkills(items, filters.skills),
      (items) => filterByStartDate(items, filters.startDate),
      (items) => filterByJobOffer(items, filters.hasJobOffer),
      (items) => filterByEarlyApplicant(items, filters.isEarlyApplicant),
      (items) => filterByInternshipsForWomen(items, filters.isForWomen),
      (items) => filterByRemote(items, filters.isRemote),
      (items) => filterByPartTime(items, filters.isPartTime),
    ].reduce((items, filter) => filter(items), internships)

    const sortedInternships = sortInternships(filtered, sortBy, filters)
    const totalResults = sortedInternships.length
    const totalPages = Math.max(Math.ceil(totalResults / pageSize), 1)
    const currentPage = Math.min(Math.max(page, 1), totalPages)
    const startIndex = (currentPage - 1) * pageSize
    const endIndex = Math.min(startIndex + pageSize, totalResults)

    return {
      filteredInternships: sortedInternships,
      paginatedInternships: sortedInternships.slice(startIndex, endIndex),
      totalResults,
      totalPages,
      currentPage,
      startIndex: totalResults ? startIndex + 1 : 0,
      endIndex,
    }
  }, [filters, internships, page, pageSize, sortBy])
}
