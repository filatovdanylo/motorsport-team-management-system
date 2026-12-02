import { formatLabel } from '../../../shared/format.js'

function SeasonDetail({ season }) {
  return (
      <dl className="detail-grid">
        <dt>Name</dt>
        <dd>{season.name}</dd>

        <dt>Year</dt>
        <dd>{season.year}</dd>

        <dt>Status</dt>
        <dd>{formatLabel(season.status)}</dd>
      </dl>
  )
}

export default SeasonDetail
