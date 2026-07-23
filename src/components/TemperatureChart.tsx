import React, { useState } from 'react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  Legend,
} from 'recharts';
import { DailyForecastItem, HourlyForecastItem, TemperatureUnit } from '../types/weather';
import { convertTemp, getWeatherCondition } from '../utils/wmoCodes';
import { TrendingUp, Clock, Umbrella } from 'lucide-react';

interface TemperatureChartProps {
  dailyForecast: DailyForecastItem[];
  hourlyForecast: HourlyForecastItem[];
  unit: TemperatureUnit;
  selectedIndex: number;
}

type ViewMode = '7day-temp' | '24h-temp' | 'precip';

export const TemperatureChart: React.FC<TemperatureChartProps> = ({
  dailyForecast,
  hourlyForecast,
  unit,
}) => {
  const [viewMode, setViewMode] = useState<ViewMode>('7day-temp');

  const unitSymbol = unit === 'fahrenheit' ? '°F' : '°C';

  // Format 7-Day Chart Data
  const dailyChartData = dailyForecast.map((item) => ({
    name: item.dayName,
    date: item.formattedDate,
    maxTemp: convertTemp(item.tempMax, unit),
    minTemp: convertTemp(item.tempMin, unit),
    rainProb: item.precipProbability,
    weatherCode: item.weatherCode,
  }));

  // Format 24H Chart Data
  const hourlyChartData = hourlyForecast.map((item) => ({
    time: item.formattedTime,
    temp: convertTemp(item.temp, unit),
    humidity: item.humidity,
    rainProb: item.precipProbability,
    weatherCode: item.weatherCode,
  }));

  // Custom Recharts Tooltip Component
  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      const condition = getWeatherCondition(data.weatherCode);

      return (
        <div className="bg-slate-900/95 text-white p-3.5 rounded-xl border border-slate-700 shadow-xl text-xs space-y-2 backdrop-blur-md">
          <div className="flex items-center justify-between space-x-3 pb-1 border-b border-slate-700">
            <span className="font-bold text-slate-200">
              {label} {data.date ? `(${data.date})` : ''}
            </span>
            <span className="text-[10px] font-semibold px-2 py-0.5 rounded bg-blue-500/20 text-blue-300">
              {condition.label}
            </span>
          </div>

          <div className="space-y-1">
            {viewMode === '7day-temp' && (
              <>
                <div className="flex items-center justify-between space-x-4">
                  <span className="text-slate-400">High Temp:</span>
                  <span className="font-bold text-rose-400">{data.maxTemp}{unitSymbol}</span>
                </div>
                <div className="flex items-center justify-between space-x-4">
                  <span className="text-slate-400">Low Temp:</span>
                  <span className="font-bold text-sky-400">{data.minTemp}{unitSymbol}</span>
                </div>
              </>
            )}

            {viewMode === '24h-temp' && (
              <div className="flex items-center justify-between space-x-4">
                <span className="text-slate-400">Temperature:</span>
                <span className="font-bold text-amber-400">{data.temp}{unitSymbol}</span>
              </div>
            )}

            <div className="flex items-center justify-between space-x-4">
              <span className="text-slate-400">Rain Chance:</span>
              <span className="font-bold text-blue-400">{data.rainProb}%</span>
            </div>
          </div>
        </div>
      );
    }
    return null;
  };

  return (
    <div id="temperature-chart-section" className="bg-slate-900 border border-slate-800 rounded-[2rem] p-6 sm:p-8 shadow-2xl space-y-6">
      
      {/* Section Title & View Mode Selector */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h3 className="text-xl font-bold text-white tracking-tight flex items-center space-x-2">
            <TrendingUp className="w-5 h-5 text-blue-500" />
            <span>Temperature & Weather Trends</span>
          </h3>
          <p className="text-xs text-slate-400 font-medium">
            Visualizing 7-day temperature range and 24-hour forecasts
          </p>
        </div>

        {/* Toggle Mode Buttons */}
        <div className="flex items-center p-1 bg-slate-950 rounded-full border border-slate-800">
          <button
            type="button"
            onClick={() => setViewMode('7day-temp')}
            className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-all flex items-center space-x-1.5 ${
              viewMode === '7day-temp'
                ? 'bg-blue-600 text-white shadow-md shadow-blue-500/20'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <TrendingUp className="w-3.5 h-3.5" />
            <span>7-Day High/Low</span>
          </button>

          <button
            type="button"
            onClick={() => setViewMode('24h-temp')}
            className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-all flex items-center space-x-1.5 ${
              viewMode === '24h-temp'
                ? 'bg-blue-600 text-white shadow-md shadow-blue-500/20'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <Clock className="w-3.5 h-3.5" />
            <span>24-Hour Temp</span>
          </button>

          <button
            type="button"
            onClick={() => setViewMode('precip')}
            className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-all flex items-center space-x-1.5 ${
              viewMode === 'precip'
                ? 'bg-blue-600 text-white shadow-md shadow-blue-500/20'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <Umbrella className="w-3.5 h-3.5" />
            <span>Precipitation %</span>
          </button>
        </div>
      </div>

      {/* Chart Canvas */}
      <div className="w-full h-72 sm:h-80">
        <ResponsiveContainer width="100%" height="100%">
          {viewMode === '7day-temp' ? (
            <AreaChart data={dailyChartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="maxTempGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#f43f5e" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#f43f5e" stopOpacity={0.0} />
                </linearGradient>
                <linearGradient id="minTempGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#38bdf8" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#38bdf8" stopOpacity={0.0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" opacity={0.15} vertical={false} />
              <XAxis dataKey="name" stroke="#94a3b8" fontSize={12} tickLine={false} />
              <YAxis stroke="#94a3b8" fontSize={12} tickLine={false} unit={unitSymbol} />
              <Tooltip content={<CustomTooltip />} />
              <Legend verticalAlign="top" height={36} wrapperStyle={{ fontSize: '12px' }} />
              <Area
                type="monotone"
                dataKey="maxTemp"
                name={`Max Temp (${unitSymbol})`}
                stroke="#f43f5e"
                strokeWidth={3}
                fillOpacity={1}
                fill="url(#maxTempGrad)"
              />
              <Area
                type="monotone"
                dataKey="minTemp"
                name={`Min Temp (${unitSymbol})`}
                stroke="#38bdf8"
                strokeWidth={3}
                fillOpacity={1}
                fill="url(#minTempGrad)"
              />
            </AreaChart>
          ) : viewMode === '24h-temp' ? (
            <AreaChart data={hourlyChartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="hourlyTempGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.4} />
                  <stop offset="95%" stopColor="#f59e0b" stopOpacity={0.0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" opacity={0.15} vertical={false} />
              <XAxis dataKey="time" stroke="#94a3b8" fontSize={11} tickLine={false} />
              <YAxis stroke="#94a3b8" fontSize={12} tickLine={false} unit={unitSymbol} />
              <Tooltip content={<CustomTooltip />} />
              <Area
                type="monotone"
                dataKey="temp"
                name={`Hourly Temp (${unitSymbol})`}
                stroke="#f59e0b"
                strokeWidth={3}
                fillOpacity={1}
                fill="url(#hourlyTempGrad)"
              />
            </AreaChart>
          ) : (
            <AreaChart data={dailyChartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="rainGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.4} />
                  <stop offset="95%" stopColor="#3b82f6" stopOpacity={0.0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" opacity={0.15} vertical={false} />
              <XAxis dataKey="name" stroke="#94a3b8" fontSize={12} tickLine={false} />
              <YAxis stroke="#94a3b8" fontSize={12} tickLine={false} domain={[0, 100]} unit="%" />
              <Tooltip content={<CustomTooltip />} />
              <Area
                type="monotone"
                dataKey="rainProb"
                name="Rain Probability (%)"
                stroke="#3b82f6"
                strokeWidth={3}
                fillOpacity={1}
                fill="url(#rainGrad)"
              />
            </AreaChart>
          )}
        </ResponsiveContainer>
      </div>

    </div>
  );
};
