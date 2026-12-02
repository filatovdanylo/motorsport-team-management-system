import { useMutation, useQueryClient } from '@tanstack/react-query'
import { createSeason, deleteSeason, updateSeason } from './seasons.js'
import { seasonKeys } from './seasonsQueries.js'

export function useCreateSeason() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: createSeason,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: seasonKeys.all }),
  })
}

export function useUpdateSeason(id) {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (season) => updateSeason(id, season),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: seasonKeys.all }),
  })
}

export function useDeleteSeason() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: deleteSeason,
    onSuccess: (_, id) => {
      queryClient.removeQueries({ queryKey: seasonKeys.detail(id) })
      return queryClient.invalidateQueries({ queryKey: seasonKeys.list() })
    },
  })
}
