const API_URL =
  import.meta.env.VITE_API_URL || "http://127.0.0.1:8000";

let cachedWeather = null;
let lastWeatherFetch = 0;
let pendingWeatherPromise = null;

const CACHE_DURATION = 60 * 1000;

export async function getWeather() {
  const now = Date.now();

  if (cachedWeather && now - lastWeatherFetch < CACHE_DURATION) {
    return cachedWeather;
  }

  if (pendingWeatherPromise) {
    return pendingWeatherPromise;
  }

  pendingWeatherPromise = (async () => {
    try {
      const response = await fetch(`${API_URL}/api/weather/`);

      if (!response.ok) {
        throw new Error("Failed to fetch weather data");
      }

      const data = await response.json();
      cachedWeather = data;
      lastWeatherFetch = Date.now();
      return data;
    } finally {
      pendingWeatherPromise = null;
    }
  })();

  return pendingWeatherPromise;
}
