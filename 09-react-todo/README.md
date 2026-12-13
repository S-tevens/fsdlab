# Experiment 9 - React To-do List (State and Props)

**Course outcome:** 22CDL71.3 | **Tech:** React, Vite, `useState`, function components, props, event handling

## Prerequisites
- Node.js LTS

## Run
```powershell
cd 09-react-todo
npm install
npm run dev
```
Open the URL printed by Vite (usually http://localhost:5173).

Enter a task and click **Add**, tick the checkbox to mark it complete, click **Delete** to remove it. `TaskForm` and `TaskList` receive data/functions through props; `App` stores the array in `useState`. Data resets on browser refresh.
