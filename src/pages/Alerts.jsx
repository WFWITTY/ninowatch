import { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { SlidersHorizontal, BellRing, Settings, ShieldAlert } from 'lucide-react'
import { alerts, regions } from '../data/sampleData'
import { alertTypes } from '../data/alertTypes'
import { useLanguage } from '../i18n/LanguageContext'
import { useAuth } from '../context/AuthContext'
import AlertCard from '../components/AlertCard'
import AlertBadge from '../components/AlertBadge'
import Toast from '../components/Toast'

const levelRank = { warning: 3, watch: 2, normal: 1 }

function toggleItem(list, value) {
  return list.includes(value) ? list.filter((v) => v !== value) : [...list, value]
}

function Switch({ checked, onChange, label }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      onClick={onChange}
      className="flex w-full items-center justify-between rounded-xl border border-slate-200 px-4 py-3 text-sm"
    >
      <span>{label}</span>
      <span
        className={`flex h-6 w-11 items-center rounded-full p-1 transition ${
          checked ? 'bg-lagoon' : 'bg-slate-300'
        }`}
      >
        <span className={`h-4 w-4 rounded-full bg-white transition ${checked ? 'translate-x-5' : ''}`} />
      </span>
    </button>
  )
}

export default function Alerts() {
  const { t } = useLanguage()
  const { user, updateProfile } = useAuth()
  const navigate = useNavigate()
  const [loading, setLoading] = useState(true)
  const [level, setLevel] = useState('all')
  const [regionId, setRegionId] = useState('all')
  const [type, setType] = useState('all')
  const [sort, setSort] = useState('newest')
  const [showFilters, setShowFilters] = useState(false)
  const [toast, setToast] = useState('')
  const [prefs, setPrefs] = useState(
    user?.alertPrefs ?? { regions: ['lagos'], types: ['flood', 'storm'], delivery: { app: true, email: false, push: false } }
  )

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 600)
    return () => clearTimeout(timer)
  }, [])

  const filtered = alerts.filter(
    (a) =>
      (level === 'all' || a.level === level) &&
      (regionId === 'all' || a.regionId === regionId) &&
      (type === 'all' || a.type === type)
  )

  const sorted = [...filtered].sort((a, b) =>
    sort === 'severity'
      ? levelRank[b.level] - levelRank[a.level] || a.hoursAgo - b.hoursAgo
      : a.hoursAgo - b.hoursAgo
  )

  const topAlert = [...alerts].sort(
    (a, b) => levelRank[b.level] - levelRank[a.level] || a.hoursAgo - b.hoursAgo
  )[0]

  const filtersActive = level !== 'all' || regionId !== 'all' || type !== 'all'

  function clearFilters() {
    setLevel('all')
    setRegionId('all')
    setType('all')
  }

  function scrollToSettings() {
    document.getElementById('settings')?.scrollIntoView({ behavior: 'smooth' })
  }

  const selectClass = 'mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm'

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-semibold">{t('alerts.title')}</h1>
        <p className="mt-1 text-sm">{t('alerts.subtitle')}</p>
      </div>

      {topAlert && (
        <Link
          to={`/alerts/${topAlert.id}`}
          className={`flex items-start gap-3 rounded-2xl border-l-8 bg-white p-5 shadow-sm transition hover:shadow-md ${
            topAlert.level === 'warning' ? 'border-warning' : 'border-watch'
          }`}
        >
          <ShieldAlert className="mt-1 shrink-0 text-ocean" size={22} aria-hidden="true" />
          <div>
            <p className="text-sm font-medium">{t('alerts.highest')}</p>
            <p className="mt-1 text-lg font-semibold text-ocean">{t(`alert${topAlert.id}.title`)}</p>
            <p className="mt-1 flex flex-wrap items-center gap-2 text-xs">
              <AlertBadge level={topAlert.level} />
              {topAlert.region} · {topAlert.time}
            </p>
          </div>
        </Link>
      )}

      <section className={`${user ? 'hidden' : 'flex'} flex-wrap items-center justify-between gap-4 rounded-2xl bg-white p-5 shadow-sm`}>
        <div className="flex items-start gap-3">
          <BellRing className="mt-1 shrink-0 text-sun" size={22} aria-hidden="true" />
          <div>
            <h2 className="text-lg font-semibold">{t('alerts.subscribeTitle')}</h2>
            <p className="text-sm">{t('alerts.subscribeText')}</p>
          </div>
        </div>
        <Link
          to="/sign-in?next=/alerts"
          className="rounded-full bg-ocean px-5 py-2 text-sm font-medium text-white hover:bg-lagoon"
        >
          {t('alerts.subscribeBtn')}
        </Link>
      </section>

      <button
        type="button"
        onClick={() => setShowFilters(!showFilters)}
        aria-expanded={showFilters}
        className="flex items-center gap-2 rounded-full border border-ocean px-4 py-2 text-sm font-medium text-ocean md:hidden"
      >
        <SlidersHorizontal size={16} aria-hidden="true" />
        {showFilters ? t('alerts.hideFilters') : t('alerts.showFilters')}
      </button>

      <div className="grid gap-6 md:grid-cols-[260px_1fr]">
        <aside className={`${showFilters ? 'block' : 'hidden'} h-fit space-y-4 rounded-2xl bg-white p-4 shadow-sm md:block`}>
          <div>
            <label htmlFor="level" className="text-sm font-semibold text-ocean">{t('alerts.level')}</label>
            <select id="level" value={level} onChange={(e) => setLevel(e.target.value)} className={selectClass}>
              <option value="all">{t('alerts.allLevels')}</option>
              <option value="warning">{t('alert.warning')}</option>
              <option value="watch">{t('alert.watch')}</option>
            </select>
          </div>

          <div>
            <label htmlFor="region" className="text-sm font-semibold text-ocean">{t('alerts.city')}</label>
            <select id="region" value={regionId} onChange={(e) => setRegionId(e.target.value)} className={selectClass}>
              <option value="all">{t('alerts.allCities')}</option>
              {regions.map((r) => (
                <option key={r.id} value={r.id}>{r.name}</option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="type" className="text-sm font-semibold text-ocean">{t('alerts.type')}</label>
            <select id="type" value={type} onChange={(e) => setType(e.target.value)} className={selectClass}>
              <option value="all">{t('alerts.allTypes')}</option>
              {Object.keys(alertTypes).map((key) => (
                <option key={key} value={key}>{t(`type.${key}`)}</option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="sort" className="text-sm font-semibold text-ocean">{t('alerts.sortBy')}</label>
            <select id="sort" value={sort} onChange={(e) => setSort(e.target.value)} className={selectClass}>
              <option value="newest">{t('alerts.sortNewest')}</option>
              <option value="severity">{t('alerts.sortSevere')}</option>
            </select>
          </div>

          {filtersActive && (
            <button type="button" onClick={clearFilters} className="text-sm font-medium text-lagoon hover:underline">
              {t('alerts.clearFilters')}
            </button>
          )}
        </aside>

        <div>
          <p role="status" className="text-sm font-medium">
            {loading ? t('alerts.loading') : t('alerts.showing', { shown: sorted.length, total: alerts.length })}
          </p>

          <div className="mt-4 space-y-4">
            {loading &&
              [1, 2, 3].map((n) => (
                <div key={n} className="h-56 animate-pulse rounded-2xl bg-white shadow-sm" />
              ))}

            {!loading && sorted.length === 0 && (
              <div className="rounded-2xl bg-white p-8 text-center shadow-sm">
                <h2 className="text-xl font-semibold">{t('alerts.noneTitle')}</h2>
                <p className="mt-2 text-sm">{t('alerts.noneHint')}</p>
                <button
                  type="button"
                  onClick={clearFilters}
                  className="mt-4 rounded-full bg-ocean px-5 py-2 text-sm font-medium text-white hover:bg-lagoon"
                >
                  {t('alerts.clearFilters')}
                </button>
              </div>
            )}

            {!loading && sorted.map((a) => <AlertCard key={a.id} alert={a} />)}
          </div>
        </div>
      </div>

      <section id="settings" className="scroll-mt-24 rounded-2xl bg-white p-6 shadow-sm">
        <h2 className="text-2xl font-semibold">{t('alerts.settingsTitle')}</h2>
        <p className="mt-1 text-sm">{t('alerts.settingsText')}</p>

        <div className="mt-6 grid gap-6 md:grid-cols-3">
          <fieldset>
            <legend className="text-sm font-semibold text-ocean">{t('alerts.cities')}</legend>
            <div className="mt-2 space-y-2">
              {regions.map((r) => (
                <label key={r.id} className="flex items-center gap-2 text-sm">
                  <input
                    type="checkbox"
                    checked={prefs.regions.includes(r.id)}
                    onChange={() => setPrefs({ ...prefs, regions: toggleItem(prefs.regions, r.id) })}
                    className="h-4 w-4 accent-lagoon"
                  />
                  {r.name}
                </label>
              ))}
            </div>
          </fieldset>

          <fieldset>
            <legend className="text-sm font-semibold text-ocean">{t('alerts.types')}</legend>
            <div className="mt-2 space-y-2">
              {Object.keys(alertTypes).map((key) => (
                <label key={key} className="flex items-center gap-2 text-sm">
                  <input
                    type="checkbox"
                    checked={prefs.types.includes(key)}
                    onChange={() => setPrefs({ ...prefs, types: toggleItem(prefs.types, key) })}
                    className="h-4 w-4 accent-lagoon"
                  />
                  {t(`type.${key}`)}
                </label>
              ))}
            </div>
          </fieldset>

          <div>
            <p className="text-sm font-semibold text-ocean">{t('alerts.delivery')}</p>
            <div className="mt-2 space-y-2">
              <Switch
                label={t('alerts.deliveryApp')}
                checked={prefs.delivery.app}
                onChange={() => setPrefs({ ...prefs, delivery: { ...prefs.delivery, app: !prefs.delivery.app } })}
              />
              <Switch
                label={t('alerts.deliveryEmail')}
                checked={prefs.delivery.email}
                onChange={() => setPrefs({ ...prefs, delivery: { ...prefs.delivery, email: !prefs.delivery.email } })}
              />
              <Switch
                label={t('alerts.deliveryPush')}
                checked={prefs.delivery.push}
                onChange={() => setPrefs({ ...prefs, delivery: { ...prefs.delivery, push: !prefs.delivery.push } })}
              />
            </div>
          </div>
        </div>

        <button
          type="button"
          onClick={() => {
            if (!user) return navigate('/sign-in?next=/alerts')
            updateProfile({ alertPrefs: prefs })
            setToast(t('alerts.saved'))
          }}
          className="mt-6 rounded-full bg-ocean px-6 py-3 text-sm font-medium text-white hover:bg-lagoon"
        >
          {t('alerts.saveSettings')}
        </button>
      </section>

      <button
        type="button"
        onClick={scrollToSettings}
        className="fixed bottom-36 right-4 z-30 flex items-center gap-2 rounded-full bg-sun px-4 py-3 text-sm font-medium text-white shadow-lg md:hidden"
      >
        <Settings size={18} aria-hidden="true" />
        {t('alerts.settings')}
      </button>

      <Toast message={toast} onClose={() => setToast('')} />
    </div>
  )
}