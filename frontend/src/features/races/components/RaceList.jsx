import Race from './Race.jsx'

function RaceList({ races, loading, error, onDelete, deletingId }) {
  if (loading) return <p className="message">Loading...</p>
  if (error) return <p className="message message--error">Error: {error.message}</p>
  if (races.length === 0) return <p className="message">No races yet.</p>

  const sorted = races.toSorted(
      (a, b) => b.season.year - a.season.year || a.roundNumber - b.roundNumber,
  )

  return (
      <table className="data-table">
        <thead>
          <tr>
            <th>Round</th>
            <th>Name</th>
            <th>Season</th>
            <th>Circuit</th>
            <th>Date</th>
            <th>Status</th>
            <th aria-label="Actions" />
          </tr>
        </thead>
        <tbody>
          {sorted.map((r) => (
              <Race
                  key={r.id}
                  race={r}
                  onDelete={onDelete}
                  deleting={deletingId === r.id}
              />
          ))}
        </tbody>
      </table>
  )
}

export default RaceList
