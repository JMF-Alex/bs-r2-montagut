export default function DeleteModal({ task, onConfirm, onCancel }) {
  return (
    <>
      <div
        className="modal d-block"
        role="dialog"
        aria-modal="true"
        aria-labelledby="deleteModalTitle"
        onClick={(e) => e.target === e.currentTarget && onCancel()}
        onKeyDown={(e) => e.key === 'Escape' && onCancel()}
        tabIndex={-1}
      >
        <div className="modal-dialog modal-dialog-centered">
          <div className="modal-content">
            <div className="modal-header">
              <h2 id="deleteModalTitle" className="modal-title fs-5">Delete task</h2>
              <button type="button" className="btn-close" aria-label="Close" onClick={onCancel} />
            </div>
            <div className="modal-body text-break">
              Are you sure you want to delete <strong>{task.title}</strong>? This cannot be undone.
            </div>
            <div className="modal-footer">
              <button type="button" className="btn btn-secondary" onClick={onCancel} autoFocus>
                Cancel
              </button>
              <button type="button" className="btn btn-danger" onClick={onConfirm}>
                Delete
              </button>
            </div>
          </div>
        </div>
      </div>
      <div className="modal-backdrop show" />
    </>
  )
}
