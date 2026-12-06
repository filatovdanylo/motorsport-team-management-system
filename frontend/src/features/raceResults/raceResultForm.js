export const emptyRaceResultForm = {
  raceId: '',
  driverId: '',
  position: '',
  points: '0',
  fastestLap: 'false',
  status: 'FINISHED',
  totalRaceTime: '',
}

export const raceResultStatuses = [
  { value: 'FINISHED', label: 'Finished' },
  { value: 'DNF', label: 'DNF' },
  { value: 'DNS', label: 'DNS' },
  { value: 'DSQ', label: 'DSQ' },
  { value: 'DNQ', label: 'DNQ' },
]

const TIME_PATTERN = /^(?:(\d+):)?([0-5]?\d):([0-5]\d)(?:\.(\d{1,3}))?$/

export function parseDuration(text) {
  const match = TIME_PATTERN.exec(text.trim())
  if (!match) return null

  const [, hours = '0', minutes, seconds, fraction = '0'] = match
  return (
    Number(hours) * 3_600_000 +
    Number(minutes) * 60_000 +
    Number(seconds) * 1000 +
    Number(fraction.padEnd(3, '0'))
  )
}

function durationToInput(ms) {
  if (ms == null) return ''

  const hours = Math.floor(ms / 3_600_000)
  const minutes = Math.floor((ms % 3_600_000) / 60_000)
  const seconds = Math.floor((ms % 60_000) / 1000)
  const millis = String(ms % 1000).padStart(3, '0')
  const ss = String(seconds).padStart(2, '0')

  if (hours > 0) return `${hours}:${String(minutes).padStart(2, '0')}:${ss}.${millis}`
  return `${minutes}:${ss}.${millis}`
}

export function toFormValues(result) {
  return {
    raceId: String(result.race.id),
    driverId: String(result.driver.id),
    position: result.position == null ? '' : String(result.position),
    points: String(result.points),
    fastestLap: String(result.fastestLap),
    status: result.status,
    totalRaceTime: durationToInput(result.totalRaceTimeMs),
  }
}

export function toPayload(form) {
  const time = form.totalRaceTime.trim()

  return {
    raceId: Number(form.raceId),
    driverId: Number(form.driverId),
    position: form.position.trim() === '' ? null : Number(form.position),
    points: Number(form.points),
    fastestLap: form.fastestLap === 'true',
    status: form.status,
    totalRaceTimeMs: time === '' ? null : parseDuration(time),
  }
}

export function validateRaceResult(form) {
  const errors = {}

  if (!form.raceId) errors.raceId = 'Race is required'
  if (!form.driverId) errors.driverId = 'Driver is required'

  const position = form.position.trim()
  if (position !== '' && !/^[1-9]\d{0,8}$/.test(position)) {
    errors.position = 'Position must be a positive whole number'
  }

  const points = form.points.trim()
  if (points === '') {
    errors.points = 'Points are required'
  } else if (!/^\d{1,4}(\.\d{1,2})?$/.test(points)) {
    errors.points = 'Points must be a non-negative number with at most 2 decimal places'
  }

  if (!raceResultStatuses.some((s) => s.value === form.status)) {
    errors.status = 'Status is required'
  }

  const time = form.totalRaceTime.trim()
  if (time !== '') {
    const ms = parseDuration(time)
    if (ms === null) {
      errors.totalRaceTime = 'Use the format h:mm:ss.mmm or m:ss.mmm'
    } else if (ms <= 0) {
      errors.totalRaceTime = 'Time must be greater than zero'
    }
  }

  return errors
}
