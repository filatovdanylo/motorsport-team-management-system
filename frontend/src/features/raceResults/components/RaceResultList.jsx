import RaceResult from './RaceResult.jsx'

function RaceResultList({
  results,
  loading,
  error,
  showDriver = true,
  onDelete,
  deletingId,
}) {
  if (loading) return <p className="message">Loading...</p>
  if (error) return <p className="message message--error">Error: {error.message}</p>
  if (results.length === 0) return <p className="message">No race results yet.</p>

  const sorted = results.toSorted(
      (a, b) =>
          b.race.season.year - a.race.season.year ||
          b.race.roundNumber - a.race.roundNumber ||
          (a.position ?? Infinity) - (b.position ?? Infinity),
  )

  return (
      <table className="data-table">
        <thead>
          <tr>
            <th>Season</th>
            <th>Race</th>
            {showDriver && <th>Driver</th>}
            <th className="num">Position</th>
            <th className="num">Points</th>
            <th>Fastest lap</th>
            <th>Status</th>
            <th className="num">Time</th>
            {onDelete && <th aria-label="Actions" />}
          </tr>
        </thead>
        <tbody>
          {sorted.map((r) => (
              <RaceResult
                  key={r.id}
                  result={r}
                  showDriver={showDriver}
                  onDelete={onDelete}
                  deleting={deletingId === r.id}
              />
          ))}
        </tbody>
      </table>
  )
}

export default RaceResultList
