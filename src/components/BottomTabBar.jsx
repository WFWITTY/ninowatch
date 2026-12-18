import { NavLink } from 'react-router-dom'
import { LayoutDashboard, Map, Bell, Users, BookOpen } from 'lucide-react'
import { useLanguage } from '../i18n/LanguageContext'

const tabs = [
  { to: '/dashboard', labelKey: 'nav.dashboard', Icon: LayoutDashboard },
  { to: '/map', labelKey: 'nav.map', Icon: Map },
  { to: '/alerts', labelKey: 'nav.alerts', Icon: Bell },
  { to: '/community', labelKey: 'nav.community', Icon: Users },
  { to: '/learn', labelKey: 'nav.learn', Icon: BookOpen },
]

export default function BottomTabBar() {
  const { t } = useLanguage()

  return (
    <nav
      aria-label={t('nav.mobile')}
      className="mobile-tabbar fixed inset-x-0 bottom-0 z-40 border-t border-slate-200 bg-white md:hidden"
    >
      <ul className="grid grid-cols-5">
        {tabs.map(({ to, labelKey, Icon }) => (
          <li key={to}>
            <NavLink
              to={to}
              className={({ isActive }) =>
                `flex flex-col items-center gap-1 py-2 text-[11px] font-medium ${
                  isActive ? 'text-lagoon' : 'text-ink'
                }`
              }
            >
              <Icon size={22} aria-hidden="true" />
              <span className="max-w-full truncate px-1">{t(labelKey)}</span>
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  )
}