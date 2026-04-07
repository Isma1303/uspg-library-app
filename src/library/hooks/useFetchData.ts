import { useState, useEffect, useCallback, useRef } from 'react'

export const useFetchData = <T>(fetchFn: () => Promise<T[]>) => {
  const [data, setData] = useState<T[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  
  // Store the fetch function in a ref so we can access it 
  // without triggering re-runs when it's an inline function
  const fetchFnRef = useRef(fetchFn)
  fetchFnRef.current = fetchFn

  const fetchData = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      const result = await fetchFnRef.current()
      setData(result)
    } catch (err: any) {
      setError(err.message || 'Error al cargar los datos')
      console.error('Fetch error:', err)
    } finally {
      setLoading(false)
    }
  }, []) // Stable callback

  useEffect(() => {
    fetchData()
  }, [fetchData])

  return { data, loading, error, refresh: fetchData }
}
