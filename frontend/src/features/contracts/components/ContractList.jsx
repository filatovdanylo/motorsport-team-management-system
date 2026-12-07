import Contract from './Contract.jsx'

function ContractList({ contracts, loading, error, onDelete, deletingId }) {
  if (loading) return <p className="message">Loading...</p>
  if (error) return <p className="message message--error">Error: {error.message}</p>
  if (contracts.length === 0) return <p className="message">No contracts yet.</p>

  const sorted = contracts.toSorted(
      (a, b) =>
          b.contractStart.localeCompare(a.contractStart) ||
          a.driver.lastName.localeCompare(b.driver.lastName),
  )

  return (
      <table className="data-table">
        <thead>
          <tr>
            <th>Driver</th>
            <th>Team</th>
            <th>Role</th>
            <th>Period</th>
            <th>Status</th>
            <th aria-label="Actions" />
          </tr>
        </thead>
        <tbody>
          {sorted.map((c) => (
              <Contract
                  key={c.id}
                  contract={c}
                  onDelete={onDelete}
                  deleting={deletingId === c.id}
              />
          ))}
        </tbody>
      </table>
  )
}

export default ContractList
