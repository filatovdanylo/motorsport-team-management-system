import { Link } from 'react-router'

function Team({ team, onDelete, deleting }) {
  return (
      <tr>
        <td className="team-short-name">{team.shortName}</td>
        <td>
          <Link to={`/teams/${team.id}`}>{team.name}</Link>
        </td>
        <td>{team.country}</td>
        <td>{team.foundedYear}</td>
        <td>{team.teamPrincipal}</td>
        <td className="actions">
          <Link to={`/teams/${team.id}/edit`} className="btn btn--small">Edit</Link>
          <button
              type="button"
              className="btn btn--small btn--danger"
              onClick={() => onDelete(team)}
              disabled={deleting}
          >
            {deleting ? 'Deleting...' : 'Delete'}
          </button>
        </td>
      </tr>
  )
}

export default Team
