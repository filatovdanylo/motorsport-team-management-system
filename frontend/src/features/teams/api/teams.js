import { apiFetch } from '../../../shared/api/apiClient.js'

export function getAllTeams() {
  return apiFetch('/api/teams')
}

export function getTeamById(id) {
  return apiFetch(`/api/teams/${id}`)
}

export function createTeam(team) {
  return apiFetch('/api/teams', { method: 'POST', body: team })
}

export function updateTeam(id, team) {
  return apiFetch(`/api/teams/${id}`, { method: 'PUT', body: team })
}

export function deleteTeam(id) {
  return apiFetch(`/api/teams/${id}`, { method: 'DELETE' })
}
