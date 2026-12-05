import { Link, useNavigate, useParams } from 'react-router'
import { useQuery } from '@tanstack/react-query'
import ContractDetail from '../components/ContractDetail.jsx'
import { contractQueryOptions } from '../api/contractsQueries.js'
import { useDeleteContract } from '../api/contractsMutations.js'
import '../Contracts.css'

function ContractDetailPage() {
  const { id } = useParams()
  const navigate = useNavigate()

  const contractQuery = useQuery(contractQueryOptions(id))
  const deleteMutation = useDeleteContract()

  const contract = contractQuery.data

  const handleDelete = () => {
    const { driver, season } = contract
    const label = `${driver.firstName} ${driver.lastName} (${season.year})`
    if (!window.confirm(`Delete contract of ${label}?`)) return
    deleteMutation.mutate(contract.id, { onSuccess: () => navigate('/contracts') })
  }

  if (contractQuery.isPending) return <p className="message">Loading...</p>

  if (contractQuery.isError) {
    return (
        <div className="contract-detail-page">
          <p className="message message--error">Error: {contractQuery.error.message}</p>
          <Link to="/contracts">← Back to contracts</Link>
        </div>
    )
  }

  return (
      <div className="contract-detail-page">
        <Link to="/contracts">← Back to contracts</Link>

        <div className="page-header">
          <h1>Contract details</h1>
          <div className="page-actions">
            <Link to={`/contracts/${contract.id}/edit`} className="btn">Edit</Link>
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

        <ContractDetail contract={contract} />
      </div>
  )
}

export default ContractDetailPage
