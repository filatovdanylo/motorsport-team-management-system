import { Link } from 'react-router'
import { useQuery } from '@tanstack/react-query'
import RaceResultList from '../components/RaceResultList.jsx'
import { raceResultsQueryOptions } from '../api/raceResultsQueries.js'
import { useDeleteRaceResult } from '../api/raceResultsMutations.js'
import '../RaceResults.css'

function RaceResultListPage() {
  const { data: results = [], isPending, error } = useQuery(raceResultsQueryOptions())
  const deleteMutation = useDeleteRaceResult()

  const handleDelete = (result) => {
    const { driver, race } = result
    const label = `${driver.firstName} ${driver.lastName} in ${race.name} (${race.season.year})`
    if (!window.confirm(`Delete race result of ${label}?`)) return
    deleteMutation.mutate(result.id)
  }

  const deletingId = deleteMutation.isPending ? deleteMutation.variables : null

  return (
      <div className="race-result-page">
        <div className="page-header">
          <h1>Race results</h1>
          <Link to="/race-results/new" className="btn btn--primary">Add race result</Link>
        </div>

        {deleteMutation.isError && (
            <p className="message message--error" role="alert">
              {deleteMutation.error.message}
            </p>
        )}

        <RaceResultList
            results={results}
            loading={isPending}
            error={error}
            onDelete={handleDelete}
            deletingId={deletingId}
        />
      </div>
  )
}

export default RaceResultListPage
