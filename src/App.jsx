import { useState } from 'react'
import DeleteModal from './components/DeleteModal.jsx'
import Filters from './components/Filters.jsx'
import TaskForm from './components/TaskForm.jsx'
import TaskList from './components/TaskList.jsx'

export default function App() {
  const [tasks, setTasks] = useState([])
  const [taskToDelete, setTaskToDelete] = useState(null)
  const [filter, setFilter] = useState('all')

  const pendingCount = tasks.filter((task) => !task.completed).length
  const visibleTasks = tasks.filter((task) =>
    filter === 'all' || task.completed === (filter === 'completed')
  )

  function addTask(task) {
    setTasks([...tasks, { ...task, id: Date.now(), completed: false }])
  }

  function toggleTask(id) {
    setTasks(tasks.map((task) =>
      task.id === id ? { ...task, completed: !task.completed } : task
    ))
  }

  function deleteTask() {
    setTasks(tasks.filter((task) => task.id !== taskToDelete.id))
    setTaskToDelete(null)
  }

  return (
    <main className="container py-4">
      <div className="row justify-content-center">
        <div className="col-12 col-md-10 col-lg-8 col-xl-6">
          <h1 className="text-center mb-4">Task Manager</h1>
          <TaskForm onAdd={addTask} />
          <Filters filter={filter} onChange={setFilter} pendingCount={pendingCount} />
          <TaskList tasks={visibleTasks} onToggle={toggleTask} onDelete={setTaskToDelete} />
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
