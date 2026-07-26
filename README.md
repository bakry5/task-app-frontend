# Task Manager - Frontend

React frontend for the task management app. Built with Vite, React, Tailwind CSS, Formik, and Yup.

## Prerequisites

- Node.js 18+
- The backend API running (see the backend repo's README)

## Setup

```
npm install
cp .env.example .env
```

Fill in `.env`:

- `VITE_API_URL` - base URL of the backend API, e.g. `http://localhost:8000/api/v1`

Run in development:

```
npm run dev
```

Build for production:

```
npm run build
```

## Project structure

```
src/
  api/          axios instance and request functions (auth, tasks)
  components/   reusable UI pieces (navbar, task card, filters, modal, dialogs)
  context/      auth context (current user, login/logout state)
  pages/        route-level screens (Login, Register, Dashboard)
  utils/        Yup validation schemas, formatting helpers
```

Routing is handled with `react-router-dom`. `ProtectedRoute` redirects to `/login` if there's no signed-in user.

## Authentication

The backend issues an httpOnly cookie on login/signup, so the frontend never touches the token directly. Axios is configured with `withCredentials: true` so the cookie is sent automatically on every request. The signed-in user's name/email is cached in `localStorage` only to render the UI (e.g. the navbar) and to know whether to show protected routes on load; it is not used for authentication itself. If a request comes back `401`, the app clears that cache and redirects to `/login`.

## Features implemented

- Register / login / logout
- Create, edit, delete tasks
- Search tasks by title (debounced)
- Filter tasks by status and priority
- Loading, error, empty-state, and validation feedback
- Responsive layout (mobile up to desktop)

## Known limitations / not implemented yet

- No pagination in the UI (the backend supports it, but the task list is loaded in full)
- No drag-and-drop between statuses
- No automated tests

## AI tools disclosure

AI tools (e.g. Claude) were used to help write clear and consistent commit messages, and to help draft this README. All code, architecture decisions, and implementation were written and reviewed manually.
