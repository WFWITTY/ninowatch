export default function Tabs({ tabs, active, onChange }) {
  function onKeyDown(e, index) {
    let next = null
    if (e.key === 'ArrowRight') next = (index + 1) % tabs.length
    else if (e.key === 'ArrowLeft') next = (index - 1 + tabs.length) % tabs.length
    else if (e.key === 'Home') next = 0
    else if (e.key === 'End') next = tabs.length - 1

    if (next !== null) {
      e.preventDefault()
      onChange(tabs[next].key)
      document.getElementById(`tab-${tabs[next].key}`)?.focus()
    }
  }

  return (
    <div
      role="tablist"
      aria-label="Profile sections"
      className="flex gap-1 overflow-x-auto rounded-full bg-white p-1 shadow-sm"
    >
      {tabs.map((t, i) => (
        <button
          key={t.key}
          id={`tab-${t.key}`}
          type="button"
          role="tab"
          aria-selected={active === t.key}
          aria-controls={`panel-${t.key}`}
          tabIndex={active === t.key ? 0 : -1}
          onClick={() => onChange(t.key)}
          onKeyDown={(e) => onKeyDown(e, i)}
          className={`shrink-0 whitespace-nowrap rounded-full px-4 py-2 text-sm font-medium transition ${
            active === t.key ? 'bg-ocean text-white' : 'text-ink hover:text-lagoon'
          }`}
        >
          {t.label}
        </button>
      ))}
    </div>
  )
}