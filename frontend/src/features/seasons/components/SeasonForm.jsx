import { useState } from 'react'
import {
  emptySeasonForm,
  seasonStatuses,
  toPayload,
  validateSeason,
} from '../seasonForm.js'

function FieldError({ message }) {
  return message ? <small className="field-error">{message}</small> : null
}

function SeasonForm({ initialValues = emptySeasonForm, submitLabel, onSubmit, onCancel }) {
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

    const clientErrors = validateSeason(form)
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
      <form className="season-form" onSubmit={handleSubmit} noValidate>
        <label>
          Name
          <input
              type="text"
              name="name"
              maxLength={100}
              value={form.name}
              onChange={handleChange}
              aria-invalid={Boolean(errors.name)}
          />
          <FieldError message={errors.name} />
        </label>

        <label>
          Year
          <input
              type="number"
              name="year"
              min="1900"
              max="2200"
              step="1"
              value={form.year}
              onChange={handleChange}
              aria-invalid={Boolean(errors.year)}
          />
          <FieldError message={errors.year} />
        </label>

        <label>
          Status
          <select
              name="status"
              value={form.status}
              onChange={handleChange}
              aria-invalid={Boolean(errors.status)}
          >
            {seasonStatuses.map((s) => (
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

export default SeasonForm
