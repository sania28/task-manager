# Week 7–8 — MERN Full-Stack Integration

The existing TaskFlow React interface is reused for this assignment. Do not start or deploy the standalone scaffold in this folder; it is retained only as the original Week 7 experiment.

## Active frontend
`task-manager/task-manager/frontend`

## Express + MongoDB backend
`week-6-jwt-auth`

The Week 6 Express API now includes:
- JWT signup, login, and protected profile endpoint
- Authenticated task list, create, update, and delete endpoints
- MongoDB task records scoped to the signed-in user

## API endpoints
- `POST /api/auth/signup`
- `POST /api/auth/login`
- `GET /api/auth/me`
- `GET /api/tasks`
- `POST /api/tasks`
- `GET /api/tasks/:id` is not implemented; use the task list for the current dashboard.
- `PUT /api/tasks/:id`
- `DELETE /api/tasks/:id`

All task endpoints require `Authorization: Bearer <token>`.

## Run in Codespaces
1. Start the Express API from `week-6-jwt-auth` on port 5002.
2. In the existing TaskFlow frontend directory, set `VITE_API_BASE_URL` to the forwarded HTTPS URL for port 5002 (no trailing slash).
3. Start the existing frontend from `task-manager/task-manager/frontend` on port 5173.

Keep these changes on `week-7-safe-integration` until login, task creation, editing, status changes, deletion, and user-to-user task isolation are tested. Do not merge into `main` or change the live Render environment before verification.
