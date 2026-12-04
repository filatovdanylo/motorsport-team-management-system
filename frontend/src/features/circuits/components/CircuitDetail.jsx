import { formatKm } from '../../../shared/format.js'

function CircuitDetail({ circuit }) {
  return (
      <dl className="detail-grid">
        <dt>Name</dt>
        <dd>{circuit.name}</dd>

        <dt>Country</dt>
        <dd>{circuit.country}</dd>

        <dt>City</dt>
        <dd>{circuit.city}</dd>

        <dt>Length</dt>
        <dd>{formatKm(circuit.lengthKm)}</dd>

        <dt>Number of laps</dt>
        <dd>{circuit.numberOfLaps}</dd>
      </dl>
  )
}

export default CircuitDetail
