import { ArrowRight, ArrowDown } from 'lucide-react'

export default function Diagram({ diagram }) {
  if (diagram.type === 'pacific') {
    return (
      <figure className="mt-4">
        <svg
          viewBox="0 0 400 200"
          role="img"
          aria-label="Illustration of warm water building up in the Pacific Ocean"
          className="w-full rounded-2xl"
        >
          <rect width="400" height="200" fill="#0B3C5D" />
          <rect y="60" width="400" height="140" fill="#1D8FA3" />
          <ellipse cx="300" cy="125" rx="95" ry="42" fill="#F28C38" opacity="0.8" />
          <path
            d="M0 60 Q 25 45 50 60 T 100 60 T 150 60 T 200 60 T 250 60 T 300 60 T 350 60 T 400 60"
            stroke="white"
            strokeWidth="3"
            fill="none"
            opacity="0.6"
          />
          <text x="75" y="130" textAnchor="middle" fill="white" fontSize="14" fontFamily="Inter">
            Cooler water
          </text>
          <text x="300" y="130" textAnchor="middle" fill="white" fontSize="14" fontFamily="Inter">
            Warm water
          </text>
          <text x="200" y="185" textAnchor="middle" fill="white" fontSize="12" fontFamily="Inter">
            Warm water spreads east across the Pacific
          </text>
        </svg>
        <figcaption className="mt-2 text-xs">The orange patch shows where the water is warmer than usual.</figcaption>
      </figure>
    )
  }

  return (
    <figure className="mt-4 rounded-2xl bg-sand p-4">
      <ol className="flex flex-col items-stretch gap-2 md:flex-row md:items-center">
        {diagram.steps.map((step, i) => (
          <li key={step} className="flex flex-col items-center gap-2 md:flex-1 md:flex-row">
            <span className="w-full rounded-xl bg-white p-3 text-center text-sm font-medium text-ocean shadow-sm md:flex-1">
              {step}
            </span>
            {i < diagram.steps.length - 1 && (
              <>
                <ArrowDown size={18} className="shrink-0 text-lagoon md:hidden" aria-hidden="true" />
                <ArrowRight size={18} className="hidden shrink-0 text-lagoon md:block" aria-hidden="true" />
              </>
            )}
          </li>
        ))}
      </ol>
      {diagram.title && <figcaption className="mt-3 text-center text-xs">{diagram.title}</figcaption>}
    </figure>
  )
}