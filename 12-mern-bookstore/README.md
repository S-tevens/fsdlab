# Experiment 12 - MERN Stack Online Book Store

**Course outcome:** 22CDL71.4 | **Tech:** MongoDB, Express.js, React, Node.js, REST API, Vite, CRUD

## Prerequisites
- Node.js LTS, MongoDB running locally (or Atlas URI)

## Run
Keep MongoDB and both processes running.

**Terminal 1 - API server**
```powershell
cd 12-mern-bookstore\server
Copy-Item .env.example .env        # macOS/Linux: cp .env.example .env
npm install
npm start
```
The API listens on http://localhost:5000.

**Terminal 2 - React client**
```powershell
cd 12-mern-bookstore\client
npm install
npm run dev
```
Open the Vite URL (usually http://localhost:5173). Enter title, author, ISBN and price to add a book. Click **Edit** to load a book into the form and save changes; click **Delete** to remove one.

ISBN must be unique; the server validates required fields and a non-negative price.
