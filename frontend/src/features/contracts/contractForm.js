export const emptyContractForm = {
  driverId: '',
  teamId: '',
  seasonId: '',
  driverRole: 'SECOND_DRIVER',
  contractStart: '',
  contractEnd: '',
  salary: '',
  status: 'ACTIVE',
}

export const contractRoles = [
  { value: 'PRIMARY_DRIVER', label: 'Primary driver' },
  { value: 'SECOND_DRIVER', label: 'Second driver' },
  { value: 'RESERVE_DRIVER', label: 'Reserve driver' },
]

export const contractStatuses = [
  { value: 'PLANNED', label: 'Planned' },
  { value: 'ACTIVE', label: 'Active' },
  { value: 'COMPLETED', label: 'Completed' },
  { value: 'TERMINATED', label: 'Terminated' },
]

export function toFormValues(contract) {
  return {
    driverId: String(contract.driver.id),
    teamId: String(contract.team.id),
    seasonId: String(contract.season.id),
    driverRole: contract.driverRole,
    contractStart: contract.contractStart,
    contractEnd: contract.contractEnd,
    salary: String(contract.salary),
    status: contract.status,
  }
}

export function toPayload(form) {
  return {
    driverId: Number(form.driverId),
    teamId: Number(form.teamId),
    seasonId: Number(form.seasonId),
    driverRole: form.driverRole,
    contractStart: form.contractStart,
    contractEnd: form.contractEnd,
    salary: Number(form.salary),
    status: form.status,
  }
}

export function validateContract(form) {
  const errors = {}

  const requiredSelects = [
    ['driverId', 'Driver'],
    ['teamId', 'Team'],
    ['seasonId', 'Season'],
  ]
  for (const [field, label] of requiredSelects) {
    if (!form[field]) errors[field] = `${label} is required`
  }

  if (!contractRoles.some((r) => r.value === form.driverRole)) {
    errors.driverRole = 'Role is required'
  }

  if (!form.contractStart) errors.contractStart = 'Start date is required'
  if (!form.contractEnd) errors.contractEnd = 'End date is required'
  if (form.contractStart && form.contractEnd && form.contractEnd < form.contractStart) {
    errors.contractEnd = 'End date must not be before start date'
  }

  const salary = form.salary.trim()
  if (salary === '') {
    errors.salary = 'Salary is required'
  } else if (!/^\d{1,13}(\.\d{1,2})?$/.test(salary)) {
    errors.salary = 'Salary must be a non-negative amount with at most 2 decimal places'
  }

  if (!contractStatuses.some((s) => s.value === form.status)) {
    errors.status = 'Status is required'
  }

  return errors
}
