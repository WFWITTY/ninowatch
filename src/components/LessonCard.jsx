import { Link } from 'react-router-dom'
import { Clock, CheckCircle2 } from 'lucide-react'
import { categoryKeys } from '../data/lessonsData'
import { useLanguage } from '../i18n/LanguageContext'

export default function LessonCard({ lesson, done = false }) {
  const { t } = useLanguage()

  return (
    <Link
      to={`/learn/${lesson.id}`}
      className="rounded-2xl bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
    >
      <div className="flex items-start justify-between gap-2">
        <p className="text-xs font-semibold uppercase tracking-wide text-lagoon">
          {t(`category.${categoryKeys[lesson.category]}`)}
        </p>
        {done && (
          <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-normal/10 px-2 py-1 text-xs font-semibold text-normal">
            <CheckCircle2 size={12} aria-hidden="true" />
            {t('learn.completed')}
          </span>
        )}
      </div>
      <h3 className="mt-2 text-lg font-semibold">{t(`lesson.${lesson.id}.title`)}</h3>
      <p className="mt-3 flex items-center gap-3 text-xs">
        <span className="flex items-center gap-1">
          <Clock size={14} aria-hidden="true" />
          {t('learn.minRead', { min: lesson.minutes })}
        </span>
        <span>{t(`level.${lesson.level}`)}</span>
      </p>
    </Link>
  )
}