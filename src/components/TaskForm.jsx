import { useState } from 'react'

function validateTitle(value) {
  const trimmed = value.trim()
  if (!trimmed) return 'Title is required.'
  if (trimmed.length < 3) return 'Title must be at least 3 characters.'
  return ''
}

export default function TaskForm({ task, onSave, onCancel }) {
  const [title, setTitle] = useState(task?.title ?? '')
  const [priority, setPriority] = useState(task?.priority ?? 'medium')
  const [dueDate, setDueDate] = useState(task?.dueDate ?? '')
  const [submitted, setSubmitted] = useState(false)

  const error = submitted ? validateTitle(title) : ''

  function handleSubmit(e) {
    e.preventDefault()
    setSubmitted(true)
    if (validateTitle(title)) return
    onSave({ title: title.trim(), priority, dueDate })
    setTitle('')
    setPriority('medium')
    setDueDate('')
    setSubmitted(false)
  }

  return (
    <form className="card card-body shadow-sm" onSubmit={handleSubmit} noValidate>
      <div className="row g-3">
        <div className="col-12">
          <label className="form-label" htmlFor="title">Title</label>
          <input
            id="title"
            className={`form-control${error ? ' is-invalid' : ''}`}
            aria-invalid={!!error}
            aria-describedby={error ? 'titleError' : undefined}
            autoFocus={!!task}
            placeholder="What needs to be done?"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
          {error && <div id="titleError" className="invalid-feedback">{error}</div>}
        </div>
        <div className="col-12 col-md-6">
          <label className="form-label" htmlFor="priority">Priority</label>
          <select
            id="priority"
            className="form-select"
            value={priority}
            onChange={(e) => setPriority(e.target.value)}
          >
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </select>
        </div>
        <div className="col-12 col-md-6">
          <label className="form-label" htmlFor="dueDate">Due date</label>
          <input
            id="dueDate"
            type="date"
            className="form-control"
            value={dueDate}
            onChange={(e) => setDueDate(e.target.value)}
          />
        </div>
        <div className="col-12 d-grid d-md-flex justify-content-md-end gap-2">
          {task && (
            <button type="button" className="btn btn-outline-secondary" onClick={onCancel}>
              Cancel
            </button>
          )}
          <button type="submit" className="btn btn-primary">
            {task ? 'Save changes' : 'Add task'}
          </button>
        </div>
      </div>
    </form>
  )
}
