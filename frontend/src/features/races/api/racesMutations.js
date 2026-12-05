import { useMutation, useQueryClient } from '@tanstack/react-query'
import { createRace, deleteRace, updateRace } from './races.js'
import { raceKeys } from './racesQueries.js'

export function useCreateRace() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: createRace,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: raceKeys.all }),
  })
}

export function useUpdateRace(id) {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (race) => updateRace(id, race),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: raceKeys.all }),
  })
}

export function useDeleteRace() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: deleteRace,
    onSuccess: (_, id) => {
      queryClient.removeQueries({ queryKey: raceKeys.detail(id) })
      return queryClient.invalidateQueries({ queryKey: raceKeys.list() })
    },
  })
}
