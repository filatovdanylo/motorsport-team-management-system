import { Link } from 'react-router'
import { formatLabel } from '../../../shared/format.js'

function Race({ race, onDelete, deleting }) {
  return (
      <tr>
        <td className="race-round">{race.roundNumber}</td>
        <td>
          <Link to={`/races/${race.id}`}>{race.name}</Link>
        </td>
        <td>{race.season.year}</td>
        <td>
          <Link to={`/circuits/${race.circuit.id}`}>{race.circuit.name}</Link>
        </td>
        <td>{race.raceDate}</td>
        <td className={`race-status race-status--${race.status.toLowerCase()}`}>
          {formatLabel(race.status)}
        </td>
        <td className="actions">
          <Link to={`/races/${race.id}/edit`} className="btn btn--small">Edit</Link>
          <button
              type="button"
              className="btn btn--small btn--danger"
              onClick={() => onDelete(race)}
              disabled={deleting}
          >
            {deleting ? 'Deleting...' : 'Delete'}
          </button>
        </td>
      </tr>
  )
}

export default Race
