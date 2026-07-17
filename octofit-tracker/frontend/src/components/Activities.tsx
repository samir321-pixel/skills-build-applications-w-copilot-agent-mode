import React, { useEffect, useState } from 'react'
import { fetchJson } from './ApiClient'

export default function Activities() {
  const [items, setItems] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    fetchJson('activities')
      .then((data) => setItems(Array.isArray(data) ? data : []))
      .catch((e) => setError(String(e)))
      .finally(() => setLoading(false))
  }, [])

  if (loading) return <div>Loading activities...</div>
  if (error) return <div className="text-danger">Error: {error}</div>

  return (
    <div>
      <h2>Activities</h2>
      <ul className="list-group">
        {items.map((a) => (
          <li key={a._id} className="list-group-item">
            <div className="d-flex justify-content-between">
              <div>
                <strong>{a.type}</strong> — {a.durationMinutes} min
                {a.distanceKm ? ` • ${a.distanceKm} km` : ''}
                <div className="text-muted small">By: {a.user?.name ?? 'Unknown'}</div>
              </div>
              <div className="text-end small text-muted">{new Date(a.date).toLocaleString()}</div>
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}
