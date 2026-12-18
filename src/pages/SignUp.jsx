import { useState } from 'react'
import { Link, Navigate, useSearchParams } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { useLanguage } from '../i18n/LanguageContext'
import { regions } from '../data/sampleData'
import { isEmail, passwordProblem, safeNext } from '../utils/forms'
import AuthLayout from '../components/AuthLayout'
import Field from '../components/Field'
import PasswordField from '../components/PasswordField'

export default function SignUp() {
  const { t } = useLanguage()
  const { user, signUp } = useAuth()
  const [params] = useSearchParams()
  const rawNext = params.get('next')
  const next = safeNext(rawNext)
  const query = rawNext ? `?next=${encodeURIComponent(rawNext)}` : ''

  const [values, setValues] = useState({
    name: '',
    email: '',
    password: '',
    confirm: '',
    region: regions[0].name,
    terms: false,
  })
  const [errors, setErrors] = useState({})

  if (user) return <Navigate to={next} replace />

  function change(field, value) {
    setValues({ ...values, [field]: value })
    if (errors[field]) setErrors({ ...errors, [field]: '' })
  }

  async function handleSubmit(e) {
    e.preventDefault()
    const found = {}

    if (values.name.trim().length < 2) found.name = t('auth.nameRequired')

    if (!values.email.trim()) found.email = t('auth.emailRequired')
    else if (!isEmail(values.email)) found.email = t('auth.emailInvalid')

    const passwordIssue = passwordProblem(values.password)
    if (passwordIssue) found.password = passwordIssue

    if (!values.confirm) found.confirm = t('auth.confirmRequired')
    else if (values.confirm !== values.password) found.confirm = t('auth.noMatch')

    if (!values.terms) found.terms = t('auth.termsRequired')

    setErrors(found)
    if (Object.keys(found).length > 0) return

    const result = await signUp(values)
    if (!result.ok) setErrors({ email: t('auth.emailExists') })
  }

  return (
    <AuthLayout
      title={t('auth.signUpTitle')}
      subtitle={t('auth.signUpSubtitle')}
      footer={
        <p>
          {t('auth.alreadyHave')}{' '}
          <Link to={`/sign-in${query}`} className="font-medium text-lagoon hover:underline">
            {t('auth.signInLink')}
          </Link>
        </p>
      }
    >
      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        <Field
          id="name"
          label={t('auth.fullName')}
          autoComplete="name"
          value={values.name}
          onChange={(e) => change('name', e.target.value)}
          error={errors.name}
        />

        <Field
          id="email"
          label={t('auth.email')}
          type="email"
          autoComplete="email"
          value={values.email}
          onChange={(e) => change('email', e.target.value)}
          error={errors.email}
        />

        <Field
          id="region"
          label={t('auth.yourCity')}
          as="select"
          value={values.region}
          onChange={(e) => change('region', e.target.value)}
          hint={t('auth.cityHint')}
        >
          {regions.map((r) => (
            <option key={r.id} value={r.name}>
              {r.name}
            </option>
          ))}
        </Field>

        <PasswordField
          id="password"
          label={t('auth.password')}
          autoComplete="new-password"
          value={values.password}
          onChange={(e) => change('password', e.target.value)}
          error={errors.password}
          hint={t('auth.passwordHint')}
          showStrength
        />

        <PasswordField
          id="confirm"
          label={t('auth.confirmPassword')}
          autoComplete="new-password"
          value={values.confirm}
          onChange={(e) => change('confirm', e.target.value)}
          error={errors.confirm}
        />

        <div>
          <div className="flex items-start gap-2">
            <input
              id="terms"
              type="checkbox"
              checked={values.terms}
              onChange={(e) => change('terms', e.target.checked)}
              aria-invalid={errors.terms ? 'true' : 'false'}
              aria-describedby={errors.terms ? 'terms-error' : undefined}
              className="mt-1 h-4 w-4 accent-lagoon"
            />
            <label htmlFor="terms" className="text-sm">
              {t('auth.terms')}{' '}
              <Link to="/terms" className="font-medium text-lagoon hover:underline">
                {t('auth.termsLink')}
              </Link>{' '}
              {t('auth.termsAnd')}{' '}
              <Link to="/privacy" className="font-medium text-lagoon hover:underline">
                {t('auth.privacyLink')}
              </Link>
              .
            </label>
          </div>
          {errors.terms && (
            <p id="terms-error" role="alert" className="mt-1 text-sm text-warning">
              {errors.terms}
            </p>
          )}
        </div>

        <button
          type="submit"
          className="w-full rounded-full bg-ocean px-6 py-3 text-sm font-medium text-white hover:bg-lagoon"
        >
          {t('auth.createAccountBtn')}
        </button>
      </form>
    </AuthLayout>
  )
}