import React, { useEffect, useState } from 'react'
import { fetchJson } from './ApiClient'

export default function Workouts() {
  const [items, setItems] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    fetchJson('workouts')
      .then((data) => setItems(Array.isArray(data) ? data : []))
      .catch((e) => setError(String(e)))
      .finally(() => setLoading(false))
  }, [])

  if (loading) return <div>Loading workouts...</div>
  if (error) return <div className="text-danger">Error: {error}</div>

  return (
    <div>
      <h2>Workouts</h2>
      <ul className="list-group">
        {items.map((w) => (
          <li key={w._id} className="list-group-item">
            <strong>{w.name}</strong>
            <div className="small text-muted">{w.description}</div>
            <div className="small">Duration: {w.durationMinutes ?? '—'} min • Intensity: {w.intensity ?? '—'}</div>
          </li>
        ))}
      </ul>
    </div>
  )
}
