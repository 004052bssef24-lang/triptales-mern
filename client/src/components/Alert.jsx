export default function Alert({ type = 'success', message, onClose }) {
  if (!message) return null

  return (
    <div
      className={`alert alert--${type}`}
      role={type === 'error' ? 'alert' : 'status'}
      aria-live={type === 'error' ? 'assertive' : 'polite'}
    >
      <span>{message}</span>
      {onClose && (
        <button
          className="alert__close"
          type="button"
          onClick={onClose}
          aria-label="Dismiss message"
        >
          ×
        </button>
      )}
    </div>
  )
}
