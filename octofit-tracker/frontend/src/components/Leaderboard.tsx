import React, { useEffect, useState } from 'react'
import { fetchJson } from './ApiClient'

export default function Leaderboard() {
  const [entries, setEntries] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    fetchJson('leaderboard')
      .then((data) => setEntries(Array.isArray(data) ? data : []))
      .catch((e) => setError(String(e)))
      .finally(() => setLoading(false))
  }, [])

  if (loading) return <div>Loading leaderboard...</div>
  if (error) return <div className="text-danger">Error: {error}</div>

  return (
    <div>
      <h2>Leaderboard</h2>
      <ol className="list-group list-group-numbered">
        {entries.map((e) => (
          <li key={e._id} className="list-group-item d-flex justify-content-between align-items-start">
            <div className="ms-2 me-auto">
              <div className="fw-bold">{e.user?.name ?? 'Unknown'}</div>
              <small className="text-muted">Score: {e.score}</small>
            </div>
            <span className="badge bg-primary rounded-pill">#{e.rank ?? '-'}</span>
          </li>
        ))}
      </ol>
    </div>
  )
}
