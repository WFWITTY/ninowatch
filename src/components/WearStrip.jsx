import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { regionCoords } from '../data/sampleData'
import { getConditions, describeParts, quickTips } from '../data/styleData'
import { useLanguage } from '../i18n/LanguageContext'
import { useLiveWeather } from '../hooks/useLiveWeather'

export default function WearStrip({ region, showLink = true }) {
  const { t } = useLanguage()
  const [lat, lon] = regionCoords[region.id]
  const { loading, data: live } = useLiveWeather(lat, lon)

  if (loading || !live) {
    return (
      <section className="rounded-2xl bg-white p-5 shadow-sm">
        <h2 className="text-2xl font-semibold">{t('wear.title')}</h2>
        <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {[1, 2, 3, 4].map((n) => (
            <div key={n} className="h-24 animate-pulse rounded-xl bg-sand" />
          ))}
        </div>
      </section>
    )
  }

  const liveTemp = parseInt(live.temp, 10)
  const keys = getConditions(liveTemp, live.rainToday, live.air)
  const tips = quickTips(keys)
  const weather = describeParts(keys)
    .map((k) => t(k))
    .join(', ')

  return (
    <section aria-labelledby="wear-title" className="rounded-2xl bg-white p-5 shadow-sm">
      <h2 id="wear-title" className="text-2xl font-semibold">
        {t('wear.title')}
      </h2>
      <p className="mt-1 text-sm">
        {region.name} · {live.temp} · {weather}. Live weather, general suggestions.
      </p>

      <ul className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
        {tips.map(({ id, Icon }) => (
          <li key={id} className="rounded-xl bg-sand p-4 text-center">
            <Icon className="mx-auto text-lagoon" size={26} aria-hidden="true" />
            <p className="mt-2 text-sm font-medium text-ocean">{t(`tip.${id}`)}</p>
          </li>
        ))}
      </ul>

      {showLink && (
        <Link
          to={`/style?city=${region.id}`}
          className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-lagoon hover:underline"
        >
          {t('wear.seeLooks')}
          <ArrowRight size={16} aria-hidden="true" />
        </Link>
      )}
    </section>
  )
}