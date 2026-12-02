import { Link } from 'react-router'
import { useQuery } from '@tanstack/react-query'
import TeamList from '../components/TeamList.jsx'
import { teamsQueryOptions } from '../api/teamsQueries.js'
import { useDeleteTeam } from '../api/teamsMutations.js'
import '../Teams.css'

function TeamListPage() {
  const { data: teams = [], isPending, error } = useQuery(teamsQueryOptions())
  const deleteMutation = useDeleteTeam()

  const handleDelete = (team) => {
    if (!window.confirm(`Delete team ${team.name}?`)) return
    deleteMutation.mutate(team.id)
  }

  const deletingId = deleteMutation.isPending ? deleteMutation.variables : null

  return (
      <div className="team-page">
        <div className="page-header">
          <h1>Teams</h1>
          <Link to="/teams/new" className="btn btn--primary">Add team</Link>
        </div>

        {deleteMutation.isError && (
            <p className="message message--error" role="alert">
              {deleteMutation.error.message}
            </p>
        )}

        <TeamList
            teams={teams}
            loading={isPending}
            error={error}
            onDelete={handleDelete}
            deletingId={deletingId}
        />
      </div>
  )
}

export default TeamListPage
