import { useState } from 'react'
import { Link } from 'react-router-dom'
import { MapPin, ThumbsUp, MessageCircle, Share2, Flag } from 'lucide-react'
import { usePosts } from '../context/PostsContext'
import { timeAgo, tagKeys } from '../data/communityData'
import { useLanguage } from '../i18n/LanguageContext'
import ReportDialog from './ReportDialog'

export default function CommunityPostCard({ post, onToast, detail = false }) {
  const { t } = useLanguage()
  const { toggleHelpful } = usePosts()
  const [reporting, setReporting] = useState(false)

  async function handleShare() {
    const url = `${window.location.origin}/community/${post.id}`
    try {
      if (navigator.share) {
        await navigator.share({ title: `${post.name} · ${post.location}`, url })
      } else {
        await navigator.clipboard.writeText(url)
        onToast(t('community.linkCopied'))
      }
    } catch (error) {
      console.log('Share cancelled', error)
    }
  }

  const actionClass =
    'inline-flex items-center gap-1 rounded-full px-3 py-2 text-xs font-medium transition hover:bg-sand'

  return (
    <article className="rounded-2xl bg-white p-5 shadow-sm">
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-lagoon font-semibold text-white">
          {post.name.charAt(0)}
        </div>
        <div>
          <p className="text-sm font-semibold text-ocean">{post.name}</p>
          <p className="flex items-center gap-1 text-xs">
            <MapPin size={12} aria-hidden="true" />
            {post.location} · {timeAgo(post.createdAt)}
          </p>
        </div>
      </div>

      <span className="mt-3 inline-block rounded-full bg-sand px-3 py-1 text-xs font-semibold text-ocean">
        {t(`tag.${tagKeys[post.tag] ?? 'clear'}`)}
      </span>

      <p className="mt-3 text-sm">{post.text}</p>

      {post.photo && (
        <img
          src={post.photo}
          alt={`Photo shared by ${post.name}`}
          className="mt-3 max-h-80 w-full rounded-xl object-cover"
        />
      )}

      <div className="mt-4 flex flex-wrap items-center gap-1 border-t border-slate-100 pt-3">
        <button
          type="button"
          onClick={() => toggleHelpful(post.id)}
          aria-pressed={post.helpedByMe}
          className={`${actionClass} ${post.helpedByMe ? 'bg-lagoon/10 text-lagoon' : 'text-ink'}`}
        >
          <ThumbsUp size={14} aria-hidden="true" />
          {t('community.helpful', { count: post.helpful })}
        </button>

        {detail ? (
          <span className={`${actionClass} text-ink`}>
            <MessageCircle size={14} aria-hidden="true" />
            {t('community.comments', { count: post.comments.length })}
          </span>
        ) : (
          <Link to={`/community/${post.id}`} className={`${actionClass} text-ink`}>
            <MessageCircle size={14} aria-hidden="true" />
            {t('community.comment', { count: post.comments.length })}
          </Link>
        )}

        <button type="button" onClick={handleShare} className={`${actionClass} text-ink`}>
          <Share2 size={14} aria-hidden="true" />
          {t('community.shareBtn')}
        </button>

        <button type="button" onClick={() => setReporting(true)} className={`${actionClass} text-ink`}>
          <Flag size={14} aria-hidden="true" />
          {t('community.report')}
        </button>
      </div>

      {reporting && (
        <ReportDialog
          onClose={() => setReporting(false)}
          onSubmit={() => {
            setReporting(false)
            onToast(t('community.reportThanks'))
          }}
        />
      )}
    </article>
  )
}