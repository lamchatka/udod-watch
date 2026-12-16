'use client'

import { useEffect, useState } from 'react'

// Задержка 300ms (200 - 400) перед отправкой запроса на сервер
export function useDebounce<T>(value: T, delay = 300): T {
  const [debouncedValue, setDebouncedValue] = useState<T>(() => value)

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      setDebouncedValue(() => value)
    }, delay)

    return () => clearTimeout(timeoutId)
  }, [value, delay])

  return debouncedValue
}
