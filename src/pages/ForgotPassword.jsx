import { useState } from 'react'
import { Link } from 'react-router-dom'
import { MailCheck } from 'lucide-react'
import { supabase } from '../lib/supabase'
import { useLanguage } from '../i18n/LanguageContext'
import { isEmail } from '../utils/forms'
import AuthLayout from '../components/AuthLayout'
import Field from '../components/Field'

export default function ForgotPassword() {
  const { t } = useLanguage()
  const [email, setEmail] = useState('')
  const [error, setError] = useState('')
  const [sent, setSent] = useState(false)
  const [sending, setSending] = useState(false)

  async function handleSubmit(e) {
    e.preventDefault()
    if (!email.trim()) {
      setError(t('auth.emailRequired'))
      return
    }
    if (!isEmail(email)) {
      setError(t('auth.emailInvalid'))
      return
    }
    setError('')
    setSending(true)
    await supabase.auth.resetPasswordForEmail(email.trim().toLowerCase(), {
      redirectTo: `${window.location.origin}/reset-password`,
    })
    setSending(false)
    setSent(true)
  }

  if (sent) {
    return (
      <AuthLayout title={t('auth.checkEmailTitle')}>
        <MailCheck className="text-normal" size={32} aria-hidden="true" />
        <p className="mt-3 text-sm">{t('auth.checkEmailText', { email: email.trim() })}</p>
        <p className="mt-5 text-sm">
          <Link to="/sign-in" className="font-medium text-lagoon hover:underline">
            {t('auth.backToSignIn')}
          </Link>
        </p>
      </AuthLayout>
    )
  }

  return (
    <AuthLayout
      title={t('auth.forgotTitle')}
      subtitle={t('auth.forgotSubtitle')}
      footer={
        <Link to="/sign-in" className="font-medium text-lagoon hover:underline">
          {t('auth.backToSignIn')}
        </Link>
      }
    >
      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        <Field
          id="email"
          label={t('auth.email')}
          type="email"
          autoComplete="email"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value)
            setError('')
          }}
          error={error}
        />
        <button
          type="submit"
          disabled={sending}
          className="w-full rounded-full bg-ocean px-6 py-3 text-sm font-medium text-white hover:bg-lagoon disabled:opacity-60"
        >
          {sending ? t('auth.sending') : t('auth.sendLink')}
        </button>
      </form>
    </AuthLayout>
  )
}