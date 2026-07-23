import {
  DailyForecastItem,
  GeocodingResponse,
  GeocodingResult,
  HourlyForecastItem,
  OpenMeteoForecastResponse,
} from '../types/weather';

const GEOCODING_BASE_URL = 'https://geocoding-api.open-meteo.com/v1/search';
const FORECAST_BASE_URL = 'https://api.open-meteo.com/v1/forecast';

/**
 * Searches cities using Open-Meteo Geocoding API
 */
export async function searchCities(cityName: string): Promise<GeocodingResult[]> {
  const trimmed = cityName.trim();
  if (!trimmed) return [];

  const url = `${GEOCODING_BASE_URL}?name=${encodeURIComponent(trimmed)}&count=10&language=en&format=json`;

  try {
    const res = await fetch(url);
    if (!res.ok) {
      throw new Error(`Geocoding server error (${res.status})`);
    }
    const data: GeocodingResponse = await res.json();
    return data.results || [];
  } catch (err: unknown) {
    if (err instanceof Error) {
      throw err;
    }
    throw new Error('Failed to connect to city search service.');
  }
}

/**
 * Reverse geocodes or returns a descriptive location object for lat/lng
 */
export async function getCityNameByCoords(lat: number, lng: number): Promise<GeocodingResult> {
  try {
    // Try Open-Meteo reverse search if possible or direct display
    const res = await fetch(`https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${lat}&longitude=${lng}&localityLanguage=en`);
    if (res.ok) {
      const info = await res.json();
      return {
        id: Math.floor(Math.random() * 1000000),
        name: info.city || info.locality || info.principalSubdivision || 'Current Location',
        latitude: lat,
        longitude: lng,
        country: info.countryName || '',
        admin1: info.principalSubdivision || '',
        country_code: info.countryCode || '',
      };
    }
  } catch {
    // fallback
  }

  return {
    id: 999999,
    name: 'Your Location',
    latitude: lat,
    longitude: lng,
    country: '',
    admin1: '',
  };
}

/**
 * Fetches current weather and 7-day daily + 24h hourly forecast
 */
export async function fetchForecast(lat: number, lng: number): Promise<OpenMeteoForecastResponse> {
  const params = new URLSearchParams({
    latitude: lat.toString(),
    longitude: lng.toString(),
    current: [
      'temperature_2m',
      'relative_humidity_2m',
      'apparent_temperature',
      'is_day',
      'precipitation',
      'weather_code',
      'cloud_cover',
      'pressure_msl',
      'surface_pressure',
      'wind_speed_10m',
      'wind_direction_10m',
      'wind_gusts_10m',
    ].join(','),
    hourly: [
      'temperature_2m',
      'relative_humidity_2m',
      'precipitation_probability',
      'weather_code',
      'uv_index',
    ].join(','),
    daily: [
      'weather_code',
      'temperature_2m_max',
      'temperature_2m_min',
      'apparent_temperature_max',
      'apparent_temperature_min',
      'sunrise',
      'sunset',
      'uv_index_max',
      'precipitation_sum',
      'rain_sum',
      'showers_sum',
      'snowfall_sum',
      'precipitation_hours',
      'precipitation_probability_max',
      'wind_speed_10m_max',
    ].join(','),
    timezone: 'auto',
  });

  const url = `${FORECAST_BASE_URL}?${params.toString()}`;

  try {
    const res = await fetch(url);
    if (!res.ok) {
      throw new Error(`Weather forecast service returned status ${res.status}`);
    }
    const data: OpenMeteoForecastResponse = await res.json();
    return data;
  } catch (err: unknown) {
    if (err instanceof Error) {
      throw err;
    }
    throw new Error('Failed to fetch weather forecast data.');
  }
}

/**
 * Formats daily forecast items from raw API response
 */
export function processDailyForecast(daily: OpenMeteoForecastResponse['daily']): DailyForecastItem[] {
  if (!daily || !daily.time) return [];

  return daily.time.map((dateStr, idx) => {
    const dateObj = new Date(dateStr + 'T00:00:00');
    
    // Day Name
    const isToday = idx === 0;
    const dayName = isToday ? 'Today' : dateObj.toLocaleDateString('en-US', { weekday: 'short' });
    const formattedDate = dateObj.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });

    // Sunrise / Sunset format
    const rawSunrise = daily.sunrise?.[idx] || '';
    const rawSunset = daily.sunset?.[idx] || '';
    const sunriseStr = rawSunrise ? new Date(rawSunrise).toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' }) : '--';
    const sunsetStr = rawSunset ? new Date(rawSunset).toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' }) : '--';

    return {
      date: dateStr,
      dayName,
      formattedDate,
      weatherCode: daily.weather_code?.[idx] ?? 0,
      tempMax: daily.temperature_2m_max?.[idx] ?? 0,
      tempMin: daily.temperature_2m_min?.[idx] ?? 0,
      apparentMax: daily.apparent_temperature_max?.[idx] ?? 0,
      apparentMin: daily.apparent_temperature_min?.[idx] ?? 0,
      precipitationSum: daily.precipitation_sum?.[idx] ?? 0,
      precipProbability: daily.precipitation_probability_max?.[idx] ?? 0,
      uvIndexMax: daily.uv_index_max?.[idx] ?? 0,
      windSpeedMax: daily.wind_speed_10m_max?.[idx] ?? 0,
      sunrise: sunriseStr,
      sunset: sunsetStr,
    };
  });
}

/**
 * Extracts 24-hour forecast from hourly response starting from current hour
 */
export function processHourlyForecast(hourly: OpenMeteoForecastResponse['hourly']): HourlyForecastItem[] {
  if (!hourly || !hourly.time) return [];

  const now = new Date();
  const currentHourISO = now.toISOString().slice(0, 13); // e.g. "2026-07-23T08"

  let startIdx = hourly.time.findIndex((t) => t.startsWith(currentHourISO));
  if (startIdx === -1) startIdx = 0;

  const next24 = hourly.time.slice(startIdx, startIdx + 24);

  return next24.map((timeStr, offset) => {
    const idx = startIdx + offset;
    const timeObj = new Date(timeStr);
    const formattedTime = timeObj.toLocaleTimeString('en-US', { hour: 'numeric', hour12: true });

    return {
      time: timeStr,
      formattedTime,
      temp: hourly.temperature_2m?.[idx] ?? 0,
      humidity: hourly.relative_humidity_2m?.[idx] ?? 0,
      precipProbability: hourly.precipitation_probability?.[idx] ?? 0,
      weatherCode: hourly.weather_code?.[idx] ?? 0,
      uvIndex: hourly.uv_index?.[idx] ?? 0,
    };
  });
}
