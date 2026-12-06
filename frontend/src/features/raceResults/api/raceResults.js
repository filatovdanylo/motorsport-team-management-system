import { apiFetch } from '../../../shared/api/apiClient.js'

export function getAllRaceResults({ driverId } = {}) {
  const params = new URLSearchParams()
  if (driverId !== undefined) params.set('driverId', driverId)

  const query = params.toString()
  return apiFetch(query ? `/api/race-results?${query}` : '/api/race-results')
}

export function getRaceResultById(id) {
  return apiFetch(`/api/race-results/${id}`)
}

export function createRaceResult(result) {
  return apiFetch('/api/race-results', { method: 'POST', body: result })
}

export function updateRaceResult(id, result) {
  return apiFetch(`/api/race-results/${id}`, { method: 'PUT', body: result })
}

export function deleteRaceResult(id) {
  return apiFetch(`/api/race-results/${id}`, { method: 'DELETE' })
}
