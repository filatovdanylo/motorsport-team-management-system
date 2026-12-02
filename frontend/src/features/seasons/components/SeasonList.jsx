import Season from './Season.jsx'

function SeasonList({ seasons, loading, error, onDelete, deletingId }) {
  if (loading) return <p className="message">Loading...</p>
  if (error) return <p className="message message--error">Error: {error.message}</p>
  if (seasons.length === 0) return <p className="message">No seasons yet.</p>

  return (
      <table className="data-table">
        <thead>
          <tr>
            <th>Year</th>
            <th>Name</th>
            <th>Status</th>
            <th aria-label="Actions" />
          </tr>
        </thead>
        <tbody>
          {seasons.toSorted((a, b) => b.year - a.year).map((s) => (
              <Season
                  key={s.id}
                  season={s}
                  onDelete={onDelete}
                  deleting={deletingId === s.id}
              />
          ))}
        </tbody>
      </table>
  )
}

export default SeasonList
