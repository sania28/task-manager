# Week 6 - bcrypt and JWT Authentication

## Features

- User signup with input validation
- Password hashing with bcrypt (10 salt rounds)
- Login with bcrypt password comparison
- JWT generation after signup/login
- Protected profile endpoint using Bearer token
- MongoDB persistence with Mongoose

## Setup in Codespaces

1. Open this folder:
   `cd /workspaces/task-manager/week-6-jwt-auth`
2. Install packages: `npm install`
3. Copy `.env.example` to `.env`.
4. Set your MongoDB Atlas connection string in `MONGO_URI`. This module uses the existing `taskmanager` database and a separate `users` collection.
5. Set `JWT_SECRET` to a long random secret (at least 32 characters). Keep `.env` private and never commit it.
6. Start: `npm run dev`

The API uses port 5002 by default so it does not conflict with Week 5 (5001).

## Endpoints

| Method | Endpoint | Purpose |
| --- | --- | --- |
| GET | / | API health check |
| POST | /api/auth/signup | Create account and return JWT |
| POST | /api/auth/login | Verify credentials and return JWT |
| GET | /api/auth/me | Protected current-user profile |

### Signup body

```json
{
  "name": "Test User",
  "email": "test@example.com",
  "password": "StrongPass123"
}
```

### Login body

```json
{
  "email": "test@example.com",
  "password": "StrongPass123"
}
```

For the protected profile request, send this header:

```
Authorization: Bearer YOUR_JWT_TOKEN
```

Passwords are never returned by the API. The stored password is a bcrypt hash. Do not share JWT tokens, passwords, MongoDB URLs, or the contents of `.env`.
