# SkyCast — Weather Dashboard

A responsive weather dashboard built with **HTML, CSS and vanilla JavaScript**. Search for a city to view current weather conditions, useful weather details and a 7-day forecast.

## Features
- Search weather by city name.
- Current temperature, condition and feels-like temperature.
- Humidity, wind speed, rain probability and UV index.
- Seven-day high/low forecast.
- Celsius/Fahrenheit toggle.
- Responsive layout for desktop and mobile.
- Loading and error messages for unsuccessful searches.
- No API key or backend required.

## APIs
- [Open-Meteo Geocoding API](https://open-meteo.com/en/docs/geocoding-api) — converts a city name into coordinates.
- [Open-Meteo Forecast API](https://open-meteo.com/en/docs) — provides current conditions and daily forecast.

Weather data is fetched directly by the browser. An internet connection is required.

## Run locally
1. Download or clone this repository.
2. Open `index.html` in a modern browser.
3. Search for a city.

For a local development server, you can use the VS Code Live Server extension.

## Deploy with GitHub Pages
1. Push `index.html`, `style.css`, `script.js` and `README.md` to the root of your GitHub repository.
2. Open **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**.
4. Select branch `main` and folder `/(root)`, then save.
5. Wait for the deployment workflow to finish. GitHub will show the published URL on the Pages settings screen.

## Project structure
```text
Weather-App/
├── index.html
├── style.css
├── script.js
└── README.md
```

## Future improvements
- Hourly forecast and weather alerts.
- Saved favorite cities.
- Air-quality information.
- Unit preferences saved between visits.

## Data and attribution
Weather data is provided by Open-Meteo. See its [documentation](https://open-meteo.com/en/docs) for data details and terms.
