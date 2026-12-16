# Task Manager (BS-R2)

A task manager built with React and Bootstrap 5. Tasks are stored in the browser with `localStorage`, so no backend is needed.

## Features

- Add tasks with a title, a priority (low, medium, high) and an optional due date
- Title validation (required, at least 3 characters)
- Color-coded priority badges
- Mark tasks as completed
- Delete tasks with a confirmation modal
- Filter by all, pending or completed
- Pending tasks counter
- Persistence after reloading the page
- Extras: edit existing tasks, sort by due date or priority
- Responsive layout for mobile, tablet and desktop

## Tech stack

- React 19
- Bootstrap 5.3
- Vite 8
- Oxlint

## Installation and usage

Requires Node.js LTS. With npm:

```bash
npm install
npm run dev
```

Or with pnpm (the lockfile in this repository is from pnpm):

```bash
pnpm install
pnpm dev
```

Then open http://localhost:5173.

Other scripts: `build` (production build), `preview` (serve the build) and `lint`.

## Component structure

```
src/
├── main.jsx                  Entry point, imports Bootstrap and mounts App
├── App.jsx                   Owns the state and the logic to modify it
└── components/
    ├── TaskForm.jsx          Controlled form to create or edit a task, with validation
    ├── Filters.jsx           Filter buttons and pending tasks counter
    ├── SortSelect.jsx        Sorting selector
    ├── TaskList.jsx          Renders the list of tasks or an empty message
    ├── TaskItem.jsx          A single task: checkbox, badge, edit and delete buttons
    └── DeleteModal.jsx       Delete confirmation modal
```

### State management

The state is lifted up to `App`, the common parent of all components. Data flows down through props and changes go up through callbacks.

| State | Purpose |
|---|---|
| `tasks` | All tasks, saved to `localStorage` with `useEffect` |
| `filter` | Selected filter |
| `sortBy` | Selected sorting option |
| `taskToEdit` | Task being edited, or `null` |
| `taskToDelete` | Task waiting for delete confirmation, or `null` (modal closed) |

The visible tasks and the pending counter are derived from this state on each render, so they are not stored.

`TaskForm` keeps its own local state for the input values, since no other component needs them.

## Use of AI

This project has been made with the assistance of Claude (by Anthropic).