import { useEffect, useMemo, useState } from 'react'

const STORAGE_KEY = 'internshala_saved_internships'
const toId = (id) => String(id)

const getStoredBookmarks = () => {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) ?? []
  } catch {
    return []
  }
}

export default function useBookmarks(internships) {
  const [bookmarkedIds, setBookmarkedIds] = useState(getStoredBookmarks)

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(bookmarkedIds))
  }, [bookmarkedIds])

  const bookmarkedSet = useMemo(
    () => new Set(bookmarkedIds.map(toId)),
    [bookmarkedIds],
  )

  const toggleBookmark = (id) => {
    setBookmarkedIds((currentIds) => {
      const currentId = toId(id)

      return currentIds.map(toId).includes(currentId)
        ? currentIds.filter((savedId) => toId(savedId) !== currentId)
        : [...currentIds, currentId]
    })
  }

  const isBookmarked = (id) => bookmarkedSet.has(toId(id))

  const savedInternships = useMemo(
    () => internships.filter((internship) => bookmarkedSet.has(toId(internship.id))),
    [bookmarkedSet, internships],
  )

  return { bookmarkedIds, savedInternships, isBookmarked, toggleBookmark }
}
