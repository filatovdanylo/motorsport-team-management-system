import { Link } from 'react-router'
import { formatLabel } from '../../../shared/format.js'

function Season({ season, onDelete, deleting }) {
  return (
      <li className="season">
        <span className="season-year">{season.year}</span>
        <Link to={`/seasons/${season.id}`} className="season-name">
          {season.name}
        </Link>
        <span className={`season-status season-status--${season.status.toLowerCase()}`}>
          {formatLabel(season.status)}
        </span>
        <span className="season-actions">
          <Link to={`/seasons/${season.id}/edit`} className="btn btn--small">Edit</Link>
          <button
              type="button"
              className="btn btn--small btn--danger"
              onClick={() => onDelete(season)}
              disabled={deleting}
          >
            {deleting ? 'Deleting...' : 'Delete'}
          </button>
        </span>
      </li>
  )
}

export default Season
