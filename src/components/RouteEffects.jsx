import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

const titles = [
  ['/dashboard', 'Dashboard'],
  ['/map', 'Map'],
  ['/alerts', 'Alerts'],
  ['/community', 'Community'],
  ['/ask-ai', 'Ask AI'],
    ['/learn', 'Learn'],
  ['/style', 'What to wear'],
  ['/sign-in', 'Sign in'],
  ['/sign-up', 'Create account'],
  ['/forgot-password', 'Forgot password'],
  ['/reset-password', 'Reset password'],
  ['/profile', 'Profile'],
  ['/about', 'About'],
  ['/data-sources', 'Data sources'],
  ['/help', 'Help'],
  ['/contact', 'Contact'],
  ['/privacy', 'Privacy policy'],
  ['/terms', 'Terms of service'],
  ['/disclaimer', 'Disclaimer'],
]

function titleFor(pathname) {
  if (pathname === '/') return 'NiñoWatch: know your weather before you step out'
  const match = titles.find(([path]) => pathname.startsWith(path))
  return match ? `${match[1]} | NiñoWatch` : 'Page not found | NiñoWatch'
}

export default function RouteEffects() {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo(0, 0)
    document.title = titleFor(pathname)
  }, [pathname])

  return null
}