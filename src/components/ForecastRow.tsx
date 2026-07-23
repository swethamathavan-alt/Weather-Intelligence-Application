import React from 'react';
import { DailyForecastItem, TemperatureUnit } from '../types/weather';
import { formatTemp, getWeatherCondition } from '../utils/wmoCodes';
import { WeatherIconRenderer } from './CurrentWeatherCard';
import { Umbrella, Wind } from 'lucide-react';

interface ForecastRowProps {
  dailyForecast: DailyForecastItem[];
  unit: TemperatureUnit;
  selectedIndex: number;
  onSelectDay: (index: number) => void;
}

export const ForecastRow: React.FC<ForecastRowProps> = ({
  dailyForecast,
  unit,
  selectedIndex,
  onSelectDay,
}) => {
  if (!dailyForecast || dailyForecast.length === 0) return null;

  return (
    <div id="forecast-7day-section" className="bg-slate-900 border border-slate-800 rounded-[2rem] p-6 sm:p-8 space-y-6 shadow-2xl">
      <div className="flex items-center justify-between">
        <h3 className="text-xl font-bold text-white tracking-tight flex items-center space-x-2">
          <span>7-Day Weather Forecast</span>
        </h3>
        <span className="text-xs font-semibold text-slate-400">
          Click any day for detailed view
        </span>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3">
        {dailyForecast.map((item, idx) => {
          const condition = getWeatherCondition(item.weatherCode);
          const isSelected = selectedIndex === idx;

          return (
            <button
              key={item.date}
              type="button"
              onClick={() => onSelectDay(idx)}
              className={`relative flex flex-col items-center p-4 rounded-2xl border text-left transition-all duration-200 cursor-pointer group ${
                isSelected
                  ? 'bg-blue-600 text-white border-blue-500 shadow-lg shadow-blue-500/25 ring-2 ring-blue-500/50 scale-[1.02]'
                  : 'bg-slate-950/60 hover:bg-slate-800/80 border-slate-800 text-slate-200 shadow-sm'
              }`}
            >
              {/* Day Header */}
              <div className="text-center space-y-0.5">
                <p
                  className={`text-sm font-bold tracking-tight ${
                    isSelected ? 'text-white' : 'text-slate-100'
                  }`}
                >
                  {item.dayName}
                </p>
                <p
                  className={`text-[11px] font-medium ${
                    isSelected ? 'text-blue-100' : 'text-slate-400'
                  }`}
                >
                  {item.formattedDate}
                </p>
              </div>

              {/* Weather Icon */}
              <div
                className={`my-3 p-2.5 rounded-2xl transition-transform group-hover:scale-110 ${
                  isSelected
                    ? 'bg-white/20 text-white'
                    : 'bg-slate-900 text-blue-400 border border-slate-800 shadow-sm'
                }`}
              >
                <WeatherIconRenderer iconName={condition.iconName} className="w-7 h-7" />
              </div>

              {/* Condition Label */}
              <p
                className={`text-xs font-semibold text-center line-clamp-1 mb-2 ${
                  isSelected ? 'text-blue-50' : 'text-slate-300'
                }`}
              >
                {condition.label}
              </p>

              {/* High & Low Temperature */}
              <div className="mt-auto w-full flex items-center justify-between text-xs font-bold pt-2 border-t border-slate-800/60">
                <span className={isSelected ? 'text-white' : 'text-rose-400'}>
                  {formatTemp(item.tempMax, unit)}
                </span>
                <span className={isSelected ? 'text-blue-200' : 'text-blue-400'}>
                  {formatTemp(item.tempMin, unit)}
                </span>
              </div>

              {/* Rain Probability Badge */}
              {item.precipProbability > 20 && (
                <div
                  className={`mt-2 flex items-center space-x-1 px-2 py-0.5 rounded-full text-[10px] font-semibold ${
                    isSelected
                      ? 'bg-white/20 text-white'
                      : 'bg-blue-500/10 text-blue-400 border border-blue-500/20'
                  }`}
                >
                  <Umbrella className="w-3 h-3" />
                  <span>{item.precipProbability}%</span>
                </div>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
};
