import { Link } from 'react-router'
import { formatLabel } from '../../../shared/format.js'

function Driver({ driver, onDelete, deleting }) {
  return (
      <tr>
        <td className="driver-number">#{driver.number}</td>
        <td>
          <Link to={`/drivers/${driver.id}`}>
            {driver.firstName} {driver.lastName}
          </Link>
        </td>
        <td>{driver.nationality}</td>
        <td className={`driver-status driver-status--${driver.status.toLowerCase()}`}>
          {formatLabel(driver.status)}
        </td>
        <td className="actions">
          <Link to={`/drivers/${driver.id}/edit`} className="btn btn--small">Edit</Link>
          <button
              type="button"
              className="btn btn--small btn--danger"
              onClick={() => onDelete(driver)}
              disabled={deleting}
          >
            {deleting ? 'Deleting...' : 'Delete'}
          </button>
        </td>
      </tr>
  )
}

export default Driver
