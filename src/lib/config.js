export const BRAND = {
  name: 'Matcha & Cream',
  tagline: 'Good coffee. Good mood.',
  email: 'hello@matchaandcream.cafe',
  phone: '+1 (503) 555-0194',
  address: '418 Alder Grove Lane, Portland, OR',
}

export const CURRENCY = {
  code: 'USD',
  symbol: '$',
}

export function formatPrice(amount) {
  return `${CURRENCY.symbol}${Number(amount).toFixed(2)}`
}

export const HOURS = { open: '7:00 AM', close: '6:00 PM' }