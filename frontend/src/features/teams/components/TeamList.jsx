import Team from './Team.jsx'

function TeamList({ teams, loading, error, onDelete, deletingId }) {
  if (loading) return <p className="message">Loading...</p>
  if (error) return <p className="message message--error">Error: {error.message}</p>
  if (teams.length === 0) return <p className="message">No teams yet.</p>

  return (
      <table className="data-table">
        <thead>
          <tr>
            <th>Short name</th>
            <th>Name</th>
            <th>Country</th>
            <th>Founded</th>
            <th>Principal</th>
            <th aria-label="Actions" />
          </tr>
        </thead>
        <tbody>
          {teams.map((t) => (
              <Team
                  key={t.id}
                  team={t}
                  onDelete={onDelete}
                  deleting={deletingId === t.id}
              />
          ))}
        </tbody>
      </table>
  )
}

export default TeamList
