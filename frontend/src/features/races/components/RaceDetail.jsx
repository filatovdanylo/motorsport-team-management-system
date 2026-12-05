import { Link } from 'react-router'
import { formatLabel } from '../../../shared/format.js'

function RaceDetail({ race }) {
  const { season, circuit } = race

  return (
      <dl className="detail-grid">
        <dt>Name</dt>
        <dd>{race.name}</dd>

        <dt>Season</dt>
        <dd>
          <Link to={`/seasons/${season.id}`}>{season.year}: {season.name}</Link>
        </dd>

        <dt>Round</dt>
        <dd>{race.roundNumber}</dd>

        <dt>Circuit</dt>
        <dd>
          <Link to={`/circuits/${circuit.id}`}>{circuit.name}</Link>
        </dd>

        <dt>Location</dt>
        <dd>{circuit.city}, {circuit.country}</dd>

        <dt>Date</dt>
        <dd>{race.raceDate}</dd>

        <dt>Status</dt>
        <dd>{formatLabel(race.status)}</dd>
      </dl>
  )
}

export default RaceDetail
