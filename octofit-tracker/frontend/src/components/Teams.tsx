import React, { useEffect, useState } from 'react'
import { fetchJson } from './ApiClient'

export default function Teams() {
  const [teams, setTeams] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    fetchJson('teams')
      .then((data) => setTeams(Array.isArray(data) ? data : []))
      .catch((e) => setError(String(e)))
      .finally(() => setLoading(false))
  }, [])

  if (loading) return <div>Loading teams...</div>
  if (error) return <div className="text-danger">Error: {error}</div>

  return (
    <div>
      <h2>Teams</h2>
      <ul className="list-group">
        {teams.map((t) => (
          <li key={t._id} className="list-group-item">
            <strong>{t.name}</strong>
            <div className="small text-muted">Members: {(t.members || []).length}</div>
          </li>
        ))}
      </ul>
    </div>
  )
}
