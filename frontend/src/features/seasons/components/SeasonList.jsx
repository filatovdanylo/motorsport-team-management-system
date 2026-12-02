import Season from './Season.jsx'

function SeasonList({ seasons, loading, error, onDelete, deletingId }) {
  if (loading) return <p className="message">Loading...</p>
  if (error) return <p className="message message--error">Error: {error.message}</p>
  if (seasons.length === 0) return <p className="message">No seasons yet.</p>

  return (
      <ul className="season-list">
        {seasons.toSorted((a, b) => b.year - a.year).map((s) => (
            <Season
                key={s.id}
                season={s}
                onDelete={onDelete}
                deleting={deletingId === s.id}
            />
        ))}
      </ul>
  )
}

export default SeasonList
