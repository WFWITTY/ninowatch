import { useState } from 'react'
import { Eye, EyeOff } from 'lucide-react'
import { passwordStrength } from '../utils/forms'

const barColors = ['bg-warning', 'bg-warning', 'bg-watch', 'bg-normal']

export default function PasswordField({
  id,
  label,
  value,
  onChange,
  error,
  hint,
  autoComplete,
  showStrength = false,
}) {
  const [show, setShow] = useState(false)
  const strength = showStrength && value ? passwordStrength(value) : null

  const describedBy =
    [error ? `${id}-error` : null, strength ? `${id}-strength` : null, hint && !error ? `${id}-hint` : null]
      .filter(Boolean)
      .join(' ') || undefined

  return (
    <div>
      <label htmlFor={id} className="text-sm font-medium text-ocean">
        {label}
      </label>
      <div className="relative mt-1">
        <input
          id={id}
          type={show ? 'text' : 'password'}
          value={value}
          onChange={onChange}
          autoComplete={autoComplete}
          aria-invalid={error ? 'true' : 'false'}
          aria-describedby={describedBy}
          className={`w-full rounded-xl border bg-white px-3 py-3 pr-12 text-sm ${
            error ? 'border-warning' : 'border-slate-300'
          }`}
        />
        <button
          type="button"
          onClick={() => setShow(!show)}
          aria-label={show ? 'Hide password' : 'Show password'}
          aria-pressed={show}
          className="absolute right-1 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center text-ink hover:text-lagoon"
        >
          {show ? <EyeOff size={18} aria-hidden="true" /> : <Eye size={18} aria-hidden="true" />}
        </button>
      </div>

      {strength && (
        <div id={`${id}-strength`} className="mt-2">
          <div className="flex gap-1">
            {[1, 2, 3].map((n) => (
              <span
                key={n}
                className={`h-2 flex-1 rounded-full ${
                  n <= Math.max(strength.score, 1) ? barColors[strength.score] : 'bg-slate-200'
                }`}
              />
            ))}
          </div>
          <p className="mt-1 text-xs">Password strength: {strength.label}</p>
        </div>
      )}

      {hint && !error && (
        <p id={`${id}-hint`} className="mt-1 text-xs">
          {hint}
        </p>
      )}
      {error && (
        <p id={`${id}-error`} role="alert" className="mt-1 text-sm text-warning">
          {error}
        </p>
      )}
    </div>
  )
}