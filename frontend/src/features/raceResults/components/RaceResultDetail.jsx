import { Link } from 'react-router'
import { formatDuration, formatLabel } from '../../../shared/format.js'

function RaceResultDetail({ result }) {
  const { driver, race } = result

  return (
      <dl className="detail-grid">
        <dt>Race</dt>
        <dd>
          <Link to={`/races/${race.id}`}>{race.name}</Link>
        </dd>

        <dt>Season</dt>
        <dd>
          <Link to={`/seasons/${race.season.id}`}>{race.season.year}: {race.season.name}</Link>
        </dd>

        <dt>Circuit</dt>
        <dd>
          <Link to={`/circuits/${race.circuit.id}`}>{race.circuit.name}</Link>
        </dd>

        <dt>Driver</dt>
        <dd>
          <Link to={`/drivers/${driver.id}`}>
            {driver.firstName} {driver.lastName}
          </Link>
        </dd>

        <dt>Position</dt>
        <dd>{result.position ?? '—'}</dd>

        <dt>Points</dt>
        <dd>{result.points}</dd>

        <dt>Fastest lap</dt>
        <dd>{result.fastestLap ? 'Yes' : 'No'}</dd>

        <dt>Status</dt>
        <dd>{formatLabel(result.status)}</dd>

        <dt>Total race time</dt>
        <dd>{formatDuration(result.totalRaceTimeMs)}</dd>
      </dl>
  )
}

export default RaceResultDetail
