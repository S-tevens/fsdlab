# Experiment 11 - MEAN Stack Task Manager

**Course outcome:** 22CDL71.4 | **Tech:** MongoDB, Express.js, Angular, Node.js, REST API, HttpClient, CRUD

## Prerequisites
- Node.js LTS, MongoDB running locally (or Atlas URI), Angular CLI: `npm install -g @angular/cli`

## Run
Keep both terminals running. Start MongoDB first, then the API, then the Angular client.

**Terminal 1 - API server**
```powershell
cd 11-mean-task-manager\server
Copy-Item .env.example .env        # macOS/Linux: cp .env.example .env
npm install
npm start
```
The API runs on http://localhost:5000.

**Terminal 2 - Angular client** (from `11-mean-task-manager`)
```powershell
cd 11-mean-task-manager
ng new mean-client --standalone --style=css --skip-tests
Copy-Item .\client\src\app\* .\mean-client\src\app\ -Recurse -Force
cd mean-client
ng serve -o
```
Be sure `app.config.ts` is replaced (it provides `HttpClient`). Open http://localhost:4200, add tasks, change status, delete them. The UI calls the Express API which stores data in MongoDB.

If the UI says it cannot connect, confirm MongoDB and the Node API are running on port 5000.
