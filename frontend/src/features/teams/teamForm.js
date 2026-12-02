export const emptyTeamForm = {
  name: '',
  shortName: '',
  country: '',
  foundedYear: '',
  teamPrincipal: '',
}

export function toFormValues(team) {
  return {
    name: team.name,
    shortName: team.shortName,
    country: team.country,
    foundedYear: team.foundedYear == null ? '' : String(team.foundedYear),
    teamPrincipal: team.teamPrincipal ?? '',
  }
}

export function toPayload(form, isEdit) {
  const payload = {
    name: form.name.trim(),
    country: form.country.trim(),
    foundedYear: Number(form.foundedYear),
    teamPrincipal: form.teamPrincipal.trim(),
  }

  return isEdit ? payload : { ...payload, shortName: form.shortName.trim() }
}

export function validateTeam(form, isEdit) {
  const errors = {}

  const requiredText = [
    ['name', 'Name', 100],
    ['country', 'Country', 100],
    ['teamPrincipal', 'Team principal', 150],
  ]
  if (!isEdit) requiredText.push(['shortName', 'Short name', 10])

  for (const [field, label, maxLength] of requiredText) {
    const value = form[field].trim()
    if (!value) errors[field] = `${label} is required`
    else if (value.length > maxLength) {
      errors[field] = `${label} must be at most ${maxLength} characters`
    }
  }

  const year = Number(form.foundedYear)
  if (form.foundedYear.trim() === '') {
    errors.foundedYear = 'Founded year is required'
  } else if (!Number.isInteger(year) || year < 1800 || year > 2100) {
    errors.foundedYear = 'Founded year must be a whole number between 1800 and 2100'
  }

  return errors
}
