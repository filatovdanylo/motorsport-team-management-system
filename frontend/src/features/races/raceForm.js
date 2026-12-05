export const emptyRaceForm = {
  name: '',
  roundNumber: '',
  raceDate: '',
  seasonId: '',
  circuitId: '',
  status: 'SCHEDULED',
}

export const raceStatuses = [
  { value: 'SCHEDULED', label: 'Scheduled' },
  { value: 'COMPLETED', label: 'Completed' },
  { value: 'CANCELLED', label: 'Cancelled' },
]

export function toFormValues(race) {
  return {
    name: race.name,
    roundNumber: String(race.roundNumber),
    raceDate: race.raceDate,
    seasonId: String(race.season.id),
    circuitId: String(race.circuit.id),
    status: race.status,
  }
}

export function toPayload(form) {
  return {
    name: form.name.trim(),
    roundNumber: Number(form.roundNumber),
    raceDate: form.raceDate,
    status: form.status,
    seasonId: Number(form.seasonId),
    circuitId: Number(form.circuitId),
  }
}

export function validateRace(form) {
  const errors = {}

  const name = form.name.trim()
  if (!name) errors.name = 'Name is required'
  else if (name.length > 150) errors.name = 'Name must be at most 150 characters'

  const round = Number(form.roundNumber)
  if (form.roundNumber.trim() === '') {
    errors.roundNumber = 'Round number is required'
  } else if (!Number.isInteger(round) || round <= 0) {
    errors.roundNumber = 'Round number must be a positive whole number'
  }

  if (!form.raceDate) errors.raceDate = 'Race date is required'
  if (!form.seasonId) errors.seasonId = 'Season is required'
  if (!form.circuitId) errors.circuitId = 'Circuit is required'

  if (!raceStatuses.some((s) => s.value === form.status)) {
    errors.status = 'Status is required'
  }

  return errors
}
