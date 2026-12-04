// A labelled field with its error message right below it.
// as: "input" (default) | "textarea" | "select"
export default function FormField({ label, name, as = 'input', error, children, hint, ...rest }) {
  const id = `field-${name}`;
  const Tag = as;
  return (
    <div className={`field ${error ? 'has-error' : ''}`}>
      <label htmlFor={id}>{label}</label>
      <Tag id={id} name={name} aria-invalid={!!error} aria-describedby={error ? `${id}-err` : undefined} {...rest}>
        {children}
      </Tag>
      {hint && !error && <small className="muted">{hint}</small>}
      {error && (
        <small id={`${id}-err`} className="field-error">
          {error}
        </small>
      )}
    </div>
  );
}
