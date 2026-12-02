import { Link } from 'react-router'
import { formatLabel } from '../../../shared/format.js'

function Season({ season, onDelete, deleting }) {
  return (
      <tr>
        <td className="season-year">{season.year}</td>
        <td>
          <Link to={`/seasons/${season.id}`}>{season.name}</Link>
        </td>
        <td className={`season-status season-status--${season.status.toLowerCase()}`}>
          {formatLabel(season.status)}
        </td>
        <td className="actions">
          <Link to={`/seasons/${season.id}/edit`} className="btn btn--small">Edit</Link>
          <button
              type="button"
              className="btn btn--small btn--danger"
              onClick={() => onDelete(season)}
              disabled={deleting}
          >
            {deleting ? 'Deleting...' : 'Delete'}
          </button>
        </td>
      </tr>
  )
}

export default Season
