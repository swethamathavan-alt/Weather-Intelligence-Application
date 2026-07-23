import { WeatherConditionInfo } from '../types/weather';

export const WMO_WEATHER_MAP: Record<number, WeatherConditionInfo> = {
  0: {
    code: 0,
    label: 'Clear Sky',
    iconName: 'Sun',
    category: 'clear',
    gradient: 'from-amber-400 to-orange-500',
    bgTint: 'bg-amber-500/10 border-amber-500/20 text-amber-900 dark:text-amber-100',
  },
  1: {
    code: 1,
    label: 'Mainly Clear',
    iconName: 'SunMedium',
    category: 'clear',
    gradient: 'from-amber-300 to-blue-400',
    bgTint: 'bg-amber-400/10 border-amber-400/20 text-amber-900 dark:text-amber-100',
  },
  2: {
    code: 2,
    label: 'Partly Cloudy',
    iconName: 'CloudSun',
    category: 'cloudy',
    gradient: 'from-blue-400 to-slate-500',
    bgTint: 'bg-blue-500/10 border-blue-500/20 text-blue-900 dark:text-blue-100',
  },
  3: {
    code: 3,
    label: 'Overcast',
    iconName: 'Cloud',
    category: 'cloudy',
    gradient: 'from-slate-400 to-slate-600',
    bgTint: 'bg-slate-500/10 border-slate-500/20 text-slate-900 dark:text-slate-100',
  },
  45: {
    code: 45,
    label: 'Foggy',
    iconName: 'CloudFog',
    category: 'fog',
    gradient: 'from-gray-400 to-slate-500',
    bgTint: 'bg-gray-500/10 border-gray-500/20 text-gray-900 dark:text-gray-100',
  },
  48: {
    code: 48,
    label: 'Depositing Rime Fog',
    iconName: 'CloudFog',
    category: 'fog',
    gradient: 'from-teal-400 to-slate-600',
    bgTint: 'bg-teal-500/10 border-teal-500/20 text-teal-900 dark:text-teal-100',
  },
  51: {
    code: 51,
    label: 'Light Drizzle',
    iconName: 'CloudDrizzle',
    category: 'drizzle',
    gradient: 'from-cyan-400 to-blue-500',
    bgTint: 'bg-cyan-500/10 border-cyan-500/20 text-cyan-900 dark:text-cyan-100',
  },
  53: {
    code: 53,
    label: 'Moderate Drizzle',
    iconName: 'CloudDrizzle',
    category: 'drizzle',
    gradient: 'from-cyan-500 to-blue-600',
    bgTint: 'bg-cyan-500/10 border-cyan-500/20 text-cyan-900 dark:text-cyan-100',
  },
  55: {
    code: 55,
    label: 'Dense Drizzle',
    iconName: 'CloudRain',
    category: 'drizzle',
    gradient: 'from-blue-500 to-indigo-600',
    bgTint: 'bg-blue-600/10 border-blue-600/20 text-blue-900 dark:text-blue-100',
  },
  56: {
    code: 56,
    label: 'Light Freezing Drizzle',
    iconName: 'CloudSnow',
    category: 'snow',
    gradient: 'from-sky-300 to-cyan-600',
    bgTint: 'bg-sky-400/10 border-sky-400/20 text-sky-900 dark:text-sky-100',
  },
  57: {
    code: 57,
    label: 'Dense Freezing Drizzle',
    iconName: 'CloudSnow',
    category: 'snow',
    gradient: 'from-sky-400 to-indigo-600',
    bgTint: 'bg-sky-500/10 border-sky-500/20 text-sky-900 dark:text-sky-100',
  },
  61: {
    code: 61,
    label: 'Slight Rain',
    iconName: 'CloudRain',
    category: 'rain',
    gradient: 'from-blue-400 to-blue-600',
    bgTint: 'bg-blue-500/10 border-blue-500/20 text-blue-900 dark:text-blue-100',
  },
  63: {
    code: 63,
    label: 'Moderate Rain',
    iconName: 'CloudRain',
    category: 'rain',
    gradient: 'from-blue-500 to-indigo-700',
    bgTint: 'bg-blue-600/10 border-blue-600/20 text-blue-900 dark:text-blue-100',
  },
  65: {
    code: 65,
    label: 'Heavy Rain',
    iconName: 'CloudRainWind',
    category: 'rain',
    gradient: 'from-blue-600 to-indigo-900',
    bgTint: 'bg-indigo-600/10 border-indigo-600/20 text-indigo-900 dark:text-indigo-100',
  },
  66: {
    code: 66,
    label: 'Light Freezing Rain',
    iconName: 'CloudSnow',
    category: 'rain',
    gradient: 'from-cyan-400 to-indigo-600',
    bgTint: 'bg-cyan-500/10 border-cyan-500/20 text-cyan-900 dark:text-cyan-100',
  },
  67: {
    code: 67,
    label: 'Heavy Freezing Rain',
    iconName: 'CloudSnow',
    category: 'rain',
    gradient: 'from-cyan-500 to-indigo-800',
    bgTint: 'bg-indigo-500/10 border-indigo-500/20 text-indigo-900 dark:text-indigo-100',
  },
  71: {
    code: 71,
    label: 'Slight Snow Fall',
    iconName: 'Snowflake',
    category: 'snow',
    gradient: 'from-sky-200 to-blue-400',
    bgTint: 'bg-sky-300/20 border-sky-400/30 text-sky-900 dark:text-sky-100',
  },
  73: {
    code: 73,
    label: 'Moderate Snow Fall',
    iconName: 'Snowflake',
    category: 'snow',
    gradient: 'from-sky-300 to-blue-500',
    bgTint: 'bg-sky-400/20 border-sky-500/30 text-sky-900 dark:text-sky-100',
  },
  75: {
    code: 75,
    label: 'Heavy Snow Fall',
    iconName: 'Snowflake',
    category: 'snow',
    gradient: 'from-sky-400 to-blue-700',
    bgTint: 'bg-sky-500/20 border-sky-600/30 text-sky-900 dark:text-sky-100',
  },
  77: {
    code: 77,
    label: 'Snow Grains',
    iconName: 'Snowflake',
    category: 'snow',
    gradient: 'from-slate-200 to-sky-400',
    bgTint: 'bg-sky-200/20 border-sky-300/30 text-sky-900 dark:text-sky-100',
  },
  80: {
    code: 80,
    label: 'Slight Rain Showers',
    iconName: 'CloudRain',
    category: 'rain',
    gradient: 'from-blue-400 to-sky-600',
    bgTint: 'bg-blue-400/10 border-blue-400/20 text-blue-900 dark:text-blue-100',
  },
  81: {
    code: 81,
    label: 'Moderate Rain Showers',
    iconName: 'CloudRain',
    category: 'rain',
    gradient: 'from-blue-500 to-indigo-600',
    bgTint: 'bg-blue-500/10 border-blue-500/20 text-blue-900 dark:text-blue-100',
  },
  82: {
    code: 82,
    label: 'Violent Rain Showers',
    iconName: 'CloudRainWind',
    category: 'rain',
    gradient: 'from-indigo-600 to-purple-800',
    bgTint: 'bg-purple-600/10 border-purple-600/20 text-purple-900 dark:text-purple-100',
  },
  85: {
    code: 85,
    label: 'Slight Snow Showers',
    iconName: 'Snowflake',
    category: 'snow',
    gradient: 'from-sky-200 to-blue-500',
    bgTint: 'bg-sky-300/20 border-sky-400/30 text-sky-900 dark:text-sky-100',
  },
  86: {
    code: 86,
    label: 'Heavy Snow Showers',
    iconName: 'Snowflake',
    category: 'snow',
    gradient: 'from-sky-400 to-indigo-700',
    bgTint: 'bg-indigo-400/20 border-indigo-500/30 text-indigo-900 dark:text-indigo-100',
  },
  95: {
    code: 95,
    label: 'Thunderstorm',
    iconName: 'CloudLightning',
    category: 'thunderstorm',
    gradient: 'from-purple-600 to-slate-900',
    bgTint: 'bg-purple-600/15 border-purple-600/30 text-purple-900 dark:text-purple-100',
  },
  96: {
    code: 96,
    label: 'Thunderstorm with Hail',
    iconName: 'CloudLightning',
    category: 'thunderstorm',
    gradient: 'from-purple-700 to-indigo-950',
    bgTint: 'bg-purple-700/15 border-purple-700/30 text-purple-900 dark:text-purple-100',
  },
  99: {
    code: 99,
    label: 'Severe Hail Thunderstorm',
    iconName: 'CloudLightning',
    category: 'thunderstorm',
    gradient: 'from-purple-800 to-black',
    bgTint: 'bg-purple-800/20 border-purple-800/40 text-purple-900 dark:text-purple-100',
  },
};

