import { useState } from 'react'
import TaskForm from './components/TaskForm.jsx'

export default function App() {
  const [tasks, setTasks] = useState([])

  function addTask(task) {
    setTasks([...tasks, { ...task, id: Date.now(), completed: false }])
  }

  return (
    <main className="container py-4">
      <div className="row justify-content-center">
        <div className="col-12 col-md-10 col-lg-8 col-xl-6">
          <h1 className="text-center mb-4">Task Manager</h1>
          <TaskForm onAdd={addTask} />
          <p className="text-center text-body-secondary mt-4">Tasks created: {tasks.length}</p>
        </div>
      </div>
    </main>
  )
}
