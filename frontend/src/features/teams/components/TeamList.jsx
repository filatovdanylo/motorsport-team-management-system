import Team from './Team.jsx'

function TeamList({ teams, loading, error, onDelete, deletingId }) {
  if (loading) return <p className="message">Loading...</p>
  if (error) return <p className="message message--error">Error: {error.message}</p>
  if (teams.length === 0) return <p className="message">No teams yet.</p>

  return (
      <ul className="team-list">
        {teams.map((t) => (
            <Team
                key={t.id}
                team={t}
                onDelete={onDelete}
                deleting={deletingId === t.id}
            />
        ))}
      </ul>
  )
}

export default TeamList
