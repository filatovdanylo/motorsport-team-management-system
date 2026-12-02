import { Link, useNavigate, useParams } from 'react-router'
import { useQuery } from '@tanstack/react-query'
import SeasonForm from '../components/SeasonForm.jsx'
import { toFormValues } from '../seasonForm.js'
import { seasonQueryOptions } from '../api/seasonsQueries.js'
import { useCreateSeason, useUpdateSeason } from '../api/seasonsMutations.js'
import '../Seasons.css'

function SeasonFormPage() {
  const { id } = useParams()
  const isEdit = id !== undefined
  const navigate = useNavigate()

  const seasonQuery = useQuery({ ...seasonQueryOptions(id), enabled: isEdit })
  const createMutation = useCreateSeason()
  const updateMutation = useUpdateSeason(id)
  const mutation = isEdit ? updateMutation : createMutation

  const backPath = isEdit ? `/seasons/${id}` : '/seasons'

  const handleSubmit = async (payload) => {
    const saved = await mutation.mutateAsync(payload)
    navigate(`/seasons/${saved.id}`)
  }

  let content
  if (isEdit && seasonQuery.isPending) {
    content = <p className="message">Loading...</p>
  } else if (isEdit && seasonQuery.isError) {
    content = <p className="message message--error">Error: {seasonQuery.error.message}</p>
  } else {
    content = (
        <SeasonForm
            key={seasonQuery.data?.id ?? 'new'}
            initialValues={isEdit ? toFormValues(seasonQuery.data) : undefined}
            submitLabel={isEdit ? 'Save changes' : 'Create season'}
            onSubmit={handleSubmit}
            onCancel={() => navigate(backPath)}
        />
    )
  }

  return (
      <div className="season-form-page">
        <Link to={backPath}>← Back</Link>
        <div className="page-header">
          <h1>{isEdit ? 'Edit season' : 'Add season'}</h1>
        </div>
        {content}
      </div>
  )
}

export default SeasonFormPage
