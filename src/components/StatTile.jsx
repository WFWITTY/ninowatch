import { useState } from 'react'
import { Info } from 'lucide-react'

export default function StatTile({ Icon, label, value, info }) {
  const [open, setOpen] = useState(false)

  return (
    <div className="rounded-2xl bg-white p-4 shadow-sm">
      <div className="flex items-start justify-between">
        <Icon className="text-lagoon" size={22} aria-hidden="true" />
        {info && (
          <button
            type="button"
            onClick={() => setOpen(!open)}
            aria-label={`What does ${label} mean?`}
            aria-expanded={open}
            className="text-ink hover:text-lagoon"
          >
            <Info size={16} aria-hidden="true" />
          </button>
        )}
      </div>
      <p className="mt-3 text-xs font-medium text-ink">{label}</p>
      <p className="font-heading text-2xl font-semibold text-ocean">{value}</p>
      {open && <p className="mt-2 text-xs">{info}</p>}
    </div>
  )
}