import { Link } from 'react-router-dom'
import { Compass } from 'lucide-react'

export default function NotFound() {
  return (
    <section className="mx-auto max-w-xl rounded-2xl bg-white p-8 text-center shadow-sm">
      <Compass className="mx-auto text-lagoon" size={36} aria-hidden="true" />
      <h1 className="mt-3 text-3xl font-semibold">Page not found</h1>
      <p className="mt-2 text-sm">
        We could not find the page you were looking for. It may have moved, or the link may be wrong.
      </p>
      <div className="mt-5 flex flex-wrap justify-center gap-3">
        <Link
          to="/"
          className="rounded-full bg-ocean px-5 py-2 text-sm font-medium text-white hover:bg-lagoon"
        >
          Go to homepage
        </Link>
        <Link
          to="/dashboard"
          className="rounded-full border border-ocean px-5 py-2 text-sm font-medium text-ocean hover:bg-ocean hover:text-white"
        >
          Open dashboard
        </Link>
      </div>
    </section>
  )
}