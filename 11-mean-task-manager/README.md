# Experiment 11 - MEAN Task Manager

Start MongoDB, then run the API (terminal 1) and the Angular client (terminal 2); open http://localhost:4200.

Terminal 1:
```powershell
cd server
Copy-Item .env.example .env
npm install
npm start
```
Terminal 2 (from this folder):
```powershell
ng new mean-client --standalone --style=css --skip-tests
Copy-Item .\client\src\app\* .\mean-client\src\app\ -Recurse -Force
cd mean-client
ng serve -o
```
