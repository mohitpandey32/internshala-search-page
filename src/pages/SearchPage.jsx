import { useEffect, useMemo, useState } from 'react'
import BookmarkTab from '../components/BookmarkTab'
import DarkModeToggle from '../components/DarkModeToggle'
import EmptyState from '../components/EmptyState'
import FaqSection from '../components/FaqSection'
import FilterChips from '../components/FilterChips'
import FilterPanel from '../components/FilterPanel'
import Footer from '../components/Footer'
import HeaderLogo from '../components/HeaderLogo'
import HeaderNav from '../components/HeaderNav'
import InternshipCard from '../components/InternshipCard'
import InternshipDetailsModal from '../components/InternshipDetailsModal'
import MobileFilterDrawer from '../components/MobileFilterDrawer'
import Pagination from '../components/Pagination'
import SkeletonCard from '../components/SkeletonCard'
import SortBar from '../components/SortBar'
import useBookmarks from '../hooks/useBookmarks'
import useFetch from '../hooks/useFetch'
import useFilters from '../hooks/useFilters'
import useInternshipSearchParams from '../hooks/useInternshipSearchParams'
import { getLocationNames } from '../utils/filterHelpers'

const api = 'https://internshala.com/hiring/search'

const getInitialDarkMode = () =>
  localStorage.getItem('internshala_theme') === 'dark'

export default function SearchPage() {
  const { internships, loading, error } = useFetch(api)
  const [isDarkMode, setIsDarkMode] = useState(getInitialDarkMode)
  const [isFilterDrawerOpen, setIsFilterDrawerOpen] = useState(false)
  const [selectedInternship, setSelectedInternship] = useState(null)
  const search = useInternshipSearchParams()
  const results = useFilters({
    internships,
    filters: search.filters,
    sortBy: search.sortBy,
    page: search.page,
  })
  const { savedInternships, isBookmarked, toggleBookmark } =
    useBookmarks(internships)
  const locationOptions = useMemo(
    () =>
      Array.from(new Set(internships.flatMap(getLocationNames))).sort((a, b) =>
        a.localeCompare(b),
      ),
    [internships],
  )

  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDarkMode)
    localStorage.setItem('internshala_theme', isDarkMode ? 'dark' : 'light')
  }, [isDarkMode])

  return (
    <div className="min-h-screen bg-[#f6f8fb] text-slate-900 transition-colors dark:bg-[#08111f] dark:text-slate-100">
      <header className="sticky top-0 z-30 h-20 border-b border-slate-200/80 bg-white/95 backdrop-blur dark:border-slate-800 dark:bg-slate-950/90">
        <div className="mx-auto flex h-full max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <HeaderLogo />
          <div className="flex h-full items-center gap-5">
            <HeaderNav />
            <DarkModeToggle
              isDarkMode={isDarkMode}
              onToggle={() => setIsDarkMode((current) => !current)}
            />
          </div>
        </div>
      </header>

      <main className="mx-auto flex max-w-7xl gap-6 px-4 py-6 sm:px-6 lg:px-8">
        <aside className="hidden w-80 shrink-0 lg:block">
          <div className="sticky top-24">
            <FilterPanel
              filters={search.filters}
              onFilterChange={search.updateFilter}
              onClear={search.clearAll}
              totalCount={internships.length}
              resultCount={results.totalResults}
              locationOptions={locationOptions}
            />
          </div>
        </aside>

        <section className="min-w-0 flex-1 space-y-4">
          <BookmarkTab
            savedInternships={savedInternships}
            onBookmark={toggleBookmark}
          />

          <SortBar
            sortBy={search.sortBy}
            onSortChange={search.updateSort}
            startIndex={results.startIndex}
            endIndex={results.endIndex}
            totalResults={results.totalResults}
            totalCount={internships.length}
            onOpenFilters={() => setIsFilterDrawerOpen(true)}
          />

          <FilterChips
            filters={search.filters}
            onRemove={search.removeFilter}
            onClear={search.clearAll}
          />

          {loading && (
            <div className="grid gap-4">
              {Array.from({ length: 5 }, (_, index) => (
                <SkeletonCard key={index} />
              ))}
            </div>
          )}

          {!loading && error && (
            <div className="rounded-lg border border-red-200 bg-red-50 p-5 text-sm text-red-700 dark:border-red-900/60 dark:bg-red-950/40 dark:text-red-200">
              {error}
            </div>
          )}

          {!loading && !error && results.totalResults === 0 && (
            <EmptyState onClear={search.clearAll} />
          )}

          {!loading && !error && results.totalResults > 0 && (
            <>
              <div className="grid gap-4">
                {results.paginatedInternships.map((internship) => (
                  <InternshipCard
                    key={internship.id}
                    internship={internship}
                    isBookmarked={isBookmarked(internship.id)}
                    onBookmark={toggleBookmark}
                    onViewDetails={setSelectedInternship}
                  />
                ))}
              </div>

              <Pagination
                currentPage={results.currentPage}
                totalPages={results.totalPages}
                onPageChange={search.updatePage}
              />

              <FaqSection />
            </>
          )}
        </section>
      </main>

      <Footer />

      <MobileFilterDrawer
        isOpen={isFilterDrawerOpen}
        onClose={() => setIsFilterDrawerOpen(false)}
      >
        <FilterPanel
          filters={search.filters}
          onFilterChange={search.updateFilter}
          onClear={search.clearAll}
          totalCount={internships.length}
          resultCount={results.totalResults}
          locationOptions={locationOptions}
        />
      </MobileFilterDrawer>

      <InternshipDetailsModal
        internship={selectedInternship}
        onClose={() => setSelectedInternship(null)}
      />
    </div>
  )
}
