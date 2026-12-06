import { useState } from 'react'
import {
  emptyRaceResultForm,
  raceResultStatuses,
  toPayload,
  validateRaceResult,
} from '../raceResultForm.js'

function FieldError({ message }) {
  return message ? <small className="field-error">{message}</small> : null
}

function RaceResultForm({
  initialValues = emptyRaceResultForm,
  races,
  drivers,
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

    const clientErrors = validateRaceResult(form)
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

  const sortedRaces = races.toSorted(
      (a, b) => b.season.year - a.season.year || a.roundNumber - b.roundNumber,
  )

  return (
      <form className="race-result-form" onSubmit={handleSubmit} noValidate>
        <label>
          Race
          <select
              name="raceId"
              value={form.raceId}
              onChange={handleChange}
              aria-invalid={Boolean(errors.raceId)}
          >
            <option value="">Select race</option>
            {sortedRaces.map((r) => (
                <option key={r.id} value={r.id}>
                  {r.season.year} R{r.roundNumber}: {r.name}
                </option>
            ))}
          </select>
          <FieldError message={errors.raceId} />
        </label>

        <label>
          Driver
          <select
              name="driverId"
              value={form.driverId}
              onChange={handleChange}
              aria-invalid={Boolean(errors.driverId)}
          >
            <option value="">Select driver</option>
            {drivers.map((d) => (
                <option key={d.id} value={d.id}>{d.firstName} {d.lastName}</option>
            ))}
          </select>
          <FieldError message={errors.driverId} />
        </label>

        <label>
          Position
          <input
              type="number"
              name="position"
              min="1"
              step="1"
              value={form.position}
              onChange={handleChange}
              aria-invalid={Boolean(errors.position)}
          />
          <small className="field-hint">Leave empty if the driver was not classified.</small>
          <FieldError message={errors.position} />
        </label>

        <label>
          Points
          <input
              type="number"
              name="points"
              min="0"
              step="0.01"
              value={form.points}
              onChange={handleChange}
              aria-invalid={Boolean(errors.points)}
          />
          <FieldError message={errors.points} />
        </label>

        <label>
          Fastest lap
          <select name="fastestLap" value={form.fastestLap} onChange={handleChange}>
            <option value="false">No</option>
            <option value="true">Yes</option>
          </select>
          <FieldError message={errors.fastestLap} />
        </label>

        <label>
          Status
          <select
              name="status"
              value={form.status}
              onChange={handleChange}
              aria-invalid={Boolean(errors.status)}
          >
            {raceResultStatuses.map((s) => (
                <option key={s.value} value={s.value}>{s.label}</option>
            ))}
          </select>
          <FieldError message={errors.status} />
        </label>

        <label>
          Total race time
          <input
              type="text"
              name="totalRaceTime"
              placeholder="1:32:05.123"
              value={form.totalRaceTime}
              onChange={handleChange}
              aria-invalid={Boolean(errors.totalRaceTime ?? errors.totalRaceTimeMs)}
          />
          <small className="field-hint">Format h:mm:ss.mmm. Optional.</small>
          <FieldError message={errors.totalRaceTime ?? errors.totalRaceTimeMs} />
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

export default RaceResultForm
