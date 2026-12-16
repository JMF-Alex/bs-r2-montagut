import { useState } from 'react'
import TaskForm from './components/TaskForm.jsx'
import TaskList from './components/TaskList.jsx'

export default function App() {
  const [tasks, setTasks] = useState([])

  function addTask(task) {
    setTasks([...tasks, { ...task, id: Date.now(), completed: false }])
  }

  function toggleTask(id) {
    setTasks(tasks.map((task) =>
      task.id === id ? { ...task, completed: !task.completed } : task
    ))
  }

  return (
    <main className="container py-4">
      <div className="row justify-content-center">
        <div className="col-12 col-md-10 col-lg-8 col-xl-6">
          <h1 className="text-center mb-4">Task Manager</h1>
          <TaskForm onAdd={addTask} />
          <TaskList tasks={tasks} onToggle={toggleTask} />
        </div>
      </div>
    </main>
  )
}
