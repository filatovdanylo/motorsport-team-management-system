import { Link, useNavigate, useParams } from 'react-router'
import { useQuery } from '@tanstack/react-query'
import TeamForm from '../components/TeamForm.jsx'
import { toFormValues } from '../teamForm.js'
import { teamQueryOptions } from '../api/teamsQueries.js'
import { useCreateTeam, useUpdateTeam } from '../api/teamsMutations.js'
import '../Teams.css'

function TeamFormPage() {
  const { id } = useParams()
  const isEdit = id !== undefined
  const navigate = useNavigate()

  const teamQuery = useQuery({ ...teamQueryOptions(id), enabled: isEdit })
  const createMutation = useCreateTeam()
  const updateMutation = useUpdateTeam(id)
  const mutation = isEdit ? updateMutation : createMutation

  const backPath = isEdit ? `/teams/${id}` : '/teams'

  const handleSubmit = async (payload) => {
    const saved = await mutation.mutateAsync(payload)
    navigate(`/teams/${saved.id}`)
  }

  let content
  if (isEdit && teamQuery.isPending) {
    content = <p className="message">Loading...</p>
  } else if (isEdit && teamQuery.isError) {
    content = <p className="message message--error">Error: {teamQuery.error.message}</p>
  } else {
    content = (
        <TeamForm
            key={teamQuery.data?.id ?? 'new'}
            initialValues={isEdit ? toFormValues(teamQuery.data) : undefined}
            isEdit={isEdit}
            submitLabel={isEdit ? 'Save changes' : 'Create team'}
            onSubmit={handleSubmit}
            onCancel={() => navigate(backPath)}
        />
    )
  }

  return (
      <div className="team-form-page">
        <Link to={backPath}>← Back</Link>
        <div className="page-header">
          <h1>{isEdit ? 'Edit team' : 'Add team'}</h1>
        </div>
        {content}
      </div>
  )
}

export default TeamFormPage
