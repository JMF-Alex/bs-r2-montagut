import { useEffect, useState } from 'react'
import DeleteModal from './components/DeleteModal.jsx'
import Filters from './components/Filters.jsx'
import SortSelect from './components/SortSelect.jsx'
import TaskForm from './components/TaskForm.jsx'
import TaskList from './components/TaskList.jsx'

const STORAGE_KEY = 'tasks'

const priorityOrder = { high: 0, medium: 1, low: 2 }

const comparators = {
  created: () => 0,
  dueDate: (a, b) => (a.dueDate || '9999').localeCompare(b.dueDate || '9999'),
  priority: (a, b) => priorityOrder[a.priority] - priorityOrder[b.priority],
}

function loadTasks() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY))
    if (!Array.isArray(saved)) return []
    return saved.filter((task) =>
      typeof task?.title === 'string' && ['low', 'medium', 'high'].includes(task.priority)
    )
  } catch {
    return []
  }
}

export default function App() {
  const [tasks, setTasks] = useState(loadTasks)
  const [taskToDelete, setTaskToDelete] = useState(null)
  const [filter, setFilter] = useState('all')
  const [sortBy, setSortBy] = useState('created')
  const [taskToEdit, setTaskToEdit] = useState(null)

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks))
    } catch (error) {
      console.error('Could not save tasks:', error)
    }
  }, [tasks])

  const pendingCount = tasks.filter((task) => !task.completed).length
  const visibleTasks = tasks.filter((task) =>
    filter === 'all' || task.completed === (filter === 'completed')
  ).sort(comparators[sortBy])

  function addTask(task) {
    setTasks([...tasks, { ...task, id: Date.now(), completed: false }])
  }

  function toggleTask(id) {
    setTasks(tasks.map((task) =>
      task.id === id ? { ...task, completed: !task.completed } : task
    ))
  }

  function editTask(changes) {
    setTasks(tasks.map((task) =>
      task.id === taskToEdit.id ? { ...task, ...changes } : task
    ))
    setTaskToEdit(null)
  }

  function deleteTask() {
    if (taskToEdit?.id === taskToDelete.id) setTaskToEdit(null)
    setTasks(tasks.filter((task) => task.id !== taskToDelete.id))
    setTaskToDelete(null)
  }

  return (
    <main className="container py-4">
      <div className="row justify-content-center">
        <div className="col-12 col-md-10 col-lg-8 col-xl-6">
          <h1 className="text-center mb-4">Task Manager</h1>
          <TaskForm
            key={taskToEdit?.id ?? 'new'}
            task={taskToEdit}
            onSave={taskToEdit ? editTask : addTask}
            onCancel={() => setTaskToEdit(null)}
          />
          <Filters filter={filter} onChange={setFilter} pendingCount={pendingCount} />
          <SortSelect value={sortBy} onChange={setSortBy} />
          <TaskList tasks={visibleTasks} onToggle={toggleTask} onEdit={setTaskToEdit} onDelete={setTaskToDelete} />
        </div>
      </div>
      {taskToDelete && (
        <DeleteModal
          task={taskToDelete}
          onConfirm={deleteTask}
          onCancel={() => setTaskToDelete(null)}
        />
      )}
    </main>
  )
}
