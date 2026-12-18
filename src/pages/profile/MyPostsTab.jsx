import { useState } from 'react'
import { Link } from 'react-router-dom'
import { MapPin, ThumbsUp, MessageCircle, Trash2 } from 'lucide-react'
import { useAuth } from '../../context/AuthContext'
import { usePosts } from '../../context/PostsContext'
import { useLanguage } from '../../i18n/LanguageContext'
import { timeAgo } from '../../data/communityData'
import ConfirmDialog from '../../components/ConfirmDialog'

export default function MyPostsTab({ onToast }) {
  const { t } = useLanguage()
  const { user } = useAuth()
  const { posts, deletePost } = usePosts()
  const [confirmId, setConfirmId] = useState(null)

  const mine = posts.filter((p) => p.authorId === user.id)

  async function handleDelete() {
    await deletePost(confirmId)
    setConfirmId(null)
    onToast(t('myposts.deleted'))
  }

  if (mine.length === 0) {
    return (
      <section className="rounded-2xl bg-white p-8 text-center shadow-sm">
        <h2 className="text-xl font-semibold">{t('myposts.noneTitle')}</h2>
        <p className="mt-2 text-sm">{t('myposts.noneHint')}</p>
        <Link
          to="/community"
          className="mt-4 inline-block rounded-full bg-ocean px-5 py-2 text-sm font-medium text-white hover:bg-lagoon"
        >
          {t('myposts.goToCommunity')}
        </Link>
      </section>
    )
  }

  return (
    <div className="space-y-4">
      <p className="text-sm">
        {t('myposts.youHave', {
          count: mine.length,
          label: t(mine.length === 1 ? 'myposts.postSingular' : 'myposts.postPlural'),
        })}{' '}
        {t('myposts.photoNote')}
      </p>

      <ul className="space-y-4">
        {mine.map((p) => (
          <li key={p.id} className="rounded-2xl bg-white p-5 shadow-sm">
            <p className="flex items-center gap-1 text-xs">
              <MapPin size={12} aria-hidden="true" />
              {p.location} · {timeAgo(p.createdAt)}
            </p>
            <span className="mt-2 inline-block rounded-full bg-sand px-3 py-1 text-xs font-semibold text-ocean">
              {p.tag}
            </span>
            <p className="mt-2 text-sm">{p.text}</p>

            <div className="mt-3 flex flex-wrap items-center gap-4 text-xs">
              <span className="flex items-center gap-1">
                <ThumbsUp size={14} aria-hidden="true" />
                {t('community.helpful', { count: p.helpful })}
              </span>
              <span className="flex items-center gap-1">
                <MessageCircle size={14} aria-hidden="true" />
                {t('community.comments', { count: p.comments.length })}
              </span>
            </div>

            <div className="mt-3 flex flex-wrap items-center gap-4">
              <Link to={`/community/${p.id}`} className="text-sm font-medium text-lagoon hover:underline">
                {t('myposts.viewPost')}
              </Link>
              <button
                type="button"
                onClick={() => setConfirmId(p.id)}
                className="inline-flex items-center gap-1 py-2 text-sm font-medium text-warning hover:underline"
              >
                <Trash2 size={14} aria-hidden="true" />
                {t('myposts.delete')}
              </button>
            </div>
          </li>
        ))}
      </ul>

      {confirmId && (
        <ConfirmDialog
          title={t('myposts.deleteTitle')}
          message={t('myposts.deleteMessage')}
          confirmLabel={t('myposts.deleteConfirm')}
          onConfirm={handleDelete}
          onCancel={() => setConfirmId(null)}
        />
      )}
    </div>
  )
}