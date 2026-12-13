# 22CDL71 - Full Stack Development Lab

12 experiments (Part A + Part B). Each folder has its own `README.md` with the full steps from setup to running, plus the source code.

## Experiments
| # | Folder | Topic | Needs |
|---|---|---|---|
| 1 | [01-admission-form](01-admission-form) | Student admission form (DOM, validation, Git) | Browser |
| 2 | [02-weather-viewer](02-weather-viewer) | Weather viewer (Fetch API, Promises) | OpenWeatherMap key, Live Server |
| 3 | [03-responsive-portfolio](03-responsive-portfolio) | Responsive portfolio (Bootstrap) | Browser |
| 4 | [04-product-api](04-product-api) | Node `http` server + Express REST API | Node, Postman |
| 5 | [05-contact-manager-jwt](05-contact-manager-jwt) | Contact manager with MongoDB + JWT | Node, MongoDB, Postman |
| 6 | [06-project-task-api](06-project-task-api) | Task CRUD API | Node, MongoDB, Postman |
| 7 | [07-angular-registration](07-angular-registration) | Angular template-driven + reactive forms | Node, Angular CLI |
| 8 | [08-angular-movie-reviews](08-angular-movie-reviews) | Angular routing, services, `@Input` | Node, Angular CLI |
| 9 | [09-react-todo](09-react-todo) | React to-do (state and props) | Node |
| 10 | [10-react-login-signup](10-react-login-signup) | React login/signup forms | Node |
| 11 | [11-mean-task-manager](11-mean-task-manager) | MEAN stack task manager | Node, MongoDB, Angular CLI |
| 12 | [12-mern-bookstore](12-mern-bookstore) | MERN stack book store | Node, MongoDB |

## Tools to install first
- **Node.js LTS + npm** - experiments 4-12 (`node -v`, `npm -v`)
- **Git** - experiments 1-2
- **MongoDB Community Server** (or an Atlas connection string) - experiments 5, 6, 11, 12
- **Angular CLI** - experiments 7, 8, 11: `npm install -g @angular/cli`
- **Postman** - experiments 4-6
- **VS Code + Live Server** - experiments 1-3 (Experiment 2 must be served by a local web server)

## Troubleshooting
- `npm` not recognized: install Node.js LTS, reopen the terminal, check `node -v` / `npm -v`.
- MongoDB connection error: start MongoDB Community Server or correct `MONGO_URI` in the experiment's `.env`.
- Port already in use: stop the other process or change `PORT` in `.env` / the server file.
- Weather API error: check the key in `script.js`, the city spelling, and that the key is active.
- Angular cannot resolve a module/component: make sure every file from `src/app` was copied, including `app.config.ts` and `app.routes.ts`.
- Postman returns 400: for POST/PUT choose **Body > raw > JSON** and send valid JSON.
- Frontend cannot reach backend: start MongoDB first, then the API, then the Angular/React frontend.

## Notes
`.env` files are never committed; copy `.env.example` to `.env`. The OpenWeatherMap key in Experiment 2 is a placeholder you must replace locally. Experiments 8 and 10 use frontend-only demo logins, not real authentication.
