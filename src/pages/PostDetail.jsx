import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, Info } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import { usePosts } from '../context/PostsContext'
import { timeAgo } from '../data/communityData'
import { useLanguage } from '../i18n/LanguageContext'
import CommunityPostCard from '../components/CommunityPostCard'
import SignInPrompt from '../components/SignInPrompt'
import Toast from '../components/Toast'

export default function PostDetail() {
  const { t } = useLanguage()
  const { id } = useParams()
  const { user } = useAuth()
  const { posts, addComment } = usePosts()
  const [comment, setComment] = useState('')
  const [error, setError] = useState('')
  const [toast, setToast] = useState('')
  const [sending, setSending] = useState(false)

  const post = posts.find((p) => String(p.id) === id)

  if (!post) {
    return (
      <section className="mx-auto max-w-3xl rounded-2xl bg-white p-8 text-center shadow-sm">
        <h1 className="text-2xl font-semibold">{t('community.notFoundTitle')}</h1>
        <p className="mt-2 text-sm">{t('community.notFoundText')}</p>
        <Link to="/community" className="mt-4 inline-block text-sm font-medium text-lagoon hover:underline">
          {t('community.backAll')}
        </Link>
      </section>
    )
  }

  async function handleSubmit(e) {
    e.preventDefault()
    if (comment.trim().length < 2) {
      setError(t('community.minComment'))
      return
    }
    setSending(true)
    const displayName = user.privacy?.firstNameOnly ? user.name.split(' ')[0] : user.name
    await addComment(post.id, { name: displayName, text: comment.trim() })
    setSending(false)
    setComment('')
    setError('')
    setToast(t('community.commentAdded'))
  }

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <Link to="/community" className="inline-flex items-center gap-1 text-sm font-medium text-lagoon hover:underline">
        <ArrowLeft size={16} aria-hidden="true" />
        {t('community.backAll')}
      </Link>

      <CommunityPostCard post={post} onToast={setToast} detail />

      <section className="rounded-2xl bg-white p-5 shadow-sm">
        <h2 className="text-xl font-semibold">{t('community.comments', { count: post.comments.length })}</h2>

        {post.comments.length === 0 && (
          <p className="mt-3 text-sm">{t('community.noCommentsYet')}</p>
        )}

        <ul className="mt-4 space-y-4">
          {post.comments.map((c) => (
            <li key={c.id} className="flex gap-3">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-ocean text-sm font-semibold text-white">
                {c.name.charAt(0)}
              </div>
              <div>
                <p className="text-sm font-semibold text-ocean">
                  {c.name} <span className="text-xs font-normal text-ink">· {timeAgo(c.createdAt)}</span>
                </p>
                <p className="mt-1 text-sm">{c.text}</p>
              </div>
            </li>
          ))}
        </ul>

        <div className="mt-6 border-t border-slate-100 pt-4">
          {user ? (
            <form onSubmit={handleSubmit}>
              <label htmlFor="comment" className="text-sm font-medium text-ocean">
                {t('community.addCommentAs', { name: user.name })}
              </label>
              <textarea
                id="comment"
                rows={3}
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                aria-invalid={error ? 'true' : 'false'}
                aria-describedby={error ? 'comment-error' : undefined}
                className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
              />
              {error && (
                <p id="comment-error" role="alert" className="mt-1 text-sm text-warning">
                  {error}
                </p>
              )}
              <button
                type="submit"
                disabled={sending}
                className="mt-3 rounded-full bg-ocean px-5 py-2 text-sm font-medium text-white hover:bg-lagoon disabled:opacity-60"
              >
                {sending ? t('community.sending') : t('community.sendComment')}
              </button>
            </form>
          ) : (
            <SignInPrompt message={t('community.signInToJoin')} next={`/community/${post.id}`} />
          )}
        </div>
      </section>

      <section className="flex gap-3 rounded-2xl border border-lagoon/30 bg-white p-5">
        <Info className="mt-0.5 shrink-0 text-lagoon" size={20} aria-hidden="true" />
        <p className="text-sm">{t('community.personalNote')}</p>
      </section>

      <Toast message={toast} onClose={() => setToast('')} />
    </div>
  )
}