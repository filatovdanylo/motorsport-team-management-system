import { Link, useNavigate, useParams } from 'react-router'
import { useQuery } from '@tanstack/react-query'
import SeasonDetail from '../components/SeasonDetail.jsx'
import { seasonQueryOptions } from '../api/seasonsQueries.js'
import { useDeleteSeason } from '../api/seasonsMutations.js'
import '../Seasons.css'

function SeasonDetailPage() {
  const { id } = useParams()
  const navigate = useNavigate()

  const seasonQuery = useQuery(seasonQueryOptions(id))
  const deleteMutation = useDeleteSeason()

  const season = seasonQuery.data

  const handleDelete = () => {
    if (!window.confirm(`Delete season ${season.name}?`)) return
    deleteMutation.mutate(season.id, { onSuccess: () => navigate('/seasons') })
  }

  if (seasonQuery.isPending) return <p className="message">Loading...</p>

  if (seasonQuery.isError) {
    return (
        <div className="season-detail-page">
          <p className="message message--error">Error: {seasonQuery.error.message}</p>
          <Link to="/seasons">← Back to seasons</Link>
        </div>
    )
  }

  return (
      <div className="season-detail-page">
        <Link to="/seasons">← Back to seasons</Link>

        <div className="page-header">
          <h1>{season.name}</h1>
          <div className="page-actions">
            <Link to={`/seasons/${season.id}/edit`} className="btn">Edit</Link>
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

        <SeasonDetail season={season} />
      </div>
  )
}

export default SeasonDetailPage
