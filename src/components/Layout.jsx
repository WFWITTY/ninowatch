import { Outlet, useLocation } from 'react-router-dom'
import Navbar from './Navbar'
import Footer from './Footer'
import BottomTabBar from './BottomTabBar'
import RouteEffects from './RouteEffects'
import ErrorBoundary from './ErrorBoundary'
import FloatingAskAI from './FloatingAskAI'
import { useLanguage } from '../i18n/LanguageContext'
import { useAuth } from '../context/AuthContext'

export default function Layout() {
  const { pathname } = useLocation()
  const { t } = useLanguage()
  const { initializing } = useAuth()

  if (initializing) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-sand">
        <p className="text-sm text-ink">Loading...</p>
      </div>
    )
  }

  return (
    <div className="min-h-screen pb-20 md:pb-0">
      <RouteEffects />
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-ocean focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white"
      >
        {t('skip')}
      </a>
      <Navbar />
      <main id="main" tabIndex={-1} className="mx-auto max-w-6xl px-4 py-8 outline-none">
        <ErrorBoundary key={pathname}>
          <Outlet />
        </ErrorBoundary>
      </main>
      <Footer />
      <BottomTabBar />
      <FloatingAskAI />
    </div>
  )
}