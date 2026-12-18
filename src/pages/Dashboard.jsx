import { useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts'
import {
  Waves,
  CloudRain,
  Thermometer,
  Droplets,
  Wind,
  Gauge,
  Sun,
  Cloud,
  MapPin,
  RotateCcw,
  AlertCircle,
} from 'lucide-react'
import {
  regions,
  regionFactor,
  regionCoords,
  sstSeries,
  rainSeries,
  alerts,
} from '../data/sampleData'
import { useLanguage } from '../i18n/LanguageContext'
import AlertBadge from '../components/AlertBadge'
import StatTile from '../components/StatTile'
import PostCard from '../components/PostCard'
import WearStrip from '../components/WearStrip'
import { usePosts } from '../context/PostsContext'
import { useLiveWeather } from '../hooks/useLiveWeather'

const outlookIcons = { rain: CloudRain, cloud: Cloud, sun: Sun }

export default function Dashboard() {
  const { t } = useLanguage()
  const [params] = useSearchParams()
  const requested = params.get('region')
  const [regionId, setRegionId] = useState(
    regions.some((r) => r.id === requested) ? requested : regions[0].id
  )
  const [range, setRange] = useState('12m')
  const { posts } = usePosts()

  const ranges = [
    { key: '7d', label: t('dash.range7d') },
    { key: '30d', label: t('dash.range30d') },
    { key: '12m', label: t('dash.range12m') },
  ]

  const phases = {
    normal: 'border-normal',
    watch: 'border-watch',
    warning: 'border-warning',
  }
  const phaseNames = { normal: 'alert.normal', watch: 'alert.watch', warning: 'alert.warning' }

  const region = regions.find((r) => r.id === regionId)
  const factor = regionFactor[regionId]
  const phaseColor = phases[region.level]
  const advice = {
    title: t(`advice.${region.level}.title`),
    color: phases[region.level],
    tips: [t(`advice.${region.level}.1`), t(`advice.${region.level}.2`), t(`advice.${region.level}.3`)],
  }
  const [lat, lon] = regionCoords[regionId]

  const { loading, error, data: live, retry } = useLiveWeather(lat, lon)

  const scale = (series) =>
    series.map((p) => ({ ...p, value: Math.round(p.value * factor * 10) / 10 }))

  const sstData = scale(sstSeries[range])
  const rainData = scale(rainSeries[range])

  const regionAlerts = alerts.filter((a) => a.regionId === regionId).slice(0, 3)
  const regionPosts = posts.filter((p) => p.location === region.name).slice(0, 3)

  return (
    <div className="space-y-10">
      <section className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-semibold">{t('dash.title')}</h1>
          <p className="mt-1 text-sm">{t('dash.subtitle', { city: region.name })}</p>
        </div>
        <div>
                    <label htmlFor="dash-region" className="flex items-center gap-1 text-sm font-medium text-ocean">
            <MapPin size={16} aria-hidden="true" />
            {t('style.city')}
          </label>
          <select
            id="dash-region"
            value={regionId}
            onChange={(e) => setRegionId(e.target.value)}
            className="mt-1 rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm"
          >
            {regions.map((r) => (
              <option key={r.id} value={r.id}>
                {r.name}
              </option>
            ))}
          </select>
        </div>
      </section>

      <section className={`rounded-2xl border-l-8 bg-white p-5 shadow-sm ${phaseColor}`}>
        <p className="text-sm font-medium">{t('dash.phaseDemo')}</p>
        <div className="mt-1 flex flex-wrap items-center gap-3">
          <h2 className="text-2xl font-semibold">{t(phaseNames[region.level])}</h2>
          <AlertBadge level={region.level} />
        </div>
        <p className="mt-2">{t(`summary.${region.id}`)}</p>
      </section>

      {error && (
        <div role="alert" className="flex items-center justify-between gap-4 rounded-2xl border border-warning/40 bg-white p-5">
          <p className="flex items-center gap-2 text-sm">
            <AlertCircle className="shrink-0 text-warning" size={20} aria-hidden="true" />
            {t('dash.weatherError')}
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
      )}

      <section className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6">
        <StatTile Icon={Waves} label={t('dash.sstDemo')} value={region.sst} info={t('dash.sstInfo')} />
        <StatTile Icon={CloudRain} label={t('dash.rainDemo')} value={region.rainfall} info={t('dash.rainInfo')} />
        {loading || !live ? (
          <>
            <div className="h-28 animate-pulse rounded-2xl bg-white shadow-sm" />
            <div className="h-28 animate-pulse rounded-2xl bg-white shadow-sm" />
            <div className="h-28 animate-pulse rounded-2xl bg-white shadow-sm" />
            <div className="h-28 animate-pulse rounded-2xl bg-white shadow-sm" />
          </>
        ) : (
          <>
            <StatTile Icon={Thermometer} label={t('dash.temp')} value={live.temp} info={t('dash.tempInfo')} />
            <StatTile Icon={Droplets} label={t('dash.humidity')} value={live.humidity} info={t('dash.humidityInfo')} />
            <StatTile Icon={Wind} label={t('dash.wind')} value={live.wind} info={t('dash.windInfo')} />
            <StatTile Icon={Gauge} label={t('dash.air')} value={live.air} info={t('dash.airInfo')} />
          </>
        )}
      </section>

      <section>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-2xl font-semibold">{t('dash.trendsDemo')}</h2>
          <div className="inline-flex rounded-full bg-white p-1 shadow-sm" role="group" aria-label="Time range">
            {ranges.map((r) => (
              <button
                key={r.key}
                type="button"
                aria-pressed={range === r.key}
                onClick={() => setRange(r.key)}
                className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                  range === r.key ? 'bg-ocean text-white' : 'text-ink hover:text-lagoon'
                }`}
              >
                {r.label}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-4 grid gap-4 lg:grid-cols-2">
          <div className="rounded-2xl bg-white p-5 shadow-sm">
            <h3 className="text-lg font-semibold">{t('dash.sstChart')}</h3>
            <div className="mt-4 h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={sstData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                  <XAxis dataKey="label" tick={{ fontSize: 12 }} />
                  <YAxis tick={{ fontSize: 12 }} />
                  <Tooltip />
                  <Line type="monotone" dataKey="value" name="Anomaly" stroke="#1D8FA3" strokeWidth={3} dot={{ r: 3 }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="rounded-2xl bg-white p-5 shadow-sm">
            <h3 className="text-lg font-semibold">{t('dash.rainChart')}</h3>
            <div className="mt-4 h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={rainData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                  <XAxis dataKey="label" tick={{ fontSize: 12 }} />
                  <YAxis tick={{ fontSize: 12 }} />
                  <Tooltip />
                  <Bar dataKey="value" name="Difference" fill="#F28C38" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-semibold">{t('dash.outlook')}</h2>
        <div className="mt-4 grid grid-cols-4 gap-3 sm:grid-cols-7">
          {loading || !live
            ? [1, 2, 3, 4, 5, 6, 7].map((n) => (
                <div key={n} className="h-24 animate-pulse rounded-2xl bg-white shadow-sm" />
              ))
            : live.outlook.map((d) => {
                const Icon = outlookIcons[d.type]
                return (
                  <div key={d.day} className="rounded-2xl bg-white p-3 text-center shadow-sm">
                    <p className="text-xs font-medium">{d.day}</p>
                    <Icon className="mx-auto my-2 text-lagoon" size={24} aria-hidden="true" />
                    <p className="font-heading text-sm font-semibold text-ocean">{d.temp}</p>
                  </div>
                )
              })}
        </div>
      </section>

      <section className={`rounded-2xl border-l-8 bg-white p-5 shadow-sm ${advice.color}`}>
        <h2 className="text-2xl font-semibold">{t('dash.safeTitle')}</h2>
        <p className="mt-1 text-lg font-semibold text-ocean">{advice.title}</p>
        <ul className="mt-3 list-disc space-y-1 pl-5 text-sm">
          {advice.tips.map((tip) => (
            <li key={tip}>{tip}</li>
          ))}
        </ul>
      </section>

      <WearStrip region={region} />

      <section className="grid gap-8 lg:grid-cols-2">
        <div>
          <div className="flex items-end justify-between">
            <h2 className="text-2xl font-semibold">{t('dash.latestAlerts')}</h2>
            <Link to="/alerts" className="text-sm font-medium text-lagoon hover:underline">
              {t('dash.allAlerts')}
            </Link>
          </div>
          <div className="mt-4 space-y-3">
            {regionAlerts.length === 0 && (
              <p className="rounded-2xl bg-white p-5 text-sm shadow-sm">{t('dash.noAlerts')}</p>
            )}
            {regionAlerts.map((a) => (
              <Link
                key={a.id}
                to={`/alerts/${a.id}`}
                className="block rounded-2xl bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
              >
                <AlertBadge level={a.level} />
                <h3 className="mt-2 text-base font-semibold">{a.title}</h3>
                <p className="mt-1 text-xs">
                  {a.region} · {a.time}
                </p>
              </Link>
            ))}
          </div>
        </div>

        <div>
          <div className="flex items-end justify-between">
            <h2 className="text-2xl font-semibold">{t('dash.fromCommunity')}</h2>
            <Link to="/community" className="text-sm font-medium text-lagoon hover:underline">
              {t('dash.allPosts')}
            </Link>
          </div>
          <div className="mt-4 space-y-3">
            {regionPosts.length === 0 && (
              <p className="rounded-2xl bg-white p-5 text-sm shadow-sm">{t('dash.noPosts')}</p>
            )}
            {regionPosts.map((post) => (
              <PostCard key={post.id} post={post} />
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}