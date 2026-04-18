import { useState, useEffect } from 'react'
import { getRequests } from '../services/requestService'

export function useRequests(filters) {
  const [requests, setRequests] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    setLoading(true)
    getRequests(filters)
      .then(data => setRequests(data.data))
      .catch(() => setError('Failed to load requests'))
      .finally(() => setLoading(false))
  }, [JSON.stringify(filters)])

  return { requests, loading, error, setRequests }
}