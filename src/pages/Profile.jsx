import { useState } from 'react'
import { Navigate, useSearchParams } from 'react-router-dom'
import { MapPin } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import Tabs from '../components/Tabs'
import Toast from '../components/Toast'
import MyInfoTab from './profile/MyInfoTab'
import MyPostsTab from './profile/MyPostsTab'
import SavedLessonsTab from './profile/SavedLessonsTab'
import AlertPrefsTab from './profile/AlertPrefsTab'
import PrivacyTab from './profile/PrivacyTab'

const tabs = [
  { key: 'info', label: 'My Info' },
  { key: 'posts', label: 'My Posts' },
  { key: 'lessons', label: 'Saved Lessons' },
  { key: 'alerts', label: 'Alert Preferences' },
  { key: 'privacy', label: 'Privacy' },
]

export default function Profile() {
  const { user } = useAuth()
  const [params, setParams] = useSearchParams()
  const [toast, setToast] = useState('')

  if (!user) return <Navigate to="/sign-in?next=/profile" replace />

  const requested = params.get('tab')
  const active = tabs.some((t) => t.key === requested) ? requested : 'info'

  const since = user.createdAt
    ? new Date(user.createdAt).toLocaleDateString('en-NG', { month: 'long', year: 'numeric' })
    : null

  const panels = {
    info: <MyInfoTab onToast={setToast} />,
    posts: <MyPostsTab onToast={setToast} />,
    lessons: <SavedLessonsTab onToast={setToast} />,
    alerts: <AlertPrefsTab onToast={setToast} />,
    privacy: <PrivacyTab onToast={setToast} />,
  }

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <header className="flex items-center gap-4">
        <div className="flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-full bg-lagoon text-2xl font-semibold text-white">
          {user.photo ? (
            <img src={user.photo} alt="" className="h-full w-full object-cover" />
          ) : (
            user.name.charAt(0).toUpperCase()
          )}
        </div>
        <div className="min-w-0">
          <h1 className="truncate text-3xl font-semibold">{user.name}</h1>
          <p className="flex flex-wrap items-center gap-x-3 text-sm">
            <span className="truncate">{user.email}</span>
            <span className="flex items-center gap-1">
              <MapPin size={14} aria-hidden="true" />
              {user.region}
            </span>
            {since && <span>Member since {since}</span>}
          </p>
        </div>
      </header>

      <Tabs tabs={tabs} active={active} onChange={(key) => setParams({ tab: key }, { replace: true })} />

      <div id={`panel-${active}`} role="tabpanel" aria-labelledby={`tab-${active}`}>
        {panels[active]}
      </div>

      <Toast message={toast} onClose={() => setToast('')} />
    </div>
  )
}