export function getWeatherCondition(code: number): WeatherConditionInfo {
  return (
    WMO_WEATHER_MAP[code] || {
      code,
      label: 'Unknown Weather',
      iconName: 'Cloud',
      category: 'cloudy',
      gradient: 'from-gray-400 to-slate-600',
      bgTint: 'bg-gray-500/10 border-gray-500/20 text-gray-900 dark:text-gray-100',
    }
  );
}

export function formatTemp(celsius: number, unit: 'celsius' | 'fahrenheit'): string {
  if (unit === 'fahrenheit') {
    const f = Math.round((celsius * 9) / 5 + 32);
    return `${f}°F`;
  }
  return `${Math.round(celsius)}°C`;
}

export function convertTemp(celsius: number, unit: 'celsius' | 'fahrenheit'): number {
  if (unit === 'fahrenheit') {
    return Math.round((celsius * 9) / 5 + 32);
  }
  return Math.round(celsius);
}

export function formatWindSpeed(kmh: number, unit: 'kmh' | 'mph'): string {
  if (unit === 'mph') {
    const mph = Math.round(kmh * 0.621371);
    return `${mph} mph`;
  }
  return `${Math.round(kmh)} km/h`;
}

export function getWindDirectionLabel(deg: number): string {
  const directions = ['N', 'NNE', 'NE', 'ENE', 'E', 'ESE', 'SE', 'SSE', 'S', 'SSW', 'SW', 'WSW', 'W', 'WNW', 'NW', 'NNW'];
  const index = Math.round(deg / 22.5) % 16;
  return directions[index] || 'N';
}
