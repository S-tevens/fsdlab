# Experiment 6 - Project Management Task CRUD API

**Course outcome:** 22CDL71.2 | **Tech:** Node.js, Express, MongoDB, Mongoose, REST CRUD

## Prerequisites
- Node.js LTS, MongoDB running locally (or Atlas URI), Postman

## Run
1. Start MongoDB.
2. ```powershell
   cd 06-project-task-api
   Copy-Item .env.example .env        # macOS/Linux: cp .env.example .env
   npm install
   npm start
   ```
   Update `MONGO_URI` in `.env` if needed. The API listens on port 3000.
3. In Postman use base URL `http://localhost:3000/api/tasks`. First `GET` (initially an empty array), then `POST` a task, copy the returned `_id`, `PUT` to change status, then `DELETE`.

| Method | Endpoint | JSON body / action |
|---|---|---|
| GET | `/api/tasks` | Read all tasks |
| POST | `/api/tasks` | `{"title":"Lab work","description":"Finish API","status":"Pending"}` |
| PUT | `/api/tasks/:id` | `{"status":"In Progress"}` or `{"status":"Completed"}` |
| DELETE | `/api/tasks/:id` | Deletes the task with the given MongoDB ID |

Status is restricted to `Pending`, `In Progress` or `Completed` (default `Pending`).
