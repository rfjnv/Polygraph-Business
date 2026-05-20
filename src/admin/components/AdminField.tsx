type AdminFieldProps = {
  label: string
  value: string
  onChange: (value: string) => void
  multiline?: boolean
  hint?: string
}

export function AdminField({ label, value, onChange, multiline, hint }: AdminFieldProps) {
  return (
    <label className="field-shell">
      <span>{label}</span>
      {multiline ? (
        <textarea rows={4} value={value} onChange={(e) => onChange(e.target.value)} />
      ) : (
        <input value={value} onChange={(e) => onChange(e.target.value)} />
      )}
      {hint ? <span className="text-xs normal-case tracking-normal text-muted">{hint}</span> : null}
    </label>
  )
}
