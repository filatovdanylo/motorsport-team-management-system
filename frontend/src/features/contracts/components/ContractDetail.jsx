import { Link } from 'react-router'
import { formatLabel, formatMoney } from '../../../shared/format.js'

function ContractDetail({ contract }) {
  const { driver, team, season } = contract

  return (
      <dl className="detail-grid">
        <dt>Driver</dt>
        <dd>
          <Link to={`/drivers/${driver.id}`}>
            {driver.firstName} {driver.lastName}
          </Link>
        </dd>

        <dt>Team</dt>
        <dd>
          <Link to={`/teams/${team.id}`}>{team.name}</Link>
        </dd>

        <dt>Season</dt>
        <dd>
          <Link to={`/seasons/${season.id}`}>{season.year}: {season.name}</Link>
        </dd>

        <dt>Role</dt>
        <dd>{formatLabel(contract.driverRole)}</dd>

        <dt>Period</dt>
        <dd>{contract.contractStart} – {contract.contractEnd}</dd>

        <dt>Salary</dt>
        <dd>{formatMoney(contract.salary)}</dd>

        <dt>Status</dt>
        <dd>{formatLabel(contract.status)}</dd>
      </dl>
  )
}

export default ContractDetail
