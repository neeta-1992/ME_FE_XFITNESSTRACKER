export default function ConfirmDelete({ record, onCancel, onConfirm }) {
  if (!record) return null;

  return (
    <div className="modal-backdrop" onMouseDown={(event) => {
      if (event.target === event.currentTarget) onCancel();
    }}>
      <section className="confirm-modal" role="dialog" aria-modal="true" aria-labelledby="delete-title">
        <h2 id="delete-title">Delete health record?</h2>
        <p>This action cannot be undone. Are you sure you want to delete this record?</p>
        <div className="form-actions">
          <button className="button button-muted" type="button" onClick={onCancel}>Cancel</button>
          <button className="button button-danger" type="button" onClick={onConfirm}>Delete</button>
        </div>
      </section>
    </div>
  );
}
