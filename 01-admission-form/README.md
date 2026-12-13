# Experiment 1 - Student Admission Form (HTML, CSS, JavaScript DOM, Git)

**Course outcome:** 22CDL71.1 | **Tech:** HTML, CSS, JavaScript DOM, form validation, Git

## Prerequisites
- A browser, VS Code (optional: *Live Server* extension), Git

## Run
1. Open this folder (`01-admission-form`) in VS Code.
2. Open `index.html` directly in a browser, or right-click it > **Open with Live Server**.
3. Enter a name, a valid email, select a course, tick the terms checkbox and click **Submit**. A success message appears.
4. Test validation: leave fields empty, enter an invalid email, or leave the checkbox unticked. The matching error text appears.

## Git commands (version control part of the experiment)
Run inside this folder in a **new** repository of your own. Replace the remote URL with your own GitHub repository.
```powershell
git init
git add .
git commit -m "Create student admission form"
git branch -M main
git remote add origin https://github.com/USERNAME/REPOSITORY.git
git push -u origin main
```

## Concepts shown (in `script.js`)
DOM selection, event handling, `preventDefault()`, validation and `textContent` updates.
