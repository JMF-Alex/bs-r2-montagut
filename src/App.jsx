import TaskForm from './components/TaskForm.jsx'

export default function App() {
  return (
    <main className="container py-4">
      <div className="row justify-content-center">
        <div className="col-12 col-md-10 col-lg-8 col-xl-6">
          <h1 className="text-center mb-4">Task Manager</h1>
          <TaskForm />
        </div>
      </div>
    </main>
  )
}
