const API_URL =
  import.meta.env.VITE_API_URL || "http://127.0.0.1:8000";

let cachedFloodData = null;
let lastFloodFetch = 0;
let pendingFloodPromise = null;

const CACHE_DURATION = 60 * 1000;

export async function getFloodData() {
  const now = Date.now();

  if (cachedFloodData && now - lastFloodFetch < CACHE_DURATION) {
    return cachedFloodData;
  }

  if (pendingFloodPromise) {
    return pendingFloodPromise;
  }

  pendingFloodPromise = (async () => {
    try {
      const response = await fetch(`${API_URL}/api/flood/`);

      if (!response.ok) {
        throw new Error(`Flood API failed with status ${response.status}`);
      }

      const data = await response.json();
      cachedFloodData = data;
      lastFloodFetch = Date.now();
      return data;
    } finally {
      pendingFloodPromise = null;
    }
  })();

  return pendingFloodPromise;
}
