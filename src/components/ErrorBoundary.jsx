import { Component } from 'react'
import { Link } from 'react-router-dom'
import { AlertCircle } from 'lucide-react'

export default class ErrorBoundary extends Component {
  state = { failed: false }

  static getDerivedStateFromError() {
    return { failed: true }
  }

  componentDidCatch(error) {
    console.error('Page error:', error)
  }

  render() {
    if (!this.state.failed) return this.props.children

    return (
      <section
        role="alert"
        className="mx-auto max-w-xl rounded-2xl border border-warning/40 bg-white p-8 text-center shadow-sm"
      >
        <AlertCircle className="mx-auto text-warning" size={36} aria-hidden="true" />
        <h1 className="mt-3 text-2xl font-semibold">Something went wrong</h1>
        <p className="mt-2 text-sm">
          This page ran into a problem. You can reload it, or go back to the homepage and try again.
        </p>
        <div className="mt-5 flex flex-wrap justify-center gap-3">
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="rounded-full bg-ocean px-5 py-2 text-sm font-medium text-white hover:bg-lagoon"
          >
            Reload page
          </button>
          <Link
            to="/"
            className="rounded-full border border-ocean px-5 py-2 text-sm font-medium text-ocean hover:bg-ocean hover:text-white"
          >
            Go to homepage
          </Link>
        </div>
      </section>
    )
  }
}