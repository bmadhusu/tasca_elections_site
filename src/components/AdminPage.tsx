import { useState } from 'react'

interface Results {
  [position: string]: {
    [candidate: string]: number
  }
}

const POSITION_LABELS: Record<string, string> = {
  'president': 'President',
  'executive-vice-president': 'Executive Vice President',
  'vice-president-basic-sail': 'Vice President, Basic Sail',
  'assistant-vice-president-basic-sail': 'Assistant Vice President, Basic Sail',
  'secretary': 'Secretary',
  'assistant-secretary': 'Assistant Secretary',
  'treasurer': 'Treasurer',
  'assistant-treasurer': 'Assistant Treasurer'
}

export default function AdminPage() {
  const [password, setPassword] = useState('')
  const [authenticated, setAuthenticated] = useState(false)
  const [votingEnabled, setVotingEnabled] = useState(false)
  const [results, setResults] = useState<Results>({})
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null)

  const authenticate = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setMessage(null)

    try {
      const response = await fetch('/.netlify/functions/admin', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          password,
          action: 'get_status',
        }),
      })

      if (response.ok) {
        const data = await response.json()
        setAuthenticated(true)
        setVotingEnabled(data.votingEnabled)
        await fetchResults()
      } else {
        setMessage({ type: 'error', text: 'Invalid password' })
      }
    } catch (error) {
      console.error('Error authenticating:', error)
      setMessage({ type: 'error', text: 'Authentication failed' })
    } finally {
      setLoading(false)
    }
  }

  const fetchResults = async () => {
    try {
      const response = await fetch('/.netlify/functions/admin', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          password,
          action: 'get_results',
        }),
      })

      if (response.ok) {
        const data = await response.json()
        setResults(data.results)
        setVotingEnabled(data.votingEnabled)
      }
    } catch (error) {
      console.error('Error fetching results:', error)
    }
  }

  const toggleVoting = async (enable: boolean) => {
    setLoading(true)
    setMessage(null)

    try {
      const response = await fetch('/.netlify/functions/admin', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          password,
          action: enable ? 'enable_voting' : 'disable_voting',
        }),
      })

      if (response.ok) {
        const data = await response.json()
        setVotingEnabled(data.votingEnabled)
        setMessage({ 
          type: 'success', 
          text: enable ? 'Voting enabled successfully' : 'Voting disabled successfully' 
        })
      } else {
        setMessage({ type: 'error', text: 'Failed to update voting status' })
      }
    } catch (error) {
      console.error('Error toggling voting:', error)
      setMessage({ type: 'error', text: 'An error occurred' })
    } finally {
      setLoading(false)
    }
  }

  const resetVotes = async () => {
    if (!confirm('Are you sure you want to reset ALL votes? This cannot be undone.')) {
      return
    }

    setLoading(true)
    setMessage(null)

    try {
      const response = await fetch('/.netlify/functions/admin', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          password,
          action: 'reset_votes',
        }),
      })

      if (response.ok) {
        setMessage({ type: 'success', text: 'All votes have been reset' })
        await fetchResults()
      } else {
        setMessage({ type: 'error', text: 'Failed to reset votes' })
      }
    } catch (error) {
      console.error('Error resetting votes:', error)
      setMessage({ type: 'error', text: 'An error occurred' })
    } finally {
      setLoading(false)
    }
  }

  if (!authenticated) {
    return (
      <div className="container">
        <div className="admin-page">
          <h2>Admin Login</h2>
          
          {message && (
            <div className={`message ${message.type}`}>
              {message.text}
            </div>
          )}

          <form onSubmit={authenticate} className="admin-form">
            <div className="form-group">
              <label htmlFor="password">Admin Password</label>
              <input
                type="password"
                id="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter admin password"
                required
                disabled={loading}
              />
            </div>

            <button type="submit" disabled={loading} className="submit-button">
              {loading ? 'Authenticating...' : 'Login'}
            </button>
          </form>
        </div>
      </div>
    )
  }

  return (
    <div className="container">
      <div className="admin-page">
        <h2>Admin Dashboard</h2>

        {message && (
          <div className={`message ${message.type}`}>
            {message.text}
          </div>
        )}

        <div className="admin-controls">
          <div className="status-section">
            <h3>Voting Status</h3>
            <p className={`status-badge ${votingEnabled ? 'enabled' : 'disabled'}`}>
              {votingEnabled ? '✓ Voting Enabled' : '✗ Voting Disabled'}
            </p>
            
            <div className="button-group">
              <button
                onClick={() => toggleVoting(true)}
                disabled={loading || votingEnabled}
                className="button button-success"
              >
                Enable Voting
              </button>
              <button
                onClick={() => toggleVoting(false)}
                disabled={loading || !votingEnabled}
                className="button button-warning"
              >
                Disable Voting
              </button>
            </div>
          </div>

          <div className="actions-section">
            <h3>Actions</h3>
            <button
              onClick={fetchResults}
              disabled={loading}
              className="button button-primary"
            >
              Refresh Results
            </button>
            <button
              onClick={resetVotes}
              disabled={loading}
              className="button button-danger"
            >
              Reset All Votes
            </button>
          </div>
        </div>

        <div className="results-section">
          <h3>Voting Results</h3>
          {Object.keys(results).length === 0 ? (
            <p>No votes recorded yet.</p>
          ) : (
            <div className="results-grid">
              {Object.entries(results).map(([position, candidates]) => {
                const totalVotes = Object.values(candidates).reduce((sum, votes) => sum + votes, 0)
                return (
                  <div key={position} className="result-card">
                    <h4>{POSITION_LABELS[position] || position}</h4>
                    <p className="total-votes">Total Votes: {totalVotes}</p>
                    <ul className="candidate-results">
                      {Object.entries(candidates).map(([candidate, votes]) => (
                        <li key={candidate}>
                          <span className="candidate-name">{candidate}</span>
                          <span className="vote-count">{votes} votes</span>
                        </li>
                      ))}
                      {totalVotes === 0 && (
                        <li className="no-votes">No votes yet</li>
                      )}
                    </ul>
                  </div>
                )
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

