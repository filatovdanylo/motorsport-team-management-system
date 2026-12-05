import { useState } from 'react'
import {
  emptyRaceForm,
  raceStatuses,
  toPayload,
  validateRace,
} from '../raceForm.js'

function FieldError({ message }) {
  return message ? <small className="field-error">{message}</small> : null
}

function RaceForm({
  initialValues = emptyRaceForm,
  seasons,
  circuits,
  submitLabel,
  onSubmit,
  onCancel,
}) {
  const [form, setForm] = useState(initialValues)
  const [errors, setErrors] = useState({})
  const [formError, setFormError] = useState(null)
  const [submitting, setSubmitting] = useState(false)

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
    setErrors((prev) => ({ ...prev, [name]: undefined }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setFormError(null)

    const clientErrors = validateRace(form)
    if (Object.keys(clientErrors).length > 0) {
      setErrors(clientErrors)
      return
    }

    setErrors({})
    setSubmitting(true)
    try {
      await onSubmit(toPayload(form))
    } catch (err) {
      setFormError(err.message)
      setErrors(err.fieldErrors ?? {})
    } finally {
      setSubmitting(false)
    }
  }

  return (
      <form className="race-form" onSubmit={handleSubmit} noValidate>
        <label>
          Name
          <input
              type="text"
              name="name"
              maxLength={150}
              value={form.name}
              onChange={handleChange}
              aria-invalid={Boolean(errors.name)}
          />
          <FieldError message={errors.name} />
        </label>

        <label>
          Round number
          <input
              type="number"
              name="roundNumber"
              min="1"
              step="1"
              value={form.roundNumber}
              onChange={handleChange}
              aria-invalid={Boolean(errors.roundNumber)}
          />
          <FieldError message={errors.roundNumber} />
        </label>

        <label>
          Season
          <select
              name="seasonId"
              value={form.seasonId}
              onChange={handleChange}
              aria-invalid={Boolean(errors.seasonId)}
          >
            <option value="">Select season</option>
            {seasons.map((s) => (
                <option key={s.id} value={s.id}>{s.year}: {s.name}</option>
            ))}
          </select>
          <FieldError message={errors.seasonId} />
        </label>

        <label>
          Circuit
          <select
              name="circuitId"
              value={form.circuitId}
              onChange={handleChange}
              aria-invalid={Boolean(errors.circuitId)}
          >
            <option value="">Select circuit</option>
            {circuits.map((c) => (
                <option key={c.id} value={c.id}>{c.name}</option>
            ))}
          </select>
          <FieldError message={errors.circuitId} />
        </label>

        <label>
          Race date
          <input
              type="date"
              name="raceDate"
              value={form.raceDate}
              onChange={handleChange}
              aria-invalid={Boolean(errors.raceDate)}
          />
          <FieldError message={errors.raceDate} />
        </label>

        <label>
          Status
          <select
              name="status"
              value={form.status}
              onChange={handleChange}
              aria-invalid={Boolean(errors.status)}
          >
            {raceStatuses.map((s) => (
                <option key={s.value} value={s.value}>{s.label}</option>
            ))}
          </select>
          <FieldError message={errors.status} />
        </label>

        {formError && <p className="form-error">{formError}</p>}

        <div className="form-actions">
          <button type="submit" className="btn btn--primary" disabled={submitting}>
            {submitting ? 'Saving...' : submitLabel}
          </button>
          <button type="button" className="btn" onClick={onCancel} disabled={submitting}>
            Cancel
          </button>
        </div>
      </form>
  )
}

export default RaceForm
