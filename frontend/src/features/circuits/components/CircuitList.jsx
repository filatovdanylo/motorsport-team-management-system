import Circuit from './Circuit.jsx'

function CircuitList({ circuits, loading, error, onDelete, deletingId }) {
  if (loading) return <p className="message">Loading...</p>
  if (error) return <p className="message message--error">Error: {error.message}</p>
  if (circuits.length === 0) return <p className="message">No circuits yet.</p>

  return (
      <table className="data-table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Country</th>
            <th>City</th>
            <th className="num">Length</th>
            <th className="num">Laps</th>
            <th aria-label="Actions" />
          </tr>
        </thead>
        <tbody>
        {circuits.map((c) => (
            <Circuit
                key={c.id}
                circuit={c}
                onDelete={onDelete}
                deleting={deletingId === c.id}
            />
        ))}
        </tbody>
      </table>
  )
}

export default CircuitList
