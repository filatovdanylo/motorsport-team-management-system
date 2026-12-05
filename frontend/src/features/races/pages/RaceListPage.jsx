import { Link } from 'react-router'
import { useQuery } from '@tanstack/react-query'
import RaceList from '../components/RaceList.jsx'
import { racesQueryOptions } from '../api/racesQueries.js'
import { useDeleteRace } from '../api/racesMutations.js'
import '../Races.css'

function RaceListPage() {
  const { data: races = [], isPending, error } = useQuery(racesQueryOptions())
  const deleteMutation = useDeleteRace()

  const handleDelete = (race) => {
    if (!window.confirm(`Delete race ${race.name}?`)) return
    deleteMutation.mutate(race.id)
  }

  const deletingId = deleteMutation.isPending ? deleteMutation.variables : null

  return (
      <div className="race-page">
        <div className="page-header">
          <h1>Races</h1>
          <Link to="/races/new" className="btn btn--primary">Add race</Link>
        </div>

        {deleteMutation.isError && (
            <p className="message message--error" role="alert">
              {deleteMutation.error.message}
            </p>
        )}

        <RaceList
            races={races}
            loading={isPending}
            error={error}
            onDelete={handleDelete}
            deletingId={deletingId}
        />
      </div>
  )
}

export default RaceListPage
