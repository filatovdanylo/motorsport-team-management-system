export const emptySeasonForm = {
  name: '',
  year: '',
  status: 'UPCOMING',
}

export const seasonStatuses = [
  { value: 'UPCOMING', label: 'Upcoming' },
  { value: 'ACTIVE', label: 'Active' },
  { value: 'COMPLETED', label: 'Completed' },
]

export function toFormValues(season) {
  return {
    name: season.name,
    year: String(season.year),
    status: season.status,
  }
}

export function toPayload(form) {
  return {
    name: form.name.trim(),
    year: Number(form.year),
    status: form.status,
  }
}

export function validateSeason(form) {
  const errors = {}

  const name = form.name.trim()
  if (!name) errors.name = 'Name is required'
  else if (name.length > 100) errors.name = 'Name must be at most 100 characters'

  const year = Number(form.year)
  if (form.year.trim() === '') {
    errors.year = 'Year is required'
  } else if (!Number.isInteger(year) || year < 1900 || year > 2200) {
    errors.year = 'Year must be a whole number between 1900 and 2200'
  }

  if (!seasonStatuses.some((s) => s.value === form.status)) {
    errors.status = 'Status is required'
  }

  return errors
}
