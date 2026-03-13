import { useEffect, useState } from 'react'
import type { bowler } from './types/bowler'

const TEAM_COLORS: Record<string, string> = {
  Marlins: 'badge badge--marlins',
  Sharks: 'badge badge--sharks',
}

function Bowling() {
  const [bowlers, setBowlers] = useState<bowler[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchBowlers = async () => {
      try {
        const response = await fetch('https://localhost:5000/Bowling')
        const data = await response.json()
        setBowlers(data)
      } finally {
        setLoading(false)
      }
    }
    fetchBowlers()
  }, [])

  const filtered = bowlers.filter(
    (b) => b.team.teamName === 'Marlins' || b.team.teamName === 'Sharks'
  )

  return (
    <section className="bowling-section">
      <div className="team-pills">
        <span className="badge badge--marlins">🐟 Marlins</span>
        <span className="badge badge--sharks">🦈 Sharks</span>
      </div>

      {loading ? (
        <div className="loading">Loading bowlers…</div>
      ) : (
        <div className="table-wrapper">
          <table className="bowler-table">
            <thead>
              <tr>
                <th>Bowler</th>
                <th>Team</th>
                <th>Address</th>
                <th>City</th>
                <th>State</th>
                <th>Zip</th>
                <th>Phone</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((b) => (
                <tr key={b.bowlerID}>
                  <td className="bowler-name">
                    {b.bowlerFirstName} {b.bowlerMiddleInit} {b.bowlerLastName}
                  </td>
                  <td>
                    <span className={TEAM_COLORS[b.team.teamName] ?? 'badge'}>
                      {b.team.teamName}
                    </span>
                  </td>
                  <td>{b.bowlerAddress}</td>
                  <td>{b.bowlerCity}</td>
                  <td>{b.bowlerState}</td>
                  <td>{b.bowlerZip}</td>
                  <td className="phone">{b.bowlerPhoneNumber}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  )
}

export default Bowling