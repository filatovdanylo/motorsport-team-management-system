import { useMutation, useQueryClient } from '@tanstack/react-query'
import { createTeam, deleteTeam, updateTeam } from './teams.js'
import { teamKeys } from './teamsQueries.js'

export function useCreateTeam() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: createTeam,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: teamKeys.all }),
  })
}

export function useUpdateTeam(id) {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (team) => updateTeam(id, team),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: teamKeys.all }),
  })
}

export function useDeleteTeam() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: deleteTeam,
    onSuccess: (_, id) => {
      queryClient.removeQueries({ queryKey: teamKeys.detail(id) })
      return queryClient.invalidateQueries({ queryKey: teamKeys.list() })
    },
  })
}
