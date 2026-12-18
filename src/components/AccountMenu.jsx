import { useState, useEffect, useRef } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { User as UserIcon, LogOut } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import { useLanguage } from '../i18n/LanguageContext'

export default function AccountMenu() {
  const { user, signOut } = useAuth()
  const { t } = useLanguage()
  const navigate = useNavigate()
  const [open, setOpen] = useState(false)
  const ref = useRef(null)

  useEffect(() => {
    function onClick(e) {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false)
    }
    function onKey(e) {
      if (e.key === 'Escape') setOpen(false)
    }
    document.addEventListener('mousedown', onClick)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('mousedown', onClick)
      document.removeEventListener('keydown', onKey)
    }
  }, [])

  if (!user) {
    return (
      <Link
        to="/sign-in"
        className="whitespace-nowrap rounded-full bg-ocean px-4 py-2 text-sm font-medium text-white transition hover:bg-lagoon"
      >
        {t('account.signIn')}
      </Link>
    )
  }

  function handleSignOut() {
    setOpen(false)
    signOut()
    navigate('/')
  }

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        aria-controls="account-menu"
        aria-label={t('account.menu', { name: user.name })}
        className="flex h-10 w-10 items-center justify-center overflow-hidden rounded-full bg-lagoon font-semibold text-white"
      >
        {user.photo ? (
          <img src={user.photo} alt="" className="h-full w-full object-cover" />
        ) : (
          user.name.charAt(0).toUpperCase()
        )}
      </button>

      {open && (
        <div
          id="account-menu"
          className="absolute right-0 mt-2 w-60 rounded-2xl bg-white p-2 shadow-lg ring-1 ring-slate-200"
        >
          <div className="px-3 py-2">
            <p className="truncate text-sm font-semibold text-ocean">{user.name}</p>
            <p className="truncate text-xs">{user.email}</p>
          </div>
          <Link
            to="/profile"
            onClick={() => setOpen(false)}
            className="flex items-center gap-2 rounded-xl px-3 py-3 text-sm hover:bg-sand"
          >
            <UserIcon size={16} aria-hidden="true" />
            {t('account.profile')}
          </Link>
          <button
            type="button"
            onClick={handleSignOut}
            className="flex w-full items-center gap-2 rounded-xl px-3 py-3 text-left text-sm hover:bg-sand"
          >
            <LogOut size={16} aria-hidden="true" />
            {t('account.signOut')}
          </button>
        </div>
      )}
    </div>
  )
}