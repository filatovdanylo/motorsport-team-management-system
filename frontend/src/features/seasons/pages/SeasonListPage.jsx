import { Link } from 'react-router'
import { useQuery } from '@tanstack/react-query'
import SeasonList from '../components/SeasonList.jsx'
import { seasonsQueryOptions } from '../api/seasonsQueries.js'
import { useDeleteSeason } from '../api/seasonsMutations.js'
import '../Seasons.css'

function SeasonListPage() {
  const { data: seasons = [], isPending, error } = useQuery(seasonsQueryOptions())
  const deleteMutation = useDeleteSeason()

  const handleDelete = (season) => {
    if (!window.confirm(`Delete season ${season.name}?`)) return
    deleteMutation.mutate(season.id)
  }

  const deletingId = deleteMutation.isPending ? deleteMutation.variables : null

  return (
      <div className="season-page">
        <div className="page-header">
          <h1>Seasons</h1>
          <Link to="/seasons/new" className="btn btn--primary">Add season</Link>
        </div>

        {deleteMutation.isError && (
            <p className="message message--error" role="alert">
              {deleteMutation.error.message}
            </p>
        )}

        <SeasonList
            seasons={seasons}
            loading={isPending}
            error={error}
            onDelete={handleDelete}
            deletingId={deletingId}
        />
      </div>
  )
}

export default SeasonListPage
