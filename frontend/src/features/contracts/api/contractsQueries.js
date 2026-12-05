import { queryOptions } from '@tanstack/react-query'
import { getAllContracts, getContractById } from './contracts.js'

export const contractKeys = {
  all: ['contracts'],
  list: (filters = {}) => [...contractKeys.all, 'list', filters],
  detail: (id) => [...contractKeys.all, 'detail', String(id)],
}

export const contractsQueryOptions = (filters = {}) =>
    queryOptions({
      queryKey: contractKeys.list(filters),
      queryFn: () => getAllContracts(filters),
    })

export const driverContractsQueryOptions = (driverId) =>
    contractsQueryOptions({ driverId: String(driverId) })

export const teamContractsQueryOptions = (teamId) =>
    contractsQueryOptions({ teamId: String(teamId) })

export const contractQueryOptions = (id) =>
    queryOptions({
      queryKey: contractKeys.detail(id),
      queryFn: () => getContractById(id),
    })
