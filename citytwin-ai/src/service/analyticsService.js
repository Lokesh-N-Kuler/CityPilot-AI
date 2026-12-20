const API_URL =
  import.meta.env.VITE_API_URL || "http://127.0.0.1:8000";

let cachedAnalyticsData = null;
let lastAnalyticsFetch = 0;
let pendingAnalyticsPromise = null;

const CACHE_DURATION = 60 * 1000;

export async function getAnalyticsData() {
  const now = Date.now();

  if (cachedAnalyticsData && now - lastAnalyticsFetch < CACHE_DURATION) {
    return cachedAnalyticsData;
  }

  if (pendingAnalyticsPromise) {
    return pendingAnalyticsPromise;
  }

  pendingAnalyticsPromise = (async () => {
    try {
      const response = await fetch(`${API_URL}/api/analytics/`);

      if (!response.ok) {
        throw new Error(`Analytics API failed with status ${response.status}`);
      }

      const data = await response.json();
      console.log("ANALYTICS DATA:", data);
      cachedAnalyticsData = data;
      lastAnalyticsFetch = Date.now();
      return data;
    } finally {
      pendingAnalyticsPromise = null;
    }
  })();

  return pendingAnalyticsPromise;
}
