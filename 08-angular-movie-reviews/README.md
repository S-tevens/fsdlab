# Experiment 8 - Angular Movie Review System

**Course outcome:** 22CDL71.3 | **Tech:** Angular routing, `ngModel` two-way binding, services, form validation, `@Input` component communication

This folder contains only the `src/app` files. You generate the Angular project with the CLI and copy them in.

## Prerequisites
- Node.js LTS and Angular CLI: `npm install -g @angular/cli`

## Run (from this folder, `08-angular-movie-reviews`)
1. Create the project (if asked about SSR choose **No**):
   ```powershell
   ng new movie-reviews --standalone --routing --style=css --skip-tests
   ```
2. Copy all supplied files (including `app.config.ts` and `app.routes.ts`), replacing the generated ones:
   ```powershell
   Copy-Item .\src\app\* .\movie-reviews\src\app\ -Recurse -Force
   ```
3. Start the app:
   ```powershell
   cd movie-reviews
   ng serve -o
   ```
4. Open http://localhost:4200 (login page). Enter any valid email and a password of at least 4 characters, click **Login**; routing goes to `/home`.
5. Enter a movie name, a rating 1-5 and a review, then click **Add review**. `MovieService` stores reviews and `MovieCardComponent` displays them.

Lab demo only: login is not backed by a server and reviews live in memory (restart clears them). `@Input` passes each `Movie` from `HomeComponent` to the `movie-card` child.

> If your Angular version generated `app.ts` instead of `app.component.ts` (Angular 20+), use `npx -p @angular/cli@19 ng new ...` so the file names match.
