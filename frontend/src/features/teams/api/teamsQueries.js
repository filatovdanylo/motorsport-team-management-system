import { queryOptions } from '@tanstack/react-query'
import { getAllTeams, getTeamById } from './teams.js'

export const teamKeys = {
  all: ['teams'],
  list: () => [...teamKeys.all, 'list'],
  detail: (id) => [...teamKeys.all, 'detail', String(id)],
}

export const teamsQueryOptions = () =>
    queryOptions({
      queryKey: teamKeys.list(),
      queryFn: () => getAllTeams(),
      staleTime: 30_000,
    })

export const teamQueryOptions = (id) =>
    queryOptions({
      queryKey: teamKeys.detail(id),
      queryFn: () => getTeamById(id),
    })
