import { Link } from 'react-router-dom'
import { MapPin, ThumbsUp } from 'lucide-react'
import { timeAgo } from '../data/communityData'

export default function PostCard({ post }) {
  const when = post.createdAt ? timeAgo(post.createdAt) : post.time

  return (
    <Link
      to={`/community/${post.id}`}
      className="block rounded-2xl bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
    >
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-lagoon font-semibold text-white">
          {post.name.charAt(0)}
        </div>
        <div>
          <p className="text-sm font-semibold text-ocean">{post.name}</p>
          <p className="flex items-center gap-1 text-xs">
            <MapPin size={12} aria-hidden="true" />
            {post.location} · {when}
          </p>
        </div>
      </div>

      <span className="mt-3 inline-block rounded-full bg-sand px-3 py-1 text-xs font-semibold text-ocean">
        {post.tag}
      </span>

      <p className="mt-3 text-sm">{post.text}</p>

      <p className="mt-3 flex items-center gap-1 text-xs font-medium">
        <ThumbsUp size={14} aria-hidden="true" />
        {post.helpful} found this helpful
      </p>
    </Link>
  )
}