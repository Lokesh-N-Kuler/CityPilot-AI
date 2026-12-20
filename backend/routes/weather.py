import asyncio
import time
from fastapi import APIRouter, HTTPException
import httpx

router = APIRouter(
    prefix="/api/weather",
    tags=["Weather"]
)

# Bengaluru coordinates
LATITUDE = 12.9716
LONGITUDE = 77.5946

_WEATHER_CACHE_TTL = 60.0
_weather_cache_data = None
_weather_cache_ts = 0.0
_weather_cache_lock = asyncio.Lock()


@router.get("/")
async def get_weather():
    global _weather_cache_data, _weather_cache_ts

    now = time.monotonic()
    if _weather_cache_data is not None and (now - _weather_cache_ts) < _WEATHER_CACHE_TTL:
        return _weather_cache_data

    async with _weather_cache_lock:
        now = time.monotonic()
        if _weather_cache_data is not None and (now - _weather_cache_ts) < _WEATHER_CACHE_TTL:
            return _weather_cache_data

        url = "https://api.open-meteo.com/v1/forecast"

        params = {
            "latitude": LATITUDE,
            "longitude": LONGITUDE,
            "current": ",".join([
                "temperature_2m",
                "relative_humidity_2m",
                "apparent_temperature",
                "weather_code",
                "wind_speed_10m"
            ]),
            "timezone": "Asia/Kolkata"
        }

        try:
            async with httpx.AsyncClient(timeout=20) as client:
                response = await client.get(url, params=params)

            response.raise_for_status()
            data = response.json()

            current = data["current"]

            payload = {
                "location": "Bengaluru",
                "temperature": current["temperature_2m"],
                "feelsLike": current["apparent_temperature"],
                "humidity": current["relative_humidity_2m"],
                "windSpeed": current["wind_speed_10m"],
                "weatherCode": current["weather_code"],
                "updatedAt": current["time"],
                "unit": {
                    "temperature": "°C",
                    "windSpeed": "km/h"
                }
            }

            _weather_cache_data = payload
            _weather_cache_ts = time.monotonic()
            return payload

        except httpx.HTTPError as error:
            if _weather_cache_data is not None:
                return _weather_cache_data
            raise HTTPException(
                status_code=502,
                detail=f"Weather service unavailable: {error}"
            )