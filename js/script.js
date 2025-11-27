const API_KEY = '69e6e01c201066b99bf3ab679a2a5472'; // Ganti dengan API key OpenWeather Anda

// Fungsi untuk fetch current weather
async function getCurrentWeather(city) {
    try {
        const response = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`);
        if (!response.ok) throw new Error('City not found');
        const data = await response.json();
        displayCurrentWeather(data);
    } catch (error) {
        document.getElementById('weather-display').innerHTML = `<p>Error: ${error.message}</p>`;
    }
}

// Fungsi untuk fetch forecast
async function getForecast(city) {
    try {
        const response = await fetch(`https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${API_KEY}&units=metric`);
        if (!response.ok) throw new Error('City not found');
        const data = await response.json();
        displayForecast(data);
    } catch (error) {
        document.getElementById('forecast-display').innerHTML = `<p>Error: ${error.message}</p>`;
    }
}

// Fungsi untuk tampilkan current weather
function displayCurrentWeather(data) {
    const display = document.getElementById('weather-display');
    display.innerHTML = `
        <div class="weather-card">
            <h3>${data.name}, ${data.sys.country}</h3>
            <img src="https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png" alt="${data.weather[0].description}">
            <p>Temperature: ${data.main.temp}°C</p>
            <p>Feels like: ${data.main.feels_like}°C</p>
            <p>Description: ${data.weather[0].description}</p>
            <p>Humidity: ${data.main.humidity}%</p>
            <p>Wind Speed: ${data.wind.speed} m/s</p>
        </div>
    `;
}

// Fungsi untuk tampilkan forecast (ambil data setiap 8 jam, 5 hari)
function displayForecast(data) {
    const display = document.getElementById('forecast-display');
    const forecasts = data.list.filter((item, index) => index % 8 === 0); // Setiap 24 jam
    display.innerHTML = forecasts.map(forecast => `
        <div class="weather-card">
            <h3>${new Date(forecast.dt * 1000).toLocaleDateString()}</h3>
            <img src="https://openweathermap.org/img/wn/${forecast.weather[0].icon}@2x.png" alt="${forecast.weather[0].description}">
            <p>Temp: ${forecast.main.temp}°C</p>
            <p>Description: ${forecast.weather[0].description}</p>
        </div>
    `).join('');
}

// Event listeners
document.addEventListener('DOMContentLoaded', () => {
    // Untuk index.html
    const weatherForm = document.getElementById('weather-form');
    if (weatherForm) {
        weatherForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const city = document.getElementById('city-input').value;
            getCurrentWeather(city);
        });
    }

    // Untuk forecast.html
    const forecastForm = document.getElementById('forecast-form');
    if (forecastForm) {
        forecastForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const city = document.getElementById('city-input').value;
            getForecast(city);
        });
    }
});