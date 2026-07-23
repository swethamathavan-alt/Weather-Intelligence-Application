import React from 'react';
import {
  Sun,
  SunMedium,
  CloudSun,
  Cloud,
  CloudFog,
  CloudDrizzle,
  CloudRain,
  CloudSnow,
  CloudLightning,
  Snowflake,
  Wind,
  Droplets,
  Eye,
  Gauge,
  Sunrise as SunriseIcon,
  Sunset as SunsetIcon,
  ArrowUpRight,
  ShieldAlert,
  Compass,
} from 'lucide-react';
import { GeocodingResult, OpenMeteoForecastResponse, TemperatureUnit } from '../types/weather';
import { formatTemp, formatWindSpeed, getWeatherCondition, getWindDirectionLabel } from '../utils/wmoCodes';

interface CurrentWeatherCardProps {
  weatherData: OpenMeteoForecastResponse;
  locationInfo?: GeocodingResult | null;
  unit: TemperatureUnit;
}

export const WeatherIconRenderer: React.FC<{ iconName: string; className?: string }> = ({
  iconName,
  className = 'w-6 h-6',
}) => {
  switch (iconName) {
    case 'Sun':
      return <Sun className={className} />;
    case 'SunMedium':
      return <SunMedium className={className} />;
    case 'CloudSun':
      return <CloudSun className={className} />;
    case 'Cloud':
      return <Cloud className={className} />;
    case 'CloudFog':
      return <CloudFog className={className} />;
    case 'CloudDrizzle':
      return <CloudDrizzle className={className} />;
    case 'CloudRain':
    case 'CloudRainWind':
      return <CloudRain className={className} />;
    case 'CloudSnow':
      return <CloudSnow className={className} />;
    case 'CloudLightning':
      return <CloudLightning className={className} />;
    case 'Snowflake':
      return <Snowflake className={className} />;
    default:
      return <Cloud className={className} />;
  }
};

