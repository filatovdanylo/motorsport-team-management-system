import { Link } from 'react-router'
import { formatLabel } from '../../../shared/format.js'

function Contract({ contract, onDelete, deleting }) {
  const { driver, team } = contract

  return (
      <tr>
        <td>
          <Link to={`/drivers/${driver.id}`}>
            {driver.firstName} {driver.lastName}
          </Link>
        </td>
        <td>
          <Link to={`/teams/${team.id}`}>{team.name}</Link>
        </td>
        <td>{formatLabel(contract.driverRole)}</td>
        <td>{contract.contractStart} – {contract.contractEnd}</td>
        <td className={`contract-status contract-status--${contract.status.toLowerCase()}`}>
          {formatLabel(contract.status)}
        </td>
        <td className="actions">
          <Link to={`/contracts/${contract.id}`} className="btn btn--small">Details</Link>
          <Link to={`/contracts/${contract.id}/edit`} className="btn btn--small">Edit</Link>
          <button
              type="button"
              className="btn btn--small btn--danger"
              onClick={() => onDelete(contract)}
              disabled={deleting}
          >
            {deleting ? 'Deleting...' : 'Delete'}
          </button>
        </td>
      </tr>
  )
}

export default Contract
