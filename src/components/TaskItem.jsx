const priorities = {
  low: { label: 'Low', badge: 'text-bg-success' },
  medium: { label: 'Medium', badge: 'text-bg-warning' },
  high: { label: 'High', badge: 'text-bg-danger' },
}

export default function TaskItem({ task, onToggle, onEdit, onDelete }) {
  const { label, badge } = priorities[task.priority]

  return (
    <li className="list-group-item d-flex flex-column flex-sm-row align-items-sm-center gap-2">
      <label className="d-flex align-items-center gap-3 flex-grow-1 text-break">
        <input
          type="checkbox"
          className="form-check-input flex-shrink-0 m-0"
          checked={task.completed}
          onChange={() => onToggle(task.id)}
        />
        <span className={task.completed ? 'text-decoration-line-through text-body-secondary' : ''}>
          <span className="d-block">{task.title}</span>
          {task.dueDate && (
            <small className="d-block text-body-secondary">Due: {task.dueDate}</small>
          )}
        </span>
      </label>
      <div className="d-flex align-items-center gap-2">
        <span className={`badge ${badge} me-auto`}>{label}</span>
        <button
          type="button"
          className="btn btn-sm btn-outline-secondary"
          aria-label={`Edit ${task.title}`}
          onClick={() => onEdit(task)}
        >
          Edit
        </button>
        <button
          type="button"
          className="btn btn-sm btn-outline-danger"
          aria-label={`Delete ${task.title}`}
          onClick={() => onDelete(task)}
        >
          Delete
        </button>
      </div>
    </li>
  )
}
