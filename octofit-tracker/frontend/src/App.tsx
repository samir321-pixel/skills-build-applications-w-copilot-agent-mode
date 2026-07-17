import React from 'react'
import { Routes, Route, NavLink } from 'react-router-dom'
import './App.css'
import Users from './components/Users'
import Activities from './components/Activities'
import Teams from './components/Teams'
import Leaderboard from './components/Leaderboard'
import Workouts from './components/Workouts'

function App() {
  return (
    <div className="container mt-4">
      <header className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h1 className="h3">OctoFit Tracker</h1>
          <small className="text-muted">Your ultimate fitness companion</small>
        </div>
        <nav>
          <NavLink className="btn btn-outline-primary me-2" to="/users">Users</NavLink>
          <NavLink className="btn btn-outline-primary me-2" to="/activities">Activities</NavLink>
          <NavLink className="btn btn-outline-primary me-2" to="/teams">Teams</NavLink>
          <NavLink className="btn btn-outline-primary me-2" to="/leaderboard">Leaderboard</NavLink>
          <NavLink className="btn btn-outline-primary" to="/workouts">Workouts</NavLink>
        </nav>
      </header>

      <main>
        <Routes>
          <Route path="/" element={<Users />} />
          <Route path="/users" element={<Users />} />
          <Route path="/activities" element={<Activities />} />
          <Route path="/teams" element={<Teams />} />
          <Route path="/leaderboard" element={<Leaderboard />} />
          <Route path="/workouts" element={<Workouts />} />
        </Routes>
      </main>
    </div>
  )
}

export default App
