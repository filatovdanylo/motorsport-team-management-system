import { useState } from 'react'
import {
  contractRoles,
  contractStatuses,
  emptyContractForm,
  toPayload,
  validateContract,
} from '../contractForm.js'

function FieldError({ message }) {
  return message ? <small className="field-error">{message}</small> : null
}

function ContractForm({
  initialValues = emptyContractForm,
  drivers,
  teams,
  seasons,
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

    const clientErrors = validateContract(form)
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
      <form className="contract-form" onSubmit={handleSubmit} noValidate>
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
          Team
          <select
              name="teamId"
              value={form.teamId}
              onChange={handleChange}
              aria-invalid={Boolean(errors.teamId)}
          >
            <option value="">Select team</option>
            {teams.map((t) => (
                <option key={t.id} value={t.id}>{t.name}</option>
            ))}
          </select>
          <FieldError message={errors.teamId} />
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
          Role
          <select
              name="driverRole"
              value={form.driverRole}
              onChange={handleChange}
              aria-invalid={Boolean(errors.driverRole)}
          >
            {contractRoles.map((r) => (
                <option key={r.value} value={r.value}>{r.label}</option>
            ))}
          </select>
          <FieldError message={errors.driverRole} />
        </label>

        <label>
          Contract start
          <input
              type="date"
              name="contractStart"
              value={form.contractStart}
              onChange={handleChange}
              aria-invalid={Boolean(errors.contractStart)}
          />
          <FieldError message={errors.contractStart} />
        </label>

        <label>
          Contract end
          <input
              type="date"
              name="contractEnd"
              value={form.contractEnd}
              onChange={handleChange}
              aria-invalid={Boolean(errors.contractEnd)}
          />
          <FieldError message={errors.contractEnd} />
        </label>

        <label>
          Salary (USD)
          <input
              type="number"
              name="salary"
              min="0"
              step="0.01"
              value={form.salary}
              onChange={handleChange}
              aria-invalid={Boolean(errors.salary)}
          />
          <FieldError message={errors.salary} />
        </label>

        <label>
          Status
          <select
              name="status"
              value={form.status}
              onChange={handleChange}
              aria-invalid={Boolean(errors.status)}
          >
            {contractStatuses.map((s) => (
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

export default ContractForm
