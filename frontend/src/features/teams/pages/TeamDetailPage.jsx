import { Link, useNavigate, useParams } from 'react-router'
import { useQuery } from '@tanstack/react-query'
import TeamDetail from '../components/TeamDetail.jsx'
import DriverContractList from '../../contracts/components/DriverContractList.jsx'
import { teamQueryOptions } from '../api/teamsQueries.js'
import { useDeleteTeam } from '../api/teamsMutations.js'
import { teamContractsQueryOptions } from '../../contracts/api/contractsQueries.js'
import '../Teams.css'

function TeamDetailPage() {
  const { id } = useParams()
  const navigate = useNavigate()

  const teamQuery = useQuery(teamQueryOptions(id))
  const contractsQuery = useQuery(teamContractsQueryOptions(id))
  const deleteMutation = useDeleteTeam()

  const team = teamQuery.data

  const handleDelete = () => {
    if (!window.confirm(`Delete team ${team.name}?`)) return
    deleteMutation.mutate(team.id, { onSuccess: () => navigate('/teams') })
  }

  if (teamQuery.isPending) return <p className="message">Loading...</p>

  if (teamQuery.isError) {
    return (
        <div className="team-detail-page">
          <p className="message message--error">Error: {teamQuery.error.message}</p>
          <Link to="/teams">← Back to teams</Link>
        </div>
    )
  }

  return (
      <div className="team-detail-page">
        <Link to="/teams">← Back to teams</Link>

        <div className="page-header">
          <h1>{team.name}</h1>
          <div className="page-actions">
            <Link to={`/teams/${team.id}/edit`} className="btn">Edit</Link>
            <button
                type="button"
                className="btn btn--danger"
                onClick={handleDelete}
                disabled={deleteMutation.isPending}
            >
              {deleteMutation.isPending ? 'Deleting...' : 'Delete'}
            </button>
          </div>
        </div>

        {deleteMutation.isError && (
            <p className="message message--error" role="alert">
              {deleteMutation.error.message}
            </p>
        )}

        <TeamDetail team={team} />

        <section>
          <h2>Contracts</h2>
          <DriverContractList
              contracts={contractsQuery.data ?? []}
              loading={contractsQuery.isPending}
              error={contractsQuery.error}
              showDriver
              showTeam={false}
          />
        </section>
      </div>
  )
}

export default TeamDetailPage
