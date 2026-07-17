import { useState } from 'react'
import './App.css'

function App() {
  return (
    <div className="container mt-5">
      <header className="text-center mb-5">
        <h1 className="display-4">OctoFit Tracker</h1>
        <p className="lead">Your ultimate fitness companion</p>
      </header>
      <main>
        <div className="row justify-content-center">
          <div className="col-md-8">
            <div className="card shadow-sm">
              <div className="card-body text-center">
                <h2 className="card-title">Welcome to OctoFit</h2>
                <p className="card-text">Start tracking your activities, join teams, and compete on the leaderboard!</p>
                <button className="btn btn-primary btn-lg">Get Started</button>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}

export default App
