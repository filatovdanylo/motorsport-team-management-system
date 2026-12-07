const moneyFormatter = new Intl.NumberFormat(undefined, {
  style: 'currency',
  currency: 'USD',
  maximumFractionDigits: 0,
})

export function formatMoney(value) {
  return value == null ? '—' : moneyFormatter.format(value)
}

export function formatLabel(enumValue) {
  if (!enumValue) return '—'
  const text = enumValue.replaceAll('_', ' ').toLowerCase()
  return text.charAt(0).toUpperCase() + text.slice(1)
}
