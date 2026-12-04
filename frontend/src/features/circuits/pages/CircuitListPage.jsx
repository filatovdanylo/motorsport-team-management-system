import { Link } from 'react-router'
import { useQuery } from '@tanstack/react-query'
import CircuitList from '../components/CircuitList.jsx'
import { circuitsQueryOptions } from '../api/circuitsQueries.js'
import { useDeleteCircuit } from '../api/circuitsMutations.js'
import '../Circuits.css'

function CircuitListPage() {
  const { data: circuits = [], isPending, error } = useQuery(circuitsQueryOptions())
  const deleteMutation = useDeleteCircuit()

  const handleDelete = (circuit) => {
    if (!window.confirm(`Delete circuit ${circuit.name}?`)) return
    deleteMutation.mutate(circuit.id)
  }

  const deletingId = deleteMutation.isPending ? deleteMutation.variables : null

  return (
      <div className="circuit-page">
        <div className="page-header">
          <h1>Circuits</h1>
          <Link to="/circuits/new" className="btn btn--primary">Add circuit</Link>
        </div>

        {deleteMutation.isError && (
            <p className="message message--error" role="alert">
              {deleteMutation.error.message}
            </p>
        )}

        <CircuitList
            circuits={circuits}
            loading={isPending}
            error={error}
            onDelete={handleDelete}
            deletingId={deletingId}
        />
      </div>
  )
}

export default CircuitListPage