export const CurrentWeatherCard: React.FC<CurrentWeatherCardProps> = ({
  weatherData,
  locationInfo,
  unit,
}) => {
  const current = weatherData.current;
  const daily = weatherData.daily;
  const condition = getWeatherCondition(current.weather_code);

  const cityName = locationInfo?.name || 'Local City';
  const regionCountry = [locationInfo?.admin1, locationInfo?.country].filter(Boolean).join(', ');

  // Today's max/min
  const todayMax = daily?.temperature_2m_max?.[0] ?? current.temperature_2m;
  const todayMin = daily?.temperature_2m_min?.[0] ?? current.temperature_2m;
  const todayUv = daily?.uv_index_max?.[0] ?? 0;

  // Format Sunrise & Sunset
  const rawSunrise = daily?.sunrise?.[0];
  const rawSunset = daily?.sunset?.[0];
  const sunriseTime = rawSunrise
    ? new Date(rawSunrise).toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' })
    : '--';
  const sunsetTime = rawSunset
    ? new Date(rawSunset).toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' })
    : '--';

  // UV level text
  const getUvBadge = (uv: number) => {
    if (uv < 3) return { text: 'Low', color: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' };
    if (uv < 6) return { text: 'Moderate', color: 'bg-amber-500/10 text-amber-400 border-amber-500/20' };
    if (uv < 8) return { text: 'High', color: 'bg-orange-500/10 text-orange-400 border-orange-500/20' };
    return { text: 'Very High', color: 'bg-rose-500/10 text-rose-400 border-rose-500/20' };
  };

  const uvBadge = getUvBadge(todayUv);

  return (
    <div
      id="current-weather-card"
      className="relative overflow-hidden rounded-[2rem] bg-slate-900 border border-slate-800 shadow-2xl transition-all duration-300"
    >
      {/* Decorative Glow */}
      <div className="absolute -top-32 -right-32 w-96 h-96 rounded-full bg-blue-600/10 blur-3xl pointer-events-none" />

      <div className="relative p-6 sm:p-8 space-y-8">
        
        {/* Top Header: Location & Time */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800/80 pb-6">
          <div>
            <div className="flex items-center space-x-2">
              <span className="px-3 py-1 rounded-full text-xs font-semibold bg-blue-500/10 text-blue-400 border border-blue-500/20">
                {condition.label}
              </span>
              <span className="text-xs text-slate-400">
                Live Conditions
              </span>
            </div>

            <h2 className="text-3xl sm:text-4xl font-extrabold text-white mt-2 tracking-tight">
              {cityName}
            </h2>
            {regionCountry && (
              <p className="text-sm font-medium text-slate-400">
                {regionCountry}
              </p>
            )}
          </div>

          <div className="flex items-center space-x-3 bg-slate-950/80 p-3.5 rounded-2xl border border-slate-800 self-start sm:self-auto">
            <div className="p-3 rounded-xl bg-blue-600 text-white shadow-lg shadow-blue-500/20">
              <WeatherIconRenderer iconName={condition.iconName} className="w-8 h-8" />
            </div>
            <div>
              <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
                Weather
              </div>
              <div className="text-base font-bold text-white">
                {condition.label}
              </div>
            </div>
          </div>
        </div>

        {/* Temperature Main Display */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
          
          <div className="md:col-span-6 space-y-2">
            <div className="flex items-baseline space-x-3">
              <span className="text-6xl sm:text-7xl font-black text-white tracking-tight">
                {formatTemp(current.temperature_2m, unit)}
              </span>
            </div>

            <div className="flex items-center space-x-4 text-sm text-slate-300 font-medium">
              <span>
                Feels like{' '}
                <strong className="text-white">
                  {formatTemp(current.apparent_temperature, unit)}
                </strong>
              </span>
              <span className="text-slate-700">•</span>
              <div className="flex items-center space-x-2">
                <span className="text-rose-400 font-bold">H: {formatTemp(todayMax, unit)}</span>
                <span className="text-blue-400 font-bold">L: {formatTemp(todayMin, unit)}</span>
              </div>
            </div>
          </div>

          {/* Quick Sunrise / Sunset & Day Progress */}
          <div className="md:col-span-6 grid grid-cols-2 gap-3">
            <div className="p-4 rounded-2xl bg-slate-950/60 border border-slate-800 flex items-center space-x-3">
              <div className="p-2.5 rounded-xl bg-amber-500/10 text-amber-400 border border-amber-500/20">
                <SunriseIcon className="w-5 h-5" />
              </div>
              <div>
                <p className="text-[11px] text-slate-400 font-semibold uppercase tracking-wider">
                  Sunrise
                </p>
                <p className="text-sm font-bold text-white">
                  {sunriseTime}
                </p>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-slate-950/60 border border-slate-800 flex items-center space-x-3">
              <div className="p-2.5 rounded-xl bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
                <SunsetIcon className="w-5 h-5" />
              </div>
              <div>
                <p className="text-[11px] text-slate-400 font-semibold uppercase tracking-wider">
                  Sunset
                </p>
                <p className="text-sm font-bold text-white">
                  {sunsetTime}
                </p>
              </div>
            </div>
          </div>

        </div>

        {/* Detailed Metrics Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 pt-2">
          
          {/* Humidity */}
          <div className="p-4 rounded-2xl bg-slate-950/60 border border-slate-800 space-y-2">
            <div className="flex items-center justify-between text-xs font-semibold text-slate-400">
              <span>Humidity</span>
              <Droplets className="w-4 h-4 text-blue-400" />
            </div>
            <div className="text-xl font-bold text-white">
              {current.relative_humidity_2m}%
            </div>
            <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden">
              <div
                className="bg-blue-500 h-full rounded-full transition-all duration-500"
                style={{ width: `${Math.min(100, Math.max(0, current.relative_humidity_2m))}%` }}
              />
            </div>
          </div>

          {/* Wind Speed */}
          <div className="p-4 rounded-2xl bg-slate-950/60 border border-slate-800 space-y-2">
            <div className="flex items-center justify-between text-xs font-semibold text-slate-400">
              <span>Wind</span>
              <Wind className="w-4 h-4 text-teal-400" />
            </div>
            <div className="text-xl font-bold text-white">
              {formatWindSpeed(current.wind_speed_10m, unit === 'celsius' ? 'kmh' : 'mph')}
            </div>
            <div className="text-xs text-slate-400 flex items-center space-x-1">
              <Compass className="w-3 h-3 text-slate-500" />
              <span>{getWindDirectionLabel(current.wind_direction_10m)} ({current.wind_direction_10m}°)</span>
            </div>
          </div>

          {/* UV Index */}
          <div className="p-4 rounded-2xl bg-slate-950/60 border border-slate-800 space-y-2">
            <div className="flex items-center justify-between text-xs font-semibold text-slate-400">
              <span>UV Index</span>
              <Sun className="w-4 h-4 text-amber-400" />
            </div>
            <div className="text-xl font-bold text-white">
              {todayUv.toFixed(1)}
            </div>
            <span className={`inline-block px-2 py-0.5 rounded text-[10px] font-bold border ${uvBadge.color}`}>
              {uvBadge.text}
            </span>
          </div>

          {/* Precipitation */}
          <div className="p-4 rounded-2xl bg-slate-950/60 border border-slate-800 space-y-2">
            <div className="flex items-center justify-between text-xs font-semibold text-slate-400">
              <span>Precipitation</span>
              <CloudRain className="w-4 h-4 text-indigo-400" />
            </div>
            <div className="text-xl font-bold text-white">
              {current.precipitation} mm
            </div>
            <p className="text-xs text-slate-400">
              Current intensity
            </p>
          </div>

          {/* Air Pressure */}
          <div className="p-4 rounded-2xl bg-slate-950/60 border border-slate-800 space-y-2">
            <div className="flex items-center justify-between text-xs font-semibold text-slate-400">
              <span>Pressure</span>
              <Gauge className="w-4 h-4 text-purple-400" />
            </div>
            <div className="text-xl font-bold text-white">
              {Math.round(current.pressure_msl)} <span className="text-xs font-normal text-slate-400">hPa</span>
            </div>
            <p className="text-xs text-slate-400">
              Sea level
            </p>
          </div>

          {/* Cloud Cover */}
          <div className="p-4 rounded-2xl bg-slate-950/60 border border-slate-800 space-y-2">
            <div className="flex items-center justify-between text-xs font-semibold text-slate-400">
              <span>Cloud Cover</span>
              <Cloud className="w-4 h-4 text-slate-400" />
            </div>
            <div className="text-xl font-bold text-white">
              {current.cloud_cover}%
            </div>
            <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden">
              <div
                className="bg-slate-400 h-full rounded-full transition-all duration-500"
                style={{ width: `${Math.min(100, Math.max(0, current.cloud_cover))}%` }}
              />
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};
