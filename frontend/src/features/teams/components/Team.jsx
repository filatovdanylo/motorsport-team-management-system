import { Link } from 'react-router'

function Team({ team, onDelete, deleting }) {
  return (
      <li className="team">
        <span className="team-short-name">{team.shortName}</span>
        <Link to={`/teams/${team.id}`} className="team-name">
          {team.name}
        </Link>
        <span className="team-meta">{team.country}</span>
        <span className="team-meta">{team.foundedYear}</span>
        <span className="team-meta">{team.teamPrincipal}</span>
        <span className="team-actions">
          <Link to={`/teams/${team.id}/edit`} className="btn btn--small">Edit</Link>
          <button
              type="button"
              className="btn btn--small btn--danger"
              onClick={() => onDelete(team)}
              disabled={deleting}
          >
            {deleting ? 'Deleting...' : 'Delete'}
          </button>
        </span>
      </li>
  )
}

export default Team
