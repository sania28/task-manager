# Week 3 – Node.js & Express Task Manager API

A small REST API created for the Next Gen Software Hub MERN Stack internship practice.

## What this covers

- Node.js and npm project setup
- Express server
- REST API routes
- CRUD operations (Create, Read, Update, Delete)
- JSON request/response handling
- Basic input validation and HTTP error responses

## Run locally or in GitHub Codespaces

1. Open this folder in the terminal:

   `cd week-3-express-api`

2. Install dependencies:

   `npm install`

3. Start the development server:

   `npm run dev`

   Or run without auto-restart:

   `npm start`

4. Open `http://localhost:5000`. In Codespaces, use the forwarded port 5000 link.

## API endpoints

| Method | Endpoint | Purpose |
| --- | --- | --- |
| GET | /api/tasks | Get all tasks |
| GET | /api/tasks/:id | Get one task |
| POST | /api/tasks | Create a task |
| PUT | /api/tasks/:id | Update a task |
| DELETE | /api/tasks/:id | Delete a task |

## Example request body

For `POST /api/tasks`:

```json
{
  "title": "Complete Week 3",
  "description": "Test Express CRUD endpoints"
}
```

For `PUT /api/tasks/1`:

```json
{
  "completed": true
}
```

## Important note

This Week 3 practice version stores tasks in memory. Data resets when the server restarts. MongoDB persistence will be added in the later database module; do not treat this as the final production backend.

## Testing checklist

- [ ] GET all tasks
- [ ] GET an existing task
- [ ] GET a missing task (expect 404)
- [ ] POST a valid task (expect 201)
- [ ] POST without a title (expect 400)
- [ ] PUT an existing task
- [ ] DELETE an existing task
- [ ] DELETE a missing task (expect 404)
