import { Link } from 'react-router'
import { formatKm } from '../../../shared/format.js'

function Circuit({ circuit, onDelete, deleting }) {
  return (
      <tr>
        <td>
          <Link to={`/circuits/${circuit.id}`}>{circuit.name}</Link>
        </td>
        <td>{circuit.country}</td>
        <td>{circuit.city}</td>
        <td className="num">{formatKm(circuit.lengthKm)}</td>
        <td className="num">{circuit.numberOfLaps}</td>
        <td className="actions">
          <Link to={`/circuits/${circuit.id}/edit`} className="btn btn--small">Edit</Link>
          <button
              type="button"
              className="btn btn--small btn--danger"
              onClick={() => onDelete(circuit)}
              disabled={deleting}
          >
            {deleting ? 'Deleting...' : 'Delete'}
          </button>
        </td>
      </tr>
  )
}

export default Circuit
