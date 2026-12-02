import { queryOptions } from '@tanstack/react-query'
import { apiFetch } from '../../../shared/api/apiClient.js'

export function getDriverContracts(driverId) {
  const params = new URLSearchParams({ driverId })
  return apiFetch(`/api/driver-contracts?${params}`)
}

export function getTeamContracts(teamId) {
  const params = new URLSearchParams({ teamId })
  return apiFetch(`/api/driver-contracts?${params}`)
}

export const driverContractsQueryOptions = (driverId) =>
    queryOptions({
      queryKey: ['driver-contracts', { driverId: String(driverId) }],
      queryFn: () => getDriverContracts(driverId),
    })

export const teamContractsQueryOptions = (teamId) =>
    queryOptions({
      queryKey: ['driver-contracts', { teamId: String(teamId) }],
      queryFn: () => getTeamContracts(teamId),
    })
