export const emptyCircuitForm = {
  name: '',
  country: '',
  city: '',
  lengthKm: '',
  numberOfLaps: '',
}

export function toFormValues(circuit) {
  return {
    name: circuit.name,
    country: circuit.country,
    city: circuit.city,
    lengthKm: String(circuit.lengthKm),
    numberOfLaps: String(circuit.numberOfLaps),
  }
}

export function toPayload(form) {
  return {
    name: form.name.trim(),
    country: form.country.trim(),
    city: form.city.trim(),
    lengthKm: Number(form.lengthKm),
    numberOfLaps: Number(form.numberOfLaps),
  }
}

export function validateCircuit(form) {
  const errors = {}

  const requiredText = [
    ['name', 'Name', 150],
    ['country', 'Country', 100],
    ['city', 'City', 100],
  ]
  for (const [field, label, maxLength] of requiredText) {
    const value = form[field].trim()
    if (!value) errors[field] = `${label} is required`
    else if (value.length > maxLength) {
      errors[field] = `${label} must be at most ${maxLength} characters`
    }
  }

  const length = form.lengthKm.trim()
  if (length === '') {
    errors.lengthKm = 'Length is required'
  } else if (!/^\d{1,4}(\.\d{1,3})?$/.test(length)) {
    errors.lengthKm = 'Length must have at most 4 digits before and 3 after the decimal point'
  } else if (Number(length) <= 0) {
    errors.lengthKm = 'Length must be greater than 0'
  }

  const laps = Number(form.numberOfLaps)
  if (form.numberOfLaps.trim() === '') {
    errors.numberOfLaps = 'Number of laps is required'
  } else if (!Number.isInteger(laps) || laps <= 0) {
    errors.numberOfLaps = 'Number of laps must be a positive whole number'
  }

  return errors
}
