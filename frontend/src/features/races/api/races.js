import { apiFetch } from '../../../shared/api/apiClient.js'

export function getAllRaces() {
  return apiFetch('/api/races')
}

export function getRaceById(id) {
  return apiFetch(`/api/races/${id}`)
}

export function createRace(race) {
  return apiFetch('/api/races', { method: 'POST', body: race })
}

export function updateRace(id, race) {
  return apiFetch(`/api/races/${id}`, { method: 'PUT', body: race })
}

export function deleteRace(id) {
  return apiFetch(`/api/races/${id}`, { method: 'DELETE' })
}
