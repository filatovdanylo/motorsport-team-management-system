import { Link, useNavigate, useParams } from 'react-router'
import { useQuery } from '@tanstack/react-query'
import RaceDetail from '../components/RaceDetail.jsx'
import { raceQueryOptions } from '../api/racesQueries.js'
import { useDeleteRace } from '../api/racesMutations.js'
import '../Races.css'

function RaceDetailPage() {
  const { id } = useParams()
  const navigate = useNavigate()

  const raceQuery = useQuery(raceQueryOptions(id))
  const deleteMutation = useDeleteRace()

  const race = raceQuery.data

  const handleDelete = () => {
    if (!window.confirm(`Delete race ${race.name}?`)) return
    deleteMutation.mutate(race.id, { onSuccess: () => navigate('/races') })
  }

  if (raceQuery.isPending) return <p className="message">Loading...</p>

  if (raceQuery.isError) {
    return (
        <div className="race-detail-page">
          <p className="message message--error">Error: {raceQuery.error.message}</p>
          <Link to="/races">← Back to races</Link>
        </div>
    )
  }

  return (
      <div className="race-detail-page">
        <Link to="/races">← Back to races</Link>

        <div className="page-header">
          <h1>{race.name}</h1>
          <div className="page-actions">
            <Link to={`/races/${race.id}/edit`} className="btn">Edit</Link>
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

        <RaceDetail race={race} />
      </div>
  )
}

export default RaceDetailPage
