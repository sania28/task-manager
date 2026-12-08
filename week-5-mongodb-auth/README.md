# Week 5 – MongoDB & Mongoose

MongoDB integration and CRUD API for the Next Gen Software Hub MERN internship.

## Features
- Express connection to MongoDB using Mongoose
- Task schema with title, description, completed, and timestamps
- Create, read, update, and delete task endpoints
- Validation and appropriate HTTP status codes

## Setup
1. Open this folder in GitHub Codespaces.
2. Run `npm install`.
3. Copy `.env.example` to `.env`.
4. Add your MongoDB Atlas connection string to `MONGO_URI` in the local `.env`. Use database name `internship_task_manager`.
5. Run `npm run dev`.

Never commit the real `.env` file or share your database password.

## API endpoints
| Method | Endpoint | Purpose |
| --- | --- | --- |
| GET | `/api/tasks` | Get all tasks |
| GET | `/api/tasks/:id` | Get one task |
| POST | `/api/tasks` | Create a task |
| PUT | `/api/tasks/:id` | Update a task |
| DELETE | `/api/tasks/:id` | Delete a task |

Example JSON body:
```json
{ "title": "Learn MongoDB", "description": "Practice Mongoose CRUD", "completed": false }
```

Week 6 authentication (bcrypt and JWT) will be added after Week 5 database CRUD is verified.
