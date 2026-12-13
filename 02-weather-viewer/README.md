# Experiment 2 - Weather Info Viewer (Fetch API and Promises)

**Course outcome:** 22CDL71.1 | **Tech:** HTML, CSS, JavaScript, Fetch API, Promise `then/catch`, OpenWeatherMap, Git

## Prerequisites
- Free OpenWeatherMap account and API key (https://openweathermap.org/api > *Current Weather Data*)
- VS Code with the *Live Server* extension (the page must be served by a local web server, not opened by double-click)

## Run
1. Create an OpenWeatherMap account and copy your API key (new keys can take a little while to activate).
2. Open `script.js` and replace `YOUR_OPENWEATHERMAP_API_KEY` with your key (keep the quotes). **Do not commit your real key to a public repo.**
3. In VS Code open this folder, right-click `index.html` > **Open with Live Server**.
4. Enter a city (e.g. `Bengaluru`) and click **Get Weather**. City, temperature (°C), humidity and description are shown.
5. On an authorization error, check the key is copied correctly and active.

Alternative without VS Code (Python installed):
```powershell
python -m http.server 5500
# open http://localhost:5500
```

## Git commands
Run in a new repository of your own; replace the remote URL.
```powershell
git init
git add .
git commit -m "Build weather viewer with Fetch API"
git branch -M main
git remote add origin https://github.com/USERNAME/REPOSITORY.git
git push -u origin main
```

> A key placed in browser JavaScript is visible to users; use a backend proxy in production.
