# Weather App

A clean weather app that fetches real-time weather data for any city in the world using the OpenWeatherMap API.

---

## Features

- Search weather for any city worldwide
- Displays temperature, condition, feels-like, humidity, wind speed, visibility, and pressure
- Remembers your last searched city via `localStorage`
- Loading spinner and error handling for bad input or network issues
- Fully responsive design

---

## Tech Stack

| Layer   | Technology                          |
|---------|-------------------------------------|
| Markup  | HTML5                               |
| Styling | CSS3 (custom, no frameworks)        |
| Logic   | Vanilla JavaScript (ES6+, async/await) |
| API     | OpenWeatherMap Current Weather API  |
| Font    | Syne + DM Sans (Google Fonts)       |

---

## Getting Started

### 1. Get a free API key
- Sign up at [openweathermap.org](https://openweathermap.org/api)
- Go to your account → **API Keys** tab
- Copy your key

### 2. Add your API key
Open `script.js` and replace the placeholder on line 12:

```js
const API_KEY = 'PASTE_YOUR_API_KEY_HERE';
```

### 3. Run the app
No build tools needed — just open `index.html` in your browser.

```bash
git clone https://github.com/YOUR_USERNAME/weather-app.git
cd weather-app
# Open index.html in your browser
```

---

## Project Structure

```
weather-app/
├── index.html     # App markup and structure
├── style.css      # All styling and animations
├── script.js      # API calls, state, DOM rendering
└── README.md      # Project documentation
```

---

## Key Concepts Demonstrated

- **Fetch API** — making async HTTP requests to a REST API
- **async/await** — handling asynchronous code cleanly
- **try/catch/finally** — proper error handling for network requests
- **JSON parsing** — reading and using data from an API response
- **localStorage** — persisting user preferences across sessions
- **DOM manipulation** — dynamically updating the UI with live data
- **Query parameters** — building URLs with encoded parameters

---

## API Reference

This app uses the [OpenWeatherMap Current Weather API](https://openweathermap.org/current):

```
GET https://api.openweathermap.org/data/2.5/weather?q={city}&appid={key}&units=metric
```

---

## Future Improvements

- [ ] 5-day forecast section
- [ ] Toggle between Celsius and Fahrenheit
- [ ] Geolocation support (detect user's current city)
- [ ] Weather background that changes with conditions
- [ ] Search history dropdown

---

## License

MIT — free to use and modify.
