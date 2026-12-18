import { Link, useLocation } from 'react-router-dom'
import { Sparkles } from 'lucide-react'
import { useLanguage } from '../i18n/LanguageContext'

export default function FloatingAskAI() {
  const { pathname } = useLocation()
  const { t } = useLanguage()

  // No need for the button on the Ask AI page itself
  if (pathname.startsWith('/ask-ai')) return null

  return (
    <Link
      to="/ask-ai"
      aria-label={t('ask.aria')}
      className="fixed bottom-20 right-4 z-30 flex items-center gap-2 rounded-full bg-lagoon px-4 py-3 text-sm font-medium text-white shadow-lg transition hover:bg-ocean md:bottom-6 md:right-6 md:px-5"
    >
      <Sparkles size={20} aria-hidden="true" />
      {t('ask.button')}
    </Link>
  )
}