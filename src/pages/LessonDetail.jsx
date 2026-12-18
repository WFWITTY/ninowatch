import { useState, useEffect } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { ArrowLeft, Clock, CheckCircle2, Lightbulb, Sparkles, Bookmark } from 'lucide-react'
import { lessons, categoryKeys } from '../data/lessonsData'
import { useAuth } from '../context/AuthContext'
import { useCompletedLessons } from '../hooks/useCompletedLessons'
import { useLanguage } from '../i18n/LanguageContext'
import Diagram from '../components/Diagram'
import Quiz from '../components/Quiz'
import LessonCard from '../components/LessonCard'
import Toast from '../components/Toast'

export default function LessonDetail() {
  const { t } = useLanguage()
  const { id } = useParams()
  const { user, updateProfile } = useAuth()
  const navigate = useNavigate()
  const { completed, toggle } = useCompletedLessons()
  const [toast, setToast] = useState('')

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [id])

  const lesson = lessons.find((l) => l.id === id)

  if (!lesson) {
    return (
      <section className="mx-auto max-w-3xl rounded-2xl bg-white p-8 text-center shadow-sm">
        <h1 className="text-2xl font-semibold">{t('learn.notFoundTitle')}</h1>
        <p className="mt-2 text-sm">{t('learn.notFoundText')}</p>
        <Link to="/learn" className="mt-4 inline-block text-sm font-medium text-lagoon hover:underline">
          {t('learn.backAll')}
        </Link>
      </section>
    )
  }

  const isDone = completed.includes(lesson.id)
  const savedList = user?.savedLessons ?? []
  const isSaved = savedList.includes(lesson.id)
  const related = lessons.filter((l) => lesson.related.includes(l.id))
  const takeaways = [1, 2, 3, 4].map((n) => t(`lesson.${lesson.id}.t${n}`))

  function handleToggle() {
    toggle(lesson.id)
    setToast(isDone ? t('learn.lessonMarkedIncomplete') : t('learn.lessonMarkedComplete'))
  }

  function handleSave() {
    if (!user) {
      navigate(`/sign-in?next=/learn/${lesson.id}`)
      return
    }
    updateProfile({
      savedLessons: isSaved ? savedList.filter((x) => x !== lesson.id) : [...savedList, lesson.id],
    })
    setToast(isSaved ? t('learn.lessonUnsaved') : t('learn.lessonSaved'))
  }

  return (
    <div className="mx-auto max-w-3xl space-y-8">
      <Link to="/learn" className="inline-flex items-center gap-1 text-sm font-medium text-lagoon hover:underline">
        <ArrowLeft size={16} aria-hidden="true" />
        {t('learn.backAll')}
      </Link>

      <header>
        <p className="text-xs font-semibold uppercase tracking-wide text-lagoon">
          {t(`category.${categoryKeys[lesson.category]}`)}
        </p>
        <h1 className="mt-1 text-3xl font-semibold">{t(`lesson.${lesson.id}.title`)}</h1>
        <p className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm">
          <span className="flex items-center gap-1">
            <Clock size={14} aria-hidden="true" />
            {t('learn.minRead', { min: lesson.minutes })}
          </span>
          <span>{t(`level.${lesson.level}`)}</span>
          {isDone && (
            <span className="inline-flex items-center gap-1 rounded-full bg-normal/10 px-2 py-1 text-xs font-semibold text-normal">
              <CheckCircle2 size={12} aria-hidden="true" />
              {t('learn.completed')}
            </span>
          )}
        </p>
        <p className="mt-4 text-lg">{t(`lesson.${lesson.id}.summary`)}</p>

        <button
          type="button"
          onClick={handleSave}
          aria-pressed={isSaved}
          className={`mt-4 inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium transition ${
            isSaved
              ? 'border-lagoon bg-lagoon/10 text-lagoon'
              : 'border-ocean text-ocean hover:bg-ocean hover:text-white'
          }`}
        >
          <Bookmark size={16} fill={isSaved ? 'currentColor' : 'none'} aria-hidden="true" />
          {isSaved ? t('learn.saved') : t('learn.saveLesson')}
        </button>
      </header>

      <p className="rounded-xl bg-sand p-3 text-xs">{t('learn.bodyNote')}</p>

      <article className="space-y-8 rounded-2xl bg-white p-6 shadow-sm">
        {lesson.sections.map((section) => (
          <section key={section.heading}>
            <h2 className="text-xl font-semibold">{section.heading}</h2>
            {section.paragraphs.map((p) => (
              <p key={p} className="mt-2 text-sm leading-relaxed">
                {p}
              </p>
            ))}
            {section.diagram && <Diagram diagram={section.diagram} />}
          </section>
        ))}
      </article>

      <section className="rounded-2xl border border-lagoon/30 bg-white p-6">
        <h2 className="flex items-center gap-2 text-xl font-semibold">
          <Lightbulb size={20} className="text-sun" aria-hidden="true" />
          {t('learn.keyTakeaways')}
        </h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-sm">
          {takeaways.map((tk) => (
            <li key={tk}>{tk}</li>
          ))}
        </ul>
      </section>

      <Quiz key={lesson.id} questions={lesson.quiz} />

      <section className="flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-white p-5 shadow-sm">
        <p className="text-sm font-medium text-ocean">
          {isDone ? t('learn.youCompleted') : t('learn.finishReading')}
        </p>
        <button
          type="button"
          onClick={handleToggle}
          aria-pressed={isDone}
          className={`inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-medium transition ${
            isDone
              ? 'border border-normal text-normal hover:bg-normal/10'
              : 'bg-ocean text-white hover:bg-lagoon'
          }`}
        >
          <CheckCircle2 size={18} aria-hidden="true" />
          {isDone ? t('learn.completedUndo') : t('learn.markComplete')}
        </button>
      </section>

      <section>
        <h2 className="text-2xl font-semibold">{t('learn.relatedLessons')}</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          {related.map((l) => (
            <LessonCard key={l.id} lesson={l} done={completed.includes(l.id)} />
          ))}
        </div>
      </section>

      <section className="flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-white p-5 shadow-sm">
        <div className="flex items-start gap-3">
          <Sparkles className="mt-1 shrink-0 text-sun" size={22} aria-hidden="true" />
          <div>
            <h2 className="text-lg font-semibold">{t('learn.askTitle')}</h2>
            <p className="text-sm">{t('learn.askTextLesson')}</p>
          </div>
        </div>
        <Link to="/ask-ai" className="rounded-full bg-ocean px-5 py-2 text-sm font-medium text-white hover:bg-lagoon">
          {t('learn.askBtn')}
        </Link>
      </section>

      <Toast message={toast} onClose={() => setToast('')} />
    </div>
  )
}