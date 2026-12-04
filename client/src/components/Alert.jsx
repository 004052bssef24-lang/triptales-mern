export default function Alert({ type = 'success', message, onClose }) {
  if (!message) return null

  return (
    <div

    // This is alert component that displays a message to the user. It can be of type 'success', 'error', or 'info'. The message is displayed in a div with appropriate ARIA roles for accessibility. If an onClose function is provided, a close button is rendered to allow the user to dismiss the alert.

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
