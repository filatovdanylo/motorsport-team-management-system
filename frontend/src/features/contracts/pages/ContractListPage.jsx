import { Link } from 'react-router'
import { useQuery } from '@tanstack/react-query'
import ContractList from '../components/ContractList.jsx'
import { contractsQueryOptions } from '../api/contractsQueries.js'
import { useDeleteContract } from '../api/contractsMutations.js'
import '../Contracts.css'

function ContractListPage() {
  const { data: contracts = [], isPending, error } = useQuery(contractsQueryOptions())
  const deleteMutation = useDeleteContract()

  const handleDelete = (contract) => {
    const { driver, season } = contract
    const label = `${driver.firstName} ${driver.lastName} (${season.year})`
    if (!window.confirm(`Delete contract of ${label}?`)) return
    deleteMutation.mutate(contract.id)
  }

  const deletingId = deleteMutation.isPending ? deleteMutation.variables : null

  return (
      <div className="contract-page">
        <div className="page-header">
          <h1>Driver contracts</h1>
          <Link to="/contracts/new" className="btn btn--primary">Add contract</Link>
        </div>

        {deleteMutation.isError && (
            <p className="message message--error" role="alert">
              {deleteMutation.error.message}
            </p>
        )}

        <ContractList
            contracts={contracts}
            loading={isPending}
            error={error}
            onDelete={handleDelete}
            deletingId={deletingId}
        />
      </div>
  )
}

export default ContractListPage
