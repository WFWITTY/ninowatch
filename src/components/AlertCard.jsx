import { Link } from 'react-router-dom'
import { Clock, MapPin } from 'lucide-react'
import { alertTypes } from '../data/alertTypes'
import { useLanguage } from '../i18n/LanguageContext'
import AlertBadge from './AlertBadge'

export default function AlertCard({ alert }) {
  const { t } = useLanguage()
  const { Icon } = alertTypes[alert.type]
  const prefix = `alert${alert.id}`
  const tips = [t(`${prefix}.tip1`), t(`${prefix}.tip2`), t(`${prefix}.tip3`)]

  return (
    <article className="rounded-2xl bg-white p-5 shadow-sm">
      <div className="flex flex-wrap items-center gap-2">
        <AlertBadge level={alert.level} />
        <span className="inline-flex items-center gap-1 rounded-full bg-sand px-3 py-1 text-xs font-semibold text-ocean">
          <Icon size={14} aria-hidden="true" />
          {t(`type.${alert.type}`)}
        </span>
      </div>

      <h2 className="mt-3 text-lg font-semibold">
        <Link to={`/alerts/${alert.id}`} className="hover:text-lagoon">
          {t(`${prefix}.title`)}
        </Link>
      </h2>

      <p className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs">
        <span className="flex items-center gap-1">
          <MapPin size={12} aria-hidden="true" />
          {alert.region}
        </span>
        <span className="flex items-center gap-1">
          <Clock size={12} aria-hidden="true" />
          {alert.time}
        </span>
      </p>
      <p className="mt-1 text-xs">{t('alerts.expires')} {alert.expires}</p>

      <p className="mt-3 text-sm">{t(`${prefix}.description`)}</p>

      <div className="mt-4 rounded-xl bg-sand p-4">
        <p className="text-sm font-semibold text-ocean">{t('alerts.whatToDo')}</p>
        <ul className="mt-2 list-disc space-y-1 pl-5 text-sm">
          {tips.map((tip) => (
            <li key={tip}>{tip}</li>
          ))}
        </ul>
      </div>

      <Link
        to={`/alerts/${alert.id}`}
        className="mt-4 inline-block text-sm font-medium text-lagoon hover:underline"
      >
        {t('alerts.viewFull')}
      </Link>
    </article>
  )
}