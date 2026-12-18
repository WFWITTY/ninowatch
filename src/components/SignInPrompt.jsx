import { Link } from 'react-router-dom'
import { useLanguage } from '../i18n/LanguageContext'

export default function SignInPrompt({ message, next }) {
  const { t } = useLanguage()
  const query = `?next=${encodeURIComponent(next)}`

  return (
    <div>
      <p className="text-sm">{message}</p>
      <div className="mt-3 flex flex-wrap gap-3">
        <Link
          to={`/sign-in${query}`}
          className="rounded-full bg-ocean px-5 py-2 text-sm font-medium text-white hover:bg-lagoon"
        >
          {t('community.signIn')}
        </Link>
        <Link
          to={`/sign-up${query}`}
          className="rounded-full border border-ocean px-5 py-2 text-sm font-medium text-ocean hover:bg-ocean hover:text-white"
        >
          {t('community.createAccount')}
        </Link>
      </div>
    </div>
  )
}