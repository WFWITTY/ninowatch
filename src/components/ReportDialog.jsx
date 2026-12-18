import { useEffect, useState } from 'react'
import { X } from 'lucide-react'
import { useLanguage } from '../i18n/LanguageContext'

export default function ReportDialog({ onClose, onSubmit }) {
  const { t } = useLanguage()
  const [reason, setReason] = useState('')
  const [error, setError] = useState('')

  const reasons = [t('report.r1'), t('report.r2'), t('report.r3'), t('report.r4'), t('report.r5')]

  useEffect(() => {
    function onKey(e) {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  function handleSubmit(e) {
    e.preventDefault()
    if (!reason) {
      setError(t('report.chooseReason'))
      return
    }
    onSubmit(reason)
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/40 p-4 sm:items-center"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="report-title"
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl"
      >
        <div className="flex items-start justify-between">
          <h2 id="report-title" className="text-xl font-semibold">{t('report.title')}</h2>
          <button type="button" onClick={onClose} aria-label="Close" className="text-ink hover:text-ocean">
            <X size={20} aria-hidden="true" />
          </button>
        </div>
        <p className="mt-1 text-sm">{t('report.subtitle')}</p>

        <form onSubmit={handleSubmit} className="mt-4">
          <fieldset>
            <legend className="sr-only">Reason</legend>
            <div className="space-y-2">
              {reasons.map((r) => (
                <label key={r} className="flex items-center gap-2 text-sm">
                  <input
                    type="radio"
                    name="reason"
                    value={r}
                    checked={reason === r}
                    onChange={() => {
                      setReason(r)
                      setError('')
                    }}
                    className="h-4 w-4 accent-lagoon"
                  />
                  {r}
                </label>
              ))}
            </div>
          </fieldset>

          {error && (
            <p role="alert" className="mt-2 text-sm text-warning">
              {error}
            </p>
          )}

          <label htmlFor="report-details" className="mt-4 block text-sm font-medium text-ocean">
            {t('report.detailsLabel')}
          </label>
          <textarea
            id="report-details"
            rows={3}
            className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
          />

          <div className="mt-4 flex gap-3">
            <button
              type="submit"
              className="rounded-full bg-ocean px-5 py-2 text-sm font-medium text-white hover:bg-lagoon"
            >
              {t('report.send')}
            </button>
            <button
              type="button"
              onClick={onClose}
              className="rounded-full border border-slate-300 px-5 py-2 text-sm font-medium text-ink"
            >
              {t('report.cancel')}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}