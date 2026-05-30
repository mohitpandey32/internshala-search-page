import { useEffect, useState } from 'react'

const normalizeInternships = (payload) => {
  const meta = payload?.internships_meta ?? {}
  const ids = payload?.internship_ids ?? Object.keys(meta)

  return ids
    .map((id, index) => ({
      ...meta[id],
      id: meta[id]?.id ?? id,
      _rank: index,
    }))
    .filter((internship) => internship.id)
}

export default function useFetch(url) {
  const [internships, setInternships] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const controller = new AbortController()

    async function loadInternships() {
      setLoading(true)
      setError('')

      try {
        const response = await fetch(url, { signal: controller.signal })

        if (!response.ok) {
          throw new Error(`Unable to load internships (${response.status})`)
        }

        const payload = await response.json()
        setInternships(normalizeInternships(payload))
      } catch (fetchError) {
        if (fetchError.name !== 'AbortError') {
          setError(fetchError.message || 'Unable to load internships')
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false)
        }
      }
    }

    loadInternships()

    return () => controller.abort()
  }, [url])

  return { internships, loading, error }
}
