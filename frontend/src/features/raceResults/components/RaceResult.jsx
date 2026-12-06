import { Link } from 'react-router'
import { formatDuration, formatLabel } from '../../../shared/format.js'

function RaceResult({ result, showDriver, onDelete, deleting }) {
  const { driver, race } = result

  return (
      <tr>
        <td>{race.season.year}</td>
        <td>
          <Link to={`/races/${race.id}`}>{race.roundNumber}. {race.name}</Link>
        </td>
        {showDriver && (
            <td>
              <Link to={`/drivers/${driver.id}`}>
                {driver.firstName} {driver.lastName}
              </Link>
            </td>
        )}
        <td className="num race-result-position">{result.position ?? '—'}</td>
        <td className="num">{result.points}</td>
        <td>{result.fastestLap ? 'Yes' : 'No'}</td>
        <td className={`race-result-status race-result-status--${result.status.toLowerCase()}`}>
          {formatLabel(result.status)}
        </td>
        <td className="num">{formatDuration(result.totalRaceTimeMs)}</td>
        {onDelete && (
            <td className="actions">
              <Link to={`/race-results/${result.id}`} className="btn btn--small">Details</Link>
              <Link to={`/race-results/${result.id}/edit`} className="btn btn--small">Edit</Link>
              <button
                  type="button"
                  className="btn btn--small btn--danger"
                  onClick={() => onDelete(result)}
                  disabled={deleting}
              >
                {deleting ? 'Deleting...' : 'Delete'}
              </button>
            </td>
        )}
      </tr>
  )
}

export default RaceResult
