import { Link, useNavigate, useParams } from 'react-router'
import { useQuery } from '@tanstack/react-query'
import RaceResultDetail from '../components/RaceResultDetail.jsx'
import { raceResultQueryOptions } from '../api/raceResultsQueries.js'
import { useDeleteRaceResult } from '../api/raceResultsMutations.js'
import '../RaceResults.css'

function RaceResultDetailPage() {
  const { id } = useParams()
  const navigate = useNavigate()

  const resultQuery = useQuery(raceResultQueryOptions(id))
  const deleteMutation = useDeleteRaceResult()

  const result = resultQuery.data

  const handleDelete = () => {
    const { driver, race } = result
    const label = `${driver.firstName} ${driver.lastName} in ${race.name} (${race.season.year})`
    if (!window.confirm(`Delete race result of ${label}?`)) return
    deleteMutation.mutate(result.id, { onSuccess: () => navigate('/race-results') })
  }

  if (resultQuery.isPending) return <p className="message">Loading...</p>

  if (resultQuery.isError) {
    return (
        <div className="race-result-detail-page">
          <p className="message message--error">Error: {resultQuery.error.message}</p>
          <Link to="/race-results">← Back to race results</Link>
        </div>
    )
  }

  return (
      <div className="race-result-detail-page">
        <Link to="/race-results">← Back to race results</Link>

        <div className="page-header">
          <h1>Race result details</h1>
          <div className="page-actions">
            <Link to={`/race-results/${result.id}/edit`} className="btn">Edit</Link>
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

        <RaceResultDetail result={result} />
      </div>
  )
}

export default RaceResultDetailPage
