import { Link } from 'react-router-dom'
import { BookOpen } from 'lucide-react'
import { useAuth } from '../../context/AuthContext'
import { useCompletedLessons } from '../../hooks/useCompletedLessons'
import { useLanguage } from '../../i18n/LanguageContext'
import { lessons } from '../../data/lessonsData'
import LessonCard from '../../components/LessonCard'

export default function SavedLessonsTab({ onToast }) {
  const { t } = useLanguage()
  const { user, updateProfile } = useAuth()
  const { completed } = useCompletedLessons()

  const saved = user.savedLessons ?? []
  const items = lessons.filter((l) => saved.includes(l.id))
  const doneCount = lessons.filter((l) => completed.includes(l.id)).length

  function remove(id) {
    updateProfile({ savedLessons: saved.filter((x) => x !== id) })
    onToast(t('savedlessons.removed'))
  }

  return (
    <div className="space-y-4">
      <p className="text-sm font-medium text-ocean">
        {t('savedlessons.completedCount', { done: doneCount, total: lessons.length })}
      </p>

      {items.length === 0 ? (
        <section className="rounded-2xl bg-white p-8 text-center shadow-sm">
          <BookOpen className="mx-auto text-lagoon" size={28} aria-hidden="true" />
          <h2 className="mt-2 text-xl font-semibold">{t('savedlessons.noneTitle')}</h2>
          <p className="mt-2 text-sm">{t('savedlessons.noneHint')}</p>
          <Link
            to="/learn"
            className="mt-4 inline-block rounded-full bg-ocean px-5 py-2 text-sm font-medium text-white hover:bg-lagoon"
          >
            {t('savedlessons.browse')}
          </Link>
        </section>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2">
          {items.map((lesson) => (
            <div key={lesson.id} className="flex flex-col">
              <LessonCard lesson={lesson} done={completed.includes(lesson.id)} />
              <button
                type="button"
                onClick={() => remove(lesson.id)}
                className="mt-2 self-start py-1 text-sm font-medium text-lagoon hover:underline"
              >
                {t('savedlessons.remove')}
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}