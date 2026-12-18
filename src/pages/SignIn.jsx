import { useState } from 'react'
import { Link, Navigate, useSearchParams } from 'react-router-dom'
import { AlertCircle } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import { useLanguage } from '../i18n/LanguageContext'
import { isEmail, safeNext } from '../utils/forms'
import AuthLayout from '../components/AuthLayout'
import Field from '../components/Field'
import PasswordField from '../components/PasswordField'

export default function SignIn() {
  const { t } = useLanguage()
  const { user, signIn } = useAuth()
  const [params] = useSearchParams()
  const rawNext = params.get('next')
  const next = safeNext(rawNext)
  const query = rawNext ? `?next=${encodeURIComponent(rawNext)}` : ''

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [errors, setErrors] = useState({})
  const [formError, setFormError] = useState('')

  if (user) return <Navigate to={next} replace />

  async function handleSubmit(e) {
    e.preventDefault()
    const found = {}
    if (!email.trim()) found.email = t('auth.emailRequired')
    else if (!isEmail(email)) found.email = t('auth.emailInvalid')
    if (!password) found.password = t('auth.passwordRequired')

    setErrors(found)
    setFormError('')
    if (Object.keys(found).length > 0) return

    const result = await signIn(email, password)
    if (!result.ok) setFormError(t('auth.signInError'))
  }

  return (
    <AuthLayout
      title={t('auth.signInTitle')}
      subtitle={t('auth.signInSubtitle')}
      footer={
        <p>
          {t('auth.newHere')}{' '}
          <Link to={`/sign-up${query}`} className="font-medium text-lagoon hover:underline">
            {t('auth.createAccountLink')}
          </Link>
        </p>
      }
    >
      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        {formError && (
          <div role="alert" className="flex gap-2 rounded-xl border border-warning/40 bg-warning/5 p-3 text-sm">
            <AlertCircle className="mt-0.5 shrink-0 text-warning" size={18} aria-hidden="true" />
            {formError}
          </div>
        )}

        <Field
          id="email"
          label={t('auth.email')}
          type="email"
          autoComplete="email"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value)
            setErrors({ ...errors, email: '' })
          }}
          error={errors.email}
        />

        <PasswordField
          id="password"
          label={t('auth.password')}
          autoComplete="current-password"
          value={password}
          onChange={(e) => {
            setPassword(e.target.value)
            setErrors({ ...errors, password: '' })
          }}
          error={errors.password}
        />

        <div className="text-right">
          <Link to="/forgot-password" className="text-sm font-medium text-lagoon hover:underline">
            {t('auth.forgotPassword')}
          </Link>
        </div>

        <button
          type="submit"
          className="w-full rounded-full bg-ocean px-6 py-3 text-sm font-medium text-white hover:bg-lagoon"
        >
          {t('auth.signInBtn')}
        </button>
      </form>
    </AuthLayout>
  )
}