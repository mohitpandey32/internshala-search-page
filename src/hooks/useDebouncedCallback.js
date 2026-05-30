import { useCallback, useEffect, useRef } from 'react'

export default function useDebouncedCallback(callback, delay = 350) {
  const callbackRef = useRef(callback)
  const timeoutRef = useRef(null)

  useEffect(() => {
    callbackRef.current = callback
  }, [callback])

  useEffect(
    () => () => {
      clearTimeout(timeoutRef.current)
    },
    [],
  )

  return useCallback((...args) => {
    clearTimeout(timeoutRef.current)
    timeoutRef.current = setTimeout(() => callbackRef.current(...args), delay)
  }, [delay])
}
