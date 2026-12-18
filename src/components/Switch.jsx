export default function Switch({ checked, onChange, label, description }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      onClick={onChange}
      className="flex w-full items-center justify-between gap-4 rounded-xl border border-slate-200 px-4 py-3 text-left text-sm"
    >
      <span>
        <span className="block font-medium text-ocean">{label}</span>
        {description && <span className="mt-0.5 block text-xs">{description}</span>}
      </span>
      <span
        className={`flex h-6 w-11 shrink-0 items-center rounded-full p-1 transition ${
          checked ? 'bg-lagoon' : 'bg-slate-300'
        }`}
      >
        <span className={`h-4 w-4 rounded-full bg-white transition ${checked ? 'translate-x-5' : ''}`} />
      </span>
    </button>
  )
}