import React from 'react';
import { CloudSun, Compass, Thermometer } from 'lucide-react';
import { TemperatureUnit } from '../types/weather';

interface HeaderProps {
  unit: TemperatureUnit;
  onUnitChange: (unit: TemperatureUnit) => void;
  cityName?: string;
  countryName?: string;
}

export const Header: React.FC<HeaderProps> = ({ unit, onUnitChange, cityName, countryName }) => {
  const currentDate = new Date().toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });

  return (
    <header id="app-header" className="bg-slate-950/80 backdrop-blur-md border-b border-slate-800/80 sticky top-0 z-30 transition-all duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        
        {/* Brand Logo & Name */}
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-xl bg-blue-600 flex items-center justify-center text-white shadow-lg shadow-blue-500/20">
            <CloudSun className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-xl font-bold tracking-tight text-white">
              Aura<span className="text-blue-500">Weather</span>
            </h1>
            <p className="text-[11px] text-slate-400 font-semibold tracking-wider uppercase hidden sm:block">
              Intelligence Weather
            </p>
          </div>
        </div>

        {/* Current Location Badge & Temperature Unit Switcher */}
        <div className="flex items-center space-x-3">
          {cityName && (
            <div className="hidden md:flex items-center space-x-1.5 px-3.5 py-1.5 rounded-full bg-slate-900 text-slate-300 text-xs font-semibold border border-slate-800">
              <Compass className="w-3.5 h-3.5 text-blue-500" />
              <span>{cityName}{countryName ? `, ${countryName}` : ''}</span>
            </div>
          )}

          <div className="hidden sm:block text-right text-xs text-slate-400 font-medium mr-2">
            <span className="uppercase tracking-widest text-[10px] text-slate-500 font-bold block">{currentDate}</span>
          </div>

          {/* Unit Switcher */}
          <div className="flex items-center p-1 bg-slate-900 rounded-full border border-slate-800">
            <button
              id="unit-btn-celsius"
              type="button"
              onClick={() => onUnitChange('celsius')}
              className={`px-3 py-1 rounded-full text-xs font-bold transition-all duration-150 flex items-center space-x-1 ${
                unit === 'celsius'
                  ? 'bg-blue-600 text-white shadow-md shadow-blue-500/20'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Thermometer className="w-3 h-3" />
              <span>°C</span>
            </button>
            <button
              id="unit-btn-fahrenheit"
              type="button"
              onClick={() => onUnitChange('fahrenheit')}
              className={`px-3 py-1 rounded-full text-xs font-bold transition-all duration-150 flex items-center space-x-1 ${
                unit === 'fahrenheit'
                  ? 'bg-blue-600 text-white shadow-md shadow-blue-500/20'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Thermometer className="w-3 h-3" />
              <span>°F</span>
            </button>
          </div>
        </div>

      </div>
    </header>
  );
};
