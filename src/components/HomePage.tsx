import { useState } from 'react'
import VotingPage from './VotingPage'

export default function HomePage() {
  const [email, setEmail] = useState('')
  const [emailVerified, setEmailVerified] = useState(false)
  const [error, setError] = useState('')

  const handleEmailSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setError('')

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
      setError('Please enter a valid email address')
      return
    }

    setEmailVerified(true)
  }

  if (emailVerified) {
    return <VotingPage email={email} />
  }

  return (
    <div className="container">
      <div className="home-page">
        <h2>Welcome to TASCA Elections 2025</h2>
        <p className="intro">
          Enter your email address to begin voting. You will be able to vote for all positions after verification.
        </p>

        <form onSubmit={handleEmailSubmit} className="email-verification-form">
          <div className="form-group">
            <label htmlFor="email">Your Email Address</label>
            <input
              type="email"
              id="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="your.email@example.com"
              required
              autoFocus
            />
            <small>Used only for verification. Not stored or shared.</small>
          </div>

          {error && <div className="message error">{error}</div>}

          <button type="submit" className="submit-button">
            Continue to Voting
          </button>
        </form>

        <div className="info-section">
          <h3>Voting Information</h3>
          <ul>
            <li>Enter any valid email address to vote</li>
            <li>Your email is used only for verification and is not stored</li>
            <li>You can vote once per position per email address</li>
            <li>Voting is only available when enabled by administrators</li>
          </ul>
        </div>
      </div>
    </div>
  )
}

