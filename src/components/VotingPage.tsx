import { useState, useEffect } from 'react'

interface PositionData {
  key: string
  label: string
  candidates: string[]
}

interface VotingPageProps {
  email: string
}

export default function VotingPage({ email }: VotingPageProps) {
  const [positions, setPositions] = useState<PositionData[]>([])
  const [selectedCandidates, setSelectedCandidates] = useState<Record<string, string>>({})
  const [votedPositions, setVotedPositions] = useState<Set<string>>(new Set())
  const [loading, setLoading] = useState(true)
  const [submitting, setSubmitting] = useState<string | null>(null)
  const [messages, setMessages] = useState<Record<string, { type: 'success' | 'error'; text: string }>>({})

  useEffect(() => {
    fetchAllPositions()
  }, [])

  const fetchAllPositions = async () => {
    try {
      const response = await fetch('/.netlify/functions/candidates')
      const data = await response.json()
      
      if (data.positions) {
        setPositions(data.positions)
        // Pre-select first candidate for each position
        const initialSelections: Record<string, string> = {}
        data.positions.forEach((pos: PositionData) => {
          if (pos.candidates.length > 0) {
            initialSelections[pos.key] = pos.candidates[0]
          }
        })
        setSelectedCandidates(initialSelections)
      }
    } catch (error) {
      console.error('Error fetching positions:', error)
      setMessages({ 
        general: { type: 'error', text: 'Failed to load voting positions' }
      })
    } finally {
      setLoading(false)
    }
  }

  const handleVote = async (positionKey: string) => {
    const candidate = selectedCandidates[positionKey]
    if (!candidate) return

    setSubmitting(positionKey)
    setMessages({ ...messages, [positionKey]: undefined as any })

    try {
      const response = await fetch('/.netlify/functions/vote', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email: email.trim(),
          position: positionKey,
          candidate,
        }),
      })

      const data = await response.json()

      if (response.ok) {
        setVotedPositions(new Set([...votedPositions, positionKey]))
        setMessages({ 
          ...messages, 
          [positionKey]: { type: 'success', text: 'Vote recorded!' }
        })
      } else {
        setMessages({ 
          ...messages, 
          [positionKey]: { type: 'error', text: data.error || 'Failed to record vote' }
        })
      }
    } catch (error) {
      console.error('Error submitting vote:', error)
      setMessages({ 
        ...messages, 
        [positionKey]: { type: 'error', text: 'An error occurred. Please try again.' }
      })
    } finally {
      setSubmitting(null)
    }
  }

  if (loading) {
    return (
      <div className="container">
        <div className="voting-page">
          <p>Loading voting positions...</p>
        </div>
      </div>
    )
  }

  const allVoted = positions.every(pos => votedPositions.has(pos.key))

  return (
    <div className="container">
      <div className="voting-page">
        <div className="voting-header">
          <h2>Cast Your Votes</h2>
          <p className="voter-email">Voting as: <strong>{email}</strong></p>
        </div>

        {messages.general && (
          <div className={`message ${messages.general.type}`}>
            {messages.general.text}
          </div>
        )}

        {allVoted && (
          <div className="message success">
            <strong>✓ All votes submitted!</strong> Thank you for participating in the election.
          </div>
        )}

        <div className="positions-voting-grid">
          {positions.map((position) => {
            const hasVoted = votedPositions.has(position.key)
            const message = messages[position.key]
            const isSubmitting = submitting === position.key

            return (
              <div key={position.key} className={`position-voting-card ${hasVoted ? 'voted' : ''}`}>
                <h3>{position.label}</h3>
                
                {message && (
                  <div className={`message-small ${message.type}`}>
                    {message.text}
                  </div>
                )}

                {!hasVoted ? (
                  <>
                    <div className="candidates-list-compact">
                      {position.candidates.map((candidate) => (
                        <label key={candidate} className="candidate-option-compact">
                          <input
                            type="radio"
                            name={`candidate-${position.key}`}
                            value={candidate}
                            checked={selectedCandidates[position.key] === candidate}
                            onChange={(e) => setSelectedCandidates({
                              ...selectedCandidates,
                              [position.key]: e.target.value
                            })}
                            disabled={isSubmitting}
                          />
                          <span>{candidate}</span>
                        </label>
                      ))}
                    </div>

                    <button
                      onClick={() => handleVote(position.key)}
                      disabled={isSubmitting || !selectedCandidates[position.key]}
                      className="vote-button-compact"
                    >
                      {isSubmitting ? 'Submitting...' : 'Vote'}
                    </button>
                  </>
                ) : (
                  <div className="voted-indicator">
                    <span className="checkmark">✓</span> Vote Recorded
                  </div>
                )}
              </div>
            )
          })}
        </div>

        <div className="voting-info">
          <h3>Voting Progress</h3>
          <p>{votedPositions.size} of {positions.length} positions voted</p>
          <ul>
            <li>You can only vote once per position</li>
            <li>Your email is verified but not stored</li>
            <li>Votes cannot be changed once submitted</li>
          </ul>
        </div>
      </div>
    </div>
  )
}

