import { Link, useNavigate, useParams } from 'react-router'
import { useQuery } from '@tanstack/react-query'
import RaceResultForm from '../components/RaceResultForm.jsx'
import { toFormValues } from '../raceResultForm.js'
import { raceResultQueryOptions } from '../api/raceResultsQueries.js'
import { useCreateRaceResult, useUpdateRaceResult } from '../api/raceResultsMutations.js'
import { racesQueryOptions } from '../../races/api/racesQueries.js'
import { driversQueryOptions } from '../../drivers/api/driversQueries.js'
import '../RaceResults.css'

function RaceResultFormPage() {
  const { id } = useParams()
  const isEdit = id !== undefined
  const navigate = useNavigate()

  const resultQuery = useQuery({ ...raceResultQueryOptions(id), enabled: isEdit })
  const racesQuery = useQuery(racesQueryOptions())
  const driversQuery = useQuery(driversQueryOptions())
  const createMutation = useCreateRaceResult()
  const updateMutation = useUpdateRaceResult(id)
  const mutation = isEdit ? updateMutation : createMutation

  const backPath = isEdit ? `/race-results/${id}` : '/race-results'

  const handleSubmit = async (payload) => {
    const saved = await mutation.mutateAsync(payload)
    navigate(`/race-results/${saved.id}`)
  }

  const queries = [racesQuery, driversQuery, ...(isEdit ? [resultQuery] : [])]
  const failed = queries.find((q) => q.isError)

  let content
  if (failed) {
    content = <p className="message message--error">Error: {failed.error.message}</p>
  } else if (queries.some((q) => q.isPending)) {
    content = <p className="message">Loading...</p>
  } else {
    content = (
        <RaceResultForm
            key={resultQuery.data?.id ?? 'new'}
            initialValues={isEdit ? toFormValues(resultQuery.data) : undefined}
            races={racesQuery.data}
            drivers={driversQuery.data}
            submitLabel={isEdit ? 'Save changes' : 'Create race result'}
            onSubmit={handleSubmit}
            onCancel={() => navigate(backPath)}
        />
    )
  }

  return (
      <div className="race-result-form-page">
        <Link to={backPath}>← Back</Link>
        <div className="page-header">
          <h1>{isEdit ? 'Edit race result' : 'Add race result'}</h1>
        </div>
        {content}
      </div>
  )
}

export default RaceResultFormPage
