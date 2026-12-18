import { Check } from 'lucide-react'
import { audienceLabels } from '../data/styleData'

export default function LookCard({ look, score, Icon }) {
  const label = score >= 2 ? 'Great for today' : score === 1 ? 'Suits today' : null

  return (
    <article className="flex flex-col overflow-hidden rounded-2xl bg-white shadow-sm">
      <div
        className="relative flex h-28 items-center justify-center text-white"
        style={{ backgroundColor: look.colors[0] }}
      >
        <Icon size={40} aria-hidden="true" />
        {label && (
          <span className="absolute left-3 top-3 inline-flex items-center gap-1 rounded-full bg-white px-3 py-1 text-xs font-semibold text-ocean">
            <Check size={12} aria-hidden="true" />
            {label}
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex flex-wrap gap-2">
          <span className="rounded-full bg-sand px-3 py-1 text-xs font-semibold text-ocean">{look.occasion}</span>
          <span className="rounded-full bg-sand px-3 py-1 text-xs font-semibold text-ocean">
            {audienceLabels[look.audience]}
          </span>
        </div>

        <h3 className="mt-3 text-lg font-semibold">{look.name}</h3>

        <ul className="mt-2 list-disc space-y-1 pl-5 text-sm">
          {look.items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>

        <p className="mt-3 rounded-xl bg-sand p-3 text-xs">
          <span className="font-semibold text-ocean">Style tip: </span>
          {look.tip}
        </p>

        <div role="img" aria-label="Color palette for this look" className="mt-4 flex items-center gap-2">
          {look.colors.map((c) => (
            <span
              key={c}
              className="h-5 w-5 rounded-full border border-slate-300"
              style={{ backgroundColor: c }}
            />
          ))}
        </div>
      </div>
    </article>
  )
}