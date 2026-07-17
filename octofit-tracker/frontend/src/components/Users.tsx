import React, { useEffect, useState } from 'react'
import { fetchJson } from './ApiClient'

export default function Users() {
  const [users, setUsers] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    fetchJson('users')
      .then((data) => setUsers(Array.isArray(data) ? data : []))
      .catch((e) => setError(String(e)))
      .finally(() => setLoading(false))
  }, [])

  if (loading) return <div>Loading users...</div>
  if (error) return <div className="text-danger">Error: {error}</div>

  return (
    <div>
      <h2>Users</h2>
      <ul className="list-group">
        {users.map((u) => (
          <li key={u._id} className="list-group-item d-flex justify-content-between align-items-center">
            <div>
              <strong>{u.name}</strong>
              <div className="text-muted small">{u.email}</div>
            </div>
            <div>
              <span className="badge bg-primary">Workouts: {u.totalWorkouts ?? 0}</span>
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}
