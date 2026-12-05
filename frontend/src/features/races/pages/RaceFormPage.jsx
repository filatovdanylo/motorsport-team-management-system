import { Link, useNavigate, useParams } from 'react-router'
import { useQuery } from '@tanstack/react-query'
import RaceForm from '../components/RaceForm.jsx'
import { toFormValues } from '../raceForm.js'
import { raceQueryOptions } from '../api/racesQueries.js'
import { useCreateRace, useUpdateRace } from '../api/racesMutations.js'
import { seasonsQueryOptions } from '../../seasons/api/seasonsQueries.js'
import { circuitsQueryOptions } from '../../circuits/api/circuitsQueries.js'
import '../Races.css'

function RaceFormPage() {
  const { id } = useParams()
  const isEdit = id !== undefined
  const navigate = useNavigate()

  const raceQuery = useQuery({ ...raceQueryOptions(id), enabled: isEdit })
  const seasonsQuery = useQuery(seasonsQueryOptions())
  const circuitsQuery = useQuery(circuitsQueryOptions())
  const createMutation = useCreateRace()
  const updateMutation = useUpdateRace(id)
  const mutation = isEdit ? updateMutation : createMutation

  const backPath = isEdit ? `/races/${id}` : '/races'

  const handleSubmit = async (payload) => {
    const saved = await mutation.mutateAsync(payload)
    navigate(`/races/${saved.id}`)
  }

  const queries = [seasonsQuery, circuitsQuery, ...(isEdit ? [raceQuery] : [])]
  const failed = queries.find((q) => q.isError)

  let content
  if (failed) {
    content = <p className="message message--error">Error: {failed.error.message}</p>
  } else if (queries.some((q) => q.isPending)) {
    content = <p className="message">Loading...</p>
  } else {
    content = (
        <RaceForm
            key={raceQuery.data?.id ?? 'new'}
            initialValues={isEdit ? toFormValues(raceQuery.data) : undefined}
            seasons={seasonsQuery.data}
            circuits={circuitsQuery.data}
            submitLabel={isEdit ? 'Save changes' : 'Create race'}
            onSubmit={handleSubmit}
            onCancel={() => navigate(backPath)}
        />
    )
  }

  return (
      <div className="race-form-page">
        <Link to={backPath}>← Back</Link>
        <div className="page-header">
          <h1>{isEdit ? 'Edit race' : 'Add race'}</h1>
        </div>
        {content}
      </div>
  )
}

export default RaceFormPage
