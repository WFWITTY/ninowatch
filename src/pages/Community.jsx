import { useState } from 'react'
import { Info, Plus, MapPin, RotateCcw, AlertCircle } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import { usePosts } from '../context/PostsContext'
import { regions } from '../data/sampleData'
import { conditionTags, tagKeys } from '../data/communityData'
import { useLanguage } from '../i18n/LanguageContext'
import CommunityPostCard from '../components/CommunityPostCard'
import PostComposer from '../components/PostComposer'
import Toast from '../components/Toast'

export default function Community() {
  const { t } = useLanguage()
  const { user } = useAuth()
  const { posts, loading, error, retry } = usePosts()
  const [area, setArea] = useState('all')
  const [tag, setTag] = useState('all')
  const [sort, setSort] = useState('newest')
  const [toast, setToast] = useState('')

  const nearbyRegion = user?.region ?? regions[0].name
  const nearbyPosts = posts.filter((p) => p.location === nearbyRegion)
  const tagCounts = conditionTags
    .map((tg) => ({ tag: tg, count: nearbyPosts.filter((p) => p.tag === tg).length }))
    .filter((tg) => tg.count > 0)
    .sort((a, b) => b.count - a.count)
  const top = tagCounts[0]

  const visible = posts
    .filter((p) =>
      area === 'all' ? true : area === 'near' ? p.location === nearbyRegion : p.location === area
    )
    .filter((p) => tag === 'all' || p.tag === tag)
    .sort((a, b) => (sort === 'helpful' ? b.helpful - a.helpful : b.createdAt - a.createdAt))

  const filtersActive = area !== 'all' || tag !== 'all'

  function clearFilters() {
    setArea('all')
    setTag('all')
  }

  function goToComposer() {
    document.getElementById('composer')?.scrollIntoView({ behavior: 'smooth' })
  }

  const selectClass = 'mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm'

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div>
        <h1 className="text-3xl font-semibold">{t('community.title')}</h1>
        <p className="mt-1 text-sm">{t('community.subtitle')}</p>
      </div>

      <section className="flex gap-3 rounded-2xl border border-lagoon/30 bg-white p-5">
        <Info className="mt-0.5 shrink-0 text-lagoon" size={20} aria-hidden="true" />
        <div className="text-sm">
          <p className="font-semibold text-ocean">{t('community.guidelinesTitle')}</p>
          <p className="mt-1">{t('community.guidelinesText')}</p>
        </div>
      </section>

      <section className="rounded-2xl bg-white p-5 shadow-sm">
        <h2 className="flex items-center gap-2 text-xl font-semibold">
          <MapPin size={20} className="text-sun" aria-hidden="true" />
          {t('community.conditionsNear')}
        </h2>
        <p className="mt-1 text-sm">{t('community.basedOn', { city: nearbyRegion })}</p>
        {top ? (
          <>
            <p className="mt-3 text-lg font-semibold text-ocean">
              {t(top.count === 1 ? 'community.reportSingular' : 'community.reportPlural', {
                count: top.count,
                phrase: t(`tagphrase.${tagKeys[top.tag]}`),
              })}
            </p>
            <div className="mt-2 flex flex-wrap gap-2">
              {tagCounts.map((tc) => (
                <span key={tc.tag} className="rounded-full bg-sand px-3 py-1 text-xs font-semibold text-ocean">
                  {t(`tag.${tagKeys[tc.tag]}`)} ({tc.count})
                </span>
              ))}
            </div>
          </>
        ) : (
          <p className="mt-3 text-sm">{t('community.noReports')}</p>
        )}
      </section>

      <div id="composer" className="scroll-mt-24">
        <PostComposer onToast={setToast} />
      </div>

      <section className="rounded-2xl bg-white p-4 shadow-sm">
        <div className="grid gap-3 sm:grid-cols-3">
          <div>
            <label htmlFor="area" className="text-sm font-semibold text-ocean">{t('community.area')}</label>
            <select id="area" value={area} onChange={(e) => setArea(e.target.value)} className={selectClass}>
              <option value="all">{t('community.allAreas')}</option>
              <option value="near">{t('community.nearby', { city: nearbyRegion })}</option>
              {regions.map((r) => (
                <option key={r.id} value={r.name}>{r.name}</option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="tag" className="text-sm font-semibold text-ocean">{t('community.condition')}</label>
            <select id="tag" value={tag} onChange={(e) => setTag(e.target.value)} className={selectClass}>
              <option value="all">{t('community.allConditions')}</option>
              {conditionTags.map((tg) => (
                <option key={tg} value={tg}>{t(`tag.${tagKeys[tg]}`)}</option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="sort" className="text-sm font-semibold text-ocean">{t('community.sortBy')}</label>
            <select id="sort" value={sort} onChange={(e) => setSort(e.target.value)} className={selectClass}>
              <option value="newest">{t('community.sortNewest')}</option>
              <option value="helpful">{t('community.sortHelpful')}</option>
            </select>
          </div>
        </div>
        {filtersActive && (
          <button type="button" onClick={clearFilters} className="mt-3 text-sm font-medium text-lagoon hover:underline">
            {t('community.clearFilters')}
          </button>
        )}
      </section>

      {error && (
        <div role="alert" className="flex items-center justify-between gap-4 rounded-2xl border border-warning/40 bg-white p-5">
          <p className="flex items-center gap-2 text-sm">
            <AlertCircle className="shrink-0 text-warning" size={20} aria-hidden="true" />
            {t('community.loadError')}
          </p>
          <button
            type="button"
            onClick={retry}
            className="inline-flex shrink-0 items-center gap-1 rounded-full bg-ocean px-4 py-2 text-sm font-medium text-white hover:bg-lagoon"
          >
            <RotateCcw size={14} aria-hidden="true" />
            {t('community.retry')}
          </button>
        </div>
      )}

      {!error && (
        <section>
          <p role="status" className="text-sm font-medium">
            {loading ? t('community.loading') : t('community.showing', { shown: visible.length, total: posts.length })}
          </p>

          <div className="mt-4 space-y-4">
            {loading &&
              [1, 2, 3].map((n) => (
                <div key={n} className="h-44 animate-pulse rounded-2xl bg-white shadow-sm" />
              ))}

            {!loading && visible.length === 0 && (
              <div className="rounded-2xl bg-white p-8 text-center shadow-sm">
                <h2 className="text-xl font-semibold">{t('community.noMatch')}</h2>
                <p className="mt-2 text-sm">{t('community.noMatchHint')}</p>
                <button
                  type="button"
                  onClick={clearFilters}
                  className="mt-4 rounded-full bg-ocean px-5 py-2 text-sm font-medium text-white hover:bg-lagoon"
                >
                  {t('community.clearFilters')}
                </button>
              </div>
            )}

            {!loading &&
              visible.map((post) => <CommunityPostCard key={post.id} post={post} onToast={setToast} />)}
          </div>
        </section>
      )}

      <button
        type="button"
        onClick={goToComposer}
        className="fixed bottom-36 right-4 z-30 flex items-center gap-2 rounded-full bg-sun px-4 py-3 text-sm font-medium text-white shadow-lg md:hidden"
      >
        <Plus size={18} aria-hidden="true" />
        {t('community.share')}
      </button>

      <Toast message={toast} onClose={() => setToast('')} />
    </div>
  )
}