const priorities = {
  low: { label: 'Low', badge: 'text-bg-success' },
  medium: { label: 'Medium', badge: 'text-bg-warning' },
  high: { label: 'High', badge: 'text-bg-danger' },
}

export default function TaskItem({ task }) {
  const { label, badge } = priorities[task.priority]

  return (
    <li className="list-group-item d-flex justify-content-between align-items-center gap-2">
      <div className="text-break">
        <div>{task.title}</div>
        {task.dueDate && (
          <small className="text-body-secondary">Due: {task.dueDate}</small>
        )}
      </div>
      <span className={`badge ${badge}`}>{label}</span>
    </li>
  )
}
