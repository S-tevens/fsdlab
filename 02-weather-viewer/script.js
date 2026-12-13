const API_KEY = 'YOUR_OPENWEATHERMAP_API_KEY';
const button = document.querySelector('#search');
const result = document.querySelector('#result');

button.addEventListener('click', () => {
  const city = document.querySelector('#city').value.trim();
  if (!city) {
    result.textContent = 'Enter a city name.';
    return;
  }
  if (API_KEY === 'YOUR_OPENWEATHERMAP_API_KEY') {
    result.textContent = 'Add your OpenWeatherMap API key in script.js.';
    return;
  }

  result.textContent = 'Loading...';
  const url = 'https://api.openweathermap.org/data/2.5/weather?q='
    + encodeURIComponent(city) + '&appid=' + API_KEY + '&units=metric';

  fetch(url)
    .then((response) => {
      if (!response.ok) throw new Error('City not found or API key invalid');
      return response.json();
    })
    .then((weather) => {
      result.textContent = `${weather.name}: ${weather.main.temp} °C | `
        + `Humidity: ${weather.main.humidity}% | ${weather.weather[0].description}`;
    })
    .catch((error) => {
      result.textContent = error.message;
    });
});
