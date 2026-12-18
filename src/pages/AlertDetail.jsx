import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { MapContainer, TileLayer, Circle } from 'react-leaflet'
import 'leaflet/dist/leaflet.css'
import { ArrowLeft, Share2, Clock, MapPin, Info } from 'lucide-react'
import { alerts, regionCoords } from '../data/sampleData'
import { alertTypes } from '../data/alertTypes'
import { useLanguage } from '../i18n/LanguageContext'
import AlertBadge from '../components/AlertBadge'
import Toast from '../components/Toast'

const levelColors = { normal: '#2E8B57', watch: '#F2B134', warning: '#D64545' }

export default function AlertDetail() {
  const { t } = useLanguage()
  const { id } = useParams()
  const item = alerts.find((a) => String(a.id) === id)
  const [toast, setToast] = useState('')

  if (!item) {
    return (
      <section className="rounded-2xl bg-white p-8 text-center shadow-sm">
        <h1 className="text-2xl font-semibold">{t('alerts.notFoundTitle')}</h1>
        <p className="mt-2 text-sm">{t('alerts.notFoundText')}</p>
        <Link to="/alerts" className="mt-4 inline-block text-sm font-medium text-lagoon hover:underline">
          {t('alerts.backAll')}
        </Link>
      </section>
    )
  }

  const prefix = `alert${item.id}`
  const { Icon } = alertTypes[item.type]
  const tips = [t(`${prefix}.tip1`), t(`${prefix}.tip2`), t(`${prefix}.tip3`)]

  async function handleShare() {
    const url = window.location.href
    try {
      if (navigator.share) {
        await navigator.share({ title: t(`${prefix}.title`), url })
      } else {
        await navigator.clipboard.writeText(url)
        setToast(t('alerts.linkCopied'))
      }
    } catch (error) {
      console.log('Share cancelled', error)
    }
  }

  return (
    <div className="space-y-6">
      <Link to="/alerts" className="inline-flex items-center gap-1 text-sm font-medium text-lagoon hover:underline">
        <ArrowLeft size={16} aria-hidden="true" />
        {t('alerts.backAll')}
      </Link>

      <section className="rounded-2xl bg-white p-6 shadow-sm">
        <div className="flex flex-wrap items-center gap-2">
          <AlertBadge level={item.level} />
          <span className="inline-flex items-center gap-1 rounded-full bg-sand px-3 py-1 text-xs font-semibold text-ocean">
            <Icon size={14} aria-hidden="true" />
            {t(`type.${item.type}`)}
          </span>
        </div>

        <h1 className="mt-3 text-3xl font-semibold">{t(`${prefix}.title`)}</h1>

        <p className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm">
          <span className="flex items-center gap-1">
            <MapPin size={14} aria-hidden="true" />
            {item.region}
          </span>
          <span className="flex items-center gap-1">
            <Clock size={14} aria-hidden="true" />
            {item.time}
          </span>
          <span>{t('alerts.expires')} {item.expires}</span>
        </p>

        <button
          type="button"
          onClick={handleShare}
          className="mt-4 inline-flex items-center gap-2 rounded-full border border-ocean px-4 py-2 text-sm font-medium text-ocean transition hover:bg-ocean hover:text-white"
        >
          <Share2 size={16} aria-hidden="true" />
          {t('alerts.share')}
        </button>
      </section>

      <section className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-2xl bg-white p-6 shadow-sm">
          <h2 className="text-xl font-semibold">{t('alerts.whatHappening')}</h2>
          <p className="mt-2 text-sm">{t(`${prefix}.details`)}</p>

          <h2 className="mt-6 text-xl font-semibold">{t('alerts.recommended')}</h2>
          <ul className="mt-2 list-disc space-y-1 pl-5 text-sm">
            {tips.map((tip) => (
              <li key={tip}>{tip}</li>
            ))}
          </ul>
        </div>

        <div className="isolate rounded-2xl bg-white p-4 shadow-sm">
          <h2 className="px-2 pb-3 text-xl font-semibold">{t('alerts.affectedArea')}</h2>
          <MapContainer
            center={regionCoords[item.regionId]}
            zoom={7}
            scrollWheelZoom={false}
            className="h-72 w-full rounded-xl"
          >
            <TileLayer
              attribution="&copy; OpenStreetMap contributors"
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />
            <Circle
              center={regionCoords[item.regionId]}
              radius={90000}
              pathOptions={{
                color: levelColors[item.level],
                fillColor: levelColors[item.level],
                fillOpacity: 0.3,
              }}
            />
          </MapContainer>
        </div>
      </section>

      <section className="flex gap-3 rounded-2xl border border-lagoon/30 bg-white p-5">
        <Info className="mt-0.5 shrink-0 text-lagoon" size={20} aria-hidden="true" />
        <p className="text-sm">{t('alerts.demoNotice')}</p>
      </section>

      <Toast message={toast} onClose={() => setToast('')} />
    </div>
  )
}