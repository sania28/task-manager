# Week 7 – MERN Integration

## Goal
Connect a React frontend to the Express + MongoDB JWT authentication API created in Week 6.

## Current scope
- React 18 + Vite frontend scaffold
- Login form connected to `POST /api/auth/login`
- Signup form connected to `POST /api/auth/signup`
- JWT saved in browser localStorage
- Protected session check through `GET /api/auth/me`
- Logout clears the local token

## Project layout
```
week-7-mern-integration/
├── README.md
└── frontend/
    ├── src/
    │   ├── App.jsx
    │   ├── App.css
    │   └── main.jsx
    ├── .env.example
    ├── index.html
    ├── package.json
    └── vite.config.js
```

## Run the frontend in Codespaces
1. Start the Week 6 API in its terminal:
   ```bash
   cd /workspaces/task-manager/week-6-jwt-auth
   npm run dev
   ```
2. Open a second terminal and enter:
   ```bash
   cd /workspaces/task-manager/week-7-mern-integration/frontend
   npm install
   cp .env.example .env
   ```
3. Set `VITE_API_BASE_URL` in `.env` to the forwarded HTTPS URL for port 5002. Do not add a trailing slash.
4. Start Vite:
   ```bash
   npm run dev
   ```
5. Make port 5173 public if prompted, then open its forwarded URL.

## API routes used
- `POST /api/auth/signup`
- `POST /api/auth/login`
- `GET /api/auth/me` with `Authorization: Bearer <token>`

The Week 6 backend uses `/signup` (not `/register`).

## Next
Week 8 will add authenticated task CRUD endpoints and connect the task dashboard to them.
