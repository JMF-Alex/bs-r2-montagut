const options = [
  { value: 'all', label: 'All' },
  { value: 'pending', label: 'Pending' },
  { value: 'completed', label: 'Completed' },
]

export default function Filters({ filter, onChange, pendingCount }) {
  return (
    <div className="d-flex flex-column flex-sm-row justify-content-between align-items-sm-center gap-2 mt-4">
      <span className="text-body-secondary text-center" aria-live="polite">
        {pendingCount} pending {pendingCount === 1 ? 'task' : 'tasks'}
      </span>
      <div className="btn-group" role="group" aria-label="Filter tasks">
        {options.map(({ value, label }) => (
          <button
            key={value}
            type="button"
            className={`btn btn-outline-primary${filter === value ? ' active' : ''}`}
            aria-pressed={filter === value}
            onClick={() => onChange(value)}
          >
            {label}
          </button>
        ))}
      </div>
    </div>
  )
}
