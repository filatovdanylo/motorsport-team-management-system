import { Link, useNavigate, useParams } from 'react-router'
import { useQuery } from '@tanstack/react-query'
import CircuitForm from '../components/CircuitForm.jsx'
import { toFormValues } from '../circuitForm.js'
import { circuitQueryOptions } from '../api/circuitsQueries.js'
import { useCreateCircuit, useUpdateCircuit } from '../api/circuitsMutations.js'
import '../Circuits.css'

function CircuitFormPage() {
  const { id } = useParams()
  const isEdit = id !== undefined
  const navigate = useNavigate()

  const circuitQuery = useQuery({ ...circuitQueryOptions(id), enabled: isEdit })
  const createMutation = useCreateCircuit()
  const updateMutation = useUpdateCircuit(id)
  const mutation = isEdit ? updateMutation : createMutation

  const backPath = isEdit ? `/circuits/${id}` : '/circuits'

  const handleSubmit = async (payload) => {
    const saved = await mutation.mutateAsync(payload)
    navigate(`/circuits/${saved.id}`)
  }

  let content
  if (isEdit && circuitQuery.isPending) {
    content = <p className="message">Loading...</p>
  } else if (isEdit && circuitQuery.isError) {
    content = <p className="message message--error">Error: {circuitQuery.error.message}</p>
  } else {
    content = (
        <CircuitForm
            key={circuitQuery.data?.id ?? 'new'}
            initialValues={isEdit ? toFormValues(circuitQuery.data) : undefined}
            submitLabel={isEdit ? 'Save changes' : 'Create circuit'}
            onSubmit={handleSubmit}
            onCancel={() => navigate(backPath)}
        />
    )
  }

  return (
      <div className="circuit-form-page">
        <Link to={backPath}>← Back</Link>
        <div className="page-header">
          <h1>{isEdit ? 'Edit circuit' : 'Add circuit'}</h1>
        </div>
        {content}
      </div>
  )
}

export default CircuitFormPage
