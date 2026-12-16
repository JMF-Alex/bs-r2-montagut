import TaskItem from './TaskItem.jsx'

export default function TaskList({ tasks, onToggle, onEdit, onDelete }) {
  if (tasks.length === 0) {
    return <p className="text-center text-body-secondary mt-4">No tasks to show.</p>
  }

  return (
    <ul className="list-group shadow-sm mt-4">
      {tasks.map((task) => (
        <TaskItem key={task.id} task={task} onToggle={onToggle} onEdit={onEdit} onDelete={onDelete} />
      ))}
    </ul>
  )
}
