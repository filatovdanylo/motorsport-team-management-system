import { useState } from 'react'
import {
  emptyCircuitForm,
  toPayload,
  validateCircuit,
} from '../circuitForm.js'

function FieldError({ message }) {
  return message ? <small className="field-error">{message}</small> : null
}

function CircuitForm({ initialValues = emptyCircuitForm, submitLabel, onSubmit, onCancel }) {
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

    const clientErrors = validateCircuit(form)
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
      <form className="circuit-form" onSubmit={handleSubmit} noValidate>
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
          Country
          <input
              type="text"
              name="country"
              maxLength={100}
              value={form.country}
              onChange={handleChange}
              aria-invalid={Boolean(errors.country)}
          />
          <FieldError message={errors.country} />
        </label>

        <label>
          City
          <input
              type="text"
              name="city"
              maxLength={100}
              value={form.city}
              onChange={handleChange}
              aria-invalid={Boolean(errors.city)}
          />
          <FieldError message={errors.city} />
        </label>

        <label>
          Length (km)
          <input
              type="number"
              name="lengthKm"
              min="0.001"
              max="9999.999"
              step="0.001"
              value={form.lengthKm}
              onChange={handleChange}
              aria-invalid={Boolean(errors.lengthKm)}
          />
          <FieldError message={errors.lengthKm} />
        </label>

        <label>
          Number of laps
          <input
              type="number"
              name="numberOfLaps"
              min="1"
              step="1"
              value={form.numberOfLaps}
              onChange={handleChange}
              aria-invalid={Boolean(errors.numberOfLaps)}
          />
          <FieldError message={errors.numberOfLaps} />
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

export default CircuitForm
