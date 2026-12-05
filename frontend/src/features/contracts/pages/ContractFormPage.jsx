import { Link, useNavigate, useParams } from 'react-router'
import { useQuery } from '@tanstack/react-query'
import ContractForm from '../components/ContractForm.jsx'
import { toFormValues } from '../contractForm.js'
import { contractQueryOptions } from '../api/contractsQueries.js'
import { useCreateContract, useUpdateContract } from '../api/contractsMutations.js'
import { driversQueryOptions } from '../../drivers/api/driversQueries.js'
import { teamsQueryOptions } from '../../teams/api/teamsQueries.js'
import { seasonsQueryOptions } from '../../seasons/api/seasonsQueries.js'
import '../Contracts.css'

function ContractFormPage() {
  const { id } = useParams()
  const isEdit = id !== undefined
  const navigate = useNavigate()

  const contractQuery = useQuery({ ...contractQueryOptions(id), enabled: isEdit })
  const driversQuery = useQuery(driversQueryOptions())
  const teamsQuery = useQuery(teamsQueryOptions())
  const seasonsQuery = useQuery(seasonsQueryOptions())
  const createMutation = useCreateContract()
  const updateMutation = useUpdateContract(id)
  const mutation = isEdit ? updateMutation : createMutation

  const backPath = isEdit ? `/contracts/${id}` : '/contracts'

  const handleSubmit = async (payload) => {
    const saved = await mutation.mutateAsync(payload)
    navigate(`/contracts/${saved.id}`)
  }

  const queries = [driversQuery, teamsQuery, seasonsQuery, ...(isEdit ? [contractQuery] : [])]
  const failed = queries.find((q) => q.isError)

  let content
  if (failed) {
    content = <p className="message message--error">Error: {failed.error.message}</p>
  } else if (queries.some((q) => q.isPending)) {
    content = <p className="message">Loading...</p>
  } else {
    content = (
        <ContractForm
            key={contractQuery.data?.id ?? 'new'}
            initialValues={isEdit ? toFormValues(contractQuery.data) : undefined}
            drivers={driversQuery.data}
            teams={teamsQuery.data}
            seasons={seasonsQuery.data}
            submitLabel={isEdit ? 'Save changes' : 'Create contract'}
            onSubmit={handleSubmit}
            onCancel={() => navigate(backPath)}
        />
    )
  }

  return (
      <div className="contract-form-page">
        <Link to={backPath}>← Back</Link>
        <div className="page-header">
          <h1>{isEdit ? 'Edit contract' : 'Add contract'}</h1>
        </div>
        {content}
      </div>
  )
}

export default ContractFormPage
