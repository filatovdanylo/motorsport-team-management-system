import { useMutation, useQueryClient } from '@tanstack/react-query'
import { createRaceResult, deleteRaceResult, updateRaceResult } from './raceResults.js'
import { raceResultKeys } from './raceResultsQueries.js'

export function useCreateRaceResult() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: createRaceResult,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: raceResultKeys.all }),
  })
}

export function useUpdateRaceResult(id) {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (result) => updateRaceResult(id, result),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: raceResultKeys.all }),
  })
}

export function useDeleteRaceResult() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: deleteRaceResult,
    onSuccess: (_, id) => {
      queryClient.removeQueries({ queryKey: raceResultKeys.detail(id) })
      return queryClient.invalidateQueries({ queryKey: raceResultKeys.all })
    },
  })
}
