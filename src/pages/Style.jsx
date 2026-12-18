import { useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { Shirt, Briefcase, Sparkles, Footprints, MapPin, ShieldAlert, Info, RotateCcw, AlertCircle } from 'lucide-react'
import { regions, regionCoords } from '../data/sampleData'
import { looks, occasions, getConditions, describeParts, matchScore } from '../data/styleData'
import { useLiveWeather } from '../hooks/useLiveWeather'
import { useLanguage } from '../i18n/LanguageContext'
import AlertBadge from '../components/AlertBadge'
import WearStrip from '../components/WearStrip'
import LookCard from '../components/LookCard'

const occasionIcons = { Casual: Shirt, Work: Briefcase, Native: Sparkles, Active: Footprints }

export default function Style() {
  const { t } = useLanguage()
  const [params, setParams] = useSearchParams()
  const requested = params.get('city')

  const [regionId, setRegionId] = useState(
    regions.some((r) => r.id === requested) ? requested : regions[0].id
  )
  const [occasion, setOccasion] = useState('all')
  const [audience, setAudience] = useState('all')
  const [onlyToday, setOnlyToday] = useState(false)

  const region = regions.find((r) => r.id === regionId)
  const [lat, lon] = regionCoords[regionId]
  const { loading, error, data: live, retry } = useLiveWeather(lat, lon)

  const keys = live ? getConditions(parseInt(live.temp, 10), live.rainToday, live.air) : []

  const visible = looks
    .map((look) => ({ look, score: live ? matchScore(look, keys) : 0 }))
    .filter(
      ({ look, score }) =>
        (occasion === 'all' || look.occasion === occasion) &&
        (audience === 'all' || look.audience === 'all' || look.audience === audience) &&
        (!onlyToday || score > 0)
    )
    .sort((a, b) => b.score - a.score)

  const filtersActive = occasion !== 'all' || audience !== 'all' || onlyToday

  function clearFilters() {
    setOccasion('all')
    setAudience('all')
    setOnlyToday(false)
  }

  function changeCity(id) {
    setRegionId(id)
    setParams({ city: id }, { replace: true })
  }

  const selectClass = 'mt-1 rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm'

  return (
    <div className="space-y-8">
      <section className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-semibold">{t('style.title')}</h1>
          <p className="mt-1 max-w-xl text-sm">{t('style.subtitle')}</p>
        </div>
        <div>
          <label htmlFor="style-city" className="flex items-center gap-1 text-sm font-medium text-ocean">
            <MapPin size={16} aria-hidden="true" />
            {t('style.city')}
          </label>
          <select id="style-city" value={regionId} onChange={(e) => changeCity(e.target.value)} className={selectClass}>
            {regions.map((r) => (
              <option key={r.id} value={r.id}>
                {r.name}
              </option>
            ))}
          </select>
        </div>
      </section>

      {error ? (
        <div role="alert" className="flex items-center justify-between gap-4 rounded-2xl border border-warning/40 bg-white p-5">
          <p className="flex items-center gap-2 text-sm">
            <AlertCircle className="shrink-0 text-warning" size={20} aria-hidden="true" />
            {error}
          </p>
          <button
            type="button"
            onClick={retry}
            className="inline-flex shrink-0 items-center gap-1 rounded-full bg-ocean px-4 py-2 text-sm font-medium text-white hover:bg-lagoon"
          >
            <RotateCcw size={14} aria-hidden="true" />
            {t('dash.retry')}
          </button>
        </div>
      ) : (
        <section className="rounded-2xl bg-white p-5 shadow-sm">
          <p className="text-sm font-medium">{t('style.today', { city: region.name })}</p>
          {loading || !live ? (
            <div className="mt-2 h-8 w-40 animate-pulse rounded bg-sand" />
          ) : (
            <div className="mt-1 flex flex-wrap items-center gap-3">
              <p className="font-heading text-2xl font-semibold text-ocean">
                {live.temp} · {describeParts(keys).map((k) => t(k)).join(', ')}
              </p>
              <AlertBadge level={region.level} />
            </div>
          )}
          <p className="mt-2 text-sm">{t(`summary.${region.id}`)}</p>
        </section>
      )}

      {region.level === 'warning' && (
        <div role="note" className="flex gap-3 rounded-2xl border border-warning/40 bg-white p-4 text-sm">
          <ShieldAlert className="mt-0.5 shrink-0 text-warning" size={20} aria-hidden="true" />
          <p>
            {t('style.warningNote', { city: region.name })}{' '}
            <Link to="/alerts" className="font-medium text-lagoon hover:underline">
              {t('style.alertsLink')}
            </Link>
          </p>
        </div>
      )}

      <WearStrip region={region} showLink={false} />

      <section>
        <h2 className="text-2xl font-semibold">{t('style.lookbook')}</h2>

        <div className="mt-3 flex flex-wrap items-end gap-x-6 gap-y-3">
          <div role="group" aria-label="Occasion" className="flex flex-wrap items-center gap-2">
            {['all', ...occasions].map((o) => (
              <button
                key={o}
                type="button"
                aria-pressed={occasion === o}
                onClick={() => setOccasion(o)}
                className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                  occasion === o ? 'bg-ocean text-white' : 'bg-white text-ink hover:text-lagoon'
                }`}
              >
                {o === 'all' ? t('style.occasionAll') : t(`style.occasion.${o}`)}
              </button>
            ))}
          </div>

          <div>
            <label htmlFor="style-audience" className="text-sm font-medium text-ocean">
              {t('style.showFor')}
            </label>
            <select
              id="style-audience"
              value={audience}
              onChange={(e) => setAudience(e.target.value)}
              className={`${selectClass} block`}
            >
              <option value="all">{t('style.everyone')}</option>
              <option value="women">{t('style.women')}</option>
              <option value="men">{t('style.men')}</option>
            </select>
          </div>

          <label className="flex items-center gap-2 py-3 text-sm">
            <input
              type="checkbox"
              checked={onlyToday}
              onChange={(e) => setOnlyToday(e.target.checked)}
              disabled={!live}
              className="h-4 w-4 accent-lagoon"
            />
            {t('style.onlyToday')}
          </label>

          {filtersActive && (
            <button type="button" onClick={clearFilters} className="py-3 text-sm font-medium text-lagoon hover:underline">
              {t('map.clearFilters')}
            </button>
          )}
        </div>

        <p role="status" className="mt-4 text-sm font-medium">
          {loading ? t('style.loading') : t('style.showing', { shown: visible.length, total: looks.length })}
        </p>

        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {loading &&
            [1, 2, 3].map((n) => <div key={n} className="h-80 animate-pulse rounded-2xl bg-white shadow-sm" />)}

          {!loading &&
            visible.map(({ look, score }) => (
              <LookCard key={look.id} look={look} score={score} Icon={occasionIcons[look.occasion]} t={t} />
            ))}
        </div>

        {!loading && visible.length === 0 && (
          <div className="mt-4 rounded-2xl bg-white p-8 text-center shadow-sm">
            <h3 className="text-xl font-semibold">{t('style.noMatch')}</h3>
            <p className="mt-2 text-sm">{t('style.noMatchHint')}</p>
            <button
              type="button"
              onClick={clearFilters}
              className="mt-4 rounded-full bg-ocean px-5 py-2 text-sm font-medium text-white hover:bg-lagoon"
            >
              {t('map.clearFilters')}
            </button>
          </div>
        )}
      </section>

      <section className="flex gap-3 rounded-2xl border border-lagoon/30 bg-white p-5">
        <Info className="mt-0.5 shrink-0 text-lagoon" size={20} aria-hidden="true" />
        <p className="text-sm">
          {t('style.trustNote')}{' '}
          <Link to="/alerts" className="font-medium text-lagoon hover:underline">
            {t('style.alertsLink')}
          </Link>
        </p>
      </section>
    </div>
  )
}