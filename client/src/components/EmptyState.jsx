export default function EmptyState({
  title = 'No items yet',
  description,
  actionLabel,
  onAction,
}) {
  return (
    <section className="empty-state" aria-label={title}>
      <h2>{title}</h2>
      {description && <p>{description}</p>}
      {actionLabel && onAction && (
        <button className="btn btn--primary" type="button" onClick={onAction}>
          {actionLabel}
        </button>
      )}
    </section>
  )
}
