export default function SortSelect({ value, onChange }) {
  return (
    <div className="d-flex align-items-center justify-content-sm-end gap-2 mt-2">
      <label className="form-label text-body-secondary text-nowrap m-0" htmlFor="sortBy">
        Sort by
      </label>
      <select
        id="sortBy"
        className="form-select form-select-sm w-auto flex-grow-1 flex-sm-grow-0"
        value={value}
        onChange={(e) => onChange(e.target.value)}
      >
        <option value="created">Date added</option>
        <option value="dueDate">Due date</option>
        <option value="priority">Priority</option>
      </select>
    </div>
  )
}
