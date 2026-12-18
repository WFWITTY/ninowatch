import { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { CheckCircle2, AlertCircle } from 'lucide-react'
import { supabase } from '../lib/supabase'
import { useLanguage } from '../i18n/LanguageContext'
import { passwordProblem } from '../utils/forms'
import AuthLayout from '../components/AuthLayout'
import PasswordField from '../components/PasswordField'

export default function ResetPassword() {
  const { t } = useLanguage()
  const navigate = useNavigate()
  const [ready, setReady] = useState(false)
  const [valid, setValid] = useState(false)
  const [password, setPassword] = useState('')
  const [confirm, setConfirm] = useState('')
  const [errors, setErrors] = useState({})
  const [done, setDone] = useState(false)

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      setValid(Boolean(data.session))
      setReady(true)
    })
  }, [])

  if (!ready) return null

  if (!valid) {
    return (
      <AuthLayout title={t('auth.invalidLinkTitle')}>
        <p className="text-sm">{t('auth.invalidLinkText')}</p>
        <Link
          to="/forgot-password"
          className="mt-4 inline-block rounded-full bg-ocean px-5 py-2 text-sm font-medium text-white hover:bg-lagoon"
        >
          {t('auth.requestNewLink')}
        </Link>
      </AuthLayout>
    )
  }

  if (done) {
    return (
      <AuthLayout title={t('auth.passwordUpdatedTitle')}>
        <CheckCircle2 className="text-normal" size={32} aria-hidden="true" />
        <p className="mt-3 text-sm">{t('auth.passwordUpdatedText')}</p>
        <button
          type="button"
          onClick={() => navigate('/dashboard')}
          className="mt-4 inline-block rounded-full bg-ocean px-5 py-2 text-sm font-medium text-white hover:bg-lagoon"
        >
          {t('auth.goToDashboard')}
        </button>
      </AuthLayout>
    )
  }

  async function handleSubmit(e) {
    e.preventDefault()
    const found = {}
    const issue = passwordProblem(password)
    if (issue) found.password = issue
    if (!confirm) found.confirm = t('auth.confirmRequired')
    else if (confirm !== password) found.confirm = t('auth.noMatch')

    if (Object.keys(found).length > 0) {
      setErrors(found)
      return
    }

    const { error } = await supabase.auth.updateUser({ password })
    if (error) {
      setErrors({ form: error.message })
      return
    }
    setDone(true)
  }

  return (
    <AuthLayout
      title={t('auth.resetTitle')}
      footer={
        <Link to="/sign-in" className="font-medium text-lagoon hover:underline">
          {t('auth.backToSignIn')}
        </Link>
      }
    >
      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        {errors.form && (
          <div role="alert" className="flex gap-2 rounded-xl border border-warning/40 bg-warning/5 p-3 text-sm">
            <AlertCircle className="mt-0.5 shrink-0 text-warning" size={18} aria-hidden="true" />
            {errors.form}
          </div>
        )}

        <PasswordField
          id="new-password"
          label={t('auth.newPassword')}
          autoComplete="new-password"
          value={password}
          onChange={(e) => {
            setPassword(e.target.value)
            setErrors({ ...errors, password: '', form: '' })
          }}
          error={errors.password}
          hint={t('auth.passwordHint')}
          showStrength
        />

        <PasswordField
          id="confirm-password"
          label={t('auth.confirmNewPassword')}
          autoComplete="new-password"
          value={confirm}
          onChange={(e) => {
            setConfirm(e.target.value)
            setErrors({ ...errors, confirm: '' })
          }}
          error={errors.confirm}
        />

        <button
          type="submit"
          className="w-full rounded-full bg-ocean px-6 py-3 text-sm font-medium text-white hover:bg-lagoon"
        >
          {t('auth.saveNewPassword')}
        </button>
      </form>
    </AuthLayout>
  )
}