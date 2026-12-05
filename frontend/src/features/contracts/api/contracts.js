import { apiFetch } from '../../../shared/api/apiClient.js'

export function getAllContracts({ driverId, teamId } = {}) {
  const params = new URLSearchParams()
  if (driverId !== undefined) params.set('driverId', driverId)
  if (teamId !== undefined) params.set('teamId', teamId)

  const query = params.toString()
  return apiFetch(query ? `/api/driver-contracts?${query}` : '/api/driver-contracts')
}

export function getContractById(id) {
  return apiFetch(`/api/driver-contracts/${id}`)
}

export function createContract(contract) {
  return apiFetch('/api/driver-contracts', { method: 'POST', body: contract })
}

export function updateContract(id, contract) {
  return apiFetch(`/api/driver-contracts/${id}`, { method: 'PUT', body: contract })
}

export function deleteContract(id) {
  return apiFetch(`/api/driver-contracts/${id}`, { method: 'DELETE' })
}
