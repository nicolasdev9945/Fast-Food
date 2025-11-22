export function formatCurrency(value: number) {
  return value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })
}

export function onlyDigits(v: string) {
  return (v || '').replace(/\D/g, '')
}

export function formatPhoneBR(v: string) {
  const d = onlyDigits(v).slice(0, 11)
  if (d.length <= 10) return d.replace(/(\d{2})(\d{4})(\d{0,4})/, '($1) $2-$3')
  return d.replace(/(\d{2})(\d{5})(\d{0,4})/, '($1) $2-$3')
}

export function validPhoneBR(v: string) {
  const d = onlyDigits(v)
  return d.length === 10 || d.length === 11
}

export function formatCEP(v: string) {
  const d = onlyDigits(v).slice(0, 8)
  return d.replace(/(\d{5})(\d{0,3})/, '$1-$2')
}

export function validCEP(v: string) {
  return onlyDigits(v).length === 8
}

export function validEmail(v: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v || '')
}

export function luhnCheck(v: string) {
  const d = onlyDigits(v)
  let sum = 0
  let dbl = false
  for (let i = d.length - 1; i >= 0; i--) {
    let n = Number(d[i])
    if (dbl) {
      n *= 2
      if (n > 9) n -= 9
    }
    sum += n
    dbl = !dbl
  }
  return d.length >= 12 && sum % 10 === 0
}

export function validExpiryMMYY(v: string) {
  const m = /^([0-1]\d)\/(\d{2})$/.exec(v || '')
  if (!m) return false
  const mm = Number(m[1])
  if (mm < 1 || mm > 12) return false
  const now = new Date()
  const yy = Number(m[2]) + 2000
  const exp = new Date(yy, mm)
  return exp > now
}
