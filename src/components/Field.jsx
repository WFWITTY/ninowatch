export default function Field({ id, label, error, hint, as = 'input', children, ...props }) {
  const Tag = as
  const describedBy = error ? `${id}-error` : hint ? `${id}-hint` : undefined

  return (
    <div>
      <label htmlFor={id} className="text-sm font-medium text-ocean">
        {label}
      </label>
      <Tag
        id={id}
        aria-invalid={error ? 'true' : 'false'}
        aria-describedby={describedBy}
        className={`mt-1 w-full rounded-xl border bg-white px-3 py-3 text-sm ${
          error ? 'border-warning' : 'border-slate-300'
        }`}
        {...props}
      >
        {children}
      </Tag>
      {hint && !error && (
        <p id={`${id}-hint`} className="mt-1 text-xs">
          {hint}
        </p>
      )}
      {error && (
        <p id={`${id}-error`} role="alert" className="mt-1 text-sm text-warning">
          {error}
        </p>
      )}
    </div>
  )
}