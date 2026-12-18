import { AlertCircle, RotateCcw } from 'lucide-react'

export default function ErrorState({
  title = 'We could not load this page',
  message = 'Something went wrong on our side. Please try again.',
  onRetry,
}) {
  return (
    <section
      role="alert"
      className="mx-auto max-w-xl rounded-2xl border border-warning/40 bg-white p-8 text-center shadow-sm"
    >
      <AlertCircle className="mx-auto text-warning" size={36} aria-hidden="true" />
      <h1 className="mt-3 text-2xl font-semibold">{title}</h1>
      <p className="mt-2 text-sm">{message}</p>
      {onRetry && (
        <button
          type="button"
          onClick={onRetry}
          className="mt-5 inline-flex items-center gap-2 rounded-full bg-ocean px-6 py-3 text-sm font-medium text-white hover:bg-lagoon"
        >
          <RotateCcw size={16} aria-hidden="true" />
          Retry
        </button>
      )}
    </section>
  )
}