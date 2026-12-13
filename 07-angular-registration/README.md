# Experiment 7 - Angular Student Registration Form (Template-driven and Reactive)

**Course outcome:** 22CDL71.3 | **Tech:** Angular standalone component, FormsModule, ReactiveFormsModule, `ngModel`, `FormGroup`, Validators

This folder contains only the `src/app` files. You generate the Angular project with the CLI and copy them in.

## Prerequisites
- Node.js LTS, then install the Angular CLI once:
  ```powershell
  npm install -g @angular/cli
  ```

## Run (from this folder, `07-angular-registration`)
1. Create the project (if asked about SSR choose **No**):
   ```powershell
   ng new student-registration --standalone --style=css --skip-tests
   ```
2. Copy the supplied files over the generated ones (`app.component.ts/.html/.css`):
   ```powershell
   Copy-Item .\src\app\* .\student-registration\src\app\ -Recurse -Force
   ```
3. Start the app:
   ```powershell
   cd student-registration
   ng serve -o
   ```
   The browser opens http://localhost:4200.
4. Test both forms: the first uses template-driven validation, the second uses `FormGroup` + `Validators`. Valid names are added to the list.

> If your Angular version generated `app.ts` instead of `app.component.ts` (Angular 20+), create the project with a CLI that generates the classic names, e.g. `npx -p @angular/cli@19 ng new ...`.
