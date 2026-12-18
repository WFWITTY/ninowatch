import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Search, Sparkles, BookOpen } from 'lucide-react'
import { lessons, categories, glossary, categoryKeys } from '../data/lessonsData'
import { useCompletedLessons } from '../hooks/useCompletedLessons'
import { useLanguage } from '../i18n/LanguageContext'
import LessonCard from '../components/LessonCard'

const levels = ['all', 'Beginner', 'Intermediate', 'Advanced']

const plain = (text) =>
  text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')

export default function Learn() {
  const { t } = useLanguage()
  const { completed } = useCompletedLessons()
  const [loading, setLoading] = useState(true)
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('all')
  const [level, setLevel] = useState('all')

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 600)
    return () => clearTimeout(timer)
  }, [])

  const q = plain(query.trim())
  const visible = lessons.filter(
    (l) =>
      (category === 'all' || l.category === category) &&
      (level === 'all' || l.level === level) &&
      (!q || plain(`${t(`lesson.${l.id}.title`)} ${t(`lesson.${l.id}.summary`)} ${t(`category.${categoryKeys[l.category]}`)}`).includes(q))
  )

  const doneCount = lessons.filter((l) => completed.includes(l.id)).length
  const percent = Math.round((doneCount / lessons.length) * 100)
  const filtersActive = query !== '' || category !== 'all' || level !== 'all'

  function clearFilters() {
    setQuery('')
    setCategory('all')
    setLevel('all')
  }

  function pickCategory(name) {
    setCategory(category === name ? 'all' : name)
    document.getElementById('lessons')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <div className="space-y-10">
      <section>
        <h1 className="text-3xl font-semibold">{t('learn.title')}</h1>
        <p className="mt-1 max-w-2xl">{t('learn.subtitle')}</p>

        <form role="search" onSubmit={(e) => e.preventDefault()} className="mt-4 max-w-xl">
          <label htmlFor="lesson-search" className="sr-only">Search lessons</label>
          <div className="relative">
            <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-ink" aria-hidden="true" />
            <input
              id="lesson-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t('learn.searchPlaceholder')}
              className="w-full rounded-full border border-slate-300 bg-white py-3 pl-11 pr-4 text-sm"
            />
          </div>
        </form>
      </section>

      <section
        aria-label="Your progress"
        className="sticky top-16 z-30 -mx-4 bg-sand/95 px-4 py-3 backdrop-blur md:static md:mx-0 md:rounded-2xl md:bg-white md:p-4 md:shadow-sm"
      >
        <div className="flex items-center justify-between text-sm font-medium text-ocean">
          <span>{t('learn.progress', { done: doneCount, total: lessons.length })}</span>
          <span>{percent}%</span>
        </div>
        <div
          role="progressbar"
          aria-valuenow={percent}
          aria-valuemin={0}
          aria-valuemax={100}
          className="mt-2 h-3 w-full overflow-hidden rounded-full bg-slate-200"
        >
          <div className="h-full rounded-full bg-lagoon transition-all" style={{ width: `${percent}%` }} />
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-semibold">{t('learn.browseByTopic')}</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map(({ name, Icon }) => {
            const inTopic = lessons.filter((l) => l.category === name)
            const minutes = inTopic.reduce((sum, l) => sum + l.minutes, 0)
            const key = categoryKeys[name]
            return (
              <button
                key={name}
                type="button"
                onClick={() => pickCategory(name)}
                aria-pressed={category === name}
                className={`rounded-2xl p-5 text-left shadow-sm transition hover:-translate-y-1 hover:shadow-md ${
                  category === name ? 'bg-lagoon/10 ring-2 ring-lagoon' : 'bg-white'
                }`}
              >
                <Icon className="text-sun" size={26} aria-hidden="true" />
                <h3 className="mt-3 text-lg font-semibold">{t(`category.${key}`)}</h3>
                <p className="mt-1 text-sm">{t(`category.${key}.desc`)}</p>
                <p className="mt-3 text-xs font-semibold text-lagoon">
                  {t(inTopic.length === 1 ? 'learn.lessonCountOne' : 'learn.lessonCount', { count: inTopic.length })} ·{' '}
                  {t('learn.aboutMin', { min: minutes })}
                </p>
              </button>
            )
          })}
        </div>
      </section>

      <section id="lessons" className="scroll-mt-36">
        <h2 className="text-2xl font-semibold">{t('learn.lessons')}</h2>

        <div className="mt-3 flex flex-wrap items-center gap-2" role="group" aria-label="Filter by level">
          {levels.map((l) => (
            <button
              key={l}
              type="button"
              aria-pressed={level === l}
              onClick={() => setLevel(l)}
              className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                level === l ? 'bg-ocean text-white' : 'bg-white text-ink hover:text-lagoon'
              }`}
            >
              {l === 'all' ? t('learn.allLevels') : t(`level.${l}`)}
            </button>
          ))}
          {filtersActive && (
            <button type="button" onClick={clearFilters} className="text-sm font-medium text-lagoon hover:underline">
              {t('community.clearFilters')}
            </button>
          )}
        </div>

        <p role="status" className="mt-4 text-sm font-medium">
          {loading ? t('learn.loading') : t('learn.showing', { shown: visible.length, total: lessons.length })}
        </p>

        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {loading &&
            [1, 2, 3].map((n) => (
              <div key={n} className="h-36 animate-pulse rounded-2xl bg-white shadow-sm" />
            ))}

          {!loading &&
            visible.map((lesson) => (
              <LessonCard key={lesson.id} lesson={lesson} done={completed.includes(lesson.id)} />
            ))}
        </div>

        {!loading && visible.length === 0 && (
          <div className="mt-4 rounded-2xl bg-white p-8 text-center shadow-sm">
            <BookOpen className="mx-auto text-lagoon" size={28} aria-hidden="true" />
            <h3 className="mt-2 text-xl font-semibold">{t('learn.noneTitle')}</h3>
            <p className="mt-2 text-sm">{t('learn.noneHint')}</p>
            <button
              type="button"
              onClick={clearFilters}
              className="mt-4 rounded-full bg-ocean px-5 py-2 text-sm font-medium text-white hover:bg-lagoon"
            >
              {t('community.clearFilters')}
            </button>
          </div>
        )}
      </section>

      <section>
        <h2 className="text-2xl font-semibold">{t('learn.glossary')}</h2>
        <p className="mt-1 text-sm">{t('learn.glossarySub')}</p>
        <p className="mt-1 rounded-xl bg-sand p-3 text-xs">{t('learn.glossaryNote')}</p>
        <dl className="mt-4 grid gap-4 md:grid-cols-2">
          {glossary.map((g) => (
            <div key={g.term} className="rounded-2xl bg-white p-5 shadow-sm">
              <dt className="font-heading text-lg font-semibold text-ocean">{g.term}</dt>
              <dd className="mt-1 text-sm">{g.definition}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-white p-5 shadow-sm">
        <div className="flex items-start gap-3">
          <Sparkles className="mt-1 shrink-0 text-sun" size={22} aria-hidden="true" />
          <div>
            <h2 className="text-lg font-semibold">{t('learn.askTitle')}</h2>
            <p className="text-sm">{t('learn.askTextLearn')}</p>
          </div>
        </div>
        <Link to="/ask-ai" className="rounded-full bg-ocean px-5 py-2 text-sm font-medium text-white hover:bg-lagoon">
          {t('learn.askBtn')}
        </Link>
      </section>
    </div>
  )
}