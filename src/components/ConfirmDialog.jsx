export default function ConfirmDialog({ open, title, message, confirmLabel = 'Confirm', onConfirm, onCancel }) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-ink/40 px-4">
      <div className="w-full max-w-sm rounded-lg bg-panel p-6 shadow-xl">
        <h3 className="font-display text-lg text-ink">{title}</h3>
        <p className="mt-2 text-sm text-muted">{message}</p>
        <div className="mt-6 flex justify-end gap-3">
          <button onClick={onCancel} className="rounded-md px-4 py-2 text-sm font-medium text-muted hover:text-ink">
            Cancel
          </button>
          <button
            onClick={onConfirm}
            className="rounded-md bg-high px-4 py-2 text-sm font-medium text-white hover:bg-high/90"
          >
            {confirmLabel}
          </button>
        </div>
      </div>
    </div>
  );
}
