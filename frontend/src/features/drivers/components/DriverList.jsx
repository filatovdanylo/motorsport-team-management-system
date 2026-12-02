import Driver from './Driver.jsx'

function DriverList({ drivers, loading, error, onDelete, deletingId }) {
  if (loading) return <p className="message">Loading...</p>
  if (error) return <p className="message message--error">Error: {error.message}</p>
  if (drivers.length === 0) return <p className="message">No drivers yet.</p>

  return (
      <table className="data-table">
        <thead>
          <tr>
            <th>Number</th>
            <th>Name</th>
            <th>Nationality</th>
            <th>Status</th>
            <th aria-label="Actions" />
          </tr>
        </thead>
        <tbody>
          {drivers.map((d) => (
              <Driver
                  key={d.id}
                  driver={d}
                  onDelete={onDelete}
                  deleting={deletingId === d.id}
              />
          ))}
        </tbody>
      </table>
  )
}

export default DriverList
