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

## API testing (Postman Web)

The API was tested using Postman Web through the GitHub Codespaces forwarded port URL.

| Test | Expected result | Actual result |
| --- | --- | --- |
| GET /api/tasks | 200 with task list | 200; returned 2 seeded tasks |
| POST /api/tasks with valid body | 201 with created task | 201; created task ID 3 |
| GET /api/tasks/3 | 200 with created task | 200; returned created task |
| PUT /api/tasks/3 | 200 with updated task | 200; fields updated successfully |
| DELETE /api/tasks/3 | 200 with success response | 200; task deleted |
| GET /api/tasks/3 after deletion | 404 | 404; task not found |
| GET /api/tasks/9999 | 404 | 404; task not found |
| POST /api/tasks with empty body | 400 | 400; non-empty title validation worked |

All 8 reported checks passed. The test task (ID 3) was deleted after testing, so the two seeded tasks were left unchanged. Responses used `application/json`.

Not covered in this test run: PUT/DELETE for a non-existent ID and PUT with invalid data.

## Important note

This Week 3 practice version stores tasks in memory. Data resets when the server restarts. MongoDB persistence will be added in the later database module; do not treat this as the final production backend.

## Testing checklist

- [x] GET all tasks
- [x] GET an existing task
- [x] GET a missing task (expect 404)
- [x] POST a valid task (expect 201)
- [x] POST without a title (expect 400)
- [x] PUT an existing task
- [x] DELETE an existing task
- [ ] DELETE a missing task (expect 404)
- [ ] PUT with invalid data
