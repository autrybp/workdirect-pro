// Labelled input / textarea / select with an accessible error message.
export default function FormField({ id, label, error, as = "input", children, className = "", ...props }) {
  const Tag = as;
  return (
    <div className={className}>
      <label className="label" htmlFor={id}>{label}</label>
      <Tag
        id={id}
        className={`input ${as === "textarea" ? "min-h-28 resize-y" : ""}`}
        aria-invalid={!!error}
        aria-describedby={error ? `${id}-err` : undefined}
        {...props}
      >
        {children}
      </Tag>
      {error && <p id={`${id}-err`} className="mt-1 text-xs font-medium text-coral">{error}</p>}
    </div>
  );
}
