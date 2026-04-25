// =====================================================================
// WEATHER APP — script.js
// Uses the OpenWeatherMap API (free tier)
// Docs: https://openweathermap.org/api/one-call-3
// =====================================================================

// ⚠️  IMPORTANT: Paste your OpenWeatherMap API key below.
//     Get one free at: https://openweathermap.org/api
//     Never share this key publicly or commit it to a public repo.
const API_KEY = 'd12234fada0feacd9b63b56c4b9f9231';

// Base URL for the OpenWeatherMap current weather endpoint
const BASE_URL = 'https://api.openweathermap.org/data/2.5/weather';

// =====================
// Weather Icon Map
// Maps OpenWeatherMap condition names to emojis
// =====================
const weatherIcons = {
  Clear:        '☀️',
  Clouds:       '☁️',
  Rain:         '🌧️',
  Drizzle:      '🌦️',
  Thunderstorm: '⛈️',
  Snow:         '❄️',
  Mist:         '🌫️',
  Fog:          '🌫️',
  Haze:         '🌫️',
  Smoke:        '🌫️',
  Dust:         '🌪️',
  Sand:         '🌪️',
  Tornado:      '🌪️',
};

// =====================
// DOM References
// =====================
const cityInput   = document.getElementById('city-input');
const searchBtn   = document.getElementById('search-btn');
const loadingEl   = document.getElementById('loading');
const errorEl     = document.getElementById('error-msg');
const cardEl      = document.getElementById('weather-card');

// =====================
// Event Listeners
// =====================
searchBtn.addEventListener('click', handleSearch);
cityInput.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') handleSearch();
});

// =====================
// On Page Load
// Re-fetch the last searched city (saved in localStorage)
// =====================
const lastCity = localStorage.getItem('lastCity');
if (lastCity) {
  cityInput.value = lastCity;
  fetchWeather(lastCity);
}

// =====================
// Functions
// =====================

/**
 * Handles the search action — reads input and triggers fetch.
 */
function handleSearch() {
  const city = cityInput.value.trim();
  if (!city) return;
  fetchWeather(city);
}

/**
 * Fetches weather data from OpenWeatherMap for a given city.
 * Uses the fetch() API — a modern browser built-in for HTTP requests.
 *
 * @param {string} city - The city name to search for
 */
async function fetchWeather(city) {
  // Show loading, hide previous results/errors
  showLoading(true);
  hideError();
  hideCard();

  try {
    // Build the request URL with query parameters
    // units=metric  → temperatures in Celsius
    // appid         → your API key
    const url = `${BASE_URL}?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=metric`;

    // Make the HTTP GET request
    const response = await fetch(url);

    // Parse the JSON response body
    const data = await response.json();

    // OpenWeatherMap returns cod:200 on success, or an error code + message
    if (data.cod !== 200) {
      throw new Error(data.message || 'City not found. Please try again.');
    }

    // Save last searched city for next visit
    localStorage.setItem('lastCity', data.name);

    // Render the weather data to the UI
    renderWeather(data);

  } catch (error) {
    // Handle network errors (no internet) or API errors (city not found)
    const message = error.message === 'Failed to fetch'
      ? 'Network error — please check your internet connection.'
      : `Error: ${error.message}`;
    showError(message);

  } finally {
    // Always hide the loading spinner when done (success or error)
    showLoading(false);
  }
}

/**
 * Renders weather data into the UI.
 * This is called once we have a successful API response.
 *
 * @param {Object} data - The parsed JSON response from OpenWeatherMap
 */
function renderWeather(data) {
  const now = new Date();

  // City name and country code (e.g. "Lagos", "NG")
  document.getElementById('city-name').textContent = data.name;
  document.getElementById('country').textContent   = data.sys.country;

  // Formatted date (e.g. "Sat, Apr 26")
  document.getElementById('date-time').textContent = now.toLocaleDateString('en-US', {
    weekday: 'short',
    month:   'short',
    day:     'numeric',
  });

  // Temperature — Math.round() removes decimals (e.g. 27.4 → 27)
  const tempEl = document.getElementById('temp');
  tempEl.innerHTML = `${Math.round(data.main.temp)}<span class="temp-unit">°C</span>`;

  // Weather icon emoji based on condition name
  const mainCondition = data.weather[0].main; // e.g. "Rain", "Clear"
  document.getElementById('w-icon').textContent = weatherIcons[mainCondition] || '🌡️';

  // Condition description (e.g. "light rain", "clear sky")
  document.getElementById('condition').textContent   = data.weather[0].description;
  document.getElementById('feels-like').textContent = `Feels like ${Math.round(data.main.feels_like)}°C`;

  // Detail stats
  // Wind: API gives m/s — multiply by 3.6 to convert to km/h
  document.getElementById('humidity').innerHTML   = `${data.main.humidity}<span class="detail-unit"> %</span>`;
  document.getElementById('wind').innerHTML       = `${Math.round(data.wind.speed * 3.6)}<span class="detail-unit"> km/h</span>`;
  document.getElementById('visibility').innerHTML = `${(data.visibility / 1000).toFixed(1)}<span class="detail-unit"> km</span>`;
  document.getElementById('pressure').innerHTML   = `${data.main.pressure}<span class="detail-unit"> hPa</span>`;

  // Show the card
  cardEl.style.display = 'block';
}

// =====================
// UI Helper Functions
// =====================

function showLoading(show) {
  loadingEl.style.display = show ? 'block' : 'none';
}

function showError(message) {
  errorEl.textContent    = message;
  errorEl.style.display  = 'block';
}

function hideError() {
  errorEl.style.display = 'none';
}

function hideCard() {
  cardEl.style.display = 'none';
}
