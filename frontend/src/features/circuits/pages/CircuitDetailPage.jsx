import { Link, useNavigate, useParams } from 'react-router'
import { useQuery } from '@tanstack/react-query'
import CircuitDetail from '../components/CircuitDetail.jsx'
import { circuitQueryOptions } from '../api/circuitsQueries.js'
import { useDeleteCircuit } from '../api/circuitsMutations.js'
import '../Circuits.css'

function CircuitDetailPage() {
  const { id } = useParams()
  const navigate = useNavigate()

  const circuitQuery = useQuery(circuitQueryOptions(id))
  const deleteMutation = useDeleteCircuit()

  const circuit = circuitQuery.data

  const handleDelete = () => {
    if (!window.confirm(`Delete circuit ${circuit.name}?`)) return
    deleteMutation.mutate(circuit.id, { onSuccess: () => navigate('/circuits') })
  }

  if (circuitQuery.isPending) return <p className="message">Loading...</p>

  if (circuitQuery.isError) {
    return (
        <div className="circuit-detail-page">
          <p className="message message--error">Error: {circuitQuery.error.message}</p>
          <Link to="/circuits">← Back to circuits</Link>
        </div>
    )
  }

  return (
      <div className="circuit-detail-page">
        <Link to="/circuits">← Back to circuits</Link>

        <div className="page-header">
          <h1>{circuit.name}</h1>
          <div className="page-actions">
            <Link to={`/circuits/${circuit.id}/edit`} className="btn">Edit</Link>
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

        <CircuitDetail circuit={circuit} />
      </div>
  )
}

export default CircuitDetailPage
