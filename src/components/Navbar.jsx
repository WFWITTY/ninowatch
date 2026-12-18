import { Link, NavLink } from 'react-router-dom'
import { Waves } from 'lucide-react'
import { mainLinks } from '../data/navigation'
import { useLanguage } from '../i18n/LanguageContext'
import AccountMenu from './AccountMenu'
import LanguageSwitcher from './LanguageSwitcher'

export default function Navbar() {
  const { t } = useLanguage()

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-2 px-4">
        <Link to="/" className="flex items-center gap-2 font-heading text-xl font-semibold text-ocean">
          <Waves className="text-sun" aria-hidden="true" />
          NiñoWatch
        </Link>

        <nav className="hidden items-center gap-3 md:flex lg:gap-6" aria-label={t('nav.main')}>
          {mainLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                `whitespace-nowrap text-sm font-medium transition hover:text-lagoon ${
                  isActive ? 'text-lagoon' : 'text-ink'
                }`
              }
            >
              {t(link.labelKey)}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <LanguageSwitcher />
          <AccountMenu />
        </div>
      </div>
    </header>
  )
}