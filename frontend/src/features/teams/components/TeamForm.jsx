import { useState } from 'react'
import {
  emptyTeamForm,
  toPayload,
  validateTeam,
} from '../teamForm.js'

function FieldError({ message }) {
  return message ? <small className="field-error">{message}</small> : null
}

function TeamForm({ initialValues = emptyTeamForm, isEdit = false, submitLabel, onSubmit, onCancel }) {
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

    const clientErrors = validateTeam(form, isEdit)
    if (Object.keys(clientErrors).length > 0) {
      setErrors(clientErrors)
      return
    }

    setErrors({})
    setSubmitting(true)
    try {
      await onSubmit(toPayload(form, isEdit))
    } catch (err) {
      setFormError(err.message)
      setErrors(err.fieldErrors ?? {})
    } finally {
      setSubmitting(false)
    }
  }

  return (
      <form className="team-form" onSubmit={handleSubmit} noValidate>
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
          Short name
          <input
              type="text"
              name="shortName"
              maxLength={10}
              value={form.shortName}
              onChange={handleChange}
              disabled={isEdit}
              aria-invalid={Boolean(errors.shortName)}
          />
          {isEdit && <small className="field-hint">Short name cannot be changed</small>}
          <FieldError message={errors.shortName} />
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
          Founded year
          <input
              type="number"
              name="foundedYear"
              min="1800"
              max="2100"
              step="1"
              value={form.foundedYear}
              onChange={handleChange}
              aria-invalid={Boolean(errors.foundedYear)}
          />
          <FieldError message={errors.foundedYear} />
        </label>

        <label>
          Team principal
          <input
              type="text"
              name="teamPrincipal"
              maxLength={150}
              value={form.teamPrincipal}
              onChange={handleChange}
              aria-invalid={Boolean(errors.teamPrincipal)}
          />
          <FieldError message={errors.teamPrincipal} />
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

export default TeamForm
