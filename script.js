const $ = (id) => document.getElementById(id);
const form = $("search-form");
const input = $("city-input");
const statusBox = $("status");
const content = $("weather-content");
let currentWeather = null;
let useCelsius = true;

const weatherCodes = {
  0:["Clear sky","☀️"],1:["Mainly clear","🌤️"],2:["Partly cloudy","⛅"],3:["Overcast","☁️"],
  45:["Fog","🌫️"],48:["Depositing rime fog","🌫️"],51:["Light drizzle","🌦️"],53:["Drizzle","🌦️"],55:["Dense drizzle","🌧️"],
  56:["Freezing drizzle","🌧️"],57:["Dense freezing drizzle","🌧️"],61:["Slight rain","🌦️"],63:["Moderate rain","🌧️"],65:["Heavy rain","🌧️"],
  66:["Freezing rain","🌧️"],67:["Heavy freezing rain","🌧️"],71:["Slight snow","🌨️"],73:["Moderate snow","🌨️"],75:["Heavy snow","❄️"],
  77:["Snow grains","🌨️"],80:["Rain showers","🌦️"],81:["Moderate showers","🌧️"],82:["Violent showers","⛈️"],85:["Snow showers","🌨️"],
  86:["Heavy snow showers","❄️"],95:["Thunderstorm","⛈️"],96:["Thunderstorm with hail","⛈️"],99:["Thunderstorm with heavy hail","⛈️"]
};
const description = code => weatherCodes[code] || ["Weather conditions","🌡️"];
const round = value => Math.round(value);
const temp = value => `${round(useCelsius ? value : value * 9/5 + 32)}°${useCelsius ? "C" : "F"}`;

function showStatus(message, isError=false) {
  statusBox.textContent = message;
  statusBox.classList.toggle("error", isError);
}
function formatDay(date, options={weekday:"short"}) {
  return new Date(`${date}T12:00:00`).toLocaleDateString(undefined, options);
}
async function searchCity(city) {
  showStatus(`Finding ${city}…`);
  content.hidden = true;
  try {
    const geoResponse = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1&language=en&format=json`);
    if (!geoResponse.ok) throw new Error("Could not reach the location service.");
    const geo = await geoResponse.json();
    if (!geo.results?.length) throw new Error(`No matching city found for “${city}”. Try another spelling.`);
    const place = geo.results[0];
    const params = new URLSearchParams({
      latitude: place.latitude, longitude: place.longitude,
      current: "temperature_2m,relative_humidity_2m,apparent_temperature,is_day,precipitation,weather_code,wind_speed_10m",
      daily: "weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max,uv_index_max",
      timezone: "auto", forecast_days: "7"
    });
    const response = await fetch(`https://api.open-meteo.com/v1/forecast?${params}`);
    if (!response.ok) throw new Error("Weather data is temporarily unavailable.");
    const data = await response.json();
    currentWeather = {place, data};
    renderWeather();
    showStatus(`Showing the latest available forecast for ${place.name}.`);
    content.hidden = false;
  } catch (error) {
    showStatus(error.message || "Something went wrong. Please try again.", true);
  }
}
function renderWeather() {
  if (!currentWeather) return;
  const {place, data} = currentWeather;
  const c = data.current, d = data.daily;
  const [desc, icon] = description(c.weather_code);
  $("place-name").textContent = [place.name, place.admin1, place.country].filter(Boolean).join(", ");
  $("local-time").textContent = `Local time: ${c.time.replace("T"," ")} · ${data.timezone}`;
  $("current-date").textContent = formatDay(d.time[0], {day:"numeric",month:"short",year:"numeric"});
  $("current-temp").textContent = temp(c.temperature_2m);
  $("current-description").textContent = desc;
  $("current-icon").textContent = icon;
  $("feels-like").textContent = `Feels like ${temp(c.apparent_temperature)}`;
  $("high-temp").textContent = temp(d.temperature_2m_max[0]);
  $("low-temp").textContent = temp(d.temperature_2m_min[0]);
  $("uv-index").textContent = round(d.uv_index_max[0]);
  $("humidity").textContent = `${c.relative_humidity_2m}%`;
  $("wind").textContent = `${round(c.wind_speed_10m)} km/h`;
  $("detail-feels").textContent = temp(c.apparent_temperature);
  $("rain").textContent = `${d.precipitation_probability_max[0] ?? 0}%`;
  $("unit-toggle").innerHTML = useCelsius ? "°C <span>/</span> °F" : "°F <span>/</span> °C";
  $("forecast").innerHTML = d.time.map((date, i) => {
    const [label, emoji] = description(d.weather_code[i]);
    return `<article class="forecast-day"><div class="day">${i===0?"Today":formatDay(date)}</div><div class="icon" aria-label="${label}">${emoji}</div><strong>${temp(d.temperature_2m_max[i])}</strong><small>${temp(d.temperature_2m_min[i])}</small></article>`;
  }).join("");
}
form.addEventListener("submit", event => {
  event.preventDefault();
  const city = input.value.trim();
  if (city) searchCity(city);
});
$("unit-toggle").addEventListener("click", () => {
  useCelsius = !useCelsius;
  renderWeather();
});
searchCity("Patna");
