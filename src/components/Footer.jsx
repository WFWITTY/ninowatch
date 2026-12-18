import { Link } from 'react-router-dom'
import { footerLinks } from '../data/navigation'
import { useLanguage } from '../i18n/LanguageContext'

export default function Footer() {
  const { language, t } = useLanguage()

  return (
    <footer className="mt-16 border-t border-slate-200 bg-white">
      <div className="mx-auto max-w-6xl px-4 py-8">
        <ul className="flex flex-wrap gap-x-6 gap-y-2">
          {footerLinks.map((link) => (
            <li key={link.to}>
              <Link to={link.to} className="text-sm text-ink hover:text-lagoon">
                {t(link.labelKey)}
              </Link>
            </li>
          ))}
        </ul>
        <p className="mt-4 text-xs text-ink">{t('footer.note')}</p>
        {language !== 'en' && (
          <p className="mt-2 rounded-xl bg-sand p-3 text-xs text-ink">{t('lang.draft')}</p>
        )}
      </div>
    </footer>
  )
}