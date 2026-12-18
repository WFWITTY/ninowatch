export function isEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim())
}

export function passwordProblem(password) {
  if (password.length < 8 || !/[A-Za-z]/.test(password) || !/\d/.test(password)) {
    return 'Use at least 8 characters, with at least one letter and one number.'
  }
  return ''
}

export function passwordStrength(password) {
  const hasLetter = /[A-Za-z]/.test(password)
  const hasNumber = /\d/.test(password)
  const hasMixedCase = /[a-z]/.test(password) && /[A-Z]/.test(password)
  const hasSymbol = /[^A-Za-z0-9]/.test(password)

  let score = 0
  if (password.length >= 8) score += 1
  if (hasLetter && hasNumber) score += 1
  if (password.length >= 12 || hasSymbol || hasMixedCase) score += 1

  const labels = ['Weak', 'Weak', 'Okay', 'Strong']
  return { score, label: labels[score] }
}

// Only allow return links that stay inside our own app
export function safeNext(value, fallback = '/dashboard') {
  return value && value.startsWith('/') && !value.startsWith('//') ? value : fallback
